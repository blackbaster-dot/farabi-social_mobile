#!/usr/bin/env bash
# Builds apk/v<version>_<SUFFIX>.apk from the web app. SUFFIX defaults to "social"; full-app builds use "full app".
# Version comes from version.js: window.APP_VERSION = { name: '0.2', code: 2 };
set -euo pipefail
HERE_TMP="$(cd "$(dirname "$0")" && pwd)"
WEB="${1:-$HERE_TMP/..}"
HERE="$(cd "$(dirname "$0")" && pwd)"
NAME=$(grep -o "name: '[^']*'" "$WEB/version.js" | cut -d"'" -f2)
CODE=$(grep -o "code: [0-9]*" "$WEB/version.js" | awk '{print $2}')
mkdir -p "$HERE/tools" "$HERE/out"
[ -f "$HERE/tools/apktool.jar" ] || curl -sL -o "$HERE/tools/apktool.jar" https://github.com/iBotPeaches/Apktool/releases/download/v2.10.0/apktool_2.10.0.jar
[ -f "$HERE/tools/signer.jar" ]  || curl -sL -o "$HERE/tools/signer.jar"  https://github.com/patrickfav/uber-apk-signer/releases/download/v1.3.0/uber-apk-signer-1.3.0.jar
sed -i "s/versionCode: '.*'/versionCode: '$CODE'/; s/versionName: '.*'/versionName: '$NAME'/" "$HERE/src/apktool.yml"
rm -rf "$HERE/src/assets/www" && mkdir -p "$HERE/src/assets/www"
cp -r "$WEB"/{mobile.html,version.js,app.js,ph-icons.js,chat-lab.js,app5.js,app6.js,app6.css,app7.js,app7.css,app8.css,app9.js,app9.css,farabi-logo.png,ar-dict.js,i18n.js,app10.css,app11.css,app11.js,app12.css,app12.js,app13.css,app13.js,app14.css,app14.js,app15.css,app15.js,app16.css,app16.js,app17.css,app17.js,app18.css,app18.js,app19.css,app19.js,app20.css,app20.js,app21.css,app21.js,styles.css,home-lab.css,chat-lab.css,app5.css,fonts.css,fonts,avatars,avatars.js,update.js,icon-192.png} "$HERE/src/assets/www/"
java -jar "$HERE/tools/apktool.jar" b "$HERE/src" -o "$HERE/out/unsigned.apk" >/dev/null 2>&1
rm -f "$HERE"/out/*-aligned-debugSigned.apk*
java -jar "$HERE/tools/signer.jar" -a "$HERE/out/unsigned.apk" -o "$HERE/out" --allowResign >/dev/null 2>&1
mkdir -p "$WEB/apk"; mv "$HERE/out/unsigned-aligned-debugSigned.apk" "$WEB/apk/v${NAME}_${SUFFIX:-social}.apk"
rm -f "$HERE"/out/*.idsig "$HERE/out/unsigned.apk"
echo "$WEB/apk/v${NAME}_${SUFFIX:-social}.apk"
