// === Module 13138: useCanPlayAnimatedEmoji ===

// Module 13138 (useCanPlayAnimatedEmoji)
import UserSettings from "UserSettings" /* 5138 */;
import AccessibilityPreferencesContext from "AccessibilityPreferencesContext" /* 5324 */;
import noop from "module_19" /* 19 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/custom_typing_indicator/native/useCanPlayAnimatedEmoji.tsx");

export default function useCanPlayAnimatedEmoji() {
  const AnimateEmoji = UserSettings.AnimateEmoji;
  return AnimateEmoji.useSetting() && !noop.useContext(AccessibilityPreferencesContext.AccessibilityPreferencesContext).reducedMotion.enabled;
};