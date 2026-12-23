// === Module 5936: reanimated/AccessibilityPreferencesSharedValue ===

// Module 5936 (reanimated/AccessibilityPreferencesSharedValue)
import module_1662 from "module_1662" /* 1662 */;
import size from "module_2" /* 2 */;

const mutable = module_1662.makeMutable({ reduceMotion: false, prefersCrossfades: false, screenReaderEnabled: false });
const result = size.fileFinishedImporting("design/animation/reanimated/AccessibilityPreferencesSharedValue.native.tsx");

export const accessibilityPreferencesSharedValue = mutable;