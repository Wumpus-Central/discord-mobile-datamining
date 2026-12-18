// === Module 11041: ChannelVisibilityUtils ===

// Module 11041 (ChannelVisibilityUtils)
import ChannelSectionStore from "ChannelSectionStore" /* 8406 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5231 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5697 */;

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