'use client'

import { useEffect } from 'react'

export default function ProConnectRedirectClient() {
  useEffect(() => {
    const lastVisitedUrl = localStorage.getItem('previousUrl')

    if (typeof window === 'undefined') return
    const backFromProConnect = window.location.href.indexOf('code=') !== -1 && window.location.href.indexOf('state=') !== -1 && window.location.href.indexOf('iss=') !== -1

    // authenticated from ProConnect just after visited unit commune page, redirect to this unit page commune and clear lastVisitedUrl
    const isCommuneUrl = (url: string) =>
      url.includes('/commune/') || url.includes('/communes/commune/')

    if (backFromProConnect && lastVisitedUrl && window.location.href !== lastVisitedUrl && !isCommuneUrl(window.location.href) && isCommuneUrl(lastVisitedUrl)) {
      localStorage.setItem('previousUrl', '')
      window.location.href = lastVisitedUrl
    }
  }, [])

  return null
}
