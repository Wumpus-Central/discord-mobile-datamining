// === Module 20984: useLinkableChannels ===

// Module 20984 (useLinkableChannels)
import GuildChannelStore from "GuildChannelStore" /* 5246 */;
import PermissionStore from "PermissionStore" /* 5247 */;

const require = globalThis.__r;

const require = fn;
const Constants = fn(1071);
({ ChannelTypes: closure_4, Permissions: hasOwnProperty } = Constants);
const size = fn(2);
const result = size.fileFinishedImporting("modules/game_organizations/useLinkableChannels.tsx");

export default function useLinkableChannels(arg0) {
  _require = arg0;
  items = [GuildChannelStore, PermissionStore];
  return require("initialize").useStateFromStoresArray(items, () => {
    const selectableChannels = GuildChannelStore.getSelectableChannels(closure_0);
    const mapped = selectableChannels.map((channel) => channel.channel);
    return mapped.filter((type) => {
      let canResult = type.type === constants.GUILD_TEXT && !type.nsfw;
      if (canResult) {
        canResult = closure_1_3.can(constants2.MANAGE_CHANNELS, type);
      }
      if (canResult) {
        canResult = closure_1_3.can(constants2.VIEW_CHANNEL, type);
      }
      if (canResult) {
        canResult = closure_1_3.can(constants2.SEND_MESSAGES, type);
      }
      return canResult;
    });
  });
};