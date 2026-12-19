// === Module 20275: conjureAppPictureInPictureActions ===

// Module 20275 (conjureAppPictureInPictureActions)
import _modDef4434 from "module_4434" /* 4434 */;
import Sheet_showSimpleActionSheet from "Sheet/showSimpleActionSheet" /* 7774 */;
import getConjureAppSoundButtonDefault from "getConjureAppSoundButton" /* 14108 */;
import closeFrameDefault from "closeFrame" /* 14111 */;
import EmbeddedAppShimExperiment from "EmbeddedAppShimExperiment" /* 14142 */;
import conjureBackgroundFrames from "conjureBackgroundFrames" /* 16798 */;
import FramesStore from "FramesStore" /* 5480 */;

require = fn;
function getConjureAppPictureInPictureActions(id, c8, c9) {
  _require = id;
  const obj = { label: null, IconComponent: null, onPress: null };
  const intl = require("util").intl;
  obj.label = intl.formatToPlainString(_modDef4434.dPf03z, { appName });
  obj.IconComponent = require("WindowLaunchIcon").WindowLaunchIcon;
  obj.onPress = function onPress() {
    return conjureBackgroundFrames.returnToConjureFrameSurface(closure_0);
  };
  items = [obj];
  if (c9) {
    items.push(getConjureAppSoundButtonDefault(id.id, id.data.userMuted));
  }
  const obj3 = { label: null, IconComponent: null, isDestructive: true, onPress: null };
  const intl2 = tmp(1114).intl;
  obj3.label = intl2.string(require("util").t.VkMnR2);
  obj3.IconComponent = require("DoorExitIcon").DoorExitIcon;
  obj3.onPress = function onPress() {
    return closeFrameDefault(id.id);
  };
  items.push(obj3);
  return items;
}
const asLaunched = fn(5481).asLaunched;
const ConjureAppPictureInPicture = "ConjureAppPictureInPicture";
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/background_frames/native/conjureAppPictureInPictureActions.tsx");

export const CONJURE_APP_PICTURE_IN_PICTURE_LOCATION = "ConjureAppPictureInPicture";
export { getConjureAppPictureInPictureActions };
export function showConjureAppPictureInPictureActions(c0, c8) {
  const tmp = asLaunched(FramesStore.getFrame(c0));
  if (null != tmp) {
    const obj2 = { key: "ConjureAppPictureInPicture", header: null, options: null, hasIcons: true };
    const obj3 = { title };
    obj2.header = obj3;
    const obj = Sheet_showSimpleActionSheet;
    obj2.options = getConjureAppPictureInPictureActions(tmp, title, 2 === EmbeddedAppShimExperiment.getEmbeddedAppShimVersion(ConjureAppPictureInPicture));
    const result = obj.showSimpleActionSheet(obj2);
  }
}