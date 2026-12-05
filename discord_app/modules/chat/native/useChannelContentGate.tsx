// discord_app/modules/chat/native/useChannelContentGate.tsx
import AgeGateUtils from "../../age_gate/AgeGateUtils.tsx";
import SpoilerChannelUtils from "../../spoiler_channels/SpoilerChannelUtils.tsx";
import age_gate_AgeGateUtils from "../../age_gate/native/AgeGateUtils.tsx";
import NsfwGateChatDefault from "../../age_gate/native/components/NsfwGateChat.tsx";
import ChannelGuildNSFWDefault from "../../warnings/native/ChannelGuildNSFW.tsx";
import ChannelSpoilerDefault from "../../spoiler_channels/native/ChannelSpoiler.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
const jsx = fn(21).jsx;
const constants = { IOS_GUILD_NSFW: "NsfwGateChat", CHANNEL_NSFW: "GuildNSFW", CHANNEL_SPOILER: "ChannelSpoiler" };
const size = fn(2);
const result = size.fileFinishedImporting("modules/chat/native/useChannelContentGate.tsx");

export function useChannelContentGate(guildId, channel) {
  const isChannelContentGated = AgeGateUtils.useIsChannelContentGated(channel);
  const getSpoilerGatingChannelId = SpoilerChannelUtils.useGetSpoilerGatingChannelId(channel);
  if (null == guildId) {
    return null;
  } else {
    if (tmpResult.shouldNSFWGateGuild(guildId)) {
      const obj3 = { kind: constants.IOS_GUILD_NSFW };
    } else if (null != channel) {
      if (isChannelContentGated) {
        const obj4 = { kind: constants.CHANNEL_NSFW, guildId, channel };
      } else if (null != getSpoilerGatingChannelId) {
        const obj5 = {
          kind: constants.CHANNEL_SPOILER,
          guildId,
          channelId: channel.id,
          spoilerGatingChannelId: getSpoilerGatingChannelId,
        };
      }
    }
    tmpResult = age_gate_AgeGateUtils;
  }
}
export function renderChannelContentGate(channelContentGate) {
  const kind = channelContentGate.kind;
  if (constants.IOS_GUILD_NSFW === kind) {
    return jsx(NsfwGateChatDefault, {});
  } else if (constants.CHANNEL_NSFW === kind) {
    ({ guildId: obj2.guildId, channel: obj2.channel } = channelContentGate);
    return jsx(ChannelGuildNSFWDefault, { guildId: null, channel: null });
  } else if (constants.CHANNEL_SPOILER === kind) {
    const obj = { guildId: null, channelId: null };
    ({ guildId: obj.guildId, spoilerGatingChannelId: obj.channelId } = channelContentGate);
    return jsx(ChannelSpoilerDefault, { guildId: null, channelId: null }, channelContentGate.channelId);
  }
}
