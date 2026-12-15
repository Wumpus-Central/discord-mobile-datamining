// discord_app/modules/conjure/remix/canMakeConjureCopy.tsx
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const canRemixProject = ConjureProjectStore.canRemixProject;
const result = size.fileFinishedImporting("modules/conjure/remix/canMakeConjureCopy.tsx");

export default function canMakeConjureCopy(project, arg1, disabled) {
  let tmp = arg1;
  if (arg1) {
    tmp = null == disabled || disabled.disabled;
    const tmp4 = null == disabled || disabled.disabled;
  }
  if (tmp) {
    tmp = canRemixProject(project);
  }
  return tmp;
}
