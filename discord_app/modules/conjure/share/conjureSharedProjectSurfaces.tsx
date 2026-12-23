// discord_app/modules/conjure/share/conjureSharedProjectSurfaces.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4497 from "../intl/ConjureUntranslated.messages.js";
import ConjureProjectTypes from "../projects/ConjureProjectTypes.tsx";
import size from "../../../../_runtime/metro/00002__.js";

let closure_2 = {
  [ConjureProjectTypes.ConjureSupportedSurface.APP_CHANNEL]: "app",
  [ConjureProjectTypes.ConjureSupportedSurface.VOICE_CHANNEL]: "app",
  [ConjureProjectTypes.ConjureSupportedSurface.ACTIVITY]: "app",
  [ConjureProjectTypes.ConjureSupportedSurface.OVERLAY]: "overlay",
  [ConjureProjectTypes.ConjureSupportedSurface.PROFILE_WIDGET]: "profile_widget",
  [ConjureProjectTypes.ConjureSupportedSurface.BOT]: "bot",
  [ConjureProjectTypes.ConjureSupportedSurface.APPLICATION_COMMANDS]: "bot",
  [ConjureProjectTypes.ConjureSupportedSurface.AUTOMOD]: "automod",
};
let closure_3 = ["app", "overlay", "profile_widget", "bot", "automod"];
let closure_4 = ["app", "bot", "profile_widget", "overlay", "automod"];
const obj = {
  app: _modDef4497.BM4Ymz,
  overlay: _modDef4497["0mGHfU"],
  profile_widget: _modDef4497.Jipr29,
  bot: _modDef4497.EbvC13,
  automod: _modDef4497.tiMvei,
};
const result = size.fileFinishedImporting("modules/conjure/share/conjureSharedProjectSurfaces.tsx");

export function conjureSharedProjectTypes(items) {
  set = new Set(items.map((item) => closure_1_2[item]));
  return closure_3.filter((item) => set.has(item));
}
export function conjureSharedProjectPrimaryType(supported_surfaces) {
  set = new Set(supported_surfaces.map((item) => closure_1_2[item]));
  let first = closure_4.filter((item) => set.has(item))[0];
  if (first == null) {
    first = null;
  }
  return first;
}
export function conjureSharedProjectTypeLabel(primaryType) {
  const intl = util.intl;
  return intl.string(obj[primaryType]);
}
