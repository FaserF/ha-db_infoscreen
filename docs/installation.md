# Installation

You can install `ha-db_infoscreen` via **Home Assistant Marketplace** (recommended) or manually.

## Option 1: Home Assistant Marketplace (Recommended)

Starting with Home Assistant 2026.11, the official built-in **Marketplace** (formerly HACS) provides the easiest way to install and manage community integrations:

1.  Open your Home Assistant instance.

2.  Go to **Settings** > **Marketplace**.

3.  Search for `db-infoscreen`.

4.  Click **Download / Install**.

5.  **Restart** Home Assistant if prompted.

[![Open Marketplace](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=FaserF&repository=ha-db_infoscreen&category=integration)

!!! tip "Why Marketplace?"
    The Marketplace handles updates natively under **Settings > Updates** directly alongside Home Assistant core updates, ensuring you always have the latest fixes (like API URL changes) and features.

## Option 2: Manual Installation

If you prefer not to use the Marketplace:

1.  Download the latest release zip from the [GitHub Releases page](https://github.com/FaserF/ha-db_infoscreen/releases).

2.  Unzip the file.

3.  Copy the `db_infoscreen` directory into your Home Assistant's `custom_components` directory:

    ```path
    /config/custom_components/db_infoscreen
    ```

4.  **Restart** Home Assistant.

---

## Installing Beta Releases

Beta releases allow you to test new features or fixes before they are officially released.

### Via Marketplace

As of **February 2026**, Marketplace makes switching to beta versions very simple:

1.  Open your Home Assistant instance and navigate to **Settings > Marketplace**.

2.  Search for or find **db-infoscreen** in your downloaded integrations.

3.  Click on the integration to open its details page.

4.  Click the **three dots (overflow menu)** in the top right corner.

5.  Select **Redownload** (or **Download**).

6.  In the dialog that appears, enable the toggle **Show beta versions**.

7.  Select the desired beta version from the dropdown menu.

8.  Download.

9.  **Restart** Home Assistant when prompted.

### Manual Beta Installation

1.  Navigate to the [GitHub Releases page](https://github.com/FaserF/ha-db_infoscreen/releases).
2.  Look for versions marked with a **Pre-release** badge.
3.  Download the `Source code (zip)` for that version.
4.  Follow the standard **Manual Installation** steps above (extract and copy the `custom_components/db_infoscreen` folder).
5.  **Restart** Home Assistant.

---

## Post-Installation

Once installed (and after a restart), you need to add the integration to your instance:

1.  Navigate to **Settings** > **Devices & Services**.
2.  Click **+ Add Integration**.
3.  Search for **DB Infoscreen**.
4.  Follow the setup wizard to configure your first station.

[![Add Integration](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=db_infoscreen)

### 🚀 Next Steps

- [Station Search Guide](station-search.md){ .md-button }
- [Configuration Reference](configuration.md){ .md-button }
- [Entities Reference](entities.md){ .md-button }
