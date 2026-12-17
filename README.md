# ha-home-maintenance-card

<!-- ha-marketplace:exclude-start -->
[![Marketplace](https://img.shields.io/badge/Marketplace-Custom-41BDF5.svg)](https://www.home-assistant.io/integrations/marketplace/)
[![HACS Validation](https://github.com/juju35/ha-home-maintenance-card/actions/workflows/hacs.yml/badge.svg)](https://github.com/juju35/ha-home-maintenance-card/actions/workflows/hacs.yml)
[![Validate](https://github.com/juju35/ha-home-maintenance-card/actions/workflows/validate.yml/badge.svg)](https://github.com/juju35/ha-home-maintenance-card/actions/workflows/validate.yml)
[![Lint](https://github.com/juju35/ha-home-maintenance-card/actions/workflows/lint.yml/badge.svg)](https://github.com/juju35/ha-home-maintenance-card/actions/workflows/lint.yml)
[![Release](https://img.shields.io/github/v/release/juju35/ha-home-maintenance-card)](https://github.com/juju35/ha-home-maintenance-card/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://github.com/juju35/ha-home-maintenance-card/blob/main/LICENSE)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-FFDD00?logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/julienstep9)
<!-- ha-marketplace:exclude-end -->

<p align="center"><img src="images/icon.svg" alt="Home Maintenance Card" width="120"></p>

Rank service tasks by elapsed time, meter usage or remaining filter life with an illustrated Lovelace card for Home Assistant. Record confirmed service actions in dedicated Home Assistant helpers. Track parts, export the local log and compare annual costs with a budget.

[![Add to the Marketplace](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-home-maintenance-card&category=plugin)

| Card | Type | What it shows |
|---|---|---|
| [Home Maintenance](#home-maintenance) | `custom:home-maintenance-card` | Rank service tasks by elapsed time, meter usage or remaining filter life. |

| Light | Dark |
|---|---|
| <img src="screenshots/card.png" alt="card light" width="400"> | <img src="screenshots/card-dark.png" alt="card dark" width="400"> |

## Features

- Rank service tasks by elapsed time, meter usage or remaining filter life.
- Record confirmed service actions in dedicated Home Assistant helpers.
- Track parts, export the local log and compare annual costs with a budget.
- Illustrated header, status pill, responsive tiles, light and dark themes.
- Visual editor and YAML configuration. English and French are bundled.

## Supported integrations

- Date and number helpers
- Cumulative sensors
- Filter reset buttons

## Prerequisites

Home Assistant 2024.8 or later. A dedicated date helper, a cumulative meter with a baseline helper, or a filter life sensor.

<!-- ha-marketplace:exclude-start -->
## Installation

### Via the Marketplace (recommended)

After the first release, add [juju35/ha-home-maintenance-card](https://github.com/juju35/ha-home-maintenance-card) as a custom **Dashboard** repository in the Marketplace or HACS. Install **Home Maintenance Card** and reload your browser.

### Manual

1. Download `home-maintenance-card.js` from the [latest release](https://github.com/juju35/ha-home-maintenance-card/releases/latest) or build it locally following [Development](#development).
2. Copy the file to `/config/www/`.
3. Add `/local/home-maintenance-card.js` as a JavaScript module under **Settings → Dashboards → Resources**.
4. Reload the browser and open the dashboard card picker.
<!-- ha-marketplace:exclude-end -->

## Configuration

### Home Maintenance

```yaml
type: custom:home-maintenance-card
title: VMC
last: input_datetime.vmc_service
interval: 90
```

| Option | Meaning and default |
|---|---|
| `title` | Optional heading |
| `items` | Equipment list, one object per task |
| `name` | Label for a list entry |
| `kind` | Equipment illustration key |
| `last` | Date helper for the last service |
| `interval` | Service interval in days or meter units (90) |
| `usage` | Cumulative meter or manual number helper |
| `baseline` | Number helper for the last service reading |
| `unit` | Meter unit override |
| `remaining` | Sensor with remaining filter life in percent |
| `reset` | Dedicated filter reset button |
| `reference` | Consumable part number |
| `cost` | Expense per service (0) |
| `budget` | Annual spending target |
| `currency` | Display currency (Home Assistant currency or EUR) |
| `journal` | Stable ID for the local log |

## Equipment register

```yaml
type: custom:home-maintenance-card
journal: household
budget: 360
currency: EUR
items:
  - name: Ventilation
    kind: ventilation
    last: input_datetime.ventilation_cleaned
    interval: 90
    reference: G4
    cost: 18
  - name: Coffee
    kind: coffee
    usage: input_number.cups
    baseline: input_number.cups_at_service
    interval: 250
    unit: cups
    cost: 6
  - name: Purifier
    kind: purifier
    remaining: sensor.filter_percent_left
    reset: button.reset_filter
    reference: HEPA
    cost: 38
```

Items inherit card defaults. Use a separate helper per item. Percentage remaining (0–100) takes precedence. Only assign a dedicated filter reset button. The confirmation identifies the exact helper or reset button. Without one, the item is read-only. Usage can be a manually edited input_number. Sort order is elapsed fraction, including overdue items, then missing readings.

Illustration keys: ventilation, ac, pellet, softener, vacuum, purifier, coffee, osmosis, pool. Use cumulative hours for AC or pool, mass for pellets, regeneration count for softeners, area for vacuums or volume for osmosis. Use one consistent currency per journal.

The annual total covers costs entered by successful card actions in this browser profile and HA user. The optional journal ID keeps the log stable when adding devices. Without it, the set of helpers identifies the register. Export JSON before clearing site data or changing journals. The log does not include manual changes made elsewhere. Helper values remain in Home Assistant.

## Screenshots

Additional views with simulated data.

| Light | Dark |
|---|---|
| <img src="screenshots/card-narrow.png" alt="card-narrow light" width="400"> | <img src="screenshots/card-narrow-dark.png" alt="card-narrow dark" width="400"> |

## How it works

Create a dedicated date helper with a date and no time, and initialize it to the last service date. Calendar days use the Home Assistant time zone. Use whole days.

For cumulative usage, replace `last` with both of these keys and set the interval in meter units.

```yaml
usage: sensor.filter_runtime_hours
baseline: input_number.filter_last_service_hours
```

Initialize the number helper with the previous reading and allow a sufficient range and precision. A reset meter requires manual baseline correction. Usage takes precedence over date mode. After confirmation the button writes today's date or the current meter reading to the dedicated helper. History depends on Home Assistant Recorder.

## Development

Use Node.js 22. The build reads the module order from `src/index.js` and creates `dist/home-maintenance-card.js`. Generated files stay out of Git.

```sh
npm ci
npm run check
npm test
npx playwright install chromium
npm run screenshots
python3 scripts/check_screenshots.py
```

Set `CHROME_CHANNEL=chrome` to use an installed Chrome browser. The screenshots use local mock states only.

### Releasing

Keep the version in package.json, package-lock.json and CHANGELOG.md aligned. Attach the built JavaScript file to the matching GitHub release.

## Translations

| Language | Source |
|---|---|
| English | [en.js](src/i18n/en.js) |
| Français | [fr.js](src/i18n/fr.js) |

Use the same keys in each dictionary and register new languages in [strings.js](src/i18n/strings.js).

## Credits

Shared card tooling and layout conventions from [juju35’s Water Softener Card](https://github.com/juju35/ha-water-softener-card).

## License

[MIT](LICENSE)

## Support

<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="50"></a>
