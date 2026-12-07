// === Module 15679: useConjurePresenceActivityImage ===

// Module 15679 (useConjurePresenceActivityImage)
import shared from "shared" /* 5193 */;
import useThemeDefault from "useTheme" /* 5996 */;
import conjurePresenceActivityImageDefault from "conjurePresenceActivityImage" /* 15680 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/presence/useConjurePresenceActivityImage.tsx");

export default function useConjurePresenceActivityImage() {
  const tmp2 = conjurePresenceActivityImageDefault;
  return shared.isThemeDark(useThemeDefault()) ? tmp2.dark : tmp2.light;
};