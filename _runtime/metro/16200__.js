// === Module 16200: ? ===

// Module 16200

export function shouldPolyfill() {
  return !("supportedValuesOf" in Intl);
}