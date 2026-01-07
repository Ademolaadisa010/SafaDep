import { PackageData } from '../types'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { CheckCircle2, AlertTriangle, Info } from 'lucide-react'

interface ContentTabsProps {
  data: PackageData
}

export function ContentTabs({ data }: ContentTabsProps) {
  const statusConfig = {
    clean: { icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-50', label: 'Clean' },
    'low-risk': { icon: Info, color: 'text-blue-600', bg: 'bg-blue-50', label: 'Low Risk' },
    'medium-risk': { icon: AlertTriangle, color: 'text-yellow-600', bg: 'bg-yellow-50', label: 'Medium Risk' },
    'high-risk': { icon: AlertTriangle, color: 'text-red-600', bg: 'bg-red-50', label: 'High Risk' }
  }

  const status = statusConfig[data.overview.status]
  const StatusIcon = status.icon

  const severityColors = {
    Low: 'bg-blue-100 text-blue-800',
    Medium: 'bg-yellow-100 text-yellow-800',
    High: 'bg-orange-100 text-orange-800',
    Critical: 'bg-red-100 text-red-800'
  }

  return (
    <Card className="p-6">
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="mb-6">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="summary">Summary</TabsTrigger>
          <TabsTrigger value="license">License</TabsTrigger>
          <TabsTrigger value="vulnerabilities">
            Vulnerabilities
            {data.vulnerabilities.length > 0 && (
              <Badge variant="destructive" className="ml-2 h-5 min-w-5 px-1.5">
                {data.vulnerabilities.length}
              </Badge>
            )}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="flex items-center gap-3">
            <div className={`rounded-full p-2 ${status.bg}`}>
              <StatusIcon className={`h-5 w-5 ${status.color}`} />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-900">
                Package Status: {status.label}
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                {data.overview.description}
              </p>
            </div>
          </div>

          {data.summary.note && (
            <Alert>
              <Info className="h-4 w-4" />
              <AlertDescription className="text-sm">
                {data.summary.note}
              </AlertDescription>
            </Alert>
          )}
        </TabsContent>

        <TabsContent value="summary" className="space-y-4">
          <div>
            <h3 className="mb-2 text-sm font-semibold text-slate-900">
              Verification Record
            </h3>
            <p className="text-sm text-slate-700">
              {data.summary.verification}
            </p>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <h3 className="mb-2 text-sm font-semibold text-slate-900">
              Details
            </h3>
            <p className="text-sm leading-relaxed text-slate-700">
              {data.summary.details}
            </p>
          </div>
        </TabsContent>

        <TabsContent value="license">
          <div className="rounded-lg border border-slate-200">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[200px]">License ID</TableHead>
                  <TableHead>License Name</TableHead>
                  <TableHead>Reference URL</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.licenses.map((license) => (
                  <TableRow key={license.id}>
                    <TableCell className="font-mono text-sm">
                      {license.id}
                    </TableCell>
                    <TableCell className="font-medium">
                      {license.name}
                    </TableCell>
                    <TableCell>
                      <a 
                        href={license.referenceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-blue-600 hover:underline"
                      >
                        {license.referenceUrl}
                      </a>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </TabsContent>

        <TabsContent value="vulnerabilities">
          {data.vulnerabilities.length === 0 ? (
            <Alert>
              <CheckCircle2 className="h-4 w-4 text-green-600" />
              <AlertDescription className="text-sm text-slate-700">
                No vulnerabilities found. This package appears to be secure.
              </AlertDescription>
            </Alert>
          ) : (
            <div className="rounded-lg border border-slate-200">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[180px]">Vulnerability ID</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead className="w-[120px]">Severity</TableHead>
                    <TableHead className="w-[120px]">Published</TableHead>
                    <TableHead className="w-[120px]">Modified</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.vulnerabilities.map((vuln) => (
                    <TableRow key={vuln.id}>
                      <TableCell className="font-mono text-sm">
                        {vuln.id}
                      </TableCell>
                      <TableCell className="text-sm">
                        {vuln.description}
                      </TableCell>
                      <TableCell>
                        <Badge 
                          variant="outline"
                          className={severityColors[vuln.severity]}
                        >
                          {vuln.severity}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm text-slate-600">
                        {vuln.publishedDate}
                      </TableCell>
                      <TableCell className="text-sm text-slate-600">
                        {vuln.modifiedDate}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </Card>
  )
}