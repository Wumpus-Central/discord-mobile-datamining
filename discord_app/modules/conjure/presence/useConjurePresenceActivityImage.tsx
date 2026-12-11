// === Module 15780: useConjurePresenceActivityImage ===

// Module 15780 (useConjurePresenceActivityImage)
import shared from "shared" /* 5249 */;
import useThemeDefault from "useTheme" /* 6050 */;
import conjurePresenceActivityImageDefault from "conjurePresenceActivityImage" /* 15781 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/presence/useConjurePresenceActivityImage.tsx");

export default function useConjurePresenceActivityImage() {
  const tmp2 = conjurePresenceActivityImageDefault;
  return shared.isThemeDark(useThemeDefault()) ? tmp2.dark : tmp2.light;
};