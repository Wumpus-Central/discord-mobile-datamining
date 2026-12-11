// === Module 16218: ? ===

// Module 16218

export function shouldPolyfill() {
  return !("supportedValuesOf" in Intl);
}