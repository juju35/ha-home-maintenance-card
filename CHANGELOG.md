# Changelog

## 1.2.0 - 2027-01-01

### Features
- **`animations: false`**: stops everything that moves in one card, its animations and its transitions, and keeps its states and its buttons. In YAML and in the visual editor, for the card. Nothing changes without it, and the reduced motion setting of the system still stops them everywhere.

## 1.1.1 - 2027-01-01

### Fixes
- **Header icon**: the card now shows a Material Design icon, as on the other cards.

### Performance
- The JavaScript files of the release are minified: they are about a quarter smaller, so dashboards download and read them faster. Nothing else changes.

## 1.1.0 - 2026-12-19

### Features

- Illustrated header workshop: pegboard wall with hanging tools, a wall calendar marked green / amber / red with the service status, a wrench that wiggles when service is due, a status LED on the toolbox, a workbench ground bar and a longer title before truncation.
- Header animations loop seamlessly over 4 s (negative delays, periods dividing 4 s); README GIFs now cover the full loop.

## 1.0.1 - 2026-12-17

### Fixes

- Before updating a helper or pressing a reset button, the card saves a pending expense locally. If the browser cannot store it, the command is blocked. If confirmation is interrupted, check the device or helper in Home Assistant and choose **Keep expense** or **Discard expense**. Neither choice repeats the command. Pending expenses are excluded from annual totals and included in JSON exports.

## 1.0.0 - 2026-12-17

### Fixes

- Replace the README header icon with the official tinted MDI badge (`mdi:wrench-clock`) and align all `README.md` sections with the card family.
- Add release, release-notes, branch cleanup and stale workflows (`.github/workflows/release.yml` and helpers).
- Include maintenance status animations and generated GIF previews in documentation.

## 0.1.0 - 2026-12-17

### Features

- Track service intervals in days or cumulative usage and record completed maintenance.
- Add light and dark illustrations, a visual editor and English and French translations.
