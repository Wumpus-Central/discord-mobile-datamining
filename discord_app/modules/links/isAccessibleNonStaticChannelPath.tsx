// === Module 15198: isAccessibleNonStaticChannelPath ===

// Module 15198 (isAccessibleNonStaticChannelPath)
import LinkUtils from "LinkUtils" /* 5806 */;
import GatedChannelStore from "GatedChannelStore" /* 5146 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/links/isAccessibleNonStaticChannelPath.tsx");

export default function isAccessibleNonStaticChannelPath(guild_id) {
  let canViewChannelResult = LinkUtils.canViewChannel(guild_id);
  if (!canViewChannelResult) {
    canViewChannelResult = GatedChannelStore.isChannelGatedAndVisible(guild_id.guild_id, guild_id.id);
  }
  return canViewChannelResult;
};