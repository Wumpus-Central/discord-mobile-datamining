// === Module 12044: conjureSharedProjectSurfaces ===

// Module 12044 (conjureSharedProjectSurfaces)
import util from "util" /* 1114 */;
import _modDef4462 from "module_4462" /* 4462 */;
import ConjureProjectTypes from "ConjureProjectTypes" /* 5482 */;
import size from "module_2" /* 2 */;

let closure_2 = { [ConjureProjectTypes.ConjureSupportedSurface.APP_CHANNEL]: "app", [ConjureProjectTypes.ConjureSupportedSurface.VOICE_CHANNEL]: "app", [ConjureProjectTypes.ConjureSupportedSurface.ACTIVITY]: "app", [ConjureProjectTypes.ConjureSupportedSurface.OVERLAY]: "overlay", [ConjureProjectTypes.ConjureSupportedSurface.PROFILE_WIDGET]: "profile_widget", [ConjureProjectTypes.ConjureSupportedSurface.BOT]: "bot", [ConjureProjectTypes.ConjureSupportedSurface.APPLICATION_COMMANDS]: "bot", [ConjureProjectTypes.ConjureSupportedSurface.AUTOMOD]: "automod" };
let closure_3 = ["app", "overlay", "profile_widget", "bot", "automod"];
let closure_4 = ["app", "bot", "profile_widget", "overlay", "automod"];
const obj = { app: _modDef4462.BM4Ymz, overlay: _modDef4462["0mGHfU"], profile_widget: _modDef4462.Jipr29, bot: _modDef4462.EbvC13, automod: _modDef4462.tiMvei };
const result = size.fileFinishedImporting("modules/conjure/share/conjureSharedProjectSurfaces.tsx");

export function conjureSharedProjectTypes(supported_surfaces) {
  set = new Set(supported_surfaces.map((item) => closure_1_2[item]));
  return closure_3.filter((item) => set.has(item));
}
export function conjureSharedProjectPrimaryType(arr) {
  set = new Set(arr.map((item) => closure_1_2[item]));
  let first = closure_4.filter((item) => set.has(item))[0];
  if (first == null) {
    first = null;
  }
  return first;
}
export function conjureSharedProjectTypeLabel(type) {
  const intl = util.intl;
  return intl.string(obj[type]);
}