# Test report

December 23, 2026, on Windows 11, using the production build served locally.

## Lighthouse

| Page | Device | Performance | Accessibility | Best practices | SEO |
| --- | --- | --- | --- | --- | --- |
| Home | Mobile | 100 | 100 | 100 | 100 |
| Active Directory case study | Mobile | 100 | 100 | 100 | 100 |
| DishHome case study | Mobile | 100 | 100 | 100 | 100 |
| Resume | Mobile | 100 | 100 | 100 | 100 |
| Home | Desktop | 100 | 100 | 100 | 100 |

One run per page. Earlier runs of the homepage on mobile the same day ranged from 90 to 100, so expect some variation. These are local results: scores on the live site depend on the host and will vary. Pages weigh 271 to 349 KB.

## Automated checks: 552 passed, 0 failed in both Chrome and Edge

`npm test` covers all 18 public pages at desktop, tablet and phone sizes:

- Pages load with no script errors, broken images or sideways scrolling
- WCAG 2.2 A and AA rules that software can check, in both themes (desktop and phone)
- Unique titles and descriptions, canonical links, social images, internal links
- The home lab model, and that nothing stays hidden after scrolling
- Navigation, phone menu, theme switch, project filter, image viewer, expandable experience, resume download, copy email, skip link, 404 page, the redirect from your old lab page, and reading without JavaScript
- No draft content or phone number in the public files

## Also checked

- Clean install, type check and build from the source ZIP
- Homepage and five other pages with their motion running, at desktop, tablet and phone sizes, in Chrome
- Publishing a journal article, in a separate copy, and drafts appearing in development (both checked before the December 23 redesigns)

## Not tested

- **Firefox and Safari**, which weren't available. Open the live site in both, and on a real phone.
- **A screen reader.** Automated tools find only some accessibility problems.
- **The GitHub Actions deployment**, which runs on your first push.
