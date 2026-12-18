import Breadcrumb from '@/layouts/Breadcrumb'
import SectionLandingPage from '@/components/SectionLandingPage'
import pageTitle from '@/utils/pageTitle'

export const metadata = pageTitle('La communauté')

export default function CommunautePage() {
  return (
    <>
      <Breadcrumb currentPageLabel="La communauté" segments={[]} />
      <SectionLandingPage
        title="La communauté"
        description="Découvrez les acteurs engagés autour de l’adresse et les ressources de la communauté."
        links={[
          {
            title: 'Charte de la Base Adresse Locale',
            description: 'Découvrir la charte et ses acteurs engagés.',
            href: '/communaute/charte-base-adresse-locale',
          },
          {
            title: 'Organismes partenaires',
            description: 'Consulter la liste des organismes partenaires.',
            href: '/communaute/organismes-partenaires',
          },
          {
            title: 'Communes partenaires',
            description: 'Consulter la liste des communes partenaires.',
            href: '/communaute/communes-partenaires',
          },
          {
            title: 'Annuaire des prestataires',
            description: 'Trouver un prestataire pour accompagner votre commune.',
            href: '/communaute/annuaire-des-prestataires',
          },
          {
            title: 'Nos usagers',
            description: 'Découvrir les usages de la Base Adresse Nationale.',
            href: '/communaute/usages',
          },
          {
            title: 'Contacter la communauté',
            description: 'Trouver le bon interlocuteur pour votre question.',
            href: '/communaute/contacter-la-communaute',
          },
        ]}
      />
    </>
  )
}
