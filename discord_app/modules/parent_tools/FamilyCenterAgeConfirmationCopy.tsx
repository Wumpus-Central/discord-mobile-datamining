// discord_app/modules/parent_tools/FamilyCenterAgeConfirmationCopy.tsx
import util from "../../intl/index.native.tsx";
import _modDef2879 from "FamilyCenter.messages.js";
import _modDef3633 from "../age_assurance/age_notice/intl/AgeNotice.messages.js";
import size from "../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/parent_tools/FamilyCenterAgeConfirmationCopy.tsx");

export function getParentAgeLockoutCopy(arg0) {
  const obj = { title: null, description: null };
  const intl = util.intl;
  obj.title = intl.string(_modDef2879.BQFHXW);
  const intl2 = util.intl;
  const tmp = _modDef2879;
  obj.description = intl2.string(arg0 ? tmp["m/it2X"] : tmp["6mjjuF"]);
  return obj;
}
export function getTeenViewNoticeCopy(arg0, handleConfirmAge) {
  const obj = { title: null, message: null, actionText: null };
  const intl = util.intl;
  obj.title = intl.string(_modDef2879.eLbAHJ);
  const intl2 = util.intl;
  if (arg0) {
    const obj2 = { handleOnConfirmAgeHook: handleConfirmAge };
    let formatResult = intl2.format(_modDef2879.aN87O7, obj2);
  } else {
    formatResult = intl2.string(_modDef2879.Gf6Bxb);
  }
  obj.message = formatResult;
  let stringResult = null;
  if (!arg0) {
    const intl3 = util.intl;
    stringResult = intl3.string(_modDef3633["cI+bc/"]);
  }
  obj.actionText = stringResult;
  return obj;
}
