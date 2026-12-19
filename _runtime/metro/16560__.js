// === Module 16560: ? ===

// Module 16560

export function shouldPolyfill() {
  return !("supportedValuesOf" in Intl);
}