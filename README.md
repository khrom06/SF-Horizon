# SF Horizon

**"When should I start the dishwasher?"** A Lovelace card that puts the next 24 hours of **solar forecast**, your **off-peak tariff windows** and your **house baseline** on one chart — and tells you the best time to start a heavy appliance.

**In one sentence:** SF Horizon is a card for your Home Assistant dashboard that tells you *when* to run the dishwasher, the washing machine or the car charger so that sunshine (or the cheap night tariff) pays for it. It is made for people with **solar panels and a solar-forecast integration**, or with an **off-peak (cheap-hours) tariff**; with only a tariff and no panels it still proposes the cheapest start. You configure it in the **visual editor**; YAML is only needed to offer several appliances.

[![HACS Default](https://img.shields.io/badge/HACS-default-41BDF5.svg)](https://hacs.xyz)
[![Live demo](https://img.shields.io/badge/live-demo-00e5ff)](https://khrom06.github.io/SF-Horizon/)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Add to HACS](https://img.shields.io/badge/HACS-open%20in%20HACS-00e5ff)](https://my.home-assistant.io/redirect/hacs_repository/?owner=khrom06&repository=SF-Horizon&category=dashboard)

<p align="center"><img src="assets/horizon.png" alt="SF Horizon card, dark and light" width="780"></p>

<p align="center"><img src="assets/horizon.gif" alt="SF Horizon card: the best start window for each appliance moves with the solar forecast, falling back on off-peak hours" width="560"></p>
<p align="center"><sub>Animated with the real card and invented data ("Alex", fake sensors): not a real home. <a href="https://khrom06.github.io/SF-Horizon/">Try it live</a>.</sub></p>

Same HUD look as [SF Cards](https://github.com/khrom06/SF-Cards): the cards sit side by side on one dashboard.

> **Why this exists.** The Energy dashboard shows what *happened*. The numbers you need to decide *when to run a load* (forecast, tariff windows, current consumption) already live in Home Assistant, but nothing puts them together. SF Horizon does the arithmetic in the browser and shows its reasoning on the chart.

## Requirements: a solar-forecast sensor

SF Horizon needs a **forecast sensor**: a Home Assistant sensor with a **`watts` attribute**, which is a list of "date and time → expected solar power in watts" pairs for the day (an attribute is extra data stored on a sensor; see it in **Developer tools → States**, search the sensor, open *Attributes*). Sensors with a **`wh_period_15m`** attribute (expected *energy*, in Wh, for each 15 minutes; the card multiplies by 4 to get watts) work too.

* **Open-Meteo Solar Forecast** (a custom integration, installed from the Marketplace / HACS) provides exactly this: its *Estimated energy production - today* and *… - tomorrow* sensors carry the `watts`, `wh_period` and `wh_period_15m` attributes. The exact entity id depends on your installation, so pick the sensor from the list in the card editor (this was checked in the integration's source code, version 0.1.31).
* **Forecast.Solar** (the integration built into Home Assistant): its sensors do **not** carry such an attribute (checked in the Home Assistant source), so they cannot feed this card. Other integrations were not checked: any sensor whose attributes contain a `watts` map works, including a template sensor you build yourself.
* No forecast at all? Enter your off-peak hours instead and the card proposes the cheapest start, without any solar estimate.

## Installation

### Option A — Marketplace (Home Assistant 2026.11 and later) or HACS

> On a Home Assistant older than 2026.11 there is no Marketplace: install **HACS** first (see [hacs.xyz](https://hacs.xyz)), then follow the same steps.

SF Horizon is in the default catalogue, so there is nothing to add by hand:

1. Open **Marketplace** (or **HACS** on older versions).
2. Search for **SF Horizon** and click **Download** (or **Install**).
3. **Reload your browser** (hard refresh, or close and reopen the Home Assistant app). Home Assistant loads the card for you. On the mobile app, if an old version still shows after an update: **Settings → Companion app → Debugging → Reset frontend cache** on iOS (**Troubleshooting** instead of *Debugging* on Android; the label can vary with the app version).

[![Open in Home Assistant](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=khrom06&repository=SF-Horizon&category=dashboard)

If your dashboards are in YAML mode, add the resource yourself (the exact URL is shown in **Settings → Dashboards → ⋮ → Resources** once installed):

```yaml
resources:
  - url: /hacsfiles/SF-Horizon/sf-horizon.js
    type: module
```

<details><summary>Cannot find it in the Marketplace / HACS (not in your catalogue yet)? Add it as a custom repository</summary>

Marketplace or HACS → ⋮ → *Custom repositories* → `https://github.com/khrom06/SF-Horizon`, category **Dashboard**, then search for it and download as above.

</details>

### Option B — manual

Copy `dist/sf-horizon.js` to `/config/www/`, then add the resource `/local/sf-horizon.js` (type *JavaScript module*) in **Settings → Dashboards → ⋮ → Resources**, and reload the browser.

### Add the card

Edit a dashboard → **Add card** → search for **SF Horizon**. If your installation has a solar-forecast sensor as described above, the card arrives **already pointing at today's (and tomorrow's) forecast sensor**; otherwise it shows a short welcome message asking you to pick one in the visual editor.

## Configuration

Everything below is available in the **visual editor** (forecast sensors, off-peak windows, prices, baseline, horizon, one appliance, theme), except the list of several appliances (`loads`), which is YAML-only; the editor keeps it untouched, and writes only the fields you actually change (it never adds a default value to your YAML).

**Words used here**

* **Off-peak windows**: the hours when electricity is cheaper under your tariff (in France *heures creuses*), written `HH:MM-HH:MM`, 24-hour clock; a window may cross midnight (`22:00-06:00`). Leave empty if you pay one price all day.
* **Baseline**: the power your house uses anyway (fridge, standby, box...) in watts. Solar production first covers the baseline; only what is left is "available" for the appliance. Give a typical value (`baseline_w`), or a live consumption sensor (`consumption`) to use instead.
* **Coverage**: the share of the appliance's power that forecast solar surplus covers during the run.

```yaml
type: custom:sf-horizon-card
forecast: sensor.energy_production_today            # today's forecast sensor (has a `watts` attribute); your entity id may differ
forecast_tomorrow: sensor.energy_production_tomorrow  # optional, so the chart can reach past midnight
offpeak: ["00:56-06:56", "14:26-16:26"]             # off-peak windows, may cross midnight
peak_price: 0.22                                    # price per kWh, optional (enables the cost estimate)
offpeak_price: 0.16
currency: "€"
baseline_w: 450                                     # typical house consumption in W (default 500)
consumption: sensor.house_power                     # optional: use the live consumption as the baseline instead
surplus: sensor.solar_surplus                       # optional: shows the current surplus
loads:                                              # appliances to choose from; or just load_w / load_hours
  - { name: Dishwasher, power: 1200, hours: 2 }
  - { name: EV 3 kW,    power: 3000, hours: 3 }
hours: 24                                           # horizon, 6–48
theme: auto                                         # auto | dark | light
```

### How the best start is chosen

For every 15-minute start time in the horizon, the card simulates the run:

1. **Solar available** at each step = forecast − baseline (never below 0).
2. **Covered share** = what the available solar covers of the appliance's power.
3. Candidates are ranked by **solar coverage** (5 % steps), then by **grid cost** (using your two prices), then by exact coverage, then by the **earliest** start.

With no solar at all (winter nights) the ranking falls back to the cheapest tariff window. With no forecast sensor and no off-peak windows the card says so instead of guessing.

The green rectangle on the chart is the proposed run; the green strip at the bottom marks off-peak time; the dashed line is the baseline.

Languages: en, fr, es, de, nl, it, pt, pl, ru, zh, ar (right-to-left for Arabic), the same eleven as SF Cards. The card follows the Home Assistant language; set `language: xx` on a card to force one. **All translations were written by Claude (an AI), not by professional translators, and may contain mistakes**: corrections are welcome as issues or pull requests.

## Safe by design

* Read-only: it never calls a service or switches anything. Tapping a preset only changes what the card computes.
* It re-renders when a forecast changes, when a preset is chosen, and once a minute so that "now" moves. It does not redraw on unrelated state changes.
* Bad input is handled: invalid windows are dropped, non-numeric forecast values ignored, gaps longer than 3 h in the forecast count as "no sun", a non-positive load is reported inside the card (in your language), and a forecast sensor that is missing or has no `watts` / `wh_period_15m` data is named in a visible message instead of silently showing nothing.
* Entity names shown in messages come from `hass.formatEntityName` when your Home Assistant provides it (2026.4 and later), else the `friendly_name` attribute, else the entity id.

## Troubleshooting

* **"Custom element doesn't exist: sf-horizon-card"** (red error card): the browser has not loaded the file. Check **Settings → Dashboards → ⋮ → Resources**: there must be an entry ending in `sf-horizon.js`, type *JavaScript module* (in YAML mode, add it yourself, see [Installation](#installation)), then hard-refresh the page (Ctrl+F5). A line `SF-HORIZON v…` in the browser console means the file is loaded.
* **The old version still shows after an update**: that is the browser or app cache; hard-refresh, or *Reset frontend cache* in the mobile app.
* **"Pick your solar forecast"**: nothing is configured yet. Choose the forecast sensor in the card editor, or enter off-peak windows.
* **"Forecast sensor not found: sensor.…"**: the entity id does not exist (typo, or the integration is not installed or was renamed). Pick the sensor again in the editor, or look up its id in **Developer tools → States**.
* **"No forecast data in …: the sensor must have a “watts” attribute"**: the sensor exists but has no `watts` (or `wh_period_15m`) attribute; see [Requirements](#requirements-a-solar-forecast-sensor).
* **The chart is flat**: the forecast is 0 W at night, and the card draws nothing beyond the data it has (add the "tomorrow" sensor to see past midnight).
* **Hours look shifted**: the card uses the time zone configured in Home Assistant (**Settings → System → General**), which is the house's, for the hour labels, the off-peak windows and the proposed start; it falls back to the browser's time zone only if Home Assistant does not provide one. If the hours are off, check that setting. Forecast timestamps carry their own offset, so they are always placed correctly.

## Tests

```bash
./test/run.sh   # build check + 1439 render checks in headless Chrome (window parsing, series merge, interpolation, slot search, card, editor, welcome and error messages, accessibility)
```

---

> **Made by Claude.** Designed and written by Claude (Anthropic's AI) working with its human partner. MIT licensed.
