// === Module 11995: ChatViewWrapperBase ===

// Module 11995 (ChatViewWrapperBase)
import LayerScope from "LayerScope" /* 7728 */;
import useChatViewPointerEventsDefault from "useChatViewPointerEvents" /* 11993 */;
import StickyWrapper from "StickyWrapper" /* 11994 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapperBase.tsx");

export default function ChatViewWrapperBase(arg0) {
  ({ channelId, children, stickyHeader, style } = arg0);
  const tmp = useChatViewPointerEventsDefault(channelId);
  return jsx(LayerScope.LayerScope, { children: jsx(StickyWrapper.StickyWrapper, { header: stickyHeader, style, pointerEvents: useChatViewPointerEventsDefault(channelId), children }) });
};