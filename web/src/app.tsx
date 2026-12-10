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
      <main id={MAIN_ID} tabIndex={-1} className="mx-auto max-w-3xl space-y-6 px-4 py-8">
        <h1 className="text-3xl font-bold tracking-tight">{t.tagline}</h1>
        <LocationSection
          place={place}
          onSelect={setPlace}
          {...(geolocation === undefined ? {} : { geolocation })}
        />
        <AirNow air={air} />
        <ProfileForm
          place={place}
          submitting={plan.state.status === 'loading'}
          onSubmit={plan.submit}
        />
        <PlanSection plan={plan} />
      </main>
      <footer className="mx-auto max-w-3xl space-y-3 border-t border-line px-4 py-6 text-sm text-muted">
        <p>{t.footer}</p>
        <p className="font-semibold text-ink">AeroVerde AI · Brajesh Kumar</p>
        <nav aria-label="Project links" className="flex flex-wrap gap-x-4 gap-y-2">
          <a className="text-accent underline" href="https://brajesh31.com/">Portfolio</a>
          <a className="text-accent underline" href="https://github.com/brajesh31-dev/AeroVerde-AI">GitHub</a>
        </nav>
      </footer>
    </div>
  );
}
