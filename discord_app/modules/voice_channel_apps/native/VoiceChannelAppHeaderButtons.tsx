// === Module 19509: VoiceChannelAppHeaderButtons ===

// Module 19509 (VoiceChannelAppHeaderButtons)
import _modDef4343 from "module_4343" /* 4343 */;
import _modDef10316 from "module_10316" /* 10316 */;
import VoiceChannelAppActionCreators from "VoiceChannelAppActionCreators" /* 11519 */;
import VoicePanelIconButtonDefault from "VoicePanelIconButton" /* 19445 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsxProd = fn(21);
({ jsx: c3, Fragment: closure_4, jsxs: hasOwnProperty } = jsxProd);
const size = fn(2);
const result = size.fileFinishedImporting("modules/voice_channel_apps/native/VoiceChannelAppHeaderButtons.tsx");

export default function VoiceChannelAppHeaderButtons(arg0) {
  ({ channel, inCall } = arg0);
  let id;
  const voiceChannelAppAvailable = id(19510).useVoiceChannelAppAvailable(channel, inCall);
  const obj = id(19510);
  const voiceChannelAppOpen = id(19510).useVoiceChannelAppOpen(channel, inCall);
  const obj2 = id(19510);
  const voiceChannelAppVisible = id(19510).useVoiceChannelAppVisible(channel);
  id = channel.id;
  let tmp7Result = null;
  if (voiceChannelAppAvailable) {
    const obj4 = { icon: importDefault(voiceChannelAppVisible ? 17448 : 7101), accessibilityLabel: null, onPress: null };
    const intl = tmp(1112).intl;
    if (voiceChannelAppVisible) {
      let ZtYyOx = tmp(1112).t["3jrUBj"];
    } else {
      ZtYyOx = _modDef4343.ZtYyOx;
    }
    obj4.accessibilityLabel = intl.string(ZtYyOx);
    obj4.onPress = function onPress() {
      return VoiceChannelAppActionCreators.toggleVoiceChannelAppSurface(id);
    };
    items = [closure_3(VoicePanelIconButtonDefault, obj4), ];
    let tmp9Result = null;
    if (voiceChannelAppOpen) {
      const obj5 = { icon: _modDef10316, accessibilityLabel: null, onPress: null };
      const intl2 = tmp(1112).intl;
      obj5.accessibilityLabel = intl2.string(_modDef4343["D+wwh8"]);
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