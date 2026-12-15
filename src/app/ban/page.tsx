import Breadcrumb from '@/layouts/Breadcrumb'
import SectionLandingPage from '@/components/SectionLandingPage'
import pageTitle from '@/utils/pageTitle'

export const metadata = pageTitle('La BAN')

export default function LaBanPage() {
  return (
    <>
      <Breadcrumb currentPageLabel="La BAN" segments={[]} />
      <SectionLandingPage
        title="La Base Adresse Nationale"
        description="Découvrez la Base Adresse Nationale, son contenu, son déploiement et ses statistiques."
        links={[
          {
            title: 'Découvrir la Base Adresse Nationale',
            description: 'Comprendre les enjeux et les usages de la Base Adresse Nationale.',
            href: '/ban/decouvrir-la-BAN',
          },
          {
            title: 'Contenu de la BAN',
            description: 'Consulter les données et les informations contenues dans la BAN.',
            href: '/ban/contenu-de-la-ban',
          },
          {
            title: 'État du déploiement',
            description: 'Suivre le déploiement des Bases Adresse Locales sur le territoire.',
            href: '/ban/deploiement-bal',
          },
          {
            title: 'Statistiques',
            description: 'Explorer les statistiques d’utilisation de la BAN.',
            href: '/ban/stats',
          },
        ]}
      />
    </>
  )
}
