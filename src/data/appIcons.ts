import { requireOptionalNativeModule } from 'expo';
import { AppState, Platform } from 'react-native';
import type { ImageSourcePropType } from 'react-native';
import type { StringKey } from '../i18n/strings';
import { log } from './applog';

// App icon collection (Settings → App icon), via expo-alternate-app-icons (30/11/2026).
// The icons themselves are built into the app (app.json → plugins → expo-alternate-app-icons): iOS and Android only
// switch between icons that were there at build time, so a new icon needs a new build, never just an OTA update.
// `id` is the icon name in app.json (null = the app's own default icon). Keep this list in the same order.
// The collection is 26 icons from the designer: Default (Blue) first, then the colours alphabetically, then the
// seasonal ones in calendar order. Names are shown as plain English text on purpose (they are brand-like names).
// `labelKey` is only used by the default entry, so it still follows the app language.
// by: who drew it (partner icons), shown under the name
export type AppIcon = { id: string | null; label: string; labelKey?: StringKey; preview: ImageSourcePropType; by?: string };
export const APP_ICONS: AppIcon[] = [
  { id: null, label: 'LYNE', preview: require('../../assets/icon.png') },
  { id: 'Blue', label: 'LYNE Blue', preview: require('../../assets/app-icons/previews/blue.png') },
  { id: 'Aurora', label: 'LYNE Aurora', preview: require('../../assets/app-icons/previews/aurora.png') },
  { id: 'Berry', label: 'LYNE Berry', preview: require('../../assets/app-icons/previews/berry.png') },
  { id: 'Coral', label: 'LYNE Coral', preview: require('../../assets/app-icons/previews/coral.png') },
  { id: 'Cyan', label: 'LYNE Cyan', preview: require('../../assets/app-icons/previews/cyan.png') },
  { id: 'Electric', label: 'LYNE Electric', preview: require('../../assets/app-icons/previews/electric.png') },
  { id: 'Indigo', label: 'LYNE Indigo', preview: require('../../assets/app-icons/previews/indigo.png') },
  { id: 'Lavender', label: 'LYNE Lavender', preview: require('../../assets/app-icons/previews/lavender.png') },
  { id: 'Lime', label: 'LYNE Lime', preview: require('../../assets/app-icons/previews/lime.png') },
  { id: 'Midnight', label: 'LYNE Midnight', preview: require('../../assets/app-icons/previews/midnight.png') },
  { id: 'Mint', label: 'LYNE Mint', preview: require('../../assets/app-icons/previews/mint.png') },
  { id: 'Ocean', label: 'LYNE Ocean', preview: require('../../assets/app-icons/previews/ocean.png') },
  { id: 'Orange', label: 'LYNE Orange', preview: require('../../assets/app-icons/previews/orange.png') },
  { id: 'Pink', label: 'LYNE Pink', preview: require('../../assets/app-icons/previews/pink.png') },
  { id: 'Prism', label: 'LYNE Prism', preview: require('../../assets/app-icons/previews/prism.png') },
  { id: 'Purple', label: 'LYNE Purple', preview: require('../../assets/app-icons/previews/purple.png') },
  { id: 'Sunset', label: 'LYNE Sunset', preview: require('../../assets/app-icons/previews/sunset.png') },
  { id: 'Teal', label: 'LYNE Teal', preview: require('../../assets/app-icons/previews/teal.png') },
  { id: 'Violet', label: 'LYNE Violet', preview: require('../../assets/app-icons/previews/violet.png') },
  { id: 'Yellow', label: 'LYNE Yellow', preview: require('../../assets/app-icons/previews/yellow.png') },
  { id: 'Spring', label: 'LYNE Spring', preview: require('../../assets/app-icons/previews/spring.png') },
  { id: 'Summer', label: 'LYNE Summer', preview: require('../../assets/app-icons/previews/summer.png') },
  { id: 'Autumn', label: 'LYNE Autumn', preview: require('../../assets/app-icons/previews/autumn.png') },
  { id: 'Winter', label: 'LYNE Winter', preview: require('../../assets/app-icons/previews/winter.png') },
  { id: 'Halloween', label: 'LYNE Halloween', preview: require('../../assets/app-icons/previews/halloween.png') },
  { id: 'Christmas', label: 'LYNE Christmas', preview: require('../../assets/app-icons/previews/christmas.png') },
];

// The app's default icon and the colour/seasonal collections above use LYNE branding.
// Legacy ZYX wordmark artwork is intentionally no longer offered.

// Legacy ZYX seasonal artwork is no longer offered.
export const SEASONAL_ICONS: AppIcon[] = [];

// Partner icons remain available and credited to their creators.
// A new icon is a native change: it can only be set on builds made after it was added (v1.4.0 and later).
export const PARTNER_ICONS: AppIcon[] = [
  { id: 'PartnerRain', label: 'Rainy glass', by: 'z4nex', preview: require('../../assets/app-icons/previews/z4nex-rain.png') },
];

type NativeIcons = {
  supportsAlternateIcons: boolean;
  getAppIconName(): string | null;
  setAlternateAppIcon(name: string | null): Promise<string | null>;
};
// Optional on purpose: phones on an older build get this code by OTA update without the native module, and must not
// crash. There the App icon row is simply hidden.
const native = requireOptionalNativeModule<NativeIcons>('ExpoAlternateAppIcons');

export function appIconsAvailable(): boolean {
  return !!native?.supportsAlternateIcons;
}

function nativeIcon(): string | null {
  try {
    const name = native?.getAppIconName() ?? null;
    return name === 'Default' ? null : name;
  } catch {
    return null;
  }
}

// Android switches icons by turning launcher entries of the app on and off. Turning off the entry the screen was
// opened from closes the screen (log A51 30/11: app sent to the background, music paused, reopened on Home). So on
// Android the chosen icon waits here and is applied when the user leaves the app. iOS changes it right away.
let pending: string | null | undefined; // undefined = nothing waiting
let listening = false;
function applyOnLeave() {
  if (listening) return;
  listening = true;
  AppState.addEventListener('change', (s) => {
    if (s !== 'background' || pending === undefined || !native) return;
    const id = pending;
    pending = undefined;
    native
      .setAlternateAppIcon(id)
      .then(() => log('ui', `đổi icon app (khi rời app): ${id ?? 'mặc định'}`))
      .catch((e) => log('ui', `đổi icon app thất bại (${id ?? 'mặc định'}): ${String((e as Error)?.message ?? e)}`));
  });
}

// The icon the user chose: the waiting one on Android, else the one the home screen shows
export function currentAppIcon(): string | null {
  return pending !== undefined ? pending : nativeIcon();
}
export function appIconPending(): boolean {
  return pending !== undefined;
}

export async function setAppIcon(id: string | null): Promise<'done' | 'pending' | 'failed'> {
  if (!native) return 'failed';
  if (Platform.OS === 'android') {
    // picking the icon the home screen already shows cancels a waiting change
    pending = id === nativeIcon() ? undefined : id;
    applyOnLeave();
    log('ui', `chọn icon app: ${id ?? 'mặc định'} (đổi khi rời app)`);
    return pending === undefined ? 'done' : 'pending';
  }
  try {
    await native.setAlternateAppIcon(id);
    log('ui', `đổi icon app: ${id ?? 'mặc định'}`);
    return 'done';
  } catch (e) {
    log('ui', `đổi icon app thất bại (${id ?? 'mặc định'}): ${String((e as Error)?.message ?? e)}`);
    return 'failed';
  }
}
