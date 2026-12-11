// === Module 16913: useShowParentAgeLockout ===

// Module 16913 (useShowParentAgeLockout)
import useIsParentExperienceDefault from "useIsParentExperience" /* 12596 */;
import ParentAgeAssuranceExperimentDefault from "ParentAgeAssuranceExperiment" /* 16911 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/hooks/useShowParentAgeLockout.tsx");

export default function useShowParentAgeLockout() {
  let enabled = ParentAgeAssuranceExperimentDefault.useConfig({ location: "family_center_age_gate" }).enabled;
  const tmp = useIsParentExperienceDefault();
  if (enabled) {
    enabled = tmp;
  }
  if (enabled) {
    enabled = !tmp2;
  }
  return enabled;
};