import Link from 'next/link'
import { Card } from '@/components/ui/card'
import { Package, Search } from 'lucide-react'

export default function Home() {
  const examples = [
    { ecosystem: 'npm', name: 'nextjs', version: '15.5.4' },
    { ecosystem: 'go', name: 'example-package', version: '1.2.4' },
    { ecosystem: 'pypi', name: 'django', version: '4.2.0' },
  ]

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-5xl px-4 py-16">
        <div className="text-center">
          <div className="mb-4 inline-flex items-center justify-center rounded-full bg-slate-900 p-3">
            <Package className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-slate-900">
            Package Security Scanner
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            View security insights and vulnerability reports for open-source packages
          </p>
        </div>

        <div className="mt-12">
          <h2 className="mb-4 text-xl font-semibold text-slate-900">
            Example Packages
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {examples.map((pkg) => (
              <Link
                key={`${pkg.ecosystem}-${pkg.name}`}
                href={`/p/${pkg.ecosystem}/${pkg.name}/${pkg.version}`}
              >
                <Card className="p-6 transition-all hover:shadow-md">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-mono text-sm text-slate-600">
                        {pkg.ecosystem}
                      </p>
                      <p className="mt-1 font-semibold text-slate-900">
                        {pkg.name}
                      </p>
                      <p className="mt-1 text-sm text-slate-600">
                        v{pkg.version}
                      </p>
                    </div>
                    <Search className="h-5 w-5 text-slate-400" />
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}