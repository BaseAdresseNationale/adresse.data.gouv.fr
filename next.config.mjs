/** @type {import('next').NextConfig} */

import fs from 'node:fs'
import NextBundleAnalyzer from '@next/bundle-analyzer'
import dotenv from 'dotenv'

const getNextEnv = envVars =>
  Object.fromEntries(
    Object.entries(envVars).filter(([key]) => key.startsWith('NEXT_PUBLIC'))
  )

const defaultEnvVarFile = '.env.default'
const defaultEnvVarRaw = dotenv.parse(fs.readFileSync(defaultEnvVarFile))
const defaultEnvVar = getNextEnv(defaultEnvVarRaw)
const envVar = getNextEnv(process.env)

const URL_CARTOGRAPHY_BAN = '/carte-base-adresse-nationale'
const NEXT_PUBLIC_GHOST_URL_IMAGES_SOURCES
  = process.env.NEXT_PUBLIC_GHOST_URL_IMAGES_SOURCES
const NEXT_PUBLIC_DOC_ADRESSE_URL = process.env.NEXT_PUBLIC_DOC_ADRESSE_URL
const NEXT_PUBLIC_ANNUAIRE_COLLECTIVITES_S3 = process.env.NEXT_PUBLIC_ANNUAIRE_COLLECTIVITES_S3
const NEXT_PUBLIC_BAL_BLASONS_BUCKET_S3 = process.env.NEXT_PUBLIC_BAL_BLASONS_BUCKET_S3

const imagesDomains = [
  's3.fr-par.scw.cloud',
  'static.data.gouv.fr',
  NEXT_PUBLIC_ANNUAIRE_COLLECTIVITES_S3 || 'annuaire-des-collectivites-production-storage.s3.fr-par.scw.cloud',
  NEXT_PUBLIC_BAL_BLASONS_BUCKET_S3 || 'base-adresse-locale-prod-blasons-communes.s3.fr-par.scw.cloud',
]
if (NEXT_PUBLIC_GHOST_URL_IMAGES_SOURCES) {
  imagesDomains.push(
    ...NEXT_PUBLIC_GHOST_URL_IMAGES_SOURCES.split(',').map(item =>
      item.trim()
    )
  )
}

const withBundleAnalyzer = NextBundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
})

const redirects = async () => [
  {
    source: '/la-ban',
    destination: '/ban',
    permanent: true,
  },
  {
    source: '/la-ban/:path*',
    destination: '/ban/:path*',
    permanent: true,
  },
  {
    source: '/les-communes',
    destination: '/communes',
    permanent: true,
  },
  {
    source: '/les-communes/:path*',
    destination: '/communes/:path*',
    permanent: true,
  },
  {
    source: '/decouvrir-la-BAN',
    destination: '/ban/decouvrir-la-BAN',
    permanent: true,
  },
  {
    source: '/contenu-de-la-ban',
    destination: '/ban/contenu-de-la-ban',
    permanent: true,
  },
  {
    source: '/deploiement-bal',
    destination: '/ban/deploiement-bal',
    permanent: true,
  },
  {
    source: '/stats',
    destination: '/ban/stats',
    permanent: true,
  },
  {
    source: '/programme-bal',
    destination: '/communes/programme-bal',
    permanent: true,
  },
  {
    source: '/commune',
    destination: '/communes/commune',
    permanent: true,
  },
  {
    source: '/commune/default-logo.svg',
    destination: '/communes/commune/default-logo.svg',
    permanent: true,
  },
  {
    source: '/commune/:codeCommune',
    destination: '/communes/commune/:codeCommune',
    permanent: true,
  },
  {
    source: '/formation-en-ligne',
    destination: '/communes/formation-en-ligne',
    permanent: true,
  },
  {
    source: '/evenements',
    destination: '/actualite/evenements',
    permanent: true,
  },
  {
    source: '/blog',
    destination: '/actualite/blog',
    permanent: true,
  },
  {
    source: '/blog/:path',
    destination: '/actualite/blog/:path',
    permanent: true,
  },
  {
    source: '/newsletters',
    destination: '/actualite/newsletters',
    permanent: true,
  },
  {
    source: '/evolutions',
    destination: '/actualite/evolutions',
    permanent: true,
  },
  {
    source: '/ressources',
    destination: '/documentation/ressources-et-documentations',
    permanent: true,
  },
  {
    source: '/ressources-et-documentations',
    destination: '/documentation/ressources-et-documentations',
    permanent: true,
  },
  {
    source: '/guides',
    destination: '/documentation-bal',
    permanent: true,
  },
  {
    source: '/documentation-bal',
    destination: `${NEXT_PUBLIC_DOC_ADRESSE_URL}`,
    permanent: true,
  },
  {
    source: '/gerer-mes-adresses',
    destination: '/communes/programme-bal',
    permanent: true,
  },
  {
    source: '/bases-locales',
    destination: '/communes/programme-bal',
    permanent: true,
  },
  {
    source: '/bases-locales/charte',
    destination: '/communaute/charte-base-adresse-locale',
    permanent: true,
  },
  {
    source: '/bases-locales/charte/communes',
    destination: '/communaute/communes-partenaires',
    permanent: true,
  },
  {
    source: '/bases-locales/charte/companies',
    destination: '/communaute/annuaire-des-prestataires',
    permanent: true,
  },
  {
    source: '/bases-locales/charte/organismes',
    destination: '/communaute/organismes-partenaires',
    permanent: true,
  },
  {
    source: '/communaute/societes-partenaires',
    destination: '/communaute/annuaire-des-prestataires',
    permanent: true,
  },
  {
    source: '/fantoir',
    destination: '/outils/fantoir',
    permanent: true,
  },
  {
    source: '/fantoir/departement/:departement',
    destination: '/outils/fantoir/:departement',
    permanent: true,
  },
  {
    source: '/fantoir/departement/:departement/commune/:codeCommune',
    destination: '/outils/fantoir/:departement/:codeCommune',
    permanent: true,
  },
  {
    source: '/bases-locales/validateur',
    destination: '/outils/validateur-bal',
    permanent: true,
  },
  {
    source: '/validateur',
    destination: '/outils/validateur-bal',
    permanent: true,
  },
  {
    source: '/bases-locales/publication',
    destination: '/outils/formulaire-de-publication',
    permanent: true,
  },
  {
    source: '/bases-locales/validator-documentation',
    destination: '/outils/formulaire-de-publication',
    permanent: true,
  },
  {
    source: '/bases-locales/temoignages',
    destination: '/actualite/blog',
    permanent: true,
  },
  {
    source: '/bases-locales/temoignages/:path',
    destination: '/actualite/blog/:path',
    permanent: true,
  },
  {
    source: '/base-adresse-nationale/:path',
    destination: `${URL_CARTOGRAPHY_BAN}?id=:path`,
    permanent: true,
  },
  {
    source: '/base-adresse-nationale',
    destination: `${URL_CARTOGRAPHY_BAN}`,
    permanent: true,
  },
  {
    source: '/map',
    destination: `${URL_CARTOGRAPHY_BAN}`,
    permanent: true,
  },
  {
    source: '/csv',
    destination: '/outils/csv',
    permanent: true,
  },
  {
    source: '/donnees-nationales',
    destination: '/outils/telechargements',
    permanent: true,
  },
  {
    source: '/download',
    destination: '/outils/telechargements',
    permanent: true,
  },
  {
    source: '/api-doc',
    destination: '/outils',
    permanent: true,
  },
  {
    source: '/api-doc/adresse',
    destination: '/outils/api-doc/adresse',
    permanent: true,
  },
  {
    source: '/api',
    destination: '/outils',
    permanent: true,
  },
  {
    source: '/donnees-nationales/utilisateurs',
    destination: '/communaute/usages',
    permanent: true,
  },
  {
    source: '/donnees-nationales/usages',
    destination: '/communaute/usages',
    permanent: true,
  },
  {
    source: '/donnees-nationales/base-usages',
    destination: '/communaute/usages',
    permanent: true,
  },
  {
    source: '/contribuer',
    destination: '/nous-contacter',
    permanent: true,
  },
  {
    source: '/contrib',
    destination: '/nous-contacter',
    permanent: true,
  },
  {
    source: '/contact',
    destination: '/nous-contacter',
    permanent: true,
  },
  {
    source: '/indicateurs',
    destination: '/ban/stats',
    permanent: true,
  },
  {
    source: '/data/ban/adresses-odbl/:path*',
    destination: '/data/ban/adresses/:path*',
    permanent: true,
  },
]

const nextConfig = withBundleAnalyzer({
  deploymentId: process.env.GIT_SHA,
  env: {
    ...defaultEnvVar,
    ...envVar,
  },
  redirects,
  images: {
    remotePatterns: imagesDomains.map(domain => ({
      protocol: 'https',
      hostname: domain,
      port: '',
      pathname: '/**',
    })),
  },
  compiler: {
    styledComponents: true,
  },
  experimental: {
    serverActions: {
      bodySizeLimit: '3mb',
    },
  },
  transpilePackages: [
    '@codegouvfr/react-dsfr', // Require for the "pages-router" of nextJS
  ],
  output: 'standalone',
})

export default nextConfig
