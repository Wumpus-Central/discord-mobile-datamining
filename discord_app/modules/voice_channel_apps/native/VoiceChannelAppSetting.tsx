// === Module 20142: VoiceChannelAppSetting ===

// Module 20142 (VoiceChannelAppSetting)
import util from "util" /* 1114 */;
import _modDef4595 from "module_4595" /* 4595 */;
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5579 */;
import AppChannelApplicationSelectorDefault from "AppChannelApplicationSelector" /* 9404 */;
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
    obj3.label = intl.string(_modDef4595.AdT7SZ);
    const intl2 = util.intl;
    obj3.description = intl2.string(_modDef4595["wKSjL/"]);
    obj3.guildId = guildId;
    ({ id: obj2.channelId, application_id: obj2.selectedApplicationId } = channel);
    obj3.onChange = onChange;
    tmp3 = jsx(AppChannelApplicationSelectorDefault, { surface: EmbeddedSurfaceType.EmbeddedSurfaceType.VOICE_CHANNEL, label: null, description: null, guildId: null, channelId: null, selectedApplicationId: null, onChange: null });
  }
  return tmp3;
};