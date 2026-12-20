// === Module 14109: getConjureAppSoundButton ===

// Module 14109 (getConjureAppSoundButton)
import util from "util" /* 1114 */;
import _modDef4434 from "module_4434" /* 4434 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6018 */;
import FramesActionCreatorsDefault from "FramesActionCreators" /* 9990 */;
import VoiceXIcon2 from "VoiceXIcon" /* 13238 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

function showDeviceSilencedToast() {
  const obj2 = { text: null, icon: null };
  const intl = util.intl;
  obj2.text = intl.string(_modDef4434.W8Q9fy);
  obj2.icon = VoiceXIcon2.VoiceXIcon;
  ToastActionCreatorsDefault.open("CONJURE_APP_CHANNEL_DEVICE_SILENCED", obj2);
}
const result = size.fileFinishedImporting("modules/conjure/app_channel/native/getConjureAppSoundButton.tsx");

export default function getConjureAppSoundButton(arg0, arg1) {
  _require = arg0;
  importDefault = arg1;
  const intl = require("util").intl;
  const tmp3 = _modDef4434;
  const obj = { label: intl.string(arg1 ? tmp3.bd0Ufh : tmp3.dxBzpe), IconComponent: null, onPress: null };
  if (arg1) {
    let VoiceXIcon = tmp(6893).VoiceNormalIcon;
  } else {
    VoiceXIcon = tmp(13238).VoiceXIcon;
  }
  obj.IconComponent = VoiceXIcon;
  obj.onPress = function onPress() {
    return FramesActionCreatorsDefault.setFrameUserMuted(closure_0, !closure_1);
  };
  return obj;
};
export function getConjureAppSoundToggle(id, userMuted, stateFromStores) {
  let tmp = userMuted;
  if (!userMuted) {
    tmp = stateFromStores;
  }
  _require = id;
  importDefault = tmp;
  const intl = require("util").intl;
  const tmp4 = _modDef4434;
  if (tmp) {
    const VoiceNormalIcon = tmp2(6893).VoiceNormalIcon;
  } else {
    const VoiceXIcon = tmp2(13238).VoiceXIcon;
  }
  if (tmp) {
    let VoiceNormalIcon2 = tmp2(13238).VoiceXIcon;
  } else {
    VoiceNormalIcon2 = tmp2(6893).VoiceNormalIcon;
  }
  function onPress() {
    return FramesActionCreatorsDefault.setFrameUserMuted(closure_0, !closure_1);
  }
  const obj = { IconComponent: VoiceNormalIcon2, accessibilityLabel: intl.string(tmp ? tmp4.bd0Ufh : tmp4.dxBzpe), onPress: null };
  if (stateFromStores) {
    onPress = showDeviceSilencedToast;
  }
  obj.onPress = onPress;
  return obj;
}