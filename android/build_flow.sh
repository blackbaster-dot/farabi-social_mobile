#!/usr/bin/env bash
# Builds out/v<version>_login inbox chat.apk: only Login, Reset password, Inbox and Chat.
# Separate app (package com.farabi.social.chat, name "Farabi Chat") so it installs next to the full app.
# Runs fully offline from the copy inside the APK.
set -euo pipefail
WEB="${1:-$(cd "$(dirname "$0")/.." && pwd)}"
HERE="$(cd "$(dirname "$0")" && pwd)"
NAME=$(grep -o "name: '[^']*'" "$WEB/version.js" | cut -d"'" -f2)
CODE=$(grep -o "code: [0-9]*" "$WEB/version.js" | awk '{print $2}')
SRC="$HERE/src-flow"
rm -rf "$SRC" && cp -r "$HERE/src" "$SRC"
sed -i "s/versionCode: '.*'/versionCode: '$CODE'/; s/versionName: '.*'/versionName: '$NAME'/" "$SRC/apktool.yml"
# rename the package in the manifest only (classes keep their names)
if grep -q "renameManifestPackage:" "$SRC/apktool.yml"; then sed -i "s/renameManifestPackage:.*/renameManifestPackage: com.farabi.social.chat/" "$SRC/apktool.yml"; else echo "renameManifestPackage: com.farabi.social.chat" >> "$SRC/apktool.yml"; fi
# app name
sed -i 's#android:label="Farabi Social"#android:label="Farabi Chat"#' "$SRC/AndroidManifest.xml"
grep -q 'android:label="Farabi Chat"' "$SRC/AndroidManifest.xml"
# open the bundled copy instead of the live site
sed -i 's#https://frabjous-peony-c7ee99.netlify.app/mobile.html?sb=#file:///android_asset/www/mobile.html?flow=1\&sb=#' "$SRC/smali/com/farabi/social/MainActivity.smali"
grep -q "android_asset/www/mobile.html?flow=1" "$SRC/smali/com/farabi/social/MainActivity.smali"
rm -rf "$SRC/assets/www" && mkdir -p "$SRC/assets/www"
cp -r "$WEB"/{mobile.html,version.js,app.js,ph-icons.js,chat-lab.js,app5.js,app6.js,app6.css,app7.js,app7.css,app8.css,app9.js,app9.css,farabi-logo.png,ar-dict.js,i18n.js,app10.css,app11.css,app11.js,app12.css,app12.js,flow.js,styles.css,home-lab.css,chat-lab.css,app5.css,fonts.css,fonts,avatars,avatars.js,icon-192.png} "$SRC/assets/www/"
W="$SRC/assets/www/mobile.html"
# no tracking or update checks in this offline build; add the flow gate after app5.js
python3 - "$W" <<'PY'
import re, sys
p = sys.argv[1]; s = open(p).read()
s = re.sub(r'<!-- Microsoft Clarity.*?</script>\n', '', s, flags=re.S)
s = s.replace('<script src="update.js"></script>', '')
s = s.replace('<script src="app5.js"></script>', '<script src="app5.js"></script>\n  <script src="flow.js"></script>')
s = s.replace('full app</title>', 'login, inbox and chat</title>')
open(p, 'w').write(s)
PY
java -jar "$HERE/tools/apktool.jar" b "$SRC" -o "$HERE/out/unsigned-flow.apk" >/dev/null 2>&1
rm -f "$HERE"/out/*-aligned-debugSigned.apk*
java -jar "$HERE/tools/signer.jar" -a "$HERE/out/unsigned-flow.apk" -o "$HERE/out" --allowResign >/dev/null 2>&1
mv "$HERE/out/unsigned-flow-aligned-debugSigned.apk" "$HERE/out/v${NAME}_login inbox chat.apk"
rm -f "$HERE"/out/*.idsig "$HERE/out/unsigned-flow.apk"
echo "$HERE/out/v${NAME}_login inbox chat.apk"
