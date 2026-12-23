// discord_app/modules/voice_channel_apps/native/VoiceChannelAppSetting.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4597 from "../VoiceChannelApps.messages.js";
import EmbeddedSurfaceType from "../../../../discord_common/js/shared/shared-constants/EmbeddedSurfaceType.tsx";
import AppChannelApplicationSelectorDefault from "../../app_channels/native/AppChannelApplicationSelector.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/voice_channel_apps/native/VoiceChannelAppSetting.tsx");

export default function VoiceChannelAppSetting(channel) {
  channel = channel.channel;
  ({ guildId, onChange } = channel);
  let tmp3 = null;
  if (obj.useCanConfigureVoiceChannelApp(channel)) {
    const obj3 = {
      surface: EmbeddedSurfaceType.EmbeddedSurfaceType.VOICE_CHANNEL,
      label: null,
      description: null,
      guildId: null,
      channelId: null,
      selectedApplicationId: null,
      onChange: null,
    };
    const intl = util.intl;
    obj3.label = intl.string(_modDef4597.AdT7SZ);
    const intl2 = util.intl;
    obj3.description = intl2.string(_modDef4597["wKSjL/"]);
    obj3.guildId = guildId;
    ({ id: obj2.channelId, application_id: obj2.selectedApplicationId } = channel);
    obj3.onChange = onChange;
    tmp3 = jsx(AppChannelApplicationSelectorDefault, {
      surface: EmbeddedSurfaceType.EmbeddedSurfaceType.VOICE_CHANNEL,
      label: null,
      description: null,
      guildId: null,
      channelId: null,
      selectedApplicationId: null,
      onChange: null,
    });
  }
  return tmp3;
}
