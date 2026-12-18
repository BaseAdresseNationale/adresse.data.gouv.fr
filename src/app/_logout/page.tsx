import SectionHero from '@/components/SectionHero'
import LogoutProConnectButtonCustom from '@/components/LogoutProConnectButtonCustom/LogoutProConnectButtonCustom'

export default async function LogoutPage() {
  return (
    <SectionHero
      pageTitle="Se déconnecter de ProConnect sur La Base Adresse Nationale"
      picture={{
        src: '/img/home_page_hero_ban.svg',
        alt: '',
        width: 400,
        height: 310,
      }}
    >
      <LogoutProConnectButtonCustom text="Se déconnecter de ProConnect" />
    </SectionHero>
  )
}
