'use client'

import React from 'react'
import { Alert } from '@codegouvfr/react-dsfr/Alert'

import ConnectionBox from './ConnectionBox'

function SignInBlock({ onConnect }: { onConnect?: (connectionStatus: boolean, data: Record<string, unknown>) => void }) {
  return (
    <div>
      <div className="fr-mb-4w" style={{ maxWidth: '45rem', marginInline: 'auto' }}>
        <Alert
          severity="info"
          small
          description={(
            <>
              Information : Afin de renforcer la sécurité du dispositif d&apos;authentification, l&apos;accès aux services BAN passe à la double authentification avec ProConnect à <strong>partir du 15 janvier 2027</strong>.
            </>
          )}
        />
      </div>
      <ConnectionBox
        teaser={(
          <>
            <p className="fr-text--sm fr-mb-1w">
              Vous êtes utilisateur de l&apos;adresse, mandataire de collectivité ou administrateur d&apos;une commune : connectez-vous pour accéder à votre espace personnel et gérer vos services.
            </p>
            <p className="fr-text--sm fr-mb-2w">
              <strong>Avis aux communes</strong> : attention, cet espace est dédié au paramétrage des options associées à votre BAL, il ne permet pas de créer ou gérer vos adresses, utilisez pour ce faire vos outils habituels.
            </p>
          </>
        )}
        onConnect={() => {
          // Rediriger vers l'API de connexion ProConnect
          window.location.href = '/api/login?return_to=/admin'
        }}
      />
    </div>
  )
}

export default SignInBlock
