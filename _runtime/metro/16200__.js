// _runtime/metro/16200__.js

export function shouldPolyfill() {
  return !("supportedValuesOf" in Intl);
}
