# World Clock (Analog + Digital) — Static Website

A lightweight, multi-page world clock website that supports:
- Multiple clocks on the dashboard
- Analog and digital views for each clock
- Global **12h/24h** toggle and optional seconds
- **AM/PM** label in 12-hour mode
- Searchable **All Timezones** page (uses IANA time zones from the browser)
- **Detail** page for any single time zone
- **Stopwatch** page with laps
- Per-clock theme that changes with local time (morning/afternoon/night)

## Pages
- `index.html` — Dashboard with multiple clocks. Add new zones from the select menu.
- `timezone.html?tz=Asia/Kolkata` — Detail page for a single time zone.
- `all-timezones.html` — Search and click to open any zone.
- `stopwatch.html` — Simple stopwatch with laps.

## How it works
- Uses the built-in `Intl.DateTimeFormat` with the `timeZone` option to compute times accurately without external libraries.
- Tries to read the full list of IANA time zones via `Intl.supportedValuesOf('timeZone')` (supported in modern browsers). Falls back to a small list if unavailable.
- Analog clock is rendered with CSS transforms (no canvas).

## Run
Open `index.html` in any modern browser (Chrome 100+, Edge, Firefox, Safari). No server is required.
