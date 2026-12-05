// === Module 16062: ? ===

// Module 16062

export function shouldPolyfill() {
  return !("supportedValuesOf" in Intl);
}