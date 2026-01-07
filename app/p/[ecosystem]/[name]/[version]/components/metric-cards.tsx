import { PackageData } from '../types'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { AlertCircle, Shield, FileText, Package } from 'lucide-react'

interface MetricCardsProps {
  data: PackageData
}

export function MetricCards({ data }: MetricCardsProps) {
  const { metrics } = data

  const cards = [
    {
      label: 'Version',
      value: metrics.version,
      icon: Package,
      color: 'text-slate-600'
    },
    {
      label: 'Vulnerabilities',
      value: metrics.vulnerabilities.toString(),
      icon: AlertCircle,
      color: metrics.vulnerabilities > 0 ? 'text-red-600' : 'text-green-600',
      badge: metrics.vulnerabilities > 0 ? 'Risk Detected' : 'Clean'
    },
    {
      label: 'OpenSSF Scorecard',
      value: metrics.openSSFScore,
      icon: Shield,
      color: 'text-green-600'
    },
    {
      label: 'License',
      value: metrics.license,
      icon: FileText,
      color: 'text-slate-600'
    },
    {
      label: 'Ecosystem',
      value: metrics.ecosystem,
      icon: Package,
      color: 'text-slate-600'
    }
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {cards.map((card, index) => (
        <Card key={index} className="p-5">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <p className="text-sm font-medium text-slate-600">{card.label}</p>
              <p className={`mt-2 text-2xl font-semibold ${card.color}`}>
                {card.value}
              </p>
              {card.badge && (
                <Badge 
                  variant={card.badge === 'Clean' ? 'outline' : 'destructive'}
                  className="mt-2 text-xs"
                >
                  {card.badge}
                </Badge>
              )}
            </div>
            <card.icon className={`h-5 w-5 ${card.color}`} />
          </div>
        </Card>
      ))}
    </div>
  )
}