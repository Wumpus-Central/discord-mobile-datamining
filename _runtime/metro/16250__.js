// _runtime/metro/16250__.js

export function shouldPolyfill() {
  return !("supportedValuesOf" in Intl);
}
