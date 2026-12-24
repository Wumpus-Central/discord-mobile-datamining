// === Module 9302: useIsUsingClientTheme ===

// Module 9302 (useIsUsingClientTheme)
import useActiveTheme from "useActiveTheme" /* 9303 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/useIsUsingClientTheme.tsx");

export default function useIsUsingClientTheme() {
  return useActiveTheme.useIsClientThemeOrCustomThemeActive();
};