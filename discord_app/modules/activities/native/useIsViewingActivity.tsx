// === Module 9840: useIsViewingActivity ===

// Module 9840 (useIsViewingActivity)
import ChannelCallModalDefault from "ChannelCallModal" /* 9819 */;
import useIsActivityFocusedDefault from "useIsActivityFocused" /* 9822 */;
import ChannelRTCStore from "ChannelRTCStore" /* 5345 */;

const require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/activities/native/useIsViewingActivity.tsx");

export function useIsViewingActivity(channelId) {
  channelId = channelId.channelId;
  let tmp = useIsActivityFocusedDefault(channelId);
  const isModalOpen = channelId(5327).useIsModalOpen(ChannelCallModalDefault);
  const obj = channelId(5327);
  items = [ChannelRTCStore];
  const items1 = [channelId];
  const stateFromStores = channelId(504).useStateFromStores(items, () => ChannelRTCStore.getChatOpen(channelId), items1);
  if (tmp) {
    tmp = isModalOpen;
  }
  if (tmp) {
    tmp = !stateFromStores;
  }
  return tmp;
}