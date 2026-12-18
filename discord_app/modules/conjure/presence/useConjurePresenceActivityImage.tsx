// === Module 16065: useConjurePresenceActivityImage ===

// Module 16065 (useConjurePresenceActivityImage)
import shared from "shared" /* 5334 */;
import useThemeDefault from "useTheme" /* 6144 */;
import conjurePresenceActivityImageDefault from "conjurePresenceActivityImage" /* 16066 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/presence/useConjurePresenceActivityImage.tsx");

export default function useConjurePresenceActivityImage() {
  const tmp2 = conjurePresenceActivityImageDefault;
  return shared.isThemeDark(useThemeDefault()) ? tmp2.dark : tmp2.light;
};