// === Module 16123: useConjurePresenceActivityImage ===

// Module 16123 (useConjurePresenceActivityImage)
import shared from "shared" /* 5306 */;
import useThemeDefault from "useTheme" /* 6116 */;
import conjurePresenceActivityImageDefault from "conjurePresenceActivityImage" /* 16124 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/presence/useConjurePresenceActivityImage.tsx");

export default function useConjurePresenceActivityImage() {
  const tmp2 = conjurePresenceActivityImageDefault;
  return shared.isThemeDark(useThemeDefault()) ? tmp2.dark : tmp2.light;
};