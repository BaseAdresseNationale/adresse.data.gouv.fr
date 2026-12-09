import assert from 'node:assert/strict'
import test from 'node:test'
import lodash from 'lodash'
import nextServer from 'next/server.js'
import { loadTsModule } from '../test-utils/load-ts-module.mjs'
import {
  SITE,
  cookieValue,
  envModule,
  loadAuthCookiesModule,
  loadIdentityModule,
  loadUrlModule,
  setCookiesByName,
} from '../test-utils/auth-modules.mjs'

const PROVIDER_AUTHORIZE = 'https://proconnect.example/authorize'
const USERINFO_ENDPOINT = 'https://proconnect.example/userinfo'
const USERINFO_CLAIMS = { sub: 'agent-sub', email: 'agent@thourotte.fr' }
const customFetch = Symbol('customFetch')

// Like openid-client, the userinfo call goes through the configuration's customFetch.
async function fetchUserInfo(config, accessToken, expectedSub) {
  assert.equal(accessToken, 'access-token')
  assert.equal(expectedSub, USERINFO_CLAIMS.sub)
  const response = await config[customFetch](USERINFO_ENDPOINT, { method: 'GET', headers: { authorization: `Bearer ${accessToken}` } })
  await response.text()
  return USERINFO_CLAIMS
}

function loadOauth({ secret = 'a'.repeat(32), fetch, env = {} } = {}) {
  const discoveries = []
  const oauth = loadTsModule({
    url: new URL('./oauth.ts', import.meta.url),
    imports: {
      'openid-client': {
        discovery: async (_server, _clientId, metadata) => {
          discoveries.push(metadata)
          return {}
        },
        randomNonce: () => 'nonce-value',
        randomState: () => 'state-value',
        buildAuthorizationUrl: (_config, params) => new URL(`${PROVIDER_AUTHORIZE}?${params}`),
        allowInsecureRequests: () => {},
        ClientSecretPost: () => ({}),
        customFetch,
        fetchUserInfo,
      },
      'next/server': nextServer,
      lodash,
      '@/lib/auth-cookies': loadAuthCookiesModule(),
      '@/lib/identity': loadIdentityModule({ env: envModule({ SESSION_SECRET: secret }) }),
      '@/utils/url': loadUrlModule(),
    },
    globals: {
      process: { env: { HOST: SITE, CALLBACK_URL: '/api/login-callback', PC_PROVIDER: 'https://proconnect.example', ...env } },
      console: { error() {} },
      fetch,
    },
  })
  return { oauth, discoveries }
}

const login = ({ query = '', ...options } = {}) => {
  const { oauth, discoveries } = loadOauth(options)
  return oauth.getAuthorizationControllerFactory(new nextServer.NextRequest(`${SITE}/api/login?${query}`))
    .then(response => ({ response, discoveries }))
}

test('without a usable SESSION_SECRET the login stops before ProConnect, with an explicit error', async () => {
  for (const secret of ['', 'CeciEstUnFauxSecret']) {
    const { response, discoveries } = await login({ secret })

    assert.equal(response.status, 500)
    assert.match((await response.json()).error, /SESSION_SECRET manquante ou trop courte/)
    assert.deepEqual(response.headers.getSetCookie(), [])
    assert.deepEqual(discoveries, [])
  }
})

test('the login sends the agent to ProConnect and remembers only an internal return path', async () => {
  for (const [returnTo, saved] of [['/commune/60636?tab=adresses', '/commune/60636?tab=adresses'], ['//faux.example', '/'], ['https://faux.example', '/']]) {
    const { response } = await login({ query: `return_to=${encodeURIComponent(returnTo)}` })
    const byName = setCookiesByName(response)

    assert.ok(response.headers.get('location').startsWith(PROVIDER_AUTHORIZE), returnTo)
    assert.equal(cookieValue(byName.auth_return_to.at(-1)), saved, returnTo)
    assert.match(byName.auth_return_to.at(-1), /; Max-Age=3600;/, returnTo)
    assert.equal(cookieValue(byName.nonce.at(-1)), 'nonce-value')
    assert.equal(cookieValue(byName.state.at(-1)), 'state-value')
    for (const name of ['nonce', 'state', 'auth_return_to']) {
      assert.doesNotMatch(byName[name].at(-1), /Domain=/, name)
    }
  }
})

// "Se reconnecter" on the two-factor page calls /api/login without return_to: the path kept by the callback must survive.
test('a login without return_to leaves the saved return path untouched', async () => {
  const { response } = await login()

  assert.equal(setCookiesByName(response).auth_return_to, undefined)
})

const authorizationParams = response => new URL(response.headers.get('location')).searchParams

// A former ACR_VALUES left on a host must not add acr_values any more.
test('with the switch off the login asks ProConnect for amr only, without acr_values', async () => {
  for (const env of [{ ACR_VALUES: 'eidas1' }, { ACR_VALUES: 'eidas1', PROCONNECT_REQUIRE_MFA: 'false' }]) {
    const params = authorizationParams((await login({ env })).response)

    assert.equal(params.get('claims'), '{"id_token":{"amr":{"essential":true}}}', JSON.stringify(env))
    assert.equal(params.has('acr_values'), false, JSON.stringify(env))
  }
})

test('with the switch on the login asks ProConnect for a two-factor acr, without acr_values', async () => {
  const params = authorizationParams((await login({ env: { ACR_VALUES: 'eidas1', PROCONNECT_REQUIRE_MFA: 'true' } })).response)

  assert.equal(
    params.get('claims'),
    '{"id_token":{"amr":{"essential":true},"acr":{"essential":true,"values":["eidas0-mfa","eidas1-mfa","eidas2","eidas3"]}}}',
  )
  assert.equal(params.has('acr_values'), false)
})

// With these settings, openid-client refuses an id_token or a userinfo response not signed in RS256.
test('the provider configuration requires an id_token and a userinfo response signed in RS256', async () => {
  const { oauth, discoveries } = loadOauth()

  await oauth.getProviderConfig()

  assert.equal(discoveries.length, 1)
  assert.equal(discoveries[0].id_token_signed_response_alg, 'RS256')
  assert.equal(discoveries[0].userinfo_signed_response_alg, 'RS256')
})

test('the signed userinfo is kept raw', async () => {
  const fetch = async (url) => {
    assert.equal(url, USERINFO_ENDPOINT)
    return new Response('header.payload.signature', { headers: { 'content-type': 'application/jwt' } })
  }
  const { oauth } = loadOauth({ fetch })

  const { userinfo, jwt } = await oauth.fetchSignedUserinfo({ config: {}, accessToken: 'access-token', expectedSub: 'agent-sub' })

  assert.equal(jwt, 'header.payload.signature')
  assert.deepEqual(userinfo, USERINFO_CLAIMS)
})
