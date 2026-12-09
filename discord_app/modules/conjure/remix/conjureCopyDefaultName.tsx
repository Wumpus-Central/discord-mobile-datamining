// === Module 10774: conjureCopyDefaultName ===

// Module 10774 (conjureCopyDefaultName)
import util from "util" /* 1113 */;
import _modDef4345 from "module_4345" /* 4345 */;
import ConjureProjectTypes from "ConjureProjectTypes" /* 5388 */;
import size from "module_2" /* 2 */;

const re3 = /[\uD800-\uDBFF]$/;
const result = size.fileFinishedImporting("modules/conjure/remix/conjureCopyDefaultName.tsx");

export default function conjureCopyDefaultName(projectName) {
  const intl = util.intl;
  const bound = Math.max(0, ConjureProjectTypes.MAX_PROJECT_NAME_LENGTH - intl.formatToPlainString(_modDef4345.F6fHag, { projectName: "" }).length);
  if (projectName.length <= bound) {
    const intl3 = util.intl;
    const obj = { projectName };
    let formatToPlainStringResult = intl3.formatToPlainString(_modDef4345.F6fHag, obj);
  } else {
    const replaced = projectName.slice(0, bound).replace(re3, "");
    const str = projectName.slice(0, bound);
    const intl2 = util.intl;
    const obj2 = { projectName: replaced.trimEnd() };
    formatToPlainStringResult = intl2.formatToPlainString(_modDef4345.F6fHag, obj2);
    const trimEndResult = replaced.trimEnd();
  }
  return formatToPlainStringResult;
};