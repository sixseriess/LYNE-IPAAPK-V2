<div align="center">

<img src="assets/icon.png" width="128" alt="LYNE app icon" />

# LYNE

**Current app version: 1.4.0**

**A music player for iPhone and Android that cares how your music looks as much as how it sounds.**

[![Download](https://img.shields.io/github/v/release/sixseriess/LYNE-IPAAPK-V2?label=Download&style=for-the-badge&color=8B5A2B)](https://github.com/sixseriess/LYNE-IPAAPK-V2/releases)
![Platforms](https://img.shields.io/badge/iOS%20%7C%20Android-1f1f1f?style=for-the-badge)
[![License: MIT](https://img.shields.io/badge/License-MIT-3d3d3d?style=for-the-badge)](LICENSE)

</div>

<p align="center">
  <img src="docs/screenshots/portrait.png" width="100%" alt="LYNE music library and player" />
</p>
<p align="center">
  <img src="docs/screenshots/landscape-player.png" width="80%" alt="LYNE player with synced lyrics in landscape" />
</p>
<p align="center">
  <img src="docs/screenshots/landscape-home.png" width="49%" alt="LYNE home screen in landscape" />
  <img src="docs/screenshots/landscape-lyrics.png" width="49%" alt="LYNE synced lyrics in landscape" />
</p>

---

## Features

- **Vinyl player** — album artwork, a spinning record, and an art-tinted atmosphere.
- **Live themes** — animated visual themes and backgrounds.
- **Glass navigation** — a translucent tab bar and a vertical dock with a mini player in landscape.
- **Lyrics** while you listen.
- **Offline listening** — save albums and playlists for offline playback.
- **Built-in log** — prepare a bug report from the app.

## Install

Official LYNE builds will be published in the [GitHub Releases](https://github.com/sixseriess/LYNE-IPAAPK-V2/releases) page when available.

### Android
Download the LYNE APK from Releases, open it on your phone, and follow Android's installation prompts.

### iPhone
Download the LYNE IPA from Releases and sign/install it with a supported sideloading tool such as [SideStore](https://sidestore.io), [Sideloadly](https://sideloadly.io), or [AltStore](https://altstore.io).

## Build from source

This project uses Expo and React Native. Install the dependencies with:

```bash
npm ci
npx expo start
```

### Build with GitHub Actions

The repository includes a GitHub Actions workflow that builds both platforms without requiring an EAS project link:

1. Open **Actions → Build test apps** and choose **Run workflow**, or push a commit whose message contains `[build]`.
2. Wait for Android and iOS jobs to finish.
3. Download the APKs and unsigned IPA from the generated GitHub Release. The iOS IPA must be signed with a supported sideloading tool before installation.

EAS project linking is only needed for EAS Build and OTA updates; it is not required by the included native GitHub Actions build workflow.

## Credits and license

LYNE is a rebrand and continuation based on **ZYX v1.4.0** by Henry Wizzrd. The original project is distributed under the MIT License; the copyright and license notice are retained in [LICENSE](LICENSE). See the original [ZYX project](https://github.com/henrywizzrd/zyx) for upstream history.

### iOS build note

Alternate app icon identifiers use hyphens so the generated iOS property list remains valid during CocoaPods installation.


### LYNE branding

Legacy ZYX wordmark icon choices have been removed from the app icon picker. The default iOS light, dark, and tinted appearances now use the LYNE app icon; community partner artwork remains available with creator credit.

### LYNE rebrand follow-up

Visible Settings, dock, admin-device, and diagnostic-log labels use LYNE. The Settings admin check now safely handles unavailable or failed requests so a network error does not interrupt opening Settings.


<!-- Settings icon preview crash fix: Settings now uses the LYNE default icon preview after legacy ZYX wordmark previews were removed. -->


<!-- [build] Rebuild LYNE after remaining welcome-screen branding cleanup -->
