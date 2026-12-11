import ErrorLayout from '@/app/error-layout'
import pageTitle from '@/utils/pageTitle'

export const metadata = pageTitle('Double authentification requise')

export default function MfaRequiredPage() {
  return (
    <ErrorLayout
      title="Double authentification requise"
      subTitle="Votre compte ProConnect doit utiliser la double authentification"
      imgSrc="/img/page_not_found.svg"
      imgAlt=""
    >
      <p>
        Pour se connecter au site, une double authentification est désormais obligatoire : en plus de votre mot de passe,
        un second facteur, par exemple un code reçu par mail ou généré par une application.
      </p>
      <p>
        Activez-la depuis votre compte ProConnect, puis reconnectez-vous.
      </p>
      {/* Classes `fr-link` à la main : le DSFR n'a pas de composant lien, son `Button` rend un `fr-btn`. */}
      <p>
        <a
          className="fr-link"
          href="https://identite.proconnect.gouv.fr/connection-and-account"
          target="_blank"
          rel="noopener noreferrer"
          title="Gérer mon compte ProConnect - nouvelle fenêtre"
        >
          Gérer mon compte ProConnect
        </a>
      </p>
      {/* Lien classique : `/api/login` est une route serveur qui redirige vers ProConnect. */}
      <p>
        <a className="fr-link fr-icon-arrow-right-line fr-link--icon-right" href="/api/login">
          Se reconnecter
        </a>
      </p>
    </ErrorLayout>
  )
}
