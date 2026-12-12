// === Module 10924: ChannelVisibilityUtils ===

// Module 10924 (ChannelVisibilityUtils)
import ChannelSectionStore from "ChannelSectionStore" /* 8308 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5147 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5276 */;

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