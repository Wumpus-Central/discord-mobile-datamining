// === Module 10890: markChannelUnread ===

// Module 10890 (markChannelUnread)
import markUnreadDefault from "markUnread" /* 10891 */;
import ReadStateStore from "ReadStateStore" /* 5434 */;

const require = globalThis.__r;

const require = fn;
const ReadState = fn(5434).ReadState;
const size = fn(2);
const result = size.fileFinishedImporting("modules/channel/markChannelUnread.tsx");

export default function markChannelUnread(arg0) {
  const lastMessageId = ReadState.get(arg0).lastMessageId;
  if (null != lastMessageId) {
    markUnreadDefault(arg0, lastMessageId);
  }
};
export function useCanMarkChannelUnread(channel) {
  _require = channel;
  items = [ReadStateStore];
  return require("initialize").useStateFromStores(items, () => ReadStateStore.canBeUnread(id.id) && ReadStateStore.hasLastMessage(id.id) && !id.isCategory());
}