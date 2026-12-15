// === Module 11002: ChannelVisibilityUtils ===

// Module 11002 (ChannelVisibilityUtils)
import ChannelSectionStore from "ChannelSectionStore" /* 8375 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5211 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5339 */;

const size = fn(2);
const result = size.fileFinishedImporting("modules/channel/ChannelVisibilityUtils.tsx");

export function isChannelCurrentlyVisible(id) {
  const channelId = SelectedChannelStore.getChannelId(SelectedGuildStore.getGuildId());
  let tmp2 = channelId === id;
  if (!tmp2) {
    tmp2 = ChannelSectionStore.getCurrentSidebarChannelId(channelId) === id;
  }
  return tmp2;
}