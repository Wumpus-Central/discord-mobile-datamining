// === Module 16380: ? ===

// Module 16380

export function shouldPolyfill() {
  return !("supportedValuesOf" in Intl);
}