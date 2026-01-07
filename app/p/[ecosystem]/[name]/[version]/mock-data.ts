import { PackageData } from './types'

export async function getPackageData(
  ecosystem: string,
  name: string,
  version: string
): Promise<PackageData> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 100))

  return {
    name,
    version,
    ecosystem,
    analyzedAt: '24 Oct 2025, 10:06',
    source: 'https://registry.npmjs.org/next/-/next-15.5.4.tgz',
    sha256: '61dfd18fa8e9a40fc19a4fbe4d072f25d2091bb8ca28cc28cc196eaffad7d886f7da88f9',
    confidence: '51b8d160ba0a8d541fa5ef8ba775d210a8bc28c33cc196eaffad7d886f7d8a89f9',
    
    metrics: {
      version: '1.2.4',
      vulnerabilities: 5,
      openSSFScore: '9.5/10',
      license: 'Apache-2.0',
      ecosystem: 'Go'
    },
    
    overview: {
      status: 'low-risk',
      description: 'This analysis was performed using vet and SafeDep Cloud Malicious Package Analysis, integrate with GitHub using vet-action GitHub Action.'
    },
    
    summary: {
      verification: 'Manual analysis confirmed that the package is clean.',
      details: 'The package exhibits multiple concerning behaviors. Several files match the "sys_net_recon_soft" YARA rule, indicating potential information exfiltration. Additionally, the code constructs javascript URLs and assigns them to formAction attributes, which can lead to XSS or RCE if user-controlled data is involved. Furthermore, dynamic code execution is possible via formDynamicImportPath if the cacheHandler\'s configuration is compromised. These factors, combined, indicate malicious intent.',
      note: 'This report is updated by a verification record'
    },
    
    licenses: [
      {
        id: 'Apache-2.0',
        name: 'Apache License 2.0',
        referenceUrl: 'https://www.apache.org/licenses/LICENSE-2.0'
      },
      {
        id: 'BSD-3-Clause',
        name: 'BSD 3-Clause "New" or "Revised" License',
        referenceUrl: 'https://opensource.org/licenses/BSD-3-Clause'
      }
    ],
    
    vulnerabilities: [
      {
        id: 'GHSA-cfnp-4xsp-mjy7',
        description: 'Absence of rate-limiter leak via next/dist/server/...html',
        severity: 'Low',
        publishedDate: '08/13/2024',
        modifiedDate: '08/13/2024'
      },
      {
        id: 'GHSA-3a6c-7kvc-4f9j',
        description: 'Deserialization of Untrusted Data in PJYNM.',
        severity: 'Medium',
        publishedDate: '08/13/2024',
        modifiedDate: '08/13/2024'
      },
      {
        id: 'GHSA-5a6f-5avw-fkj3',
        description: 'Improper Input Validation in PJYNM.',
        severity: 'High',
        publishedDate: '08/14/2024',
        modifiedDate: '08/14/2024'
      },
      {
        id: 'GHSA-5bm-hhcj-cgrq',
        description: 'Internationalized Domain Names in Applications (IDNA) vulnerability.',
        severity: 'Critical',
        publishedDate: '08/15/2024',
        modifiedDate: '08/15/2024'
      },
      {
        id: 'GHSA-7xgy-a4xy-v6nj',
        description: 'Header injection possible in Django.',
        severity: 'Low',
        publishedDate: '08/14/2024',
        modifiedDate: '08/16/2024'
      }
    ]
  }
}