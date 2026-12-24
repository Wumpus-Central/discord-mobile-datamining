// === Module 12569: LongPressMessageChatItemPreview ===

// Module 12569 (LongPressMessageChatItemPreview)
import jsxProd from "jsxProd" /* 21 */;
import nativeDefault from "native" /* 575 */;
import RowGeneratorDefault from "RowGenerator" /* 8590 */;
import ChatItemDefault from "ChatItem" /* 10258 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

const jsx = jsxProd.jsx;
let obj = { chatItem: { maxHeight: 2 * nativeDefault.space.PX_80 } };
let closure_3 = createStyles.createStyles(obj);
const obj4 = new RowGeneratorDefault();
obj4.setOptions({ disableMediaInteractions: true, disableAccessibilityActions: true });
const result = size.fileFinishedImporting("modules/messages/native/long_press/LongPressMessageChatItemPreview.tsx");

export default function LongPressMessageChatItemPreview(message) {
  const obj = { rowGenerator: obj4, message: message.message, maxHeight: closure_3().chatItem.maxHeight, backgroundColor: null, pointerEvents: "none" };
  const tmp = closure_3();
  obj.backgroundColor = nativeDefault.colors.MOBILE_ALERT_BACKGROUND_DEFAULT;
  return jsx(ChatItemDefault, { rowGenerator: obj4, message: message.message, maxHeight: closure_3().chatItem.maxHeight, backgroundColor: null, pointerEvents: "none" });
};