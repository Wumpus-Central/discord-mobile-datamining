// === Module 5720: reanimated/AccessibilityPreferencesSharedValue ===

// Module 5720 (reanimated/AccessibilityPreferencesSharedValue)
import module_1658 from "module_1658" /* 1658 */;
import size from "module_2" /* 2 */;

const mutable = module_1658.makeMutable({ reduceMotion: false, prefersCrossfades: false, screenReaderEnabled: false });
const result = size.fileFinishedImporting("design/animation/reanimated/AccessibilityPreferencesSharedValue.native.tsx");

export const accessibilityPreferencesSharedValue = mutable;