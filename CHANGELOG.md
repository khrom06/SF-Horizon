# Changelog

## [Unreleased]
### Added
- Visual editor (`ha-form`) for `sf-horizon-card`: title, forecast sensors, off-peak windows, prices, currency, baseline, live consumption, surplus sensor, horizon, one appliance, theme, in the 11 languages. Options the form cannot show without losing data (`loads`, a forecast given as a list) stay YAML-only and are preserved.
- `getStubConfig(hass)` now points at the forecast sensors that really exist in the installation (today's and tomorrow's, found by the `watts` / `wh_period_15m` attribute and the day of its timestamps) instead of the guessed `sensor.energy_production_today`, and no longer invents an off-peak window.
- Translated welcome message when no forecast sensor and no off-peak window is configured; visible, named messages when a forecast sensor is not found or has no `watts` / `wh_period_15m` data (an alert if nothing can be shown, a warning line if the card still works with the other data).
- README: plain-language introduction, "Requirements: a solar-forecast sensor" (what the `watts` attribute is, which integration provides it, how to check), glossary (off-peak windows, baseline, coverage, `wh_period_15m`), Marketplace-first installation aligned with SF-Cards, troubleshooting.

### Changed
- Entity names in messages go through one helper (`sfName`): `hass.formatEntityName(stateObj)` when the frontend provides it (Home Assistant 2026.4+), else the `friendly_name` attribute, else the entity id. Never throws.
- `loads: power and hours must be positive numbers` is no longer an English exception: the card shows a translated message in place (11 languages).
- Accessibility: the chart axis labels were SVG text of 9 px in a 560-unit viewBox (about 6 px on a phone); they are now HTML labels of 12 px whatever the card width. Appliance buttons are at least 44 x 44 px, legend text is 12 px, every text colour reaches 4.5:1 (dark `--sf-red` `#ff3355` -> `#ff4d6d`, light `--sf-amber` `#a85f00` -> `#8f5000`; both tokens are shared with SF-Cards, which is unchanged by this release). The chart has a descriptive `aria-label` including the proposed start.
- Fixed: the hour labels were placed on multiples of 3 h of UTC but printed in local time (so labels read 01h, 04h... in Paris and were misaligned for half-hour time zones); they now sit on local multiples of 3 h (6 h when the horizon is longer than 24 h, so there are never more than about 8).

### Tests
- 1404 render checks (was 329): forecast finder and stub, names with/without `formatEntityName`, hostile names and ids, welcome and error messages in context, editor, target size, text size and contrast in both themes, local hour labels. Each guard was checked to fail without its fix.

## [1.0.1]
### Changed
- The file HACS loads (`dist/`) is now minified at build time (esbuild): ~17% smaller raw. No behaviour change — `src/` stays the readable source of truth; all 329 render checks pass unchanged.
- The loaded file now prints its version to the console (`SF-HORIZON v1.0.1`) and warns, instead of silently redefining the cards, if the resource is declared twice (HACS + a manual file) — same pattern as SF-Cards. Verified in a real browser: second load is ignored with a clear warning, version banner confirmed.
- `test/lint.js` (new, run by `./test/run.sh`): reliability rules from SF-Cards, adapted — every `setInterval` kept in `this.X` has a matching `clearInterval`, and no hard-coded colour outside the theme tokens (`00-kit.js`). No existing violation; verified with a mutation test (a hard-coded colour injected in a scratch copy is caught).

## [1.0.0] — 2026-11-04
### Added
- `sf-horizon-card`: 24 h solar forecast chart, tariff strip, baseline, best-start search with coverage and cost, load presets, light and dark themes, en/fr/de/es.
- Render tests in headless Chrome.
