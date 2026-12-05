// === Module 15623: useConjurePresenceActivityImage ===

// Module 15623 (useConjurePresenceActivityImage)
import shared from "shared" /* 5193 */;
import useThemeDefault from "useTheme" /* 5995 */;
import conjurePresenceActivityImageDefault from "conjurePresenceActivityImage" /* 15624 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/presence/useConjurePresenceActivityImage.tsx");

export default function useConjurePresenceActivityImage() {
  const tmp2 = conjurePresenceActivityImageDefault;
  return shared.isThemeDark(useThemeDefault()) ? tmp2.dark : tmp2.light;
};