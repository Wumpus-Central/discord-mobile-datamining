// === Module 20403: conjureAppPictureInPictureActions ===

// Module 20403 (conjureAppPictureInPictureActions)
import _modDef4497 from "module_4497" /* 4497 */;
import Sheet_showSimpleActionSheet from "Sheet/showSimpleActionSheet" /* 7872 */;
import getConjureAppSoundButtonDefault from "getConjureAppSoundButton" /* 14271 */;
import closeFrameDefault from "closeFrame" /* 14274 */;
import EmbeddedAppShimExperiment from "EmbeddedAppShimExperiment" /* 14305 */;
import conjureBackgroundFrames from "conjureBackgroundFrames" /* 19899 */;
import FramesStore from "FramesStore" /* 5577 */;

require = fn;
function getConjureAppPictureInPictureActions(id, c7, c8) {
  _require = id;
  const obj = { label: null, IconComponent: null, onPress: null };
  const intl = require("util").intl;
  obj.label = intl.formatToPlainString(_modDef4497.dPf03z, { appName });
  obj.IconComponent = require("WindowLaunchIcon").WindowLaunchIcon;
  obj.onPress = function onPress() {
    return conjureBackgroundFrames.returnToConjureFrameSurface(closure_0);
  };
  items = [obj];
  if (c8) {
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
const asLaunched = fn(5578).asLaunched;
const ConjureAppPictureInPicture = "ConjureAppPictureInPicture";
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/background_frames/native/conjureAppPictureInPictureActions.tsx");

export const CONJURE_APP_PICTURE_IN_PICTURE_LOCATION = "ConjureAppPictureInPicture";
export { getConjureAppPictureInPictureActions };
export function showConjureAppPictureInPictureActions(c0, c7) {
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