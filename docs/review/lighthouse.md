# Phase 1 Lighthouse results

Lighthouse 12.8.2, run on 5 December 2026 against the production build (`npm run build`, served from `out/`). Mobile uses Lighthouse's default simulated slow 4G and 4× CPU slowdown. Full reports: [mobile](lighthouse/mobile.html) (run 2, the median), [desktop](lighthouse/desktop.html).

| Run | Performance | Accessibility | Best practices | SEO | FCP | LCP | TBT | CLS | Speed index |
|---|---|---|---|---|---|---|---|---|---|
| mobile-1 | 98 | 100 | 100 | 100 | 0.8 s | 2.3 s | 70 ms | 0 | 0.8 s |
| mobile-2 | 99 | 100 | 100 | 100 | 0.8 s | 2.3 s | 50 ms | 0 | 0.8 s |
| mobile-3 | 98 | 100 | 100 | 100 | 0.8 s | 2.3 s | 70 ms | 0 | 0.8 s |
| desktop | 100 | 100 | 100 | 100 | 0.2 s | 0.6 s | 10 ms | 0 | 0.2 s |

Targets (mobile): performance 90+, SEO 95+, accessibility 95+. Benchmark: optiven.co.ke scored 36 for mobile performance.

These were measured on a local server. Scores on the final host will depend on its caching and compression, so re-run Lighthouse after deployment.
