// === Module 16326: ? ===

// Module 16326

export function shouldPolyfill() {
  return !("supportedValuesOf" in Intl);
}