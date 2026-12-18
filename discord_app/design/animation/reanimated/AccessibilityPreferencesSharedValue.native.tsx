// === Module 5868: reanimated/AccessibilityPreferencesSharedValue ===

// Module 5868 (reanimated/AccessibilityPreferencesSharedValue)
import module_1661 from "module_1661" /* 1661 */;
import size from "module_2" /* 2 */;

const mutable = module_1661.makeMutable({ reduceMotion: false, prefersCrossfades: false, screenReaderEnabled: false });
const result = size.fileFinishedImporting("design/animation/reanimated/AccessibilityPreferencesSharedValue.native.tsx");

export const accessibilityPreferencesSharedValue = mutable;