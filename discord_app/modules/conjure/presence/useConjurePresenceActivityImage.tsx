// === Module 15941: useConjurePresenceActivityImage ===

// Module 15941 (useConjurePresenceActivityImage)
import shared from "shared" /* 5322 */;
import useThemeDefault from "useTheme" /* 6135 */;
import conjurePresenceActivityImageDefault from "conjurePresenceActivityImage" /* 15942 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/presence/useConjurePresenceActivityImage.tsx");

export default function useConjurePresenceActivityImage() {
  const tmp2 = conjurePresenceActivityImageDefault;
  return shared.isThemeDark(useThemeDefault()) ? tmp2.dark : tmp2.light;
};