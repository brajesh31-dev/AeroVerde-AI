import { useState, type JSX } from 'react';

import { AirNow } from './components/air/air-now.js';
import { MAIN_ID, SiteHeader } from './components/layout/site-header.js';
import { LocationSection } from './components/location/location-section.js';
import { PlanSection } from './components/plan/plan-section.js';
import { ProfileForm } from './components/profile/profile-form.js';
import type { SelectedPlace } from './hooks/selected-place.js';
import { useAirQuality } from './hooks/use-air-quality.js';
import { usePlan } from './hooks/use-plan.js';
import { useI18n } from './i18n/i18n-context.js';

/** Props for {@link App}. */
export interface AppProps {
  /** Injectable for tests; defaults to the browser's geolocation. */
  readonly geolocation?: Geolocation | null;
}

/**
 * The single page: location → air now → household form → plan.
 * @param props - Optional geolocation override.
 * @returns The application.
 */
export function App({ geolocation }: AppProps): JSX.Element {
  const { t } = useI18n();
  const [place, setPlace] = useState<SelectedPlace | null>(null);
  const air = useAirQuality(place);
  const plan = usePlan();
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main
        id={MAIN_ID}
        tabIndex={-1}
        className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8"
      >
        <div className="rounded-xl bg-ink px-6 py-8 text-white sm:px-9 sm:py-12">
          <p className="mb-3 text-xs font-semibold tracking-widest text-teal-200">
            AEROVERDE AI / ENVIRONMENTAL INTELLIGENCE
          </p>
          <h1 className="max-w-3xl text-3xl font-bold tracking-tight sm:text-5xl">{t.tagline}</h1>
          <p className="mt-4 max-w-2xl text-sm text-slate-200 sm:text-base">{t.footer}</p>
        </div>
        <nav aria-label={t.dashboard.navigation} className="flex flex-wrap gap-2">
          <a
            className="rounded-lg border border-line bg-surface px-4 py-2 font-medium text-accent"
            href="#location"
          >
            {t.location.heading}
          </a>
          <a
            className="rounded-lg border border-line bg-surface px-4 py-2 font-medium text-accent"
            href="#air"
          >
            {t.air.heading}
          </a>
          <a
            className="rounded-lg border border-line bg-surface px-4 py-2 font-medium text-accent"
            href="#profile"
          >
            {t.profile.heading}
          </a>
          <a
            className="rounded-lg border border-line bg-surface px-4 py-2 font-medium text-accent"
            href="#plan"
          >
            {t.plan.heading}
          </a>
        </nav>
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
          <div className="min-w-0 space-y-6">
            <LocationSection
              place={place}
              onSelect={setPlace}
              {...(geolocation === undefined ? {} : { geolocation })}
            />
            <AirNow air={air} />
          </div>
          <div className="min-w-0 space-y-6">
            <ProfileForm
              place={place}
              submitting={plan.state.status === 'loading'}
              onSubmit={plan.submit}
            />
            <PlanSection plan={plan} />
          </div>
        </div>
      </main>
      <footer className="mx-auto max-w-7xl space-y-3 border-t border-line px-4 py-6 text-sm text-muted">
        <p className="font-semibold text-ink">AeroVerde AI · Brajesh Kumar</p>
        <nav aria-label={t.dashboard.projectLinks} className="flex flex-wrap gap-x-4 gap-y-2">
          <a className="text-accent underline" href="https://brajesh31.com/">
            Portfolio
          </a>
          <a className="text-accent underline" href="https://github.com/brajesh31-dev/AeroVerde-AI">
            GitHub
          </a>
          <a
            className="text-accent underline"
            href="https://github.com/brajesh31-dev/AeroVerde-AI/blob/main/LICENSE"
          >
            MIT License
          </a>
        </nav>
      </footer>
    </div>
  );
}
