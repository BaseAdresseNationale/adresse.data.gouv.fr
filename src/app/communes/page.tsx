import Breadcrumb from '@/layouts/Breadcrumb'
import SectionLandingPage from '@/components/SectionLandingPage'
import pageTitle from '@/utils/pageTitle'
import { env } from '@/utils/env'

export const metadata = pageTitle('Les communes')

export default function LesCommunesPage() {
  return (
    <>
      <Breadcrumb currentPageLabel="Les communes" segments={[]} />
      <SectionLandingPage
        title="Les communes"
        description="Accompagnez votre commune dans la création, la gestion et la publication de ses adresses."
        links={[
          {
            title: 'Le programme Base Adresse Locale',
            description: 'Découvrir le programme et les avantages d’une Base Adresse Locale.',
            href: '/communes/programme-bal',
          },
          {
            title: 'Consulter la page d’une commune',
            description: 'Rechercher une commune et consulter ses informations adressage.',
            href: '/communes/commune',
          },
          {
            title: 'Webinaires et tutoriels',
            description: 'Accéder aux formations en ligne pour gérer vos adresses.',
            href: '/communes/formation-en-ligne',
          },
          {
            title: 'Documentation adressage',
            description: 'Consulter la documentation dédiée à l’adressage.',
            href: env('NEXT_PUBLIC_DOC_ADRESSE_URL') || 'https://doc.adresse.data.gouv.fr/',
            target: '_blank',
          },
          {
            title: 'Application Mes adresses',
            description: 'Créer et gérer la Base Adresse Locale de votre commune.',
            href: 'https://mes-adresses.data.gouv.fr/',
            target: '_blank',
          },
        ]}
      />
    </>
  )
}
