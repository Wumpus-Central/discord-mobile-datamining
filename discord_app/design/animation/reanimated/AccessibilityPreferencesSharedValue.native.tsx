// === Module 5844: reanimated/AccessibilityPreferencesSharedValue ===

// Module 5844 (reanimated/AccessibilityPreferencesSharedValue)
import module_1660 from "module_1660" /* 1660 */;
import size from "module_2" /* 2 */;

const mutable = module_1660.makeMutable({ reduceMotion: false, prefersCrossfades: false, screenReaderEnabled: false });
const result = size.fileFinishedImporting("design/animation/reanimated/AccessibilityPreferencesSharedValue.native.tsx");

export const accessibilityPreferencesSharedValue = mutable;