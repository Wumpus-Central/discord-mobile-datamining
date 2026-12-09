// === Module 16854: FamilyCenterAgeConfirmationCopy ===

// Module 16854 (FamilyCenterAgeConfirmationCopy)
import util from "util" /* 1113 */;
import _modDef2877 from "module_2877" /* 2877 */;
import _modDef3599 from "module_3599" /* 3599 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/FamilyCenterAgeConfirmationCopy.tsx");

export function getParentAgeLockoutCopy(arg0) {
  const obj = { title: null, description: null };
  const intl = util.intl;
  obj.title = intl.string(_modDef2877.BQFHXW);
  const intl2 = util.intl;
  const tmp = _modDef2877;
  obj.description = intl2.string(arg0 ? tmp["m/it2X"] : tmp["6mjjuF"]);
  return obj;
}
export function getTeenViewNoticeCopy(arg0, handleConfirmAge) {
  const obj = { title: null, message: null, actionText: null };
  const intl = util.intl;
  obj.title = intl.string(_modDef2877.eLbAHJ);
  const intl2 = util.intl;
  if (arg0) {
    const obj2 = { handleOnConfirmAgeHook: handleConfirmAge };
    let formatResult = intl2.format(_modDef2877.aN87O7, obj2);
  } else {
    formatResult = intl2.string(_modDef2877.Gf6Bxb);
  }
  obj.message = formatResult;
  let stringResult = null;
  if (!arg0) {
    const intl3 = util.intl;
    stringResult = intl3.string(_modDef3599["cI+bc/"]);
  }
  obj.actionText = stringResult;
  return obj;
}