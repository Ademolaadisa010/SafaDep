export interface PackageData {
  name: string
  version: string
  ecosystem: string
  analyzedAt: string
  source: string
  sha256: string
  confidence: string
  
  metrics: {
    version: string
    vulnerabilities: number
    openSSFScore: string
    license: string
    ecosystem: string
  }
  
  overview: {
    status: 'clean' | 'low-risk' | 'medium-risk' | 'high-risk'
    description: string
  }
  
  summary: {
    verification: string
    details: string
    note?: string
  }
  
  licenses: Array<{
    id: string
    name: string
    referenceUrl: string
  }>
  
  vulnerabilities: Array<{
    id: string
    description: string
    severity: 'Low' | 'Medium' | 'High' | 'Critical'
    publishedDate: string
    modifiedDate: string
  }>
}