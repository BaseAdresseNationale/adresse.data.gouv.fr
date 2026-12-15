import Breadcrumb from '@/layouts/Breadcrumb'
import SectionLandingPage from '@/components/SectionLandingPage'
import pageTitle from '@/utils/pageTitle'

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
        ]}
      />
    </>
  )
}
