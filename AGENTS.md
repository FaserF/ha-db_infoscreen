# AI Agent Reference: ha-db_infoscreen

## 1. Rules & Token Efficiency
- Output: Bullet points only (<=5 items for changes), no pleasantries/filler/narration, default English (EN).
- Code/Files: Targeted reads (`StartLine`/`EndLine`). Markdown links only, no code echo. No unrequested plans/walkthroughs.
- Tests/Linters: Report failures only. Run specific test files (`pytest tests/<test_file>.py`).

## 2. Architecture (`custom_components/db_infoscreen`)
- `__init__.py`: Setup, coordinator, unload handlers.
- `sensor.py`, `binary_sensor.py`, `calendar.py`: Entity platforms.
- `config_flow.py`: UI setup and options flow.
- `utils.py`, `const.py`: Helpers and constants.
- `strings.json`, `translations/`: UI strings (EN/DE).

## 3. Standards & Hygiene
- **Non-blocking Async**: All I/O asynchronous via `aiohttp` or `hass.async_add_executor_job`. Never block the event loop.
- **Hygiene**: No `raise e` (use `raise ... from e` or naked `raise`). `except: pass` forbidden.
- **Translations**: Mirror `strings.json` changes into `translations/de.json` and `translations/en.json`.

## 4. CLI Commands
- Test: `pytest tests/test_sensor.py`
- Lint: `ruff check . --fix && mypy .`

## 5. Fast Access, Testing & Live Schedule Verification

Privacy-safe access patterns for fast `ha-db_infoscreen` testing against mocked and live HA setups (no personal domains, private/Tailscale IPs, user-home paths, or secrets).

| Target / Tool | Access Pattern | Best Used For |
|---|---|---|
| **SSH: `dell-worker`** | `ssh dell-worker` (often already local) | `pytest`, `ruff`, `mypy`, and fixture-based parser/calendar/sensor tests |
| **SSH: `ha`** | `ssh ha` | Live `ha core logs`, entity checks (`ha-api states --compact db_infoscreen`), and reload tests |
| **HA Dev Instance** | Dev add-on / `ha-dev` (`:8124`) | Isolated `config_flow`, station-search, and departure/calendar entity verification |
| **MCPHub Gateway** | `$MCPHUB_URL` (`Authorization: Bearer $MCPHUB_TOKEN`) | Unified MCP access for HA state verification, docs, and web lookups |
| **Infisical** | `$INFISICAL_HOST` / `infisical run -- ...` | Inject optional test tokens locally; never commit personal home stations or API keys |

- **Reliability rule:** Always parse upstream timetable/API payloads defensively with bounded async timeouts (`aiohttp`) and preserve `strings.json` ↔ `translations/{en,de}.json` parity.

---

<!-- faserf-agents-tooling-v10 -->

## Tooling, MCPHub & Template-First Centralization (`v10`)

* **Local `gh` CLI First:** Always use local `gh` CLI subcommands (`gh pr`, `gh issue`, `gh run`, `gh workflow`, `gh release`, `gh repo`) with `--json` / `--jq` for GitHub operations (`gh api` only when no subcommand exists).
* **MCPHub MCP for External Integrations:** Route external tool and service calls (Home Assistant, ADB, Playwright, docs, search, external APIs) exclusively through MCPHub (`$MCPHUB_URL` with `Authorization: Bearer $MCPHUB_TOKEN`). Do not spawn duplicate local MCP servers or hardcode credentials.
* **Template-First (`FaserF/repo-template` SSoT):** Centralize reusable CI workflows (`reusable-*.yml@v10`), design tokens (`@faserf/tokens@10`), UI kits (`@faserf/*`), SDKs (`faserf-*`), and resilient HTTP clients in [`FaserF/repo-template`](https://github.com/FaserF/repo-template). If a shared capability is missing there, implement it in `FaserF/repo-template` first — **push directly to `main` when acting as repository owner (`FaserF`), or open a focused Pull Request for everyone else** — and run guided `/grill-me` playbooks via `prompts/` (`python3 scripts/run_prompt.py`).
