// === Module 15482: useConjurePresenceActivityImage ===

// Module 15482 (useConjurePresenceActivityImage)
import shared from "shared" /* 5161 */;
import useThemeDefault from "useTheme" /* 5958 */;
import conjurePresenceActivityImageDefault from "conjurePresenceActivityImage" /* 15483 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/presence/useConjurePresenceActivityImage.tsx");

export default function useConjurePresenceActivityImage() {
  const tmp2 = conjurePresenceActivityImageDefault;
  return shared.isThemeDark(useThemeDefault()) ? tmp2.dark : tmp2.light;
};