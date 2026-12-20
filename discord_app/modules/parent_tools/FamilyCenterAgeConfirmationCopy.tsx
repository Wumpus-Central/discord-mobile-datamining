// === Module 17259: FamilyCenterAgeConfirmationCopy ===

// Module 17259 (FamilyCenterAgeConfirmationCopy)
import util from "util" /* 1114 */;
import _modDef2870 from "module_2870" /* 2870 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/FamilyCenterAgeConfirmationCopy.tsx");

export function getParentAgeLockoutCopy(arg0) {
  const obj = { title: null, description: null };
  const intl = util.intl;
  obj.title = intl.string(_modDef2870["0XMcJf"]);
  const intl2 = util.intl;
  const tmp = _modDef2870;
  obj.description = intl2.string(arg0 ? tmp["m/it2X"] : tmp["6mjjuF"]);
  return obj;
}
export function getTeenViewNoticeCopy(arg0, handleConfirmAge) {
  const intl = util.intl;
  const tmp4 = _modDef2870;
  if (arg0) {
    let bFUXIH = tmp4.asr1ST;
    let tmp5 = importDefault;
  } else {
    bFUXIH = tmp4.bFUXIH;
    tmp5 = importDefault;
  }
  const obj = { title: intl.string(bFUXIH), message: null, actionText: null };
  const intl2 = util.intl;
  if (arg0) {
    const obj2 = { handleOnConfirmAgeHook: handleConfirmAge };
    let formatResult = intl2.format(tmp5(2870).aN87O7, obj2);
  } else {
    formatResult = intl2.string(tmp5(2870).Gf6Bxb);
  }
  obj.message = formatResult;
  let stringResult = null;
  if (!arg0) {
    const intl3 = util.intl;
    stringResult = intl3.string(tmp5(3686)["cI+bc/"]);
  }
  obj.actionText = stringResult;
  return obj;
}