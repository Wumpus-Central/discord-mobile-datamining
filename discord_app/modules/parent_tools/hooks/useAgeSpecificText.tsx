// === Module 13088: useAgeSpecificText ===

// Module 13088 (useAgeSpecificText)
import useIsParentExperienceDefault from "useIsParentExperience" /* 13089 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/hooks/useAgeSpecificText.tsx");

export function useAgeSpecificText(stringResult, intl2) {
  let tmp = stringResult;
  if (useIsParentExperienceDefault()) {
    tmp = intl2;
  }
  return tmp;
}