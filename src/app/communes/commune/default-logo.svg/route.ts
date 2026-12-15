import { readFile } from 'node:fs/promises'
import { NextResponse } from 'next/server'

import { getRootPath } from '@/utils/path'

export async function GET() {
  const logo = await readFile(`${getRootPath()}/public/commune/default-logo.svg`)

  return new NextResponse(logo, {
    headers: {
      'Content-Type': 'image/svg+xml',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  })
}
