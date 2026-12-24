<!-- readme:header-start -->
<!-- ha-marketplace:exclude-start -->
<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=03a9f4&height=200&section=header&text=db-infoscreen&fontSize=44&fontColor=ffffff&fontAlignY=40&desc=db-infoscreen%20Homeassistant%20fetching%20%28superior%20of%20ha-deutschebahn%29&descAlignY=68&descSize=18" alt="db-infoscreen Banner" width="100%">
</p>
<!-- ha-marketplace:exclude-end -->

# db-infoscreen

<!-- ha-marketplace:exclude-start -->
[![CI](https://github.com/FaserF/ha-db_infoscreen/actions/workflows/ci.yml/badge.svg)](https://github.com/FaserF/ha-db_infoscreen/actions/workflows/ci.yml)
[![Downloads (Current release)](https://img.shields.io/github/downloads/FaserF/ha-db_infoscreen/latest/db_infoscreen.zip?label=Downloads%20(Current%20release)&style=flat-square)](https://github.com/FaserF/ha-db_infoscreen/releases)
[![GitHub Release](https://img.shields.io/github/v/release/FaserF/ha-db_infoscreen?style=flat-square)](https://github.com/FaserF/ha-db_infoscreen/releases)
[![License](https://img.shields.io/github/license/FaserF/ha-db_infoscreen.svg?style=flat-square)](LICENSE)
[![Home Assistant Marketplace (fka HACS)](https://img.shields.io/badge/HA-Marketplace-blue.svg?style=flat-square)](https://my.home-assistant.io/redirect/marketplace_repository/?repository=FaserF/ha-db_infoscreen&category=integration)
[![Add to Home Assistant](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=db_infoscreen)
[![Flagship Website](https://img.shields.io/badge/website-Live_Site-red.svg?style=flat-square)](https://faserf.github.io/ha-db_infoscreen/)
[![Live Demo](https://img.shields.io/badge/demo-Interactive_Board-success.svg?style=flat-square)](https://faserf.github.io/ha-db_infoscreen/demo/)
[![Documentation](https://img.shields.io/badge/docs-Complete_Reference-blue.svg?style=flat-square)](https://faserf.github.io/ha-db_infoscreen/docs/)
<!-- ha-marketplace:exclude-end -->

db-infoscreen Homeassistant fetching (superior of ha-deutschebahn)

## 🧭 Quick Links

| | | | |
| :--- | :--- | :--- | :--- |
| [🌐 Website](https://faserf.github.io/ha-db_infoscreen/) | [🚀 Live Demo](https://faserf.github.io/ha-db_infoscreen/demo/) | [📖 Docs](https://faserf.github.io/ha-db_infoscreen/docs/) | [🐛 Issues](https://github.com/FaserF/ha-db_infoscreen/issues) |
| [📦 Installation](#-installation) | [🏠 All HA Projects](https://fabiseitz.de/ha) | [❤️ Support](#-support-this-project) | [📄 License](#-license) |
<!-- readme:header-end -->

<!-- readme:docs-start -->
## 📖 Documentation & Guides

> Browse the interactive documentation UI at **[https://faserf.github.io/ha-db_infoscreen/docs/](https://faserf.github.io/ha-db_infoscreen/docs/)** — featuring full-text search, dark/light mode, configuration guides, and FAQ.

[📦 Installation](https://faserf.github.io/ha-db_infoscreen/docs/installation/) · [⚙️ Configuration](https://faserf.github.io/ha-db_infoscreen/docs/configuration/) · [🛠️ Troubleshooting](https://faserf.github.io/ha-db_infoscreen/docs/troubleshooting/) · [🧪 Development](https://faserf.github.io/ha-db_infoscreen/docs/development/) · [🛡️ Security](https://faserf.github.io/ha-db_infoscreen/docs/security/) · [📄 Entities](https://faserf.github.io/ha-db_infoscreen/docs/entities/) · [📄 Automations](https://faserf.github.io/ha-db_infoscreen/docs/automations/) · [📄 Services](https://faserf.github.io/ha-db_infoscreen/docs/services/)
<!-- readme:docs-end -->

<!-- readme:auto-start -->

## 🏗️ Architecture Overview

db-infoscreen Homeassistant fetching (superior of ha-deutschebahn) (`v2026.11.3-dev0`)

- **Type:** `ha-integration`
- **Repository:** `https://github.com/FaserF/ha-db_infoscreen`
- **HA Domain:** `db_infoscreen` (`cloud_polling`)
- **Detected CLI Flags:** 7 option(s)

## 📋 Prerequisites

- Home Assistant `2025.1.0+`
- HACS / Home Assistant Marketplace (recommended) or manual copy

## 🚀 Quickstart

1. Install via **Home Assistant Marketplace (fka HACS)** or copy `custom_components/db_infoscreen` into your HA `/config/custom_components/`.
2. Restart Home Assistant.
3. Go to **Settings → Devices & Services → Add Integration** and select **db-infoscreen**.

## ⚙️ Configuration

| Key | Scope | Type | Description |
| :--- | :--- | :--- | :--- |
| `server_type` | `config:user, config:reconfigure, options:server_options` | `string/auto` | Server Type |
| `server_url` | `config:user, config:reconfigure, options:server_options` | `string/auto` | Server URL/IP (e.g. `http://your-server:8092` or Home Assistant Add-on URL `http://127.0.0.1:8092`) |
| `station` | `config:station_search, config:choose, config:reconfigure, options:user` | `string/auto` | Station Name |
| `data_source` | `config:station_search, config:advanced, config:manual_config, config:reconfigure, options:user, options:advanced_options` | `string/auto` | Data Source (Standard used for trains) |
| `back` | `config:choose` | `string/auto` | ← Back (Change Search / Data Source) |
| `next_departures` | `config:details, config:manual_config, options:user, options:general_options` | `string/auto` | Number of Upcoming Departures to show |
| `update_interval` | `config:details, config:manual_config, options:general_options` | `string/auto` | Update Interval (minutes) |
| `walk_time` | `config:details, options:general_options` | `string/auto` | Walk Time to Station (minutes) |
| `advanced` | `config:details` | `string/auto` | Show Advanced Options (Filter Settings / Special Handling) |
| `paused` | `config:details, options:general_options` | `string/auto` | Pause periodic updates (Stop data fetching) |
| `hidelowdelay` | `config:advanced, options:display_options` | `string/auto` | Hide Low Delays (under 5 mins) |
| `drop_late_trains` | `config:advanced, options:advanced_options` | `string/auto` | Remove trains that are already gone |
| `deduplicate_departures` | `config:advanced, options:advanced_options` | `string/auto` | Filter out duplicate entries |
| `detailed` | `config:advanced, options:display_options` | `string/auto` | Show Detailed Information |
| `past_60_minutes` | `config:advanced, options:advanced_options` | `string/auto` | Include departures from the last 60 minutes |
| `keep_route` | `config:advanced, options:advanced_options` | `string/auto` | Keep full route details (intermediate stops) |
| `keep_endstation` | `config:advanced, options:advanced_options` | `string/auto` | Keep departure even if this is the end station |
| `offset` | `config:advanced, options:general_options` | `string/auto` | Time Offset (HH:MM) |
| `admode` | `config:advanced, options:display_options` | `string/auto` | Display Mode (Arrival vs Departure) |
| `platforms` | `config:advanced, config:manual_config, options:user, options:filter_options` | `string/auto` | Filter by Platforms (comma separated, e.g. 1, 2, 5-7) |
| `via_stations` | `config:advanced, config:manual_config, options:user, options:filter_options` | `string/auto` | Filter by Via Stations (comma separated) |
| `via_stations_logic` | `config:advanced, config:manual_config, options:filter_options` | `string/auto` | Via Station Search Logic (AND = all must match, OR = at least one) |
| `direction` | `config:advanced, options:user, options:filter_options` | `string/auto` | Filter by Final Destination |
| `excluded_directions` | `config:advanced, options:filter_options` | `string/auto` | Exclude Final Destinations |
| `ignored_train_types` | `config:advanced, options:filter_options` | `string/auto` | Ignored Train Types (e.g. 'ICE') |
| `show_occupancy` | `config:advanced, options:display_options` | `string/auto` | Show Occupancy Information (if available) |
| `max_size_bytes` | `config:advanced, options:advanced_options` | `string/auto` | Maximum JSON Size (Bytes) |
| `exclude_cancelled` | `config:advanced, options:filter_options` | `string/auto` | Remove Cancelled Trains |
| `favorite_trains` | `config:advanced, options:filter_options` | `string/auto` | Multiple Favorite Trains (comma separated e.g. 'ICE 1, RE 2') |
| `deduplicate_key` | `config:advanced, options:advanced_options` | `string/auto` | Custom Deduplication Key (e.g. ｛line｝ - Leave empty for default: ｛journeyID｝｛journeyId｝｛id｝｛key｝｛trainNumber｝) |
| `privacy_accepted` | `config:privacy` | `string/auto` | I understand and accept this data processing |
| `sentinel_issues_opt_in` | `config:privacy` | `string/auto` | Optional: Share redacted error & diagnostic reports via HA Sentinel |
| `sentinel_analytics_opt_in` | `config:privacy` | `string/auto` | Optional: Share anonymous usage counters via HA Sentinel |
| `cache_ttl` | `options:general_options` | `option` | Cache TTL (seconds) |
| `calendar_event_duration` | `options:general_options` | `option` | Calendar Event Duration (minutes) |
| `calendar_only_favorites` | `options:general_options` | `option` | Calendar: Only include favorite trains |
| `calendar_only_delayed` | `options:general_options` | `option` | Calendar: Only include delayed trains |
| `enable_text_view` | `options:display_options` | `option` | Enable Simplified Text View |
| `text_view_template` | `options:display_options` | `option` | Template for Simplified Text View |

## 🔌 Services & Endpoints

**Home Assistant Services:** `db_infoscreen.refresh_departures`, `db_infoscreen.set_offset`, `db_infoscreen.set_paused`, `db_infoscreen.track_connection`, `db_infoscreen.watch_train`

## 🔗 Automatic FaserF Ecosystem Connectors

| Connector | Protocol | Integration |
| :--- | :--- | :--- |
| **Home Assistant Supervisor / Core** | `native` | Standardized `faserf-ha-templates` / `faserf-addon-sdk` lifecycle & repairs |

## 🛠️ Troubleshooting

- `addon_install_error`: Failed to install the DBF (DB-Infoscreen) Add-on. Please check the Supervisor logs.
- `cannot_connect`: Could not connect to the server. Please check your internet connection.
- `cannot_connect_faserf`: Could not connect to the FaserF server. Please note: The FaserF server (dbf.fabiseitz.de) is a privately hosted server. 24/7 availability cannot be guaranteed, but it is attempted.
- `cannot_connect_official`: Could not connect to the official server. Please note: The official server (dbf.finalrewind.org) is a privately hosted server. 24/7 availability cannot be guaranteed, but it is attempted.
- `invalid_auth`: Invalid authentication credentials.
- `invalid_url`: Invalid URL format.
- `max_sensors_reached`: Maximum number of departure boards reached (30).
- `no_results`: No matching results found. Please adjust your search.
- `no_stations_found`: No matching stations found. You can try a different search term or use Manual Entry.
- `privacy_required`: Please confirm the data processing notice to continue.
- `station_ambiguous`: ⚠️ The station name is ambiguous. Please be more specific or check the selected Data Source.
- `station_invalid`: ❌ Could not retrieve data for this station. {error_detail}

<!-- readme:auto-end -->

<!-- readme:install-start -->
<!-- ha-marketplace:exclude-start -->
## 📦 Installation

### Home Assistant Marketplace (fka HACS) (Recommended)

1. Open **Home Assistant Marketplace** (or **HACS**) in Home Assistant.
2. Search for **ha-db_infoscreen** (or add `https://github.com/FaserF/ha-db_infoscreen` as a custom repository).
3. Download the integration and restart Home Assistant.
4. Add the integration via **Settings → Devices & Services → Add Integration** (`db_infoscreen`).

> 💡 **Browse all FaserF Home Assistant integrations & add-ons:** [https://fabiseitz.de/ha](https://fabiseitz.de/ha)

<!-- ha-marketplace:exclude-end -->
<!-- readme:install-end -->

<!-- readme:support-start -->
## ❤️ Support This Project

> I maintain this project in my **free time** — bug hunting, new features, and testing on real hardware. Every donation helps keep open-source projects independent and 100% free.

<div align="center">

[![GitHub Sponsors](https://img.shields.io/badge/Sponsor%20on-GitHub-%23EA4AAA?style=for-the-badge&logo=github-sponsors&logoColor=white)](https://github.com/sponsors/FaserF)&nbsp;&nbsp;
[![PayPal](https://img.shields.io/badge/Donate%20via-PayPal-%2300457C?style=for-the-badge&logo=paypal&logoColor=white)](https://paypal.me/FaserF)

</div>

More sponsorship options: [https://github.com/sponsors/FaserF](https://github.com/sponsors/FaserF)
<!-- readme:support-end -->

<!-- readme:footer-start -->
## 🤖 Autonomous Agent Commands

Interact with `faserf-hermes-agent[bot]` in issues and pull requests:

- `@faserf-hermes-agent review` — Request an on-demand automated code review.
- `@faserf-hermes-agent resolve` — Request autonomous investigation and bugfix PR generation.
- `@faserf-hermes-agent help` — Display supported commands and capabilities.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome via the [issues page](https://github.com/FaserF/ha-db_infoscreen/issues).

## 📄 License

Distributed under the [MIT License](LICENSE).
<!-- readme:footer-end -->
