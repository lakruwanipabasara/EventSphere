# EventSphere Studio — UI/UX v2

## Changes
- Editorial violet/ink visual identity, refreshed hero and category cards, inline SVG icons.
- Desktop discovery filter sidebar and mobile collapsible filters. Category links retain existing search/filter parameters. Client-side sorting uses the currently returned events.
- Event detail cover, independent quantity steppers and estimated totals for each available ticket category. Server remains authoritative for price, availability and booking validation.
- Organiser sidebar with responsive navigation, KPI icons, status indicators and capacity progress bars.
- Signed-in mobile quick navigation, improved booking empty state and ticket list.
- Includes the earlier UI/UX refresh, including the waitlist countdown correction.

## Integrate with an existing repository
The frontend-only ZIP includes `app/templates` and `app/static`. Copy/merge these into the existing repository on a feature branch. Review conflicts with any subsequent changes. Do not replace the database, environment configuration, `.git` or deployment settings. Test locally, then commit, push and merge through your usual deployment workflow. The complete project archive is also provided for standalone use.

## Verification
All 26 existing pytest tests passed with the locally available bcrypt and dependency versions. Chromium checks of server-rendered HTML with local Bootstrap assets and a fresh demo database passed: desktop/mobile widths, event sort, category link filter persistence, mobile filter disclosure, signed-in mobile navigation, quantity and total updates, admin sidebar. Previews used offline-rendered templates, fallback fonts, and no external Chart.js; chart rendering, production deployment, and other browsers remain unverified. No Python source, schema, routes or deployment configuration was intentionally changed from the uploaded baseline.
