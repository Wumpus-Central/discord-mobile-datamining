// === Module 5683: reanimated/AccessibilityPreferencesSharedValue ===

// Module 5683 (reanimated/AccessibilityPreferencesSharedValue)
import module_1656 from "module_1656" /* 1656 */;
import size from "module_2" /* 2 */;

const mutable = module_1656.makeMutable({ reduceMotion: false, prefersCrossfades: false, screenReaderEnabled: false });
const result = size.fileFinishedImporting("design/animation/reanimated/AccessibilityPreferencesSharedValue.native.tsx");

export const accessibilityPreferencesSharedValue = mutable;