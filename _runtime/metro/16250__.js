// === Module 16250: ? ===

// Module 16250

export function shouldPolyfill() {
  return !("supportedValuesOf" in Intl);
}