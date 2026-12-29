# Changelog

## [Unreleased]

## [1.3.0] - 2026-12-29
**Choose the colours and the style of the card, or of all your SF cards at once.**

### What you need to do
Nothing. If you had chosen nothing, your card looks the same as before.

### Added
- **Colours and style**, a new section at the top of the visual editor: dark, light, the colours of Home Assistant, or your own two colours. It replaces the "Theme" field.
- **Glass style**: the background of the dashboard shows through the card, with three levels of transparency.
- **One button for all your SF cards**, those of SF Cards and of the other SF projects included (once updated). It can be undone.

### Changed
- If you already chose a look for all your cards in SF Cards, this project now follows it. To keep a card as it was, choose its own colours and style.
- The file is bigger (about 47 KB more): it now contains the colours and the Glass style.

## [1.2.0] - 2026-12-22
**The proposed start is now really the cheapest one, and your Energy dashboard's solar forecast is used by itself.**

### What you need to do
Nothing is mandatory. Update, then reload the browser. Your cards keep their settings.

**The proposed hour can change:** see the first line below. To see a cost with off-peak hours, enter both prices.

### Fixed
- **The proposed start was the sunniest, not the cheapest.** A run with a little more sun at the peak price could win over a cheaper one at night. The cheapest run now wins; sun, then the earliest start, settle a tie.
- **A cost was shown with a price missing**, counted as 0. No price, no cost.
- **Sensors in kW or MW** were read as watts (live consumption, surplus).
- The amber square of the legend had no name: "House: … W", what your house uses anyway.
- **Two forecast sensors for the same day** (east and west roofs): only one was used. They are added up.
- Numbers, durations and hours follow your Home Assistant profile (decimal comma, translated units, 12 / 24 h).
- The keyboard focus stays where it was when the card updates, and a warning already on screen is not read out again by screen readers.
- In Arabic, durations such as "5 h 11" were written in the wrong order.

### Added
- **The forecast of your Energy dashboard is used** when no forecast sensor is chosen. Forecast.Solar, built into Home Assistant, now works with the card.
- `look: calm`, `accent` and `motion: off`, on the card or for a whole dashboard with the theme variables of SF Cards (`--sf-theme`, `--sf-look`, `--sf-accent`, `--sf-motion`).
- The description in the card picker is translated, with a link to the documentation; the card gives its size to the *Sections* layout.
- README: installation for the Marketplace of 2026.11, uninstall. `SECURITY.md`.

### Maintenance
- GitHub Actions pinned to a commit, kept up to date by Dependabot; the duplicate HACS workflow is removed.

## [1.1.0] - 2026-12-20
### Added
- Visual editor (`ha-form`) for `sf-horizon-card`: title, forecast sensors, off-peak windows, prices, currency, baseline, live consumption, surplus sensor, horizon, one appliance, theme, in the 11 languages. Only the fields you change are written: opening the editor or changing the title never adds a default to the YAML, and every key the form does not show (`loads`, a forecast given as a list, `forecast_after`, `language`...) stays exactly as it was. The off-peak windows are shown as `HH:MM-HH:MM`; windows you did not touch keep their original form (text or `{start, end}`, seconds included), and a typed one is normalised to `HH:MM-HH:MM`. Emptying a number field no longer puts the default back while you type. The editor loads Home Assistant's form components first (`sfLoadHaForm`), as SF-Cards does.
- `getStubConfig(hass)` now points at the forecast sensors that really exist in the installation (today's and tomorrow's, found by the `watts` / `wh_period_15m` attribute and the day of its timestamps) instead of the guessed `sensor.energy_production_today`, and no longer invents an off-peak window.
- Translated welcome message when no forecast sensor and no off-peak window is configured; visible, named messages when a forecast sensor is not found or has no `watts` / `wh_period_15m` data (an alert if nothing can be shown, a warning line if the card still works with the other data).
- README: plain-language introduction, "Requirements: a solar-forecast sensor" (what the `watts` attribute is, which integration provides it, how to check), glossary (off-peak windows, baseline, coverage, `wh_period_15m`), Marketplace-first installation aligned with SF-Cards, troubleshooting.

### Changed
- Entity names in messages go through one helper (`sfName`): `hass.formatEntityName(stateObj)` when the frontend provides it (Home Assistant 2026.4+), else the `friendly_name` attribute, else the entity id. Never throws.
- `loads: power and hours must be positive numbers` is no longer an English exception: the card shows a translated message in place (11 languages).
- Accessibility: the chart axis labels were SVG text of 9 px in a 560-unit viewBox (about 6 px on a phone); they are now HTML labels of 12 px whatever the card width. Appliance buttons are at least 44 x 44 px, legend text is 12 px. The colour tokens are now the canonical set of the SF family (dark `--sf-red` `#ff4d6a`, light `--sf-cyan` `#006f84`, light `--sf-amber` `#9a5700`, with the `--sf-*-rgb` companions regenerated from the same hex values): every text token reaches 4.5:1 against the three background stops in both themes, enforced by a new rule in `test/lint.js` (which also checks that each `-rgb` variable matches its hex token). The chart has a descriptive `aria-label` including the proposed start.
- Fixed: the hour labels were placed on multiples of 3 h of UTC but printed in the browser's local time (so labels read 01h, 04h... in Paris and were misaligned for half-hour time zones); they now sit on multiples of 3 h of the house's clock (6 h when the horizon is longer than 24 h, so there are never more than about 8).
- The hour labels, the off-peak windows, the proposed start and the day used to find today's / tomorrow's forecast sensor now use the time zone configured in Home Assistant (`hass.config.time_zone`: the house's, where the tariff applies) instead of the browser's; the browser's zone is the fallback when Home Assistant provides none or an unknown one.
- `dist/` is built with esbuild `charset: "utf8"`: the translations are no longer escaped to `\uXXXX` (the minified file was larger than the source; 54 KB -> 46 KB).
- `window.__sfHorizon` (internals for the test pages) is now only defined when a page sets `window.__SF_TEST` before loading, as SF-Cards does; a lint rule fails any ungated `window.__sf*` assignment.
- README: states that all translations were written by Claude and may contain mistakes.

### Tests
- 1439 render checks (was 329): forecast finder and stub, names with/without `formatEntityName`, hostile names and ids, welcome and error messages in context, editor, target size, text size and contrast in both themes, hour labels and start times in the house's time zone, editor non-regression (list-valued forecasts, object windows, no defaults written, echo of the editor's own change). Each guard was checked to fail without its fix.

## [1.0.1]
### Changed
- The file HACS loads (`dist/`) is now minified at build time (esbuild): ~17% smaller raw. No behaviour change — `src/` stays the readable source of truth; all 329 render checks pass unchanged.
- The loaded file now prints its version to the console (`SF-HORIZON v1.0.1`) and warns, instead of silently redefining the cards, if the resource is declared twice (HACS + a manual file) — same pattern as SF-Cards. Verified in a real browser: second load is ignored with a clear warning, version banner confirmed.
- `test/lint.js` (new, run by `./test/run.sh`): reliability rules from SF-Cards, adapted — every `setInterval` kept in `this.X` has a matching `clearInterval`, and no hard-coded colour outside the theme tokens (`00-kit.js`). No existing violation; verified with a mutation test (a hard-coded colour injected in a scratch copy is caught).

## [1.0.0] — 2026-11-04
### Added
- `sf-horizon-card`: 24 h solar forecast chart, tariff strip, baseline, best-start search with coverage and cost, load presets, light and dark themes, en/fr/de/es.
- Render tests in headless Chrome.
