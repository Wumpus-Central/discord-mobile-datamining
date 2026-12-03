// discord_app/modules/stream_drawing/StreamDrawingChannel.tsx
import StreamKeyUtils from "../go_live/utils/StreamKeyUtils.tsx";
import isRearchVoiceEndpoint from "isRearchVoiceEndpoint.tsx";
import ChannelStore from "../../stores/ChannelStore.tsx";
import GuildStore from "../../stores/GuildStore.tsx";
import RTCConnectionStore from "../../stores/RTCConnectionStore.tsx";

require = fn;
function supportsStreamDrawing(channel, guild) {
  if (rTCConnection === undefined) {
    rTCConnection = RTCConnectionStore.getRTCConnection();
  }
  let tmp3 = null != channel && !channel.isGuildStageVoice();
  if (tmp3) {
    let hasItem;
    if (guild != null) {
      const features = guild.features;
      hasItem = features.has("AV_INFRA_REARCH");
    }
    let tmp6 = hasItem;
    if (!tmp6) {
      state = undefined;
      if (rTCConnection != null) {
        state = rTCConnection.state;
      }
      let result = state === RTCConnectionStates.RTC_CONNECTED && rTCConnection.channelId === channel.id;
      if (result) {
        result = isRearchVoiceEndpoint.isRearchVoiceEndpoint(rTCConnection.endpoint);
      }
      tmp6 = result;
    }
    tmp3 = tmp6;
  }
  return tmp3;
}
const RTCConnectionStates = fn(1071).RTCConnectionStates;
const size = fn(2);
let result = size.fileFinishedImporting("modules/stream_drawing/StreamDrawingChannel.tsx");

export { supportsStreamDrawing };
export function isStreamDrawingChannelSupported(streamKey) {
  const decodeStreamKeyResult = StreamKeyUtils.decodeStreamKey(streamKey);
  const guildId = decodeStreamKeyResult.guildId;
  guild = undefined;
  if (null != guildId) {
    guild = GuildStore.getGuild(guildId);
  }
  return supportsStreamDrawing(ChannelStore.getChannel(decodeStreamKeyResult.channelId), guild);
}
export function useIsStreamDrawingChannelSupported(streamKey) {
  const decodeStreamKeyResult = guildId(channelId[5]).decodeStreamKey(streamKey);
  guildId = decodeStreamKeyResult.guildId;
  channelId = decodeStreamKeyResult.channelId;
  const obj = guildId(channelId[5]);
  items = [ChannelStore, GuildStore, RTCConnectionStore];
  const items1 = [channelId, guildId];
  return guildId(channelId[6]).useStateFromStores(
    items,
    () => {
      guild = undefined;
      const channel = ChannelStore.getChannel(channelId);
      if (null != guildId) {
        guild = GuildStore.getGuild(tmp3);
      }
      return supportsStreamDrawing(channel, guild, RTCConnectionStore.getRTCConnection());
    },
    items1,
  );
}
