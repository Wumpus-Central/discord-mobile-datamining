// === Module 20158: VoiceChannelAppSetting ===

// Module 20158 (VoiceChannelAppSetting)
import util from "util" /* 1114 */;
import _modDef4597 from "module_4597" /* 4597 */;
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5581 */;
import AppChannelApplicationSelectorDefault from "AppChannelApplicationSelector" /* 9409 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/voice_channel_apps/native/VoiceChannelAppSetting.tsx");

export default function VoiceChannelAppSetting(channel) {
  channel = channel.channel;
  ({ guildId, onChange } = channel);
  let tmp3 = null;
  if (obj.useCanConfigureVoiceChannelApp(channel)) {
    const obj3 = { surface: EmbeddedSurfaceType.EmbeddedSurfaceType.VOICE_CHANNEL, label: null, description: null, guildId: null, channelId: null, selectedApplicationId: null, onChange: null };
    const intl = util.intl;
    obj3.label = intl.string(_modDef4597.AdT7SZ);
    const intl2 = util.intl;
    obj3.description = intl2.string(_modDef4597["wKSjL/"]);
    obj3.guildId = guildId;
    ({ id: obj2.channelId, application_id: obj2.selectedApplicationId } = channel);
    obj3.onChange = onChange;
    tmp3 = jsx(AppChannelApplicationSelectorDefault, { surface: EmbeddedSurfaceType.EmbeddedSurfaceType.VOICE_CHANNEL, label: null, description: null, guildId: null, channelId: null, selectedApplicationId: null, onChange: null });
  }
  return tmp3;
};