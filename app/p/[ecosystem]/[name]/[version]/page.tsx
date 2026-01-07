import { PackageHeader } from '@/app/p/[ecosystem]/[name]/[version]/components/package-header'
import { MetricCards } from '@/app/p/[ecosystem]/[name]/[version]/components/metric-cards'
import { ContentTabs } from '@/app/p/[ecosystem]/[name]/[version]/components/content-tabs'
import { getPackageData } from '@/app/p/[ecosystem]/[name]/[version]/mock-data'

interface PageProps {
  params: {
    ecosystem: string
    name: string
    version: string
  }
}

export default async function PackagePage({ params }: PageProps) {
  const { ecosystem, name, version } = params
  const packageData = await getPackageData(ecosystem, name, version)

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="space-y-6">
          <PackageHeader data={packageData} />
          <MetricCards data={packageData} />
          <ContentTabs data={packageData} />
        </div>
      </div>
    </div>
  )
}