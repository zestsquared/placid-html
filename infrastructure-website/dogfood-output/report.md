# Dogfood QA Report

Target: http://127.0.0.1:8765/
Date: 2026-12-23
Scope: Static one-page site, bilingual toggle, mobile navigation, narrow-screen layout, legal pages and local asset loading.
Tester: Hermes Agent (automated exploratory QA)

## Executive Summary

| Severity | Count |
|---|---:|
| Critical | 0 |
| High | 0 |
| Medium | 1 |
| Low | 2 |
| Total | 3 |

Overall assessment: The page renders and its tested interactions work without JavaScript errors or horizontal overflow down to 320px. It is not ready to publish until the placeholder brand/contact details and legal-page text are replaced.

## Issues

### Issue #1: Placeholder brand and contact destinations remain

Severity: Medium
Category: Content / Functional
URL: http://127.0.0.1:8765/

Description: The page visibly uses “YOUR BRAND”; the email CTA points to hello@example.com and the LinkedIn CTA points to the generic LinkedIn home page. These are not valid business contact destinations for a live site.

Steps to reproduce:
1. Open the home page.
2. Inspect the header/footer brand and scroll to the contact section.
3. Inspect the email and LinkedIn link targets.

Expected behavior: The production brand and working company contact links are shown.
Actual behavior: Placeholder brand and generic contact destinations remain.
Console errors: None observed.

### Issue #2: Legal pages are explicitly incomplete placeholders

Severity: Low (publication blocker)
Category: Content
URL: http://127.0.0.1:8765/impressum.html and /datenschutz.html

Description: Both legal pages contain placeholder instructions and bracketed fields rather than business-specific legal information. The README also states these pages must be completed before publication. The privacy page notes that Google Fonts are loaded from Google servers.

Steps to reproduce:
1. Open the footer links “Impressum” and “Datenschutz”.
2. Review the page content.

Expected behavior: The pages contain accurate, reviewed details for the operator and actual data processing/services before public launch.
Actual behavior: Placeholder text remains. Both routes currently respond successfully (HTTP 200).
Console errors: None observed.

### Issue #3: Some English text remains in German default view

Severity: Low
Category: Content
URL: http://127.0.0.1:8765/

Description: The German default page contains unlocalized artwork labels such as “STATUS / 001”, “BACKUPS”, “MONITORING”, “LESS MANUAL WORK” and “MORE PEACE OF MIND”, plus the fourth service-card footer “PRACTICAL ENGINEERING. NO THEATRE.” This makes the German view partially bilingual.

Steps to reproduce:
1. Load the home page in its default German language.
2. Review the hero illustration and service cards.

Expected behavior: User-facing copy is consistently German in German mode, except for intentional technical terms.
Actual behavior: Several decorative labels and one service-card footer stay in English.
Console errors: None observed.

## Issues Summary

| # | Title | Severity | Category |
|---|---|---|---|
| 1 | Placeholder brand and contact destinations | Medium | Content / Functional |
| 2 | Legal pages incomplete | Low; publication blocker | Content |
| 3 | English copy remains in German view | Low | Content |

## Testing Coverage

Pages tested: Home page, Impressum, Datenschutz.

Features tested: German/English language switch, mobile menu open/close and aria-expanded state, navigation to Services, asset and page fetch status, JavaScript error/rejection hooks, responsive layout at 320px and 390px widths.

Results: No JavaScript errors observed; local CSS, JS, favicon and both legal pages returned HTTP 200; menu state and navigation worked; no horizontal overflow at 320px. The tested CTA targets were placeholders as described above.

Not tested: Deployment/HTTPS, external Google Fonts availability in production, actual email delivery, real LinkedIn destination, keyboard-only end-to-end navigation, assistive-technology behavior, legal compliance review, and browsers other than the test browser.

Blockers: None for local inspection. Completing the placeholders is required before launch.

Evidence screenshot: dogfood-output/screenshots/mobile.png
