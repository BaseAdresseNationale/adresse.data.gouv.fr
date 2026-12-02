import assert from 'node:assert/strict'
import test from 'node:test'
import nextServer from 'next/server.js'
import { loadTsModule } from '../../../test-utils/load-ts-module.mjs'
import {
  SITE,
  SITE_JSON_HEADERS,
  envModule,
  loadBanSessionModule,
  loadIdentityModule,
  loadRequestGuardModule,
  sealAgent,
} from '../../../test-utils/auth-modules.mjs'

const API = 'https://api-ban.example'
const SESSION_ID = 'S'.repeat(43)
const DISTRICT_ID = '0a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d'
const COMMUNE_SIREN = '216006270'
const env = envModule({ NEXT_PUBLIC_API_BAN_URL: API, NEXT_PUBLIC_API_GEO_URL: 'https://geo.example', BAN_API_TOKEN: 'ban-token' })
const sealed = await sealAgent({ sessionId: SESSION_ID, identity: { sub: 'agent-sub', siret: `${COMMUNE_SIREN}00019` } })

function loadRoute({ cookieValue } = {}) {
  const calls = []
  const fetch = async (url, init = {}) => {
    calls.push({ url: String(url), method: init.method, headers: { ...init.headers }, body: JSON.parse(init.body) })
    return Response.json({ response: { config: {} } })
  }
  const route = loadTsModule({
    url: new URL('./route.ts', import.meta.url),
    imports: {
      'next/server': nextServer,
      '@/utils/env': env,
      '@/types/api-ban.types': { CertificateTypeEnum: { DISTRICT: 'DISTRICT', ALL: 'ALL', DISABLED: 'DISABLED' } },
      '@/lib/district-ownership': {
        getSirenFromIdentity: identity => identity?.siret?.slice(0, 9) ?? null,
        getCachedCommuneSirenForDistrict: () => COMMUNE_SIREN,
        resolveCommuneSirenForDistrictId: async () => assert.fail('commune déjà en cache'),
      },
      '@/lib/certificate-issuer-config': {
        sanitizeCertificateIssuerDetails: text => text,
        sanitizeCertificateAttestationText: text => text,
        getCertificateAttestationPlaceholderError: () => null,
      },
      '@/lib/identity': loadIdentityModule({ env, cookieValue }),
      '@/lib/ban-session': loadBanSessionModule({ env, fetch }),
      '@/lib/request-guard': loadRequestGuardModule({ nextServer }),
    },
    globals: { fetch, console: { error() {} } },
  })
  return { route, calls }
}

const enable = ({ route, body }) => route.POST(new nextServer.NextRequest(
  `${SITE}/api/addressing-certification-enable`,
  { method: 'POST', headers: SITE_JSON_HEADERS, body: JSON.stringify(body) },
))

test('without a session cookie the certification answers 401 and calls nothing', async () => {
  const { route, calls } = loadRoute()
  assert.equal((await enable({ route, body: { districtID: DISTRICT_ID, config: {} } })).status, 401)
  assert.deepEqual(calls, [])
})

test('the API receives the session header, the district and the config, never a siren or a claim', async () => {
  const { route, calls } = loadRoute({ cookieValue: sealed })
  const body = { districtID: DISTRICT_ID, config: { certificate: 'DISABLED' }, siren: '000000000', sub: 'autre-agent' }
  assert.equal((await enable({ route, body })).status, 200)

  assert.deepEqual(calls, [{
    url: `${API}/api/district/addressing-certification/enable`,
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', 'Authorization': 'Token ban-token', 'X-Ban-Session': SESSION_ID },
    body: { districtID: DISTRICT_ID, config: { certificate: 'DISABLED' } },
  }])
})
