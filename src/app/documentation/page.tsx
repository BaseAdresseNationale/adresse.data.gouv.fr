import Breadcrumb from '@/layouts/Breadcrumb'
import SectionLandingPage from '@/components/SectionLandingPage'
import pageTitle from '@/utils/pageTitle'
import { env } from '@/utils/env'

export const metadata = pageTitle('Documentation')

export default function DocumentationPage() {
  return (
    <>
      <Breadcrumb currentPageLabel="La documentation" segments={[]} />
      <SectionLandingPage
        title="La documentation"
        description="Retrouvez la documentation technique de la Base Adresse Nationale."
        links={[
          {
            title: 'Documentation technique BAN',
            description: 'Consulter les ressources et la documentation technique de la BAN.',
            href: '/documentation/ressources-et-documentations',
          },
          {
            title: 'Documentation adressage',
            description: 'Consulter la documentation dédiée à l’adressage.',
            href: env('NEXT_PUBLIC_DOC_ADRESSE_URL') || 'https://doc.adresse.data.gouv.fr/',
            target: '_blank',
          },
        ]}
      />
    </>
  )
}
