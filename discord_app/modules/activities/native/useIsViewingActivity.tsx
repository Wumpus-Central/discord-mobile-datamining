// === Module 10031: useIsViewingActivity ===

// Module 10031 (useIsViewingActivity)
import ChannelCallModalDefault from "ChannelCallModal" /* 10016 */;
import useIsActivityFocusedDefault from "useIsActivityFocused" /* 10019 */;
import ChannelRTCStore from "ChannelRTCStore" /* 6934 */;

const require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/activities/native/useIsViewingActivity.tsx");

export function useIsViewingActivity(channelId) {
  channelId = channelId.channelId;
  let tmp = useIsActivityFocusedDefault(channelId);
  const isModalOpen = channelId(5220).useIsModalOpen(ChannelCallModalDefault);
  const obj = channelId(5220);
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