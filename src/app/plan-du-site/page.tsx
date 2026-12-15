import Link from 'next/link'

import Breadcrumb from '@/layouts/Breadcrumb'
import Section from '@/components/Section'
import pageTitle from '@/utils/pageTitle'

export const metadata = pageTitle('Plan du site')

type SiteMapEntry = {
  title: string
  href?: string
  target?: '_blank'
  children?: SiteMapEntry[]
}

const siteMap: SiteMapEntry = {
  title: 'Accueil',
  href: '/',
  children: [
    {
      title: 'La BAN',
      href: '/ban',
      children: [
        { title: 'Découvrir la Base Adresse Nationale', href: '/ban/decouvrir-la-BAN' },
        { title: 'Contenu de la BAN', href: '/ban/contenu-de-la-ban' },
        { title: 'État du déploiement', href: '/ban/deploiement-bal' },
        { title: 'Statistiques', href: '/ban/stats' },
      ],
    },
    {
      title: 'Les communes',
      href: '/communes',
      children: [
        { title: 'Le programme Base Adresse Locale', href: '/communes/programme-bal' },
        { title: 'Consulter la page d’une commune', href: '/communes/commune' },
        { title: 'Webinaires et tutoriels', href: '/communes/formation-en-ligne' },
        {
          title: 'Documentation adressage',
          href: process.env.NEXT_PUBLIC_DOC_ADRESSE_URL || 'https://doc.adresse.data.gouv.fr/',
          target: '_blank',
        },
        {
          title: 'Application Mes adresses',
          href: 'https://mes-adresses.data.gouv.fr/',
          target: '_blank',
        },
      ],
    },
    {
      title: 'La documentation',
      href: '/documentation',
      children: [
        {
          title: 'Documentation technique BAN',
          href: '/documentation/ressources-et-documentations',
        },
        {
          title: 'Documentation adressage',
          href: process.env.NEXT_PUBLIC_DOC_ADRESSE_URL || 'https://doc.adresse.data.gouv.fr/',
          target: '_blank',
        },
      ],
    },
    {
      title: 'Les outils',
      href: '/outils',
      children: [
        { title: 'Certificat d’adressage', href: '/outils/certificat-adressage' },
        { title: 'Télécharger les données', href: '/outils/telechargements' },
        { title: 'Format CSV', href: '/outils/telechargements/format-csv' },
        { title: 'Service géocodage de la Géoplateforme', href: '/outils/api-doc/adresse' },
        { title: 'Géocodeur CSV', href: '/outils/csv' },
        { title: 'Validateur BAL', href: '/outils/validateur-bal' },
        { title: 'Mise en forme BAL', href: '/outils/mise-en-forme' },
        { title: 'Formulaire de publication', href: '/outils/formulaire-de-publication' },
        { title: 'Notifications BAN', href: '/outils/notifications-ban' },
        { title: 'Fantoir', href: '/outils/fantoir' },
        {
          title: 'Supervision BAN/BAL',
          href: 'https://status.adresse.data.gouv.fr/',
          target: '_blank',
        },
      ],
    },
    {
      title: 'Actualité',
      href: '/actualite',
      children: [
        { title: 'Les événements', href: '/actualite/evenements' },
        { title: 'Le blog et les témoignages', href: '/actualite/blog' },
        { title: 'L’Info-lettre', href: '/actualite/newsletters' },
        { title: 'Les évolutions', href: '/actualite/evolutions' },
      ],
    },
    {
      title: 'La communauté',
      href: '/communaute',
      children: [
        { title: 'Charte de la Base Adresse Locale', href: '/communaute/charte-base-adresse-locale' },
        { title: 'Organismes partenaires', href: '/communaute/organismes-partenaires' },
        { title: 'Communes partenaires', href: '/communaute/communes-partenaires' },
        { title: 'Annuaire des prestataires', href: '/communaute/annuaire-des-prestataires' },
        { title: 'Nos usagers', href: '/communaute/usages' },
        { title: 'Contacter la communauté', href: '/communaute/contacter-la-communaute' },
      ],
    },
    { title: 'Carte de la Base Adresse Nationale', href: '/carte-base-adresse-nationale' },
    { title: 'Nous contacter', href: '/nous-contacter' },
    { title: 'Accessibilité', href: '/accessibilite' },
    { title: 'Mentions légales', href: '/mentions-legales' },
    { title: 'Conditions générales d’utilisation', href: '/cgu' },
    { title: 'Données personnelles', href: '/donnees-personnelles' },
    { title: 'Plan du site', href: '/plan-du-site' },
  ],
}

function SiteMapList({ entry }: { entry: SiteMapEntry }) {
  return (
    <li>
      {entry.href
        ? <Link className="fr-link" href={entry.href} target={entry.target}>{entry.title}</Link>
        : <span>{entry.title}</span>}
      {entry.children && (
        <ul className="fr-links-group fr-mt-2w">
          {entry.children.map(child => (
            <SiteMapList key={child.href || child.title} entry={child} />
          ))}
        </ul>
      )}
    </li>
  )
}

export default function PlanDuSitePage() {
  return (
    <>
      <Breadcrumb currentPageLabel="Plan du site" segments={[]} />
      <Section pageTitle="Plan du site">
        <p className="fr-text--lead">
          Retrouvez l’ensemble des pages publiques du site, organisées selon leur arborescence.
        </p>
        <nav aria-label="Plan du site">
          <ul className="fr-links-group">
            <SiteMapList entry={siteMap} />
          </ul>
        </nav>
      </Section>
    </>
  )
}
