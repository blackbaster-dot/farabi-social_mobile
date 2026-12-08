# Farabi Social (mobile)

Omnichannel clinic messaging app for Farabi Clinics: Inbox, Chat, Contacts, Campaigns, Automations, Insights and Settings, in English and Arabic (RTL, Tajawal font).

The app is plain HTML, CSS and JavaScript with no build step. Android builds wrap it in a WebView shell.

Live site: https://frabjous-peony-c7ee99.netlify.app

## Pages

| File | What it is |
|---|---|
| `index.html` | The app shown inside an iPhone frame (desktop showcase). Same as `app-ios.html`. |
| `mobile.html` | The app full screen, for phones and for the APK. Add `?lang=ar` for Arabic. |
| `board.html?set=inbox` | Static screen boards for importing into Figma. Sets: `inbox`, `contacts`, `campaigns`, `automations`, `insights`, `settings`, `key`. Add `&lang=ar` for Arabic. |
| `figma-all.html` | Every screen on one page, with a review layer: **Inspect** (sizes, spacing, type, colors, icons, CSS) and **Comment** (emailed to the design owner through FormSubmit). `figma-all-ar.html` is the Arabic version. |
| `figma-import.html` | The same board without the review tools, for the html.to.design Figma plugin. `figma-import-ar.html` for Arabic. |
| `calm.html`, `directions.html`, `legacy-hr.html`, `home.html` | Earlier design directions, kept for reference. |

## Code map

- `app5.js`: screen engine (navigation, history, sticky title bar, tabs) plus Inbox and Contacts
- `chat-lab.js`: chat screen (composer, attachments, voice notes, translate)
- `app6.js`: Campaigns, Automations and Insights
- `app7.js`: everything else (sheets system, settings, reports, search, compose and others) plus mock data
- `app9.js`: conversation flow, behaviors and login
- `app12.js`: reset password flow (email, 6-digit code, new password)
- `app13.js`: Reviews (Google reviews, reply/edit/delete) and the phone-style A–Z index in Contacts
- `app14.js`: pull to refresh (chat bubbles)
- `app15.js`: AI agent sections as on the web (Profile with Auto-assign, Agent, Rules, Knowledge base, Escalations, Follow-up and idle close, Test chat actions)
- `i18n.js` and `ar-dict.js`: Arabic translation and RTL
- `avatars.js` and `avatars/`: avatar mix (illustrations, initials, placeholder)
- `ph-icons.js`: Phosphor icons
- CSS layers load in order: `styles.css`, `home-lab.css`, `chat-lab.css`, `app5.css` … `app10.css`, `fonts.css`
- `version.js`: app version, shown in Settings and used for APK names

## Run locally

```bash
npx serve -l 5173
# or
python3 -m http.server 5173
```

Then open http://localhost:5173 (showcase) or http://localhost:5173/mobile.html (full screen).

## Android APK

- Builds are in `apk/`, named `v<version>_full app.apk`. The latest is `v1.21_full app.apk`.
- The APK loads the live site so Microsoft Clarity can track sessions. From v1.7 it falls back to the copy bundled inside the APK when there is no connection or the site returns an error (404 or 5xx).
- `android/` holds the WebView shell (smali, manifest, resources) and the build scripts: `build_apk.sh` (live app), `build_preview.sh` (offline "Farabi Preview" for approving changes before they go live) and `build_flow.sh` (offline "Farabi Chat" with only Login, Inbox and Chat).
- To build, bump `version.js`, then run:

```bash
SUFFIX="full app" bash android/build_apk.sh
```

The script needs Java. It downloads apktool and uber-apk-signer into `android/tools/` on first run, and signs with a debug key.

## Analytics

Microsoft Clarity project `zogn6zslbw` is set up in `app-ios.html` and `mobile.html`, and every screen change is tagged.
