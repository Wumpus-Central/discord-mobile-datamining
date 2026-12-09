// === Module 10863: ChannelVisibilityUtils ===

// Module 10863 (ChannelVisibilityUtils)
import ChannelSectionStore from "ChannelSectionStore" /* 8262 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5107 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5236 */;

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