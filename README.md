# Home Maintenance

Track service intervals in days or cumulative usage and record completed maintenance. English and French UI with a visual editor.

![Example with simulated data](preview.png)

## Install

Add this repository as a custom dashboard repository in HACS, or copy
`dist/home-maintenance-card.js` into `config/www/` and register `/local/home-maintenance-card.js` as a JavaScript module in Dashboard resources. Reload the browser.

## Example

```yaml
type: custom:home-maintenance-card
title: VMC
last: input_datetime.vmc_service
interval: 90
```

Create a dedicated date helper with a date and no time, and initialize it to the last service date. Calendar days use the Home Assistant time zone. Use whole days.

For cumulative usage, replace `last` with both of these keys and set the interval in meter units.

```yaml
usage: sensor.filter_runtime_hours
baseline: input_number.filter_last_service_hours
```

Initialize the number helper with the previous reading and allow a sufficient range and precision. A reset meter requires manual baseline correction. Usage takes precedence over date mode. After confirmation the button writes today's date or the current meter reading to the dedicated helper. History depends on Home Assistant Recorder.

Override the heading with `title`. Duplicate the card for additional targets.
All calculations run in the browser while the dashboard is open.

## Development

Use Node.js 20 or later. No dependencies. Run `npm test` and `npm run build` and commit the regenerated file in `dist/`.

## Narrow layout in dark mode

![Dark preview with simulated data](dark.png)
