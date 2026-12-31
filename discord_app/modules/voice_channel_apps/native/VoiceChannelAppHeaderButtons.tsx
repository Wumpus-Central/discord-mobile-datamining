// === Module 20567: VoiceChannelAppHeaderButtons ===

// Module 20567 (VoiceChannelAppHeaderButtons)
import _modDef4597 from "module_4597" /* 4597 */;
import VoiceChannelAppActionCreators from "VoiceChannelAppActionCreators" /* 12300 */;
import _modDef14990 from "module_14990" /* 14990 */;
import VoicePanelIconButtonDefault from "VoicePanelIconButton" /* 20510 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsxProd = fn(21);
({ jsx: c3, Fragment: closure_4, jsxs: hasOwnProperty } = jsxProd);
const size = fn(2);
const result = size.fileFinishedImporting("modules/voice_channel_apps/native/VoiceChannelAppHeaderButtons.tsx");

export default function VoiceChannelAppHeaderButtons(arg0) {
  ({ channel, inCall } = arg0);
  let id;
  const voiceChannelAppAvailable = id(20568).useVoiceChannelAppAvailable(channel, inCall);
  const obj = id(20568);
  const voiceChannelAppOpen = id(20568).useVoiceChannelAppOpen(channel, inCall);
  const obj2 = id(20568);
  const voiceChannelAppVisible = id(20568).useVoiceChannelAppVisible(channel);
  id = channel.id;
  let tmp7Result = null;
  if (voiceChannelAppAvailable) {
    const obj4 = { icon: importDefault(voiceChannelAppVisible ? 18544 : 6926), accessibilityLabel: null, onPress: null };
    const intl = tmp(1114).intl;
    if (voiceChannelAppVisible) {
      let ZtYyOx = tmp(1114).t["3jrUBj"];
    } else {
      ZtYyOx = _modDef4597.ZtYyOx;
    }
    obj4.accessibilityLabel = intl.string(ZtYyOx);
    obj4.onPress = function onPress() {
      return VoiceChannelAppActionCreators.toggleVoiceChannelAppSurface(id);
    };
    items = [closure_3(VoicePanelIconButtonDefault, obj4), ];
    let tmp9Result = null;
    if (voiceChannelAppOpen) {
      const obj5 = { icon: _modDef14990, accessibilityLabel: null, onPress: null };
      const intl2 = tmp(1114).intl;
      obj5.accessibilityLabel = intl2.string(_modDef4597["D+wwh8"]);
      obj5.onPress = function onPress() {
        return VoiceChannelAppActionCreators.closeVoiceChannelApp(id);
      };
      tmp9Result = closure_3(VoicePanelIconButtonDefault, obj5);
      const tmp10Result = VoicePanelIconButtonDefault;
    }
    const obj6 = { children: null };
    items[1] = tmp9Result;
    obj6.children = items;
    tmp7Result = closure_5(closure_4, obj6);
  }
  return tmp7Result;
};