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

<p align="center"><img src="https://raw.githubusercontent.com/juju35/ha-home-maintenance-card/main/images/icon.svg" alt="Home Maintenance Card" width="120"></p>

<p align="center">💛 <b>Free and open source.</b> Support my work with a coffee or a <a href="https://github.com/juju35/ha-home-maintenance-card">star on GitHub ⭐</a><br>
<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="36"></a></p>

Rank service tasks by elapsed time, meter usage or remaining filter life with an illustrated Lovelace card for Home Assistant. Record confirmed service actions in dedicated Home Assistant helpers. Track parts, export the local log and compare annual costs with a budget.

A single date helper can track a ventilation filter. Add cumulative meters, remaining-life sensors and separate service helpers to manage several appliances in the same card.

[![Open your Home Assistant instance and open a repository inside the Marketplace.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-home-maintenance-card&category=plugin)

| Card | Type | What it shows |
|---|---|---|
| [Home Maintenance](#home-maintenance) | `custom:home-maintenance-card` | Rank service tasks by elapsed time, meter usage or remaining filter life. |

| Home Maintenance Card | Home Maintenance Card (dark) |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-home-maintenance-card/main/screenshots/card.png" alt="Home Maintenance" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-home-maintenance-card/main/screenshots/card-dark.png" alt="Home Maintenance, dark" width="400"> |

## Features

- **Illustrated 90 px header** with a toolbox gauge for the most urgent item and a separate illustration for each equipment type.
- **Three tracking modes** using calendar days, cumulative meter differences or remaining filter life.
- **Service queue** sorted by the fraction of the interval consumed, including overdue tasks.
- **Confirmed service action** showing the target helper or reset button and the amount recorded.
- **Parts and expenses** with references, annual totals, remaining budget and JSON export of the local log.
- **Visual editor**, YAML configuration, light and dark themes, narrow layouts and [22 languages](#translations).

## Supported integrations

| Integration | What the cards use |
|---|---|
| [Input datetime](https://www.home-assistant.io/integrations/input_datetime/) | Store the last service date in a dedicated date helper. |
| [Input number](https://www.home-assistant.io/integrations/input_number/) | Store a baseline or enter a cumulative meter manually. |
| [Sensor](https://www.home-assistant.io/integrations/sensor/) | Read running hours, consumption, cycle counts, area or remaining filter life. |
| [Button](https://www.home-assistant.io/integrations/button/) | Optional dedicated filter reset command. |
| [Input button](https://www.home-assistant.io/integrations/input_button/) | Optional reset trigger for a user-defined automation. |

## Prerequisites

Home Assistant 2024.8 or later. A dedicated date helper, a cumulative meter with a baseline helper, or a filter life sensor.

<!-- ha-marketplace:exclude-start -->
## Installation

### Via the Marketplace (recommended)

Click the button below to add the repository directly:

[![Add to the Marketplace](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-home-maintenance-card&category=plugin)

Then click **Install**, and reload your browser when the Marketplace asks you to.

Or manually:

1. Open **Settings → Marketplace → Add from link** (top right; this needs a GitHub account connected)
2. Add `https://github.com/juju35/ha-home-maintenance-card` — Type: **Dashboard**
3. Open **Home Maintenance Card** and click **Install**
4. Clear your browser cache and refresh

The Marketplace registers `/local/community/ha-home-maintenance-card/home-maintenance-card.js` for you.

### Manual

1. Download `home-maintenance-card.js` and the `home-maintenance-card.i18n.*.js` translation files from the [latest release](https://github.com/juju35/ha-home-maintenance-card/releases/latest)
2. Copy them all to `/config/www/` (without the translation files, the cards show in English)
3. Go to **Settings → Dashboards → Resources** → Add resource:
   - URL: `/local/home-maintenance-card.js`
   - Type: **JavaScript Module**
4. Clear your browser cache and refresh
<!-- ha-marketplace:exclude-end -->

## Configuration

Use the visual editor for the main settings or paste a YAML example into the dashboard code editor. Replace the example entity IDs with your own.

```yaml
# Minimal
type: custom:home-maintenance-card
last: input_datetime.ventilation_cleaned
```

```yaml
# Full example — Date, meter and filter modes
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

### Home Maintenance

| Option | Default | Description |
|---|---|---|
| `title` | Localized card name | Optional heading |
| `items` | — | Equipment list, one object per task |
| `name` | — | Label for a list entry |
| `kind` | — | Equipment illustration key |
| `last` | — | Date helper for the last service |
| `interval` | 90 | Service interval in days or meter units |
| `usage` | — | Cumulative meter or manual number helper |
| `baseline` | — | Number helper for the last service reading |
| `unit` | — | Meter unit override |
| `remaining` | — | Sensor with remaining filter life in percent |
| `reset` | — | Dedicated filter reset button |
| `reference` | — | Consumable part number |
| `cost` | 0 | Expense per service |
| `budget` | — | Annual spending target |
| `currency` | HA currency or EUR | Display currency |
| `journal` | Set of helpers | Stable ID for the local log |
| `language` | Auto | Override the Home Assistant language. See [Translations](#translations). |
| `animations` | `true` | The animations and the transitions: `false` stops everything that moves in this card, as the reduced motion setting of the system does for all of them |

### Equipment types

| `kind` | Measure | Example unit |
|---|---|---|
| `ventilation` | Time since cleaning | days |
| `ac` | Compressor runtime | h |
| `pellet` | Pellets consumed | kg |
| `softener` | Regenerations | cycles |
| `vacuum` | Area cleaned | m² |
| `purifier` | Remaining filter life | % |
| `coffee` | Drinks prepared | cups |
| `osmosis` | Filtered water | L |
| `pool` | Pump runtime | h |

## Screenshots

### Animations

| State | Light | Dark |
|---|---|---|
| Service due — swinging tools and calendar, pulsing red mark, wiggling wrench, blinking alarm LED, pulsing due gauge and equipment animations | <img src="https://raw.githubusercontent.com/juju35/ha-home-maintenance-card/main/screenshots/maintenance.gif" alt="Home Maintenance animated" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-home-maintenance-card/main/screenshots/maintenance-dark.gif" alt="Home Maintenance animated, dark" width="400"> |

### Home Maintenance

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-home-maintenance-card/main/screenshots/card.png" alt="Home Maintenance" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-home-maintenance-card/main/screenshots/card-dark.png" alt="Home Maintenance, dark" width="400"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-home-maintenance-card/main/screenshots/card-narrow.png" alt="Home Maintenance narrow" width="280"> | <img src="https://raw.githubusercontent.com/juju35/ha-home-maintenance-card/main/screenshots/card-narrow-dark.png" alt="Home Maintenance narrow, dark" width="280"> |

## How it works

Create a dedicated date helper with a date and no time, and initialize it to the last service date. Calendar days use the Home Assistant time zone. Use whole days.

For cumulative usage, replace `last` with both of these keys and set the interval in meter units.

```yaml
usage: sensor.filter_runtime_hours
baseline: input_number.filter_last_service_hours
```

Initialize the number helper with the previous reading and allow a sufficient range and precision. A reset meter requires manual baseline correction. Usage takes precedence over date mode. After confirmation the button writes today's date or the current meter reading to the dedicated helper. History depends on Home Assistant Recorder.

Items inherit card defaults. Use a separate helper per item. Percentage remaining (0–100) takes precedence. Only assign a dedicated filter reset button. The confirmation identifies the exact helper or reset button. Without one, the item is read-only. Usage can be a manually edited input_number. Sort order is elapsed fraction, including overdue items, then missing readings.

Illustration keys: ventilation, ac, pellet, softener, vacuum, purifier, coffee, osmosis, pool. Use cumulative hours for AC or pool, mass for pellets, regeneration count for softeners, area for vacuums or volume for osmosis. Use one consistent currency per journal.

The annual total covers costs entered by successful card actions in this browser profile and HA user. The optional journal ID keeps the log stable when adding devices. Without it, the set of helpers identifies the register. Export JSON before clearing site data or changing journals. The log does not include manual changes made elsewhere. Helper values remain in Home Assistant.

Before updating a helper or pressing a reset button, the card saves a pending expense locally. If the browser cannot store it, the command is blocked. If confirmation is interrupted, check the device or helper in Home Assistant and choose **Keep expense** or **Discard expense**. Neither choice repeats the command. Pending expenses are excluded from annual totals and included in JSON exports.

## Development

```bash
npm install
npm run build        # bundles src/ into dist/home-maintenance-card.js (+ one translation file per language)
npm run check        # builds and checks the card (run in CI)
npm test             # unit tests (node --test)
npm run screenshots  # renders the cards (and GIF animations, needs ffmpeg) with mock data into screenshots/
```

The source is split into ES modules under `src/` (entry `src/index.js`); `npm run build` assembles them (`scripts/bundle.mjs`) into the single file the Marketplace serves, and `scripts/i18n-split.mjs` extracts the 21 non-English translation tables.

`dist/` is not committed: `npm run build` creates it locally, CI builds it on every push, and the release workflow attaches the built files to the release, which is where the Marketplace installs it from. The screenshots are rendered by the **Screenshots** workflow on pull requests and committed to the pull request's branch as `juju35-screenshots[bot]`: do not edit or commit them by hand.

### Releasing

1. Bump `version` in `package.json` (and `package-lock.json`, with `npm install`)
2. Add a `## <version>` section at the top of [CHANGELOG.md](https://github.com/juju35/ha-home-maintenance-card/blob/main/CHANGELOG.md)
3. Merge to `main`, then run the **Release** workflow by hand (`gh workflow run release.yml`): it builds the card, creates the tag and the GitHub release with the changelog sections as notes, and attaches `home-maintenance-card.js` and its translation files

## Translations

The cards auto-detect the language from your Home Assistant settings. They use the full locale when translated (`sr-Latn`), otherwise its base language (`fr-FR` → `fr`, `pt-BR` → `pt`, European Portuguese), otherwise English. The following languages are supported.

| Language | Code |
|---|---|
| English | `en` |
| Français | `fr` |
| Deutsch | `de` |
| Español | `es` |
| Српски | `sr` |
| Srpski (latinica) | `sr-Latn` |
| Italiano | `it` |
| Nederlands | `nl` |
| Português (European, including `pt-BR`) | `pt` |
| Polski | `pl` |
| Română | `ro` |
| Dansk | `da` |
| Svenska | `sv` |
| Български | `bg` |
| Русский | `ru` |
| Українська | `uk` |
| Magyar | `hu` |
| Slovenčina | `sk` |
| Čeština | `cs` |
| Slovenščina | `sl` |
| Latviešu | `lv` |
| Ελληνικά | `el` |

Set `language` in YAML or the visual editor to override the dashboard language.

```yaml
type: custom:home-maintenance-card
last: input_datetime.ventilation_cleaned
language: fr
```

Contributions for additional languages are welcome!

## Credits

Icons from [Material Design Icons](https://pictogrammers.com/library/mdi/).

## License

[MIT](https://github.com/juju35/ha-home-maintenance-card/blob/main/LICENSE)

## Support

If you find this project useful, you can support its development:

<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="50"></a>
