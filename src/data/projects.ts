export interface Project {
  id: string
  title: string
  /** One sentence: what it is. */
  summary: string
  /** One sentence: the strongest thing it proved. */
  result?: string
  status: 'Complete' | 'In progress' | 'Ongoing'
  group: 'security' | 'claude' | 'earlier'
  technologies: string[]
}

/** In display order. The first three security projects are featured on Home. */
export const projects: Project[] = [
  {
    id: 'secure-expense-claims',
    title: 'Secure Expense Claims',
    summary:
      'An expense claims app on Azure, built from a STRIDE threat model, then hardened, attacked and monitored.',
    result:
      'I ran 24 access control attacks against the deployed app with real tokens. All were refused.',
    status: 'Complete',
    group: 'security',
    technologies: ['.NET 10', 'React', 'Azure', 'Terraform', 'Entra ID'],
  },
  {
    id: 'secure-azure-landing-zone',
    title: 'Secure Azure Landing Zone',
    summary:
      'A locked-down Azure environment in Terraform that only deploys through a scanned plan I have approved.',
    result:
      'I caught a typo that would have run Apply on every pull request, in YAML that looked correct.',
    status: 'Complete',
    group: 'security',
    technologies: ['Terraform', 'Azure DevOps', 'Azure', 'Trivy', 'OIDC'],
  },
  {
    id: 'appsec-homelab',
    title: 'AppSec Homelab',
    summary:
      'A vulnerable .NET and React app I built, exploited and fixed, behind CI/CD security pipelines on two platforms.',
    result:
      'I traced why Semgrep caught one SQL injection and missed an identical one.',
    status: 'Complete',
    group: 'security',
    technologies: [
      'ASP.NET Core 8',
      'Docker',
      'Semgrep',
      'OWASP ZAP',
      'GitHub Actions',
    ],
  },
  {
    id: 'grc',
    title: 'GRC Assessor Practice and grc-lite',
    summary:
      'Gap assessments of fictional companies, graded against a sealed answer key, using a tool Claude built for it.',
    result: 'I caught 7 of 8 planted gaps in the second assessment.',
    status: 'In progress',
    group: 'security',
    technologies: ['ISO 27001', 'UK GDPR', 'YAML', 'Python'],
  },
  {
    id: 'portfolio',
    title: 'Portfolio Site',
    summary:
      'This site, with an optional 3D capture-the-flag map where each page is a flag you drive to.',
    status: 'Ongoing',
    group: 'security',
    technologies: ['React', 'TypeScript', 'Three.js', 'GitHub Actions'],
  },
  {
    id: 'personal-ops',
    title: 'Personal Ops Platform',
    summary:
      'A self-hosted MCP server on my home mini PC that lets Claude search my notes and categorise my bank transactions without the raw data leaving my hardware.',
    result:
      'The dashboard has 31 attack tests, and deploys only run images with a verified signature.',
    status: 'In progress',
    group: 'claude',
    technologies: ['TypeScript', 'MCP', 'PostgreSQL', 'Ollama', 'Docker'],
  },
  {
    id: 'detour',
    title: 'Detour',
    summary:
      'A mobile app for discovering local attractions and creating custom routes, live on the App Store.',
    status: 'Complete',
    group: 'earlier',
    technologies: ['React Native', 'TypeScript', 'Supabase', 'Apple Maps'],
  },
  {
    id: 'finance-tracker',
    title: 'Finance Tracker 2.0',
    summary:
      'A macOS desktop app that imports and categorises bank transactions, with a FastAPI backend on AWS Lambda.',
    status: 'Complete',
    group: 'earlier',
    technologies: ['Python', 'PyQt6', 'FastAPI', 'AWS Lambda', 'DynamoDB'],
  },
  {
    id: 'flight-tracker',
    title: 'Flight Tracker',
    summary: 'Monitors flights and sends changes to Discord and Telegram.',
    status: 'Complete',
    group: 'earlier',
    technologies: ['Python', 'AWS Lightsail', 'Discord', 'Telegram'],
  },
  {
    id: 'news-dashboard',
    title: 'News Dashboard',
    summary:
      'A news dashboard with Python scrapers, a database and a React frontend.',
    status: 'Complete',
    group: 'earlier',
    technologies: ['React', 'TypeScript', 'Python'],
  },
]

/** Notebooks of projects Claude built end to end; kept off the Lab Notes shelf and Home. */
export const claudeProjects = new Set(['Personal Ops Platform', 'GRC Lite'])
