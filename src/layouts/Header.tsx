'use client'

import { useMemo } from 'react'
import { usePathname } from 'next/navigation'
import { env } from '@/utils/env'
import { Header as HeaderDSFR } from '@codegouvfr/react-dsfr/Header'
import { MainNavigationProps } from '@codegouvfr/react-dsfr/MainNavigation'
import { Tooltip } from '@codegouvfr/react-dsfr/Tooltip'

import Notices from '@/components/Notices'
import UserMenuPortal from '@/components/UserMenuPortal/UserMenuPortal'
import { useMainLayout } from './MainLayout'
import { useAuth } from '@/hooks/useAuth'

import {
  HeaderWrapper,
  CornerRibbons,
} from './Header.styles'
import Badge from '@codegouvfr/react-dsfr/Badge'
import type { RegisteredLinkProps } from '@codegouvfr/react-dsfr/link'

const URL_CARTOGRAPHY_BAN = env('NEXT_PUBLIC_URL_CARTOGRAPHY_BAN')
const DOC_ADRESSE_URL = env('NEXT_PUBLIC_DOC_ADRESSE_URL')

const markAsActive = (
  navigation: MainNavigationProps.Item[],
  route: string
): MainNavigationProps.Item[] => {
  return navigation.map((navEntry) => {
    const menuLinks = navEntry?.menuLinks
      ? markAsActive(navEntry.menuLinks, route)
      : undefined
    const menuLinksActive = menuLinks?.some(
      ({ isActive }: MainNavigationProps.Item) => isActive === true
    )
    return {
      ...navEntry,
      isActive: menuLinksActive ?? route === navEntry?.linkProps?.href,
      menuLinks,
    }
  }) as MainNavigationProps.Item[]
}

export const navEntries: MainNavigationProps.Item[] = [
  {
    text: 'Accueil',
    linkProps: {
      href: '/',
      target: '_self',
    },
  },
  {
    text: 'La BAN',
    menuLinks: [
      {
        text: 'Présentation de la BAN',
        linkProps: { href: '/ban' },
      },
      {
        text: 'Découvrir la Base Adresse Nationale',
        linkProps: { href: '/ban/decouvrir-la-BAN' },
      },
      { text: 'Contenu de la BAN', linkProps: { href: '/ban/contenu-de-la-ban' } },
      { text: 'État du déploiement', linkProps: { href: '/ban/deploiement-bal' } },
      { text: 'Statistiques', linkProps: { href: '/ban/stats' } },
    ],
  },
  {
    text: 'Les communes',
    menuLinks: [
      {
        text: 'Présentation des communes',
        linkProps: { href: '/communes' },
      },
      {
        text: 'Découvrir le programme Base Adresse Locale',
        linkProps: { href: '/communes/programme-bal' },
      },
      {
        text: 'Consulter la page d’une commune',
        linkProps: { href: '/communes/commune' },
      },
      { text: 'Webinaires et tutoriels', linkProps: { href: '/communes/formation-en-ligne' } },
      {
        text: 'Documentation adressage',
        linkProps: { href: `${DOC_ADRESSE_URL}`, target: '_blank' },
      },
      {
        text: 'Application Mes adresses',
        linkProps: {
          href: 'https://mes-adresses.data.gouv.fr/',
          target: '_blank',
        },
      },
    ],
  },
  {
    text: 'La documentation',
    menuLinks: [
      {
        text: 'Présentation de la documentation',
        linkProps: { href: '/documentation' },
      },
      {
        text: 'Documentation technique BAN',
        linkProps: { href: '/documentation/ressources-et-documentations' },
      },
      {
        text: 'Documentation adressage',
        linkProps: { href: `${DOC_ADRESSE_URL}`, target: '_blank' },
      },
    ],
  },
  {
    text: 'Les outils',
    menuLinks: [
      {
        text: 'Tous les outils et APIs',
        linkProps: { href: '/outils' },
      },
      {
        text: 'Carte de la Base adresse nationale (Explorateur)',
        linkProps: { href: `${URL_CARTOGRAPHY_BAN}` },
      },
      { text: 'Certificat d’adressage', linkProps: { href: '/outils/certificat-adressage' } },
      // { text: 'Signalement', linkProps: { href: '#' } },
      {
        text: 'Télécharger les données',
        linkProps: { href: '/outils/telechargements' },
      },
      { text: 'Service géocodage de la Géoplateforme', linkProps: { href: '/outils/api-doc/adresse' } },
      { text: 'Géocodeur CSV', linkProps: { href: '/outils/csv' } },
      { text: 'Validateur BAL', linkProps: { href: '/outils/validateur-bal' } },
      { text:
        (
          <>
            Mise en forme BAL{' '}
            <Badge noIcon severity="info">BETA</Badge>
          </>
        ), linkProps: { href: '/outils/mise-en-forme' } },
      { text: 'Formulaire de publication', linkProps: { href: '/outils/formulaire-de-publication' } },
      { text: (
        <>
          Notifications BAN{' '}
          <Badge noIcon severity="info">BETA</Badge>
        </>
      ), linkProps: { href: '/outils/notifications-ban' },
      },
      {
        text: 'Supervision BAN/BAL',
        linkProps: {
          href: 'https://status.adresse.data.gouv.fr/',
          target: '_blank',
        },
      },
    ],
  },
  {
    text: 'Actualité',
    menuLinks: [
      {
        text: 'Présentation de l’actualité',
        linkProps: { href: '/actualite' },
      },
      { text: 'Les événements', linkProps: { href: '/actualite/evenements' } },
      {
        text: 'Le blog et les témoignages',
        linkProps: { href: '/actualite/blog' },
      },
      { text: 'L’Info-lettre', linkProps: { href: '/actualite/newsletters' } },
      { text: 'Les évolutions', linkProps: { href: '/actualite/evolutions' } },
    ],
  },
  {
    text: 'La communauté',
    menuLinks: [
      {
        text: 'Présentation de la communauté',
        linkProps: { href: '/communaute' },
      },
      { text: 'Charte de la Base adresse locale', linkProps: { href: '/communaute/charte-base-adresse-locale' } },
      {
        text: 'Organismes partenaires',
        linkProps: { href: '/communaute/organismes-partenaires' },
      },
      { text: 'Communes partenaires', linkProps: { href: '/communaute/communes-partenaires' } },
      {
        text: 'Annuaire des prestataires',
        linkProps: { href: '/communaute/annuaire-des-prestataires' },
      },
      { text: 'Nos usagers', linkProps: { href: '/communaute/usages' } },
      { text: 'Contacter la communauté', linkProps: { href: '/communaute/contacter-la-communaute' } },
    ],
  },
]

export type BreadcrumbEntry = {
  text: React.ReactNode
  linkProps?: RegisteredLinkProps
  menuLinks?: BreadcrumbEntry[]
}

export const breadcrumbEntries: BreadcrumbEntry[] = [
  {
    text: 'Accueil',
    linkProps: { href: '/' },
  },
  {
    text: 'La BAN',
    linkProps: { href: '/ban' },
    menuLinks: navEntries[1].menuLinks as BreadcrumbEntry[],
  },
  {
    text: 'Les communes',
    linkProps: { href: '/communes' },
    menuLinks: navEntries[2].menuLinks as BreadcrumbEntry[],
  },
  {
    text: 'La documentation',
    linkProps: { href: '/documentation' },
    menuLinks: navEntries[3].menuLinks as BreadcrumbEntry[],
  },
  {
    text: 'Les outils',
    linkProps: { href: '/outils' },
    menuLinks: navEntries[4].menuLinks as BreadcrumbEntry[],
  },
  {
    text: 'Actualité',
    linkProps: { href: '/actualite' },
    menuLinks: navEntries[5].menuLinks as BreadcrumbEntry[],
  },
  {
    text: 'La communauté',
    linkProps: { href: '/communaute' },
    menuLinks: navEntries[6].menuLinks as BreadcrumbEntry[],
  },
]

interface Notices {
  data: {
    text: React.ReactNode
    link?: {
      href: string
      target?: string
    }
    style: string
  }[]
  duration: number
}

interface HeaderProps {
  notices?: Notices
  isBeta?: boolean
}

export default function Header(
  {
    notices = {
      data: [],
      duration: 4000,
    },
    isBeta, // TODO : Use env variable
  }: HeaderProps
) {
  const { typeLayout } = useMainLayout()
  const pathname = usePathname()
  const { authenticated, userInfo, loading } = useAuth()

  const selectedNavigationLinks = useMemo(
    () => markAsActive(navEntries as MainNavigationProps.Item[], pathname || ''),
    [pathname]
  )

  const size = useMemo(() => (typeLayout === 'default' ? 'default' : 'small'), [typeLayout])
  const quickAccessItems = useMemo(() => {
    const baseItems = [
      {
        iconId: 'fr-icon-road-map-fill' as const,
        linkProps: {
          href: '/carte-base-adresse-nationale',
        },
        text: "La Carte",
      },
      {
        iconId: 'ri-quill-pen-fill' as const,
        linkProps: {
          href: '/actualite/blog',
        },
        text: "Le Blog",
      },
    ]

    if (authenticated && userInfo) {
      return baseItems
    }
    else {
      // Si non connecté OU en chargement : Carte + Blog + Se connecter (max 3)
      return [
        ...baseItems,
        {
          iconId: 'fr-icon-account-circle-fill' as const,
          linkProps: {
            href: '/admin',
          },
          text: "Se connecter",
        },
      ]
    }
  }, [authenticated, userInfo])

  return (
    <HeaderWrapper $size={size} $withNotice={notices && notices.data.length > 0}>
      <div className="header-spacer" />
      {isBeta && <CornerRibbons>Version βετα</CornerRibbons>}
      <HeaderDSFR
        id="fr-header-header-with-quick-access-items-nav-items-and-search-engine"
        className="dsfr-header"
        brandTop={(
          <>
            RÉPUBLIQUE
            <br />
            FRANÇAISE
          </>
        )}
        serviceTitle={(
          <>
            adresse.
            <b>data.gouv</b>
            <i>.fr</i>
          </>
        )}
        serviceTagline="Le site national de l’adresse"
        homeLinkProps={{
          href: '/',
          title:
          'Accueil - Base Adresse Nationale (Gouvernement Français)',
        }}
        operatorLogo={{
          alt: 'Logo de la Base Adresse Nationale (BAN)',
          imgUrl: '/logo-ban-site.svg',
          orientation: 'vertical',
        }}
        quickAccessItems={quickAccessItems}
        navigation={selectedNavigationLinks as MainNavigationProps.Item[]}
      />
      {authenticated && userInfo && (
        <UserMenuPortal
          displayName={
            (userInfo.given_name && userInfo.usual_name
              ? `${userInfo.given_name} ${userInfo.usual_name}`
              : userInfo.email?.split('@')[0])
          }
          userEmail={userInfo.email}
          organization={userInfo.organization?.name || (userInfo.siret ? `SIRET : ${userInfo.siret}` : undefined)}
          accountUrl="/admin#mon_compte"
          logoutReturnUrl={pathname || '/'}
        />
      )}
      {notices && notices.data.length > 0 && <Notices className="dsfr-notice" {...notices} />}
    </HeaderWrapper>
  )
}
