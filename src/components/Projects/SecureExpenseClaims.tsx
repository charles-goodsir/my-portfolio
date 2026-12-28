import { Link } from 'react-router'
import ScreenshotFigure from '../ui/ScreenshotFigure'
import attacksImg from '../../assets/SecureExpenseClaims/SEC64.webp'
import devHeadersImg from '../../assets/SecureExpenseClaims/SEC43.webp'
import rolesImg from '../../assets/SecureExpenseClaims/SEC52.webp'
import driftImg from '../../assets/SecureExpenseClaims/SEC49.webp'

const images = [
  {
    src: attacksImg,
    alt: 'Terminal output of the attack script listing 28 access control checks, each marked PASS with the status code the app returned',
    width: 1372,
    height: 1142,
    caption:
      'The attack script against the deployed app with real Entra tokens. 24 attacks were refused and 4 legitimate actions worked, each with the status code written down before the run.',
  },
  {
    src: devHeadersImg,
    alt: 'Terminal showing curl requests to the deployed API: 401 with no headers, 401 with Admin dev headers, and 503 from the readiness check',
    width: 1224,
    height: 794,
    caption:
      'The development sign-in switched off in Azure: Admin dev headers get the same 401 as no headers at all.',
  },
  {
    src: rolesImg,
    alt: 'Entra ID enterprise application page listing the test users and the app role assigned to each',
    width: 2296,
    height: 1250,
    caption:
      'Roles assigned in Entra ID, where nobody inside the app, Admin included, can change them.',
  },
  {
    src: driftImg,
    alt: 'Terraform plan output in GitHub Actions showing a drifttest tag to be removed and the job failing with exit code 2',
    width: 2056,
    height: 630,
    caption: 'The weekly drift check going red on a tag I added in the portal.',
  },
]

const technologies = [
  '.NET 10',
  'ASP.NET Core',
  'React',
  'TypeScript',
  'Vite',
  'PostgreSQL',
  'Docker',
  'EF Core',
  'xUnit',
  'Testcontainers',
  'GitHub Actions',
  'Azure',
  'Terraform',
  'Entra ID',
  'STRIDE',
]

function SecureExpenseClaims() {
  return (
    <section className="bg-page py-16 px-4">
      <div className="max-w-[45rem] mx-auto">
        {/* Back Button */}
        <Link
          to="/projects"
          className="mb-8 flex items-center text-primary hover:underline underline-offset-2 transition-colors duration-300"
        >
          <svg
            className="w-5 h-5 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to Projects
        </Link>

        {/* Project Header */}
        <div className="bg-card border border-line rounded-lg shadow-card p-8 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <h1 className="text-4xl font-bold text-ink">
              Secure Expense Claims
            </h1>
            <span className="inline-block bg-success/10 text-success px-2.5 py-0.5 rounded text-xs font-semibold uppercase tracking-wide">
              Complete
            </span>
          </div>
          <p className="text-xl text-ink-muted mb-6">
            An expense claims app on Azure: employees submit claims with
            receipts, managers approve them, and finance pays them. I built it,
            then hardened, attacked and monitored it.
          </p>
          <p className="text-xl text-ink-muted mb-6">
            It joins my two previous projects: the AppSec Homelab was an app
            with a security pipeline, and the Secure Azure Landing Zone was
            locked-down Azure infrastructure. My Lab Notes have the day-by-day
            version, bugs included.
          </p>

          {/* Technologies */}
          <div className="flex flex-wrap gap-3 mb-8">
            {technologies.map((tech) => (
              <span
                key={tech}
                className="border border-line bg-sunken text-ink-muted px-3 py-1.5 rounded-md font-mono text-xs"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Project Links */}
          <div className="flex flex-wrap gap-4">
            <Link
              to="/diary?project=Secure%20Expense%20Claims"
              className="bg-ink text-card px-6 py-3 rounded-lg hover:opacity-90 transition-colors duration-300 font-semibold"
            >
              Full write-up in my Lab Notes
            </Link>
            <a
              href="https://github.com/charles-goodsir/secure-expense-claims"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-ink text-card px-6 py-3 rounded-lg hover:opacity-90 transition-colors duration-300 font-semibold"
            >
              View on GitHub
            </a>
          </div>
        </div>

        {/* About */}
        <div className="bg-card border border-line rounded-lg shadow-card p-8 mb-8">
          <h2 className="text-2xl font-bold text-ink mb-6">
            About This Project
          </h2>
          <div className="prose prose-lg max-w-none">
            <p className="text-ink-muted mb-4">
              I picked expense claims because money, approvals and file uploads
              give me real access-control rules to break later, which a CRUD
              demo wouldn&apos;t.
            </p>
            <p className="text-ink-muted">
              Before any app code, I wrote a STRIDE threat model: 6 assets, 5
              trust boundaries and 24 threats, each tied to a control and the
              phase that builds it. A manager must not approve their own claim,
              and a request for someone else&apos;s claim returns 404 rather
              than 403, so claim IDs can&apos;t be enumerated.
            </p>
          </div>
        </div>

        {/* Proof */}
        <div className="bg-card border border-line rounded-lg shadow-card p-8 mb-8">
          <h2 className="text-2xl font-bold text-ink mb-6">Proof</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {images.map((image) => (
              <ScreenshotFigure
                key={image.src}
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                caption={image.caption}
              />
            ))}
          </div>
        </div>

        {/* What's built */}
        <div className="bg-card border border-line rounded-lg shadow-card p-8 mb-8">
          <h2 className="text-2xl font-bold text-ink mb-6">
            What&apos;s Built
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-ink mb-3">
                Access control
              </h3>
              <ul className="space-y-2 text-ink-muted">
                <li>
                  • Ownership checks inside the query that loads a claim, so
                  another user&apos;s claim returns 404 and unknown JSON fields
                  are rejected
                </li>
                <li>
                  • Submit, approve, reject and pay, with separation of duties
                  and an audit row written in the same transaction as each
                  change
                </li>
                <li>
                  • An Admin role that can change reporting lines but can&apos;t
                  approve or pay, with every change audited
                </li>
                <li>
                  • App roles held in Entra ID, and seven bad-token tests that
                  each fail when their check is switched off
                </li>
                <li>
                  • Entra sign-in working end to end in Azure, with the web app
                  served from the API&apos;s origin and registered as a
                  single-page app with no secret
                </li>
                <li>
                  • An attack script that tries 24 access control attacks with
                  real tokens. It caught a planted IDOR, and all 24 were refused
                  in Azure
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-ink mb-3">
                Data and uploads
              </h3>
              <ul className="space-y-2 text-ink-muted">
                <li>
                  • Receipt uploads checked by their first bytes, capped at 5 MB
                  and downloadable only by people who can see the claim
                </li>
                <li>
                  • Defender for Storage malware scanning, with receipt
                  downloads that fail closed unless the blob is tagged clean,
                  and the enrolment in Terraform
                </li>
                <li>
                  • A database role for the API that can only read and insert
                  audit rows, so the database refuses edits to the audit trail
                </li>
                <li>
                  • Generic error responses with a trace ID, and a per-user rate
                  limit
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-ink mb-3">
                Pipeline and Azure
              </h3>
              <ul className="space-y-2 text-ink-muted">
                <li>
                  • CI on every PR: tests, gitleaks, Semgrep, Trivy on both
                  images, NuGet and npm audit, and actionlint, all required on
                  main. Each check has been seen failing on a real or planted
                  problem
                </li>
                <li>
                  • Terraform deploys from GitHub Actions with OIDC and no
                  secrets: a read-only identity plans on PRs, and a deploy
                  identity only gets a token inside an approval-gated
                  environment
                </li>
                <li>
                  • The API in Azure Container Apps, pinned to the digest of an
                  image Trivy scanned, with Postgres and storage on private
                  networking and no keys or passwords
                </li>
                <li>
                  • Eight Azure Policy guardrails on the resource group that the
                  pipeline identity cannot change, each tried and refused as
                  Owner
                </li>
                <li>
                  • A weekly drift check that passes when the environment is
                  torn down and went red on a tag added in the portal
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-ink mb-3">
                App and tests
              </h3>
              <ul className="space-y-2 text-ink-muted">
                <li>
                  • STRIDE threat model with a planned control and phase for
                  every threat
                </li>
                <li>
                  • A React frontend for each role, with a development-only
                  sign-in that a test proves is off in Production
                </li>
                <li>
                  • The whole app in Docker Compose, with nginx as the only way
                  in
                </li>
                <li>
                  • Integration tests against real Postgres and Azurite in
                  containers
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* What broke */}
        <div className="bg-card border border-line rounded-lg shadow-card p-8 mb-8">
          <h2 className="text-2xl font-bold text-ink mb-6">What Broke</h2>
          <ul className="space-y-2 text-ink-muted">
            <li>
              • Malware scanning looked on and was off. A rebuilt storage
              account was never enrolled in Defender, and I only found out
              because a clean receipt was refused.
            </li>
            <li>• An auto-merge didn&apos;t wait for CI.</li>
            <li>
              • A Sentinel rule stayed quiet on real approvals, which looked
              like a pass. It had no manager history to compare against.
            </li>
          </ul>
        </div>

        {/* Status */}
        <div className="bg-card border border-line rounded-lg shadow-card p-8">
          <h2 className="text-2xl font-bold text-ink mb-6">
            What I&apos;d Change for Production
          </h2>
          <p className="text-ink-muted">
            Before using this in production I&apos;d log the manager at decision
            time so the Sentinel rules don&apos;t depend on history, find out
            why the pipeline&apos;s apply leaves malware scanning off, and limit
            who can write blob index tags, because the download gate trusts
            them. I&apos;d also add a Content-Security-Policy to the app the API
            serves, review token storage (tokens sit in sessionStorage), put the
            eight policy assignments into the drift check, and set a spending
            limit, since my two budgets email me and stop nothing. Two
            detections are not built: failed sign-ins and forged tokens, because
            the API logs no token failures and Entra&apos;s sign-in logs need a
            paid licence, and Defender malicious-file alerts, which need the
            paid plan.
          </p>
        </div>
      </div>
    </section>
  )
}

export default SecureExpenseClaims
