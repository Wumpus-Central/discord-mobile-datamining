// === Module 19315: canMakeConjureCopy ===

// Module 19315 (canMakeConjureCopy)
import ConjureProjectStore from "ConjureProjectStore" /* 5486 */;
import size from "module_2" /* 2 */;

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
};