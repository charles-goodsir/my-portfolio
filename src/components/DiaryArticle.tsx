import { Fragment } from 'react'
import type { DiaryEntry } from '../data/cyberDiaryEntries'
import { formatDate, resolveScreenshot, scriptMap } from './diaryAssets'

interface DiaryArticleProps {
  entry: DiaryEntry
  /** Heading level for the entry title. 'h1' on the standalone entry page. */
  titleAs?: 'h1' | 'h3'
}

function FeaturedFile({
  file,
}: {
  file: NonNullable<DiaryEntry['featuredFile']>
}) {
  return (
    <a
      href={file.url}
      download
      className="flex items-center gap-4 rounded-lg border border-line bg-sunken p-4 hover:border-primary motion-safe:transition-colors"
    >
      {/* Fixed green so the white grid reads in both themes. */}
      <span
        aria-hidden="true"
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-emerald-700"
      >
        <svg
          className="h-7 w-7 text-white"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.75}
          viewBox="0 0 24 24"
        >
          <rect x="3.5" y="4.5" width="17" height="15" rx="1.5" />
          <path d="M3.5 9.5h17M3.5 14.5h17M9.5 4.5v15" />
        </svg>
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-semibold text-ink">{file.label}</span>
        <span className="block text-sm text-ink-muted">{file.summary}</span>
      </span>
      <span className="hidden shrink-0 text-sm font-medium text-primary sm:inline">
        Download .xlsx
      </span>
    </a>
  )
}

function DiaryArticle({ entry, titleAs = 'h3' }: DiaryArticleProps) {
  const Title = titleAs
  return (
    <article
      id={entry.id}
      className="bg-card border border-line rounded-lg shadow-card overflow-hidden"
    >
      <div className="bg-sunken border-b border-line px-6 py-4">
        <time
          dateTime={entry.date}
          className="text-sm font-medium text-primary"
        >
          {formatDate(entry.date)}
        </time>
        <Title className="text-xl font-bold text-ink mt-1">{entry.title}</Title>
        <span className="inline-block mt-2 bg-primary/10 text-primary px-2.5 py-0.5 rounded text-xs font-semibold uppercase tracking-wide">
          {entry.category}
        </span>
        {entry.milestone && (
          <span className="inline-block mt-2 ml-2 bg-success/10 text-success px-2.5 py-0.5 rounded text-xs font-semibold uppercase tracking-wide">
            ✓ Milestone
          </span>
        )}
      </div>

      <div className="px-6 py-5 space-y-5">
        {/* On project entries the bullets repeat the body; lab entries use them as a summary. */}
        {((entry.labs?.length ?? 0) > 0 || entry.body.length === 0) && (
          <div>
            <h4 className="text-sm font-semibold text-ink uppercase tracking-wide mb-2">
              What I worked on
            </h4>
            <ul className="space-y-1.5">
              {entry.workedOn.map((item) => (
                <li
                  key={item}
                  className="text-ink-muted text-sm flex items-start"
                >
                  <span className="text-primary mr-2 mt-0.5 shrink-0">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}

        {entry.body.length > 0 && (
          <div className="space-y-3">
            {entry.body.map((paragraph, index) => (
              <Fragment key={`${entry.id}-body-${index}`}>
                <p className="text-ink-muted text-sm leading-relaxed">
                  {paragraph}
                </p>
                {entry.featuredFile?.afterParagraph === index && (
                  <FeaturedFile file={entry.featuredFile} />
                )}
              </Fragment>
            ))}
          </div>
        )}

        {entry.codeSnippets && entry.codeSnippets.length > 0 && (
          <div className="space-y-3">
            {entry.codeSnippets.map((snippet, index) => (
              <div key={`${entry.id}-code-${index}`}>
                <p className="text-xs font-semibold text-ink-muted uppercase tracking-wide mb-1.5">
                  {snippet.label}
                </p>
                <pre className="bg-slate-900 text-slate-100 text-xs rounded p-3 overflow-x-auto whitespace-pre font-mono leading-relaxed">
                  <code>{snippet.code}</code>
                </pre>
              </div>
            ))}
          </div>
        )}

        {entry.screenshots && entry.screenshots.length > 0 && (
          <div className="space-y-3">
            {entry.screenshots.map(
              (screenshot) =>
                resolveScreenshot(screenshot) && (
                  <img
                    key={screenshot}
                    src={resolveScreenshot(screenshot)}
                    alt={`${entry.title} screenshot`}
                    loading="lazy"
                    decoding="async"
                    className="rounded border border-line w-full h-auto"
                  />
                ),
            )}
          </div>
        )}
        {entry.labs && entry.labs.length > 0 && (
          <div className="space-y-6 pt-1">
            {entry.labs.map((lab, index) => (
              <div
                key={`${entry.id}-lab-${index}`}
                className="border border-line rounded-lg overflow-hidden"
              >
                <h4 className="bg-sunken px-4 py-2.5 text-sm font-semibold text-ink border-b border-line">
                  {lab.title}
                  {lab.status === 'blocked' && (
                    <span className="ml-2 inline-block bg-warn/10 text-warn px-2 py-0.5 rounded text-xs font-semibold uppercase tracking-wide">
                      Not solved
                    </span>
                  )}
                </h4>
                <div className="px-4 py-3 space-y-3">
                  <ul className="space-y-1.5">
                    {lab.notes.map((note, noteIndex) => (
                      <li
                        key={`${entry.id}-lab-${index}-note-${noteIndex}`}
                        className="text-ink-muted text-sm flex items-start"
                      >
                        <span className="text-primary mr-2 mt-0.5 shrink-0">
                          •
                        </span>
                        {note}
                      </li>
                    ))}
                  </ul>
                  <div>
                    <p className="text-xs font-semibold text-ink-muted uppercase tracking-wide mb-1.5">
                      Solution
                    </p>
                    <pre className="bg-slate-900 text-slate-100 text-xs rounded p-3 overflow-x-auto whitespace-pre-wrap font-mono leading-relaxed">
                      {lab.solution}
                    </pre>
                  </div>
                  {lab.screenshots?.some((s) => resolveScreenshot(s)) && (
                    <div>
                      <p className="text-xs font-semibold text-ink-muted uppercase tracking-wide mb-1.5">
                        Screenshot
                      </p>
                      <div className="space-y-3">
                        {lab.screenshots.map(
                          (shot) =>
                            resolveScreenshot(shot) && (
                              <img
                                key={shot}
                                src={resolveScreenshot(shot)}
                                alt={lab.title}
                                loading="lazy"
                                decoding="async"
                                className="w-full h-auto rounded"
                              />
                            ),
                        )}
                      </div>
                    </div>
                  )}
                  {lab.script && scriptMap[lab.script] && (
                    <div>
                      <p className="text-xs font-semibold text-ink-muted uppercase tracking-wide mb-1.5">
                        Script
                      </p>
                      <pre className="bg-slate-900 text-slate-100 text-xs rounded p-3 overflow-x-auto whitespace-pre font-mono leading-relaxed">
                        <code>{scriptMap[lab.script]}</code>
                      </pre>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {((entry.tools?.length ?? 0) > 0 || (entry.tags?.length ?? 0) > 0) && (
          <div className="flex flex-wrap gap-4 pt-1">
            {entry.tools && entry.tools.length > 0 && (
              <div>
                <span className="text-xs font-semibold text-ink-muted uppercase tracking-wide mr-2">
                  Tools
                </span>
                {entry.tools.map((tool) => (
                  <span
                    key={tool}
                    className="inline-block bg-sunken text-ink-muted px-2 py-0.5 rounded text-xs mr-1.5 mb-1"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            )}
            {entry.tags && entry.tags.length > 0 && (
              <div>
                <span className="text-xs font-semibold text-ink-muted uppercase tracking-wide mr-2">
                  Tags
                </span>
                {entry.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-block bg-sunken text-primary px-2 py-0.5 rounded text-xs mr-1.5 mb-1"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}

        {entry.links && entry.links.length > 0 && (
          <div className="flex flex-col items-start gap-1.5 pt-1">
            {entry.links.map((ref) => (
              <a
                key={ref.url}
                href={ref.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary text-sm font-medium underline underline-offset-2"
              >
                {ref.label} →
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}

export default DiaryArticle
