// === Module 15990: ? ===

// Module 15990

export function shouldPolyfill() {
  return !("supportedValuesOf" in Intl);
}