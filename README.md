<p align="center"><img src="assets/logo.png" alt="SF Horizon logo" width="128"></p>

# SF Horizon

**"When should I start the dishwasher?"** A Lovelace card that puts the next 24 hours of **solar forecast**, your **off-peak tariff windows** and your **house baseline** on one chart — and tells you the best time to start a heavy appliance.

**In one sentence:** SF Horizon is a card for your Home Assistant dashboard that tells you *when* to run the dishwasher, the washing machine or the car charger so that sunshine (or the cheap night tariff) pays for it. It is made for people with **solar panels and a solar-forecast integration**, or with an **off-peak (cheap-hours) tariff**; with only a tariff and no panels it still proposes the cheapest start. You configure it in the **visual editor**; YAML is only needed to offer several appliances.

[![HACS Default](https://img.shields.io/badge/HACS-default-41BDF5.svg)](https://hacs.xyz)
[![Live demo](https://img.shields.io/badge/live-demo-00e5ff)](https://khrom06.github.io/SF-Horizon/)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

<p align="center"><img src="assets/horizon.png" alt="SF Horizon card, dark and light" width="780"></p>

<p align="center"><img src="assets/horizon.gif" alt="SF Horizon card: the best start window for each appliance moves with the solar forecast, falling back on off-peak hours" width="560"></p>
<p align="center"><sub>Animated with the real card and invented data ("Alex", fake sensors): not a real home. <a href="https://khrom06.github.io/SF-Horizon/">Try it live</a>.</sub></p>

Same HUD look (a dark, glowing "cockpit screen") as [SF Cards](https://github.com/khrom06/SF-Cards): the cards sit side by side on one dashboard.

> **Why this exists.** The Energy dashboard shows what *happened*. The numbers you need to decide *when to run a load* (forecast, tariff windows, current consumption) already live in Home Assistant, but nothing puts them together. SF Horizon does the arithmetic in the browser and shows its reasoning on the chart.

## Requirements: a solar forecast, or off-peak hours

One of these is enough:

1. **Your Energy dashboard already has a solar forecast** (Forecast.Solar, Solcast, Open-Meteo… chosen in **Settings → Dashboards → Energy**, on your solar panels). Leave the forecast empty in the card: it uses that one by itself, read once an hour. This is how **Forecast.Solar**, built into Home Assistant, feeds the card.
2. **A forecast sensor**, chosen in the card. It needs a **`watts` attribute**: a list of "date and time → expected watts" pairs (see it in **Settings → Tools → States**, *Developer tools* on older versions: search the sensor, open *Attributes*). A **`wh_period_15m`** attribute works too. **Open-Meteo Solar Forecast** (from the Marketplace) has such sensors: *Estimated energy production - today* and *… - tomorrow*.
3. **Off-peak hours only**, without panels: the card proposes the cheapest start.

## Installation

### Home Assistant 2026.11 and later: Marketplace

1. Open **Settings → Marketplace** and search for **SF Horizon**.
2. Open it and press **Install**.
3. **Reload your browser** (or close and reopen the app). Home Assistant loads the card for you, and offers the updates in **Settings** like any other.

[![Open in Home Assistant](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=khrom06&repository=SF-Horizon&category=dashboard)

<details><summary>It is not in the list?</summary>

In the Marketplace, choose **Add from link** and paste `https://github.com/khrom06/SF-Horizon`, category **Dashboard**. The Marketplace may ask you to connect a (free) GitHub account first.

</details>

### Older versions: HACS

There is no Marketplace before 2026.11: install [HACS](https://hacs.xyz) first, then search for **SF Horizon** there, press **Download** and reload the browser.

<details><summary>By hand, or dashboards in YAML mode</summary>

* **By hand:** download `sf-horizon.js` from the [latest release](https://github.com/khrom06/SF-Horizon/releases/latest), copy it to `/config/www/`, then **Settings → Dashboards → ⋮ → Resources → Add resource**: URL `/local/sf-horizon.js`, type **JavaScript module**. Reload the browser.
* **YAML mode:** the resource is not added for you. Add it yourself:

```yaml
resources:
  - url: /hacsfiles/SF-Horizon/sf-horizon.js
    type: module
```

</details>

### Add the card

Edit a dashboard → **Add card** → search for **SF Horizon**. If your installation has a solar-forecast sensor as described above, the card arrives **already pointing at today's (and tomorrow's) forecast sensor**; otherwise it uses the forecast of your Energy dashboard, and if there is none it shows a short welcome message.

## Configuration

Everything below is available in the **visual editor** (forecast sensors, off-peak windows, prices, baseline, horizon, one appliance, colours and style), except the list of several appliances (`loads`), which is YAML-only; the editor keeps it untouched, and writes only the fields you actually change (it never adds a default value to your YAML).

**Words used here**

* **Off-peak windows**: the hours when electricity is cheaper under your tariff (in France *heures creuses*), written `HH:MM-HH:MM`, 24-hour clock; a window may cross midnight (`22:00-06:00`). Leave empty if you pay one price all day.
* **Baseline**: the power your house uses anyway (fridge, standby, box...) in watts. Solar production first covers the baseline; only what is left is "available" for the appliance. Give a typical value (`baseline_w`), or a live consumption sensor (`consumption`) to use instead. Most homes should give a typical value: with a live sensor, the card assumes that the house will use the same power all day as right now, so the advice moves while the oven is on.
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
consumption: sensor.house_power                     # optional: use the live consumption as the baseline instead (W, kW or MW)
surplus: sensor.solar_surplus                       # optional: shows the current surplus
loads:                                              # appliances to choose from; or just load_w / load_hours
  - { name: Dishwasher, power: 1200, hours: 2 }
  - { name: EV 3 kW,    power: 3000, hours: 3 }
hours: 24                                           # horizon, 6–48
theme: auto                                         # see "Colours and style" below
```

**Panels on several roofs.** Give a list: the sensors of the same day are added up.

```yaml
forecast: [sensor.east_today, sensor.west_today]
forecast_tomorrow: [sensor.east_tomorrow, sensor.west_tomorrow]
```

**Colours and style.** Edit the card, open **Colours and style** at the top: dark, light, the colours of Home Assistant or your own two colours, and three styles (Neon, Calm, Glass). Nothing to write.

<p align="center"><img src="assets/anim/styles.gif" alt="The same card in Neon, Calm, Glass and with chosen colours" width="420"></p>

- **All your SF cards at once:** press **Use this look for all my SF cards** (administrators only), then press it again to confirm. SF Cards and the other SF projects follow too, once updated.
- **One card only:** choose what you want and save. What is written on a card always wins.
- **Glass** lets the background of the dashboard show through. It looks best with a background picture. If a tablet gets slow, choose **Calm**.

In YAML, or in your own Home Assistant theme file (a line such as `sf-look: calm`):

| Option | Theme variable | Values |
|---|---|---|
| `theme` | `--sf-theme` | `auto` (follows Home Assistant, what you get if you choose nothing), `dark`, `light`, `ha` (the colours of Home Assistant), `custom` (your colours) |
| `background` | `--sf-background` | with `custom`: `"#rrggbb"` |
| `accent` | `--sf-accent` | `cyan` (default), `amber`, `green`, `pink`, `red` or `"#rrggbb"` |
| `look` | `--sf-look` | neon if you choose nothing, `calm` (no glow, no corner brackets), `glass` |
| `glass` | `--sf-glass` | with `look: glass`: `frosted`, `balanced` (default), `clear` |
| `motion` | `--sf-motion` | `"off"` stops every animation (your device's *reduce motion* setting is followed anyway). Not in the visual editor |

Numbers and times follow your Home Assistant profile (decimal comma, 12 or 24 hours).

### How the best start is chosen

For every 15-minute start time in the horizon, the card simulates the run:

1. **Solar available** at each step = forecast − baseline (never below 0).
2. **Covered share** = what the available solar covers of the appliance's power.
3. **The cheapest run wins**: what is taken from the grid, at the price of each hour; the sun is free. At the same cost, the run with the most sun wins, then the earliest.

Two things follow. If you give both prices, a run at night can beat a half-sunny one, when it really costs less. If you give no price, off-peak electricity is counted at half the peak price, only to rank the runs: **no cost is shown**. With off-peak hours, both prices are needed to show a cost. Solar power is counted as free, even if you are paid for what you export.

With no solar at all (winter nights) the cheapest tariff window wins. With no forecast sensor and no off-peak windows the card says so instead of guessing.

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
* **"Pick your solar forecast"**: no forecast is chosen, your Energy dashboard has none, and there are no off-peak windows. Do one of the three.
* **"Forecast sensor not found: sensor.…"**: the entity id does not exist (typo, or the integration is not installed or was renamed). Pick the sensor again in the editor, or look up its id in **Settings → Tools → States**.
* **"No forecast data in …: the sensor must have a “watts” attribute"**: the sensor exists but has no `watts` (or `wh_period_15m`) attribute; see [Requirements](#requirements-a-solar-forecast-or-off-peak-hours).
* **The chart is flat**: the forecast is 0 W at night, and the card draws nothing beyond the data it has (add the "tomorrow" sensor to see past midnight).
* **Hours look shifted**: the card uses the time zone configured in Home Assistant (**Settings → System → General**), which is the house's, for the hour labels, the off-peak windows and the proposed start; it falls back to the browser's time zone only if Home Assistant does not provide one. If the hours are off, check that setting. Forecast timestamps carry their own offset, so they are always placed correctly.

## Uninstall

1. Remove the card from your dashboards.
2. **Settings → Marketplace → SF Horizon → ⋮ → Remove** (or the same in HACS). If you installed the file by hand, delete it from `/config/www/` and remove its line in **Settings → Dashboards → ⋮ → Resources**.
3. Reload the browser. Nothing else is left behind: the card stores nothing in Home Assistant.

## Tests

```bash
./test/run.sh   # build check + about 1,450 render checks in headless Chrome (window parsing, series merge, interpolation, slot search, card, editor, welcome and error messages, accessibility)
```

---

> **Made by Claude.** Designed and written by Claude (Anthropic's AI) working with its human partner. MIT licensed.
