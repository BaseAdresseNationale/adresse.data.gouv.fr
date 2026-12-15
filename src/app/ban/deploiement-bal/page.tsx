import { getEPCI } from '@/lib/api-geo'
import departements from '@/data/departement-center.json'
import { getStats } from '@/lib/api-ban'
import DeploiementBALDashboard from '../../../components/DeploiementBAL/DeploiementBALDashboard'
import Section from '@/components/Section'
import { mapToSearchResult } from '@/lib/deploiement-search'
import { DeploiementBALSearchResult } from '@/hooks/useStatsDeploiement'
import { Departement } from '@/types/api-geo.types'
import pageTitle from '@/utils/pageTitle'
import Breadcrumb from '@/layouts/Breadcrumb'

export const metadata = pageTitle('Déploiement')

export default async function DeploiementBALPage(props: { searchParams: Promise<Record<string, string>> }) {
  const searchParams = await props.searchParams
  const stats = await getStats()
  const departementsWithCenter = Object.values(departements).map(({ properties, geometry }) => {
    return {
      ...properties,
      type: 'Département',
      centre: geometry,
    }
  }) as (Departement & { centre: { type: string, coordinates: number[] } })[]

  let initialFilter: DeploiementBALSearchResult | null = null
  if (searchParams.departement) {
    const codeDepartement = searchParams.departement
    const dpt = departementsWithCenter.find(({ code }) => code === codeDepartement)
    initialFilter = mapToSearchResult([dpt], 'Département')[0]
  }
  else if (searchParams.epci) {
    const codeEPCI = searchParams.epci
    const epci = await getEPCI(codeEPCI as string, ['centre', 'contour'])
    initialFilter = mapToSearchResult([epci], 'EPCI')[0]
  }

  return (
    <>
      <Breadcrumb currentPageLabel="État du déploiement" segments={[]} />
      <Section pageTitle="État du déploiement">
        <DeploiementBALDashboard departements={departementsWithCenter} initialStats={stats} initialFilter={initialFilter} />
      </Section>
    </>
  )
}
