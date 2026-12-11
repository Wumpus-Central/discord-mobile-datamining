// discord_app/modules/parent_tools/hooks/useShowParentAgeLockout.tsx
import useIsParentExperienceDefault from "useIsParentExperience.tsx";
import ParentAgeAssuranceExperimentDefault from "../ParentAgeAssuranceExperiment.tsx";
import size from "../../../../_runtime/metro/00002__.js";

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
}
