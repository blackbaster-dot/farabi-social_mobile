#!/usr/bin/env bash
# Builds out/v<version>_full app (preview).apk: the whole app from the local copy, for approval before pushing.
# Separate app (package com.farabi.social.preview, name "Farabi Preview") so it installs next to the live app.
# Runs fully offline from the copy inside the APK.
set -euo pipefail
WEB="${1:-$(cd "$(dirname "$0")/.." && pwd)}"
HERE="$(cd "$(dirname "$0")" && pwd)"
NAME=$(grep -o "name: '[^']*'" "$WEB/version.js" | cut -d"'" -f2)
CODE=$(grep -o "code: [0-9]*" "$WEB/version.js" | awk '{print $2}')
SRC="$HERE/src-preview"
rm -rf "$SRC" && cp -r "$HERE/src" "$SRC"
sed -i "s/versionCode: '.*'/versionCode: '$CODE'/; s/versionName: '.*'/versionName: '$NAME'/" "$SRC/apktool.yml"
# rename the package in the manifest only (classes keep their names)
if grep -q "renameManifestPackage:" "$SRC/apktool.yml"; then sed -i "s/renameManifestPackage:.*/renameManifestPackage: com.farabi.social.preview/" "$SRC/apktool.yml"; else echo "renameManifestPackage: com.farabi.social.preview" >> "$SRC/apktool.yml"; fi
# app name
sed -i 's#android:label="Farabi Social"#android:label="Farabi Preview"#' "$SRC/AndroidManifest.xml"
grep -q 'android:label="Farabi Preview"' "$SRC/AndroidManifest.xml"
grep -q VIBRATE "$SRC/AndroidManifest.xml" || sed -i 's#<application #<uses-permission android:name="android.permission.VIBRATE"/>\n    <application #' "$SRC/AndroidManifest.xml"
# open the bundled copy instead of the live site
sed -i 's#https://frabjous-peony-c7ee99.netlify.app/mobile.html?sb=#file:///android_asset/www/mobile.html?sb=#' "$SRC/smali/com/farabi/social/MainActivity.smali"
grep -q "android_asset/www/mobile.html?sb=" "$SRC/smali/com/farabi/social/MainActivity.smali"
rm -rf "$SRC/assets/www" && mkdir -p "$SRC/assets/www"
cp -r "$WEB"/{mobile.html,version.js,app.js,ph-icons.js,chat-lab.js,app5.js,app6.js,app6.css,app7.js,app7.css,app8.css,app9.js,app9.css,farabi-logo.png,ar-dict.js,i18n.js,app10.css,app11.css,app11.js,app12.css,app12.js,app13.css,app13.js,app14.css,app14.js,app15.css,app15.js,app16.css,app16.js,app17.css,app17.js,app18.css,app18.js,app19.css,app19.js,app20.css,app20.js,app21.css,app21.js,styles.css,home-lab.css,chat-lab.css,app5.css,fonts.css,fonts,avatars,avatars.js,icon-192.png} "$SRC/assets/www/"
W="$SRC/assets/www/mobile.html"
# no tracking or update checks in this offline build; add the flow gate after app5.js
python3 - "$W" <<'PY'
import re, sys
p = sys.argv[1]; s = open(p).read()
s = re.sub(r'<!-- Microsoft Clarity.*?</script>\n', '', s, flags=re.S)
s = s.replace('<script src="update.js"></script>', '')
s = s.replace('full app</title>', 'full app preview</title>')
open(p, 'w').write(s)
PY
java -jar "$HERE/tools/apktool.jar" b "$SRC" -o "$HERE/out/unsigned-preview.apk" >/dev/null 2>&1
rm -f "$HERE"/out/*-aligned-debugSigned.apk*
java -jar "$HERE/tools/signer.jar" -a "$HERE/out/unsigned-preview.apk" -o "$HERE/out" --allowResign >/dev/null 2>&1
mv "$HERE/out/unsigned-preview-aligned-debugSigned.apk" "$HERE/out/v${NAME}_full app (preview).apk"
rm -f "$HERE"/out/*.idsig "$HERE/out/unsigned-preview.apk"
echo "$HERE/out/v${NAME}_full app (preview).apk"
