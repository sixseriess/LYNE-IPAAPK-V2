// LYNE Beta variant — separate install identity and beta update channel.
const fs = require('fs');
const VERSION = '1.4.0';
const j = JSON.parse(fs.readFileSync('app.json', 'utf8'));
const e = j.expo;
e.name = 'LYNE Beta';
e.version = VERSION;
e.runtimeVersion = VERSION;
e.scheme = 'lyne-beta';
e.icon = './assets/beta/icon.png';
e.ios.icon = {
  light: './assets/beta/icon.png',
  dark: './assets/beta/icon-dark.png',
  tinted: './assets/beta/icon.png'
};
e.ios.bundleIdentifier = 'com.sixseriess.lyne.beta';
e.android.package = 'com.sixseriess.lyne.beta';
e.android.adaptiveIcon.foregroundImage = './assets/beta/android-icon-foreground.png';
e.updates.requestHeaders['expo-channel-name'] = 'beta';
fs.writeFileSync('app.json', JSON.stringify(j, null, 2) + '\n');
console.log(`LYNE Beta ${VERSION} · ${e.ios.bundleIdentifier} · beta channel`);
