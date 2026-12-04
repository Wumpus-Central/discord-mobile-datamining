// === Module 15552: useConjurePresenceActivityImage ===

// Module 15552 (useConjurePresenceActivityImage)
import shared from "shared" /* 5225 */;
import useThemeDefault from "useTheme" /* 6022 */;
import conjurePresenceActivityImageDefault from "conjurePresenceActivityImage" /* 15553 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/presence/useConjurePresenceActivityImage.tsx");

export default function useConjurePresenceActivityImage() {
  const tmp2 = conjurePresenceActivityImageDefault;
  return shared.isThemeDark(useThemeDefault()) ? tmp2.dark : tmp2.light;
};