declare const __APP_VERSION__: string;
declare const __BUILD_DATE__: string;

const fallbackVersion = '1.0.0';
const fallbackBuildDate = new Date().toISOString().slice(0, 10);

export const APP_VERSION = typeof __APP_VERSION__ === 'undefined' ? fallbackVersion : __APP_VERSION__;
export const BUILD_DATE = typeof __BUILD_DATE__ === 'undefined' ? fallbackBuildDate : __BUILD_DATE__;
