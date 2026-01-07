import { PackageData } from '../types'
import { Badge } from '@/components/ui/badge'

interface PackageHeaderProps {
  data: PackageData
}

export function PackageHeader({ data }: PackageHeaderProps) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white px-6 py-5 shadow-sm">
    
      <div className="flex items-start justify-between">
        
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-semibold text-slate-900">
              {data.name}@{data.version}
            </h1>
            <Badge variant="outline" className="font-mono text-xs">
              {data.ecosystem}
            </Badge>
          </div>
          <div className="mt-3 space-y-1.5 text-sm text-slate-600">
            <div className="flex items-center gap-2">
              <span className="font-medium text-slate-700">Analyzed:</span>
              <span>{data.analyzedAt}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-medium text-slate-700">Source:</span>
              <code className="rounded bg-slate-100 px-2 py-0.5 text-xs">
                {data.source}
              </code>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-medium text-slate-700">SHA256:</span>
              <code className="rounded bg-slate-100 px-2 py-0.5 text-xs font-mono">
                {data.sha256}
              </code>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}