// === Module 15720: ? ===

// Module 15720

export function shouldPolyfill() {
  return !("supportedValuesOf" in Intl);
}