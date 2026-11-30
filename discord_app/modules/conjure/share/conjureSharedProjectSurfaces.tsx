// discord_app/modules/conjure/share/conjureSharedProjectSurfaces.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4246 from "../intl/ConjureUntranslated.messages.js";
import ConjureProjectTypes from "../projects/ConjureProjectTypes.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const items = [ConjureProjectTypes.ConjureSupportedSurface.APP_CHANNEL, _modDef4246.bHLrO8];
const items1 = [items, , , , , , ,];
const items2 = [ConjureProjectTypes.ConjureSupportedSurface.ACTIVITY, _modDef4246["hp+8nc"]];
items1[1] = items2;
const items3 = [ConjureProjectTypes.ConjureSupportedSurface.VOICE_CHANNEL, _modDef4246["4V2QWl"]];
items1[2] = items3;
const items4 = [ConjureProjectTypes.ConjureSupportedSurface.PROFILE_WIDGET, _modDef4246.oJ06Po];
items1[3] = items4;
const items5 = [ConjureProjectTypes.ConjureSupportedSurface.OVERLAY, _modDef4246.Qbnej2];
items1[4] = items5;
const items6 = [ConjureProjectTypes.ConjureSupportedSurface.APPLICATION_COMMANDS, _modDef4246.pEwndv];
items1[5] = items6;
const items7 = [ConjureProjectTypes.ConjureSupportedSurface.BOT, _modDef4246.HWOzBW];
items1[6] = items7;
const items8 = [ConjureProjectTypes.ConjureSupportedSurface.AUTOMOD, _modDef4246.gsIXM9];
items1[7] = items8;
let closure_3 = {
  [ConjureProjectTypes.ConjureSupportedSurface.APP_CHANNEL]: "app",
  [ConjureProjectTypes.ConjureSupportedSurface.VOICE_CHANNEL]: "app",
  [ConjureProjectTypes.ConjureSupportedSurface.ACTIVITY]: "app",
  [ConjureProjectTypes.ConjureSupportedSurface.OVERLAY]: "overlay",
  [ConjureProjectTypes.ConjureSupportedSurface.PROFILE_WIDGET]: "profile_widget",
  [ConjureProjectTypes.ConjureSupportedSurface.BOT]: "bot",
  [ConjureProjectTypes.ConjureSupportedSurface.APPLICATION_COMMANDS]: "bot",
  [ConjureProjectTypes.ConjureSupportedSurface.AUTOMOD]: "automod",
};
let closure_4 = ["app", "overlay", "profile_widget", "bot", "automod"];
let closure_5 = ["app", "bot", "profile_widget", "overlay", "automod"];
const obj = {
  app: _modDef4246.BM4Ymz,
  overlay: _modDef4246["0mGHfU"],
  profile_widget: _modDef4246.Jipr29,
  bot: _modDef4246.EbvC13,
  automod: _modDef4246.tiMvei,
};
const result = size.fileFinishedImporting("modules/conjure/share/conjureSharedProjectSurfaces.tsx");

export function conjureSharedProjectSurfaceLabels(supported_surfaces) {
  const found = items1.filter((item) => {
    [tmp] = item;
    return supported_surfaces.includes(tmp);
  });
  return found.map((item) => {
    [, tmp] = item;
    const intl = supported_surfaces(dependencyMap[2]).intl;
    return intl.string(tmp);
  });
}
export function conjureSharedProjectTypes(supported_surfaces) {
  set = new Set(supported_surfaces.map((item) => closure_1_3[item]));
  return closure_4.filter((item) => set.has(item));
}
export function conjureSharedProjectPrimaryType(arr) {
  set = new Set(arr.map((item) => closure_1_3[item]));
  let first = closure_5.filter((item) => set.has(item))[0];
  if (first == null) {
    first = null;
  }
  return first;
}
export function conjureSharedProjectTypeLabel(type) {
  const intl = util.intl;
  return intl.string(obj[type]);
}
