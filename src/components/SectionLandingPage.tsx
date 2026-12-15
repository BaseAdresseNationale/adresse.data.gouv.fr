import Button from '@codegouvfr/react-dsfr/Button'
import { Card } from '@codegouvfr/react-dsfr/Card'

import Section from '@/components/Section'

interface SectionLandingPageProps {
  title: string
  description: string
  links: {
    title: string
    description: string
    href: string
    target?: '_blank'
  }[]
}

export default function SectionLandingPage({
  title,
  description,
  links,
}: SectionLandingPageProps) {
  return (
    <Section pageTitle={title}>
      <p className="fr-text--lead">{description}</p>
      <div className="fr-grid-row fr-grid-row--gutters fr-mt-4w">
        {links.map(link => (
          <div className="fr-col-12 fr-col-md-6" key={link.href}>
            <Card
              title={link.title}
              titleAs="h2"
              desc={link.description}
              footer={(
                <Button
                  linkProps={{
                    href: link.href,
                    target: link.target,
                  }}
                  priority="secondary"
                  size="small"
                >
                  Découvrir
                </Button>
              )}
            />
          </div>
        ))}
      </div>
    </Section>
  )
}
