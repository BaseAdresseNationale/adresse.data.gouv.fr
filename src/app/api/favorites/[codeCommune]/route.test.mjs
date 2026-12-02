import assert from 'node:assert/strict'
import test from 'node:test'
import nextServer from 'next/server.js'
import { loadTsModule } from '../../../../test-utils/load-ts-module.mjs'
import {
  SITE,
  SITE_JSON_HEADERS,
  envModule,
  loadBanSessionModule,
  loadIdentityModule,
  loadRequestGuardModule,
  sealAgent,
} from '../../../../test-utils/auth-modules.mjs'

const API = 'https://api-ban.example'
const SESSION_ID = 'S'.repeat(43)
const DISTRICT_ID = '0a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d'
const env = envModule({ NEXT_PUBLIC_API_BAN_URL: API, BAN_API_TOKEN: 'ban-token' })
const sealed = await sealAgent({ sessionId: SESSION_ID })

function loadRoute({ cookieValue } = {}) {
  const calls = []
  const fetch = async (url, init = {}) => {
    calls.push({ url: String(url), method: init.method, headers: { ...init.headers }, body: JSON.parse(init.body) })
    return Response.json({ response: { favorites: [] } })
  }
  const route = loadTsModule({
    url: new URL('./route.ts', import.meta.url),
    imports: {
      'next/server': nextServer,
      '@/utils/env': env,
      '@/lib/identity': loadIdentityModule({ env, cookieValue }),
      '@/lib/ban-session': loadBanSessionModule({ env, fetch }),
      '@/lib/request-guard': loadRequestGuardModule({ nextServer }),
    },
    globals: { fetch, console: { error() {} } },
  })
  return { route, calls }
}

const remove = route => route.DELETE(
  new nextServer.NextRequest(`${SITE}/api/favorites/${DISTRICT_ID}`, { method: 'DELETE', headers: SITE_JSON_HEADERS }),
  { params: Promise.resolve({ codeCommune: DISTRICT_ID }) },
)

test('without a session cookie removing a favorite answers 401 and calls nothing', async () => {
  const { route, calls } = loadRoute()
  assert.equal((await remove(route)).status, 401)
  assert.deepEqual(calls, [])
})

test('removing a favorite sends the session header and only the district', async () => {
  const { route, calls } = loadRoute({ cookieValue: sealed })
  assert.equal((await remove(route)).status, 200)

  assert.deepEqual(calls, [{
    url: `${API}/api/user-preferences/favorites/delete`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': 'Token ban-token', 'X-Ban-Session': SESSION_ID },
    body: { districtID: DISTRICT_ID },
  }])
})
