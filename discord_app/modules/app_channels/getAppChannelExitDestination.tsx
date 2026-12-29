// discord_app/modules/app_channels/getAppChannelExitDestination.tsx
import PseudoGuildLookup from "../pseudo_guilds/PseudoGuildLookup.tsx";
import useGuildIdForChannelRoute from "../routing/useGuildIdForChannelRoute.tsx";
import ChannelStore from "../../stores/ChannelStore.tsx";
import GuildChannelStore from "../../stores/GuildChannelStore.tsx";
import PermissionStore from "../../stores/PermissionStore.tsx";
import SelectedChannelStore from "../../stores/SelectedChannelStore.tsx";

require = fn;
function findExitChannelInGuild(guild_id, guildIdForGenericRedirect, pseudoGuild) {
  const lastSelectedChannelId = SelectedChannelStore.getLastSelectedChannelId(guildIdForGenericRedirect);
  let tmp3 = null;
  if (null != lastSelectedChannelId) {
    tmp3 = null;
    if (lastSelectedChannelId !== tmp2) {
      let channel = ChannelStore.getChannel(lastSelectedChannelId);
      let tmp10 = null;
      if (null != channel) {
        if (null != pseudoGuild) {
          const channels = pseudoGuild.channels;
          let containsChannelResult = channels.containsChannel(channel);
        } else {
          containsChannelResult = channel.guild_id === guildIdForGenericRedirect;
        }
        let tmp5 = null;
        if (containsChannelResult) {
          tmp5 = null;
          if (channel.type !== constants.GUILD_APP) {
            let isPrivateResult = channel.isPrivate();
            if (!isPrivateResult) {
              isPrivateResult = PermissionStore.can(constants2.VIEW_CHANNEL, channel);
            }
            tmp5 = null;
            if (isPrivateResult) {
              tmp5 = channel;
            }
          }
        }
        tmp10 = tmp5;
      }
      tmp3 = tmp10;
    }
  }
  if (null != tmp3) {
    return tmp3.id;
  } else {
    const mostRecentSelectedTextChannelId =
      SelectedChannelStore.getMostRecentSelectedTextChannelId(guildIdForGenericRedirect);
    let tmp11 = null;
    if (null != mostRecentSelectedTextChannelId) {
      tmp11 = null;
      if (mostRecentSelectedTextChannelId !== tmp25) {
        const channel1 = ChannelStore.getChannel(mostRecentSelectedTextChannelId);
        let tmp18 = null;
        if (null != channel1) {
          if (null != pseudoGuild) {
            const channels2 = pseudoGuild.channels;
            let containsChannelResult1 = channels2.containsChannel(channel1);
          } else {
            containsChannelResult1 = channel1.guild_id === guildIdForGenericRedirect;
          }
          let tmp13 = null;
          if (containsChannelResult1) {
            tmp13 = null;
            if (channel1.type !== constants.GUILD_APP) {
              let isPrivateResult1 = channel1.isPrivate();
              if (!isPrivateResult1) {
                isPrivateResult1 = PermissionStore.can(constants2.VIEW_CHANNEL, channel1);
              }
              tmp13 = null;
              if (isPrivateResult1) {
                tmp13 = channel1;
              }
            }
          }
          tmp18 = tmp13;
        }
        tmp11 = tmp18;
      }
    }
    if (null != tmp11) {
      return tmp11.id;
    } else {
      const selectableChannels = GuildChannelStore.getSelectableChannels(guildIdForGenericRedirect);
      const found = selectableChannels.find((channel) => {
        channel = channel.channel;
        let tmp = channel.id !== guild_id.id;
        if (tmp) {
          tmp = channel.type !== constants.GUILD_APP;
        }
        if (tmp) {
          let isPrivateResult = channel.isPrivate();
          if (!isPrivateResult) {
            isPrivateResult = PermissionStore.can(constants2.VIEW_CHANNEL, channel);
          }
          tmp = isPrivateResult;
        }
        return tmp;
      });
      if (null != found) {
        return found.channel.id;
      } else {
        const found1 = selectableChannels.find((channel) => {
          channel = channel.channel;
          let tmp = channel.id !== guild_id.id;
          if (tmp) {
            let isPrivateResult = channel.isPrivate();
            if (!isPrivateResult) {
              isPrivateResult = PermissionStore.can(constants2.VIEW_CHANNEL, channel);
            }
            tmp = isPrivateResult;
          }
          return tmp;
        });
        let id;
        if (found1 != null) {
          id = found1.channel.id;
        }
        if (id == null) {
          id = null;
        }
        return id;
      }
    }
  }
}
const Constants = fn(1071);
({ ChannelTypes: closure_6, Permissions: metroImportDefault } = Constants);
const size = fn(2);
const result = size.fileFinishedImporting("modules/app_channels/getAppChannelExitDestination.tsx");

export default function getAppChannelExitDestination(guild_id) {
  const guildIdForGenericRedirect = useGuildIdForChannelRoute.getGuildIdForGenericRedirect(guild_id);
  if (null == guildIdForGenericRedirect) {
    return { guildId: null, channelId: null };
  } else {
    const pseudoGuild = PseudoGuildLookup.getPseudoGuild(guildIdForGenericRedirect);
    const tmp6 = findExitChannelInGuild(guild_id, guildIdForGenericRedirect, pseudoGuild);
    if (null != tmp6) {
      const obj2 = { guildId: guildIdForGenericRedirect, channelId: tmp6 };
      return obj2;
    } else {
      if (null != pseudoGuild) {
        if (null != guild_id.guild_id) {
          if (guild_id.guild_id !== guildIdForGenericRedirect) {
            const tmp5Result = findExitChannelInGuild(guild_id, guild_id.guild_id, undefined);
            if (null != tmp5Result) {
              const obj3 = { guildId: guild_id.guild_id, channelId: tmp5Result };
              return obj3;
            }
          }
        }
      }
      return { guildId: null, channelId: null };
    }
    const tmpResult = PseudoGuildLookup;
  }
}
