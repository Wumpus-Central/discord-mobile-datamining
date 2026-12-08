// === Module 9883: useIsViewingActivity ===

// Module 9883 (useIsViewingActivity)
import ChannelCallModalDefault from "ChannelCallModal" /* 9862 */;
import useIsActivityFocusedDefault from "useIsActivityFocused" /* 9865 */;
import ChannelRTCStore from "ChannelRTCStore" /* 5383 */;

const require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/activities/native/useIsViewingActivity.tsx");

export function useIsViewingActivity(channelId) {
  channelId = channelId.channelId;
  let tmp = useIsActivityFocusedDefault(channelId);
  const isModalOpen = channelId(5365).useIsModalOpen(ChannelCallModalDefault);
  const obj = channelId(5365);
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