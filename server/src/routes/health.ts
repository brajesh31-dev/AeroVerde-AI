import { Router } from 'express';

import type { HealthResponse } from '@aeroverde/shared';

/**
 * Builds the liveness router used by the Docker healthcheck and the keep-alive cron.
 * @returns A router exposing `GET /health`.
 */
export function createHealthRouter(): Router {
  const router = Router();
  router.get('/health', (_req, res) => {
    const body: HealthResponse = { status: 'ok' };
    const commit = process.env['RENDER_GIT_COMMIT'];
    if (commit !== undefined && /^[a-f0-9]{40}$/.test(commit)) {
      res.set('X-AeroVerde-Commit', commit);
    }
    res.set('Cache-Control', 'no-store').json(body);
  });
  return router;
}
