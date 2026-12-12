// === Module 9106: useIsUsingClientTheme ===

// Module 9106 (useIsUsingClientTheme)
import useActiveTheme from "useActiveTheme" /* 9107 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/useIsUsingClientTheme.tsx");

export default function useIsUsingClientTheme() {
  return useActiveTheme.useIsClientThemeOrCustomThemeActive();
};