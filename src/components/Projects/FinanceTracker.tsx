import Accounts_1 from '../../assets/finance-tracker/finance-accounts_1.webp'
import Accounts_2 from '../../assets/finance-tracker/finance-accounts_2.webp'
import CSV_Import from '../../assets/finance-tracker/finance-csv_import.webp'
import Goals from '../../assets/finance-tracker/finance-goals.webp'
import Main_Screen from '../../assets/finance-tracker/finance-main_screen.webp'
import Smart_Insights from '../../assets/finance-tracker/finance-smart_insights.webp'
import Transactions from '../../assets/finance-tracker/finance-transactions.webp'
import { Link } from 'react-router'
import ScreenshotFigure from '../ui/ScreenshotFigure'

const images = [
  {
    src: Main_Screen,
    alt: 'Dashboard with tiles for income, expenses, net worth and savings rate, before any data is loaded',
    width: 1400,
    height: 924,
    caption: 'Dashboard',
  },
  {
    src: CSV_Import,
    alt: 'CSV import page for loading a bank export',
    width: 1400,
    height: 943,
    caption: 'CSV import, reviewed before anything is committed',
  },
  {
    src: Transactions,
    alt: 'Transactions page with a form and a categorised list',
    width: 1400,
    height: 956,
    caption: 'Transactions',
  },
  {
    src: Accounts_1,
    alt: 'Accounts page for adding and editing account balances',
    width: 1400,
    height: 942,
    caption: 'Accounts',
  },
  {
    src: Accounts_2,
    alt: 'Accounts page scrolled down to credit card use and monthly balance snapshots',
    width: 1400,
    height: 949,
    caption: 'Credit card use and monthly snapshots',
  },
  {
    src: Goals,
    alt: 'Goals page listing savings goals',
    width: 1400,
    height: 942,
    caption: 'Goals',
  },
  {
    src: Smart_Insights,
    alt: 'Insights page summarising spending',
    width: 1400,
    height: 930,
    caption: 'Insights',
  },
]

function FinanceTracker() {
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
            <h1 className="text-4xl font-bold text-ink">Finance Tracker 2.0</h1>
            <span className="inline-block bg-success/10 text-success px-2.5 py-0.5 rounded text-xs font-semibold uppercase tracking-wide">
              Complete
            </span>
          </div>
          <p className="text-xl text-ink-muted mb-6">
            A desktop finance tracker for macOS that imports bank CSVs,
            auto‑classifies transactions, lets you review/commit them, manage
            account balances and monthly snapshots, view a dashboard with
            insights/health, and receive Telegram reminders/notifications.
          </p>
          <p className="text-xl text-ink-muted mb-6">
            It uses a local SQLite cache for a fast, offline‑friendly UI and an
            AWS backend for persistent data, insights, and learning.
          </p>

          {/* Technologies */}
          <div className="flex flex-wrap gap-3 mb-8">
            {[
              'Python',
              'PyQt6',
              'SQLite (local cache)',
              'Requests (HTTP)',
              'FastAPI (Lambda)',
              'AWS Lambda',
              'API Gateway',
              'AWS SAM (template.yaml)',
              'DynamoDB',
              'EventBridge (cron)',
              'CloudWatch',
              'Google Gemini (classification fallback)',
              'Telegram Bot API',
              'python-dotenv',
              'PyInstaller (packaging)',
            ].map((tech) => (
              <span
                key={tech}
                className="border border-line bg-sunken text-ink-muted px-3 py-1.5 rounded-md font-mono text-xs"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Project Links */}
          <div className="flex gap-4">
            <a
              href="https://github.com/charles-goodsir/finance-tracker"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-ink text-card px-6 py-3 rounded-lg hover:opacity-90 transition-colors duration-300 font-semibold"
            >
              View Code
            </a>
          </div>
        </div>

        {/* Project Description */}
        <div className="bg-card border border-line rounded-lg shadow-card p-8 mb-8">
          <h2 className="text-2xl font-bold text-ink mb-6">
            About This Project
          </h2>
          <div className="prose prose-lg max-w-none">
            <p className="text-ink-muted mb-4">
              Finance Tracker 2.0 is a native macOS app built with PyQt6.
              Transactions live in a local SQLite cache so the UI stays fast and
              works offline; an AWS backend (FastAPI on Lambda behind API
              Gateway, managed with SAM) handles the durable copy, monthly
              snapshots, and the classification model.
            </p>
            <p className="text-ink-muted mb-4">
              CSV imports go through an interactive review step before anything
              is committed. Auto-classification runs on a rules engine first and
              falls back to Gemini when the rules don't match, and every
              correction I make gets stored and reused, so the classifier gets
              better the more I use it instead of staying static. EventBridge
              triggers a monthly Telegram reminder with a summary of what
              changed.
            </p>
            <p className="text-ink-muted">
              It's the project I built to actually understand serverless — SAM
              templates, DynamoDB table design, Lambda cold starts — by using it
              for something I run every month, not a tutorial I'd abandon after.
            </p>
          </div>
        </div>

        {/* Architecture */}
        <div className="bg-card border border-line rounded-lg shadow-card p-8 mb-8">
          <h2 className="text-2xl font-bold text-ink mb-6">
            System Architecture
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-ink mb-3">
                Desktop Application (macOS)
              </h3>
              <ul className="space-y-2 text-ink-muted">
                <li>• PyQt6 UI with Qt Widgets</li>
                <li>• Local data storage with SQLite</li>
                <li>• Background threads for long-running tasks</li>
                <li>• Native menus, dialogs, and keyboard shortcuts</li>
                <li>• Packaged for macOS via PyInstaller</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-ink mb-3">
                Backend (AWS)
              </h3>
              <ul className="space-y-2 text-ink-muted">
                <li>• FastAPI on Lambda behind API Gateway</li>
                <li>• AWS SAM (template.yaml) for IaC and deployments</li>
                <li>• DynamoDB: transactions, snapshots, patterns, stats</li>
                <li>• EventBridge cron: monthly Telegram reminder</li>
                <li>• CloudWatch: logs and metrics</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Screenshots */}
        <div className="bg-card border border-line rounded-lg shadow-card p-8">
          <h2 className="text-2xl font-bold text-ink mb-6">Screenshots</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {images.map((image) => (
              <ScreenshotFigure key={image.src} {...image} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default FinanceTracker
