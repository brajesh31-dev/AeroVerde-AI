import type { JSX } from 'react';

import { useI18n } from '../../i18n/i18n-context.js';

/** Id of the main landmark, the skip link's target. */
export const MAIN_ID = 'main-content';

/**
 * Skip link, wordmark with tagline, and the language toggle.
 * @returns The page header.
 */
export function SiteHeader(): JSX.Element {
  const { t, language, toggleLanguage } = useI18n();
  const otherLanguage = language === 'en' ? 'hi' : 'en';
  return (
    <header className="border-b border-line bg-surface">
      <a
        href={`#${MAIN_ID}`}
        className="sr-only rounded-lg bg-accent px-4 py-2 text-white focus:not-sr-only focus:absolute focus:left-4 focus:top-4"
      >
        {t.skipLink}
      </a>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <img src="/favicon.svg" alt="" className="size-9 shrink-0" />
          <div>
            <p className="text-xl font-bold leading-tight text-accent">{t.appName}</p>
            <p className="text-sm text-muted">Brajesh Kumar</p>
          </div>
        </div>
        <button
          type="button"
          onClick={toggleLanguage}
          aria-label={t.language.label}
          className="rounded-lg border border-line px-3 py-2 text-sm font-medium hover:bg-accent-soft"
        >
          <span lang={otherLanguage}>{t.language.short}</span>
        </button>
      </div>
    </header>
  );
}
