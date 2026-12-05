// === Module 12456: useIsParentExperience ===

// Module 12456 (useIsParentExperience)
import useIsInAdultAgeGroupDefault from "useIsInAdultAgeGroup" /* 8338 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/hooks/useIsParentExperience.tsx");

export default function useIsParentExperience() {
  let hasActiveTeenLinks = useIsInAdultAgeGroupDefault();
  if (!hasActiveTeenLinks) {
    hasActiveTeenLinks = obj.useHasActiveTeenLinks();
  }
  return hasActiveTeenLinks;
};