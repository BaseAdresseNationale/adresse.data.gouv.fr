import * as client from 'openid-client'
import { NextRequest, NextResponse } from 'next/server'
import { isObject, mapValues, omitBy } from 'lodash'

import { appendCookie } from '@/lib/auth-cookies'
import { SessionSecretError, getSessionKey } from '@/lib/identity'
import { toInternalPath } from '@/utils/url'

export const objToUrlParams = (obj: any) => {
  const processedObj = mapValues(
    omitBy(obj, v => !v),
    o => (isObject(o) ? JSON.stringify(o) : o)
  )

  return new URLSearchParams(processedObj)
}

export const getCurrentUrl = (req: NextRequest) => {
  const url = new URL(`${req.nextUrl.protocol}//${req.headers.get('host')}${req.nextUrl.pathname}${req.nextUrl.search}`)
  return url
}

export const configOptions
  = process.env.IS_HTTP_PROTOCOL_FORBIDDEN === 'True'
    ? undefined
    : { execute: [client.allowInsecureRequests] }

export const getProviderConfig = async () => {
  const config = await client.discovery(
    new URL(`${process.env.PC_PROVIDER}`),
    `${process.env.PC_CLIENT_ID}`,
    {
      id_token_signed_response_alg: 'RS256',
      userinfo_signed_response_alg: 'RS256',
    },
    client.ClientSecretPost(process.env.PC_CLIENT_SECRET),
    configOptions
  )
  return config
}

// Garde le JWT userinfo brut : l'API BAN vérifie sa signature, `fetchUserInfo` ne la vérifie pas.
// `userinfo_signed_response_alg` fait refuser une réponse non signée par `fetchUserInfo`, qui ne fait qu'une requête.
export const fetchSignedUserinfo = async ({ config, accessToken, expectedSub }: {
  config: client.Configuration
  accessToken: string
  expectedSub: string
}): Promise<{ userinfo: client.UserInfoResponse, jwt: string }> => {
  let signedUserinfo = ''

  config[client.customFetch] = async (url, options) => {
    // Le type `FetchBody` d'openid-client accepte un `Uint8Array` plus large que celui du `fetch` de Node.
    const response = await fetch(url, options as RequestInit)
    signedUserinfo = await response.clone().text()
    return response
  }

  const userinfo = await client.fetchUserInfo(config, accessToken, expectedSub)
  return { userinfo, jwt: signedUserinfo }
}

// Niveaux avec double authentification de la doc ProConnect, les mêmes que ceux qu'exige l'API BAN.
const MFA_ACR_VALUES = ['eidas0-mfa', 'eidas1-mfa', 'eidas2', 'eidas3']

// Un `acr` essentiel fait proposer par ProConnect la mise en place de la double authentification à l'agent qui ne l'a pas.
const ID_TOKEN_CLAIMS = process.env.PROCONNECT_REQUIRE_MFA === 'true'
  ? { amr: { essential: true }, acr: { essential: true, values: MFA_ACR_VALUES } }
  : { amr: { essential: true } }

const AUTHORIZATION_DEFAULT_PARAMS = {
  redirect_uri: `${process.env.HOST}${process.env.CALLBACK_URL}`,
  scope: process.env.PC_SCOPES,
  login_hint: process.env.LOGIN_HINT || null,
  claims: { id_token: ID_TOKEN_CLAIMS },
}

export const getAuthorizationControllerFactory = async (req: NextRequest) => {
  try {
    getSessionKey()
  }
  catch (error) {
    if (!(error instanceof SessionSecretError)) throw error
    console.error(error.message)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  try {
    const config = await getProviderConfig()
    const nonce = client.randomNonce()
    const state = client.randomState()
    const returnTo = req.nextUrl.searchParams.get('return_to')

    const redirectUrl = client.buildAuthorizationUrl(
      config,
      objToUrlParams({
        nonce,
        state,
        ...AUTHORIZATION_DEFAULT_PARAMS,
      })
    )

    const response = NextResponse.redirect(redirectUrl)
    // `nonce` et `state` durent le temps du navigateur ; le chemin de retour doit survivre à la mise en place de la double authentification chez ProConnect.
    const loginCookies = [
      { name: 'nonce', value: nonce },
      { name: 'state', value: state },
      ...(returnTo ? [{ name: 'auth_return_to', value: toInternalPath(returnTo), maxAge: 3600 }] : []),
    ]
    for (const cookie of loginCookies) {
      appendCookie({ response, ...cookie, httpOnly: true })
    }
    return response
  }
  catch (e) {
    return NextResponse.json(e)
  }
}
