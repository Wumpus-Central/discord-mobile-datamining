// === Module 16754: FamilyCenterAgeConfirmationCopy ===

// Module 16754 (FamilyCenterAgeConfirmationCopy)
import util from "util" /* 1113 */;
import _modDef2874 from "module_2874" /* 2874 */;
import _modDef3594 from "module_3594" /* 3594 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/FamilyCenterAgeConfirmationCopy.tsx");

export function getParentAgeLockoutCopy(arg0) {
  const obj = { title: null, description: null };
  const intl = util.intl;
  obj.title = intl.string(_modDef2874.BQFHXW);
  const intl2 = util.intl;
  const tmp = _modDef2874;
  obj.description = intl2.string(arg0 ? tmp["m/it2X"] : tmp["6mjjuF"]);
  return obj;
}
export function getTeenViewNoticeCopy(arg0, handleConfirmAge) {
  const obj = { title: null, message: null, actionText: null };
  const intl = util.intl;
  obj.title = intl.string(_modDef2874.eLbAHJ);
  const intl2 = util.intl;
  if (arg0) {
    const obj2 = { handleOnConfirmAgeHook: handleConfirmAge };
    let formatResult = intl2.format(_modDef2874.aN87O7, obj2);
  } else {
    formatResult = intl2.string(_modDef2874.Gf6Bxb);
  }
  obj.message = formatResult;
  let stringResult = null;
  if (!arg0) {
    const intl3 = util.intl;
    stringResult = intl3.string(_modDef3594["cI+bc/"]);
  }
  obj.actionText = stringResult;
  return obj;
}