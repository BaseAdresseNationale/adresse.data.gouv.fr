import Breadcrumb from '@/layouts/Breadcrumb'
import SectionLandingPage from '@/components/SectionLandingPage'
import pageTitle from '@/utils/pageTitle'

export const metadata = pageTitle('Actualité')

export default function ActualitePage() {
  return (
    <>
      <Breadcrumb currentPageLabel="Actualité" segments={[]} />
      <SectionLandingPage
        title="Actualité"
        description="Retrouvez les événements, les articles, les newsletters et les évolutions de la Base Adresse Nationale."
        links={[
          {
            title: 'Les événements',
            description: 'Consulter les événements passés et à venir.',
            href: '/actualite/evenements',
          },
          {
            title: 'Le blog et les témoignages',
            description: 'Lire les actualités et les retours d’expérience autour de l’adresse.',
            href: '/actualite/blog',
          },
          {
            title: 'L’Info-lettre',
            description: 'Consulter les dernières éditions de notre info-lettre.',
            href: '/actualite/newsletters',
          },
          {
            title: 'Les évolutions',
            description: 'Découvrir les évolutions du service et de ses données.',
            href: '/actualite/evolutions',
          },
        ]}
      />
    </>
  )
}
