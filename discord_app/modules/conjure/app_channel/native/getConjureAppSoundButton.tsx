// discord_app/modules/conjure/app_channel/native/getConjureAppSoundButton.tsx
import util from "../../../../intl/index.native.tsx";
import _modDef4497 from "../../intl/ConjureUntranslated.messages.js";
import ToastActionCreatorsDefault from "../../../toast/native/ToastActionCreators.tsx";
import FramesActionCreatorsDefault from "../../../frames/FramesActionCreators.native.tsx";
import VoiceXIcon2 from "../../../../design/components/Icon/native/redesign/generated/VoiceXIcon.tsx";
import size from "../../../../../_runtime/metro/00002__.js";

const require = globalThis.__r;

function showDeviceSilencedToast() {
  const obj2 = { text: null, icon: null };
  const intl = util.intl;
  obj2.text = intl.string(_modDef4497.W8Q9fy);
  obj2.icon = VoiceXIcon2.VoiceXIcon;
  ToastActionCreatorsDefault.open("CONJURE_APP_CHANNEL_DEVICE_SILENCED", obj2);
}
const result = size.fileFinishedImporting("modules/conjure/app_channel/native/getConjureAppSoundButton.tsx");

export default function getConjureAppSoundButton(arg0, arg1) {
  _require = arg0;
  importDefault = arg1;
  const intl = require("util").intl;
  const tmp3 = _modDef4497;
  const obj = { label: intl.string(arg1 ? tmp3.bd0Ufh : tmp3.dxBzpe), IconComponent: null, onPress: null };
  if (arg1) {
    let VoiceXIcon = tmp(6989).VoiceNormalIcon;
  } else {
    VoiceXIcon = tmp(13400).VoiceXIcon;
  }
  obj.IconComponent = VoiceXIcon;
  obj.onPress = function onPress() {
    return FramesActionCreatorsDefault.setFrameUserMuted(closure_0, !closure_1);
  };
  return obj;
}
export function getConjureAppSoundToggle(id, userMuted, stateFromStores) {
  let tmp = userMuted;
  if (!userMuted) {
    tmp = stateFromStores;
  }
  _require = id;
  importDefault = tmp;
  const intl = require("util").intl;
  const tmp4 = _modDef4497;
  if (tmp) {
    const VoiceNormalIcon = tmp2(6989).VoiceNormalIcon;
  } else {
    const VoiceXIcon = tmp2(13400).VoiceXIcon;
  }
  if (tmp) {
    let VoiceNormalIcon2 = tmp2(13400).VoiceXIcon;
  } else {
    VoiceNormalIcon2 = tmp2(6989).VoiceNormalIcon;
  }
  function onPress() {
    return FramesActionCreatorsDefault.setFrameUserMuted(closure_0, !closure_1);
  }
  const obj = {
    IconComponent: VoiceNormalIcon2,
    accessibilityLabel: intl.string(tmp ? tmp4.bd0Ufh : tmp4.dxBzpe),
    onPress: null,
  };
  if (stateFromStores) {
    onPress = showDeviceSilencedToast;
  }
  obj.onPress = onPress;
  return obj;
}
