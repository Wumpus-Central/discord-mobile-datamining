// discord_app/modules/conjure/app_channel/native/ConjureChannelChatToasts.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import native from "../../../../design/void/native.tsx";
import UserUtils from "../../../../utils/UserUtils.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import Card from "../../../../design/components/Card/native/Card.native.tsx";
import useConjureChatToastMessagesDefault from "../useConjureChatToastMessages.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
function ChatToast(message) {
  message = message.message;
  const onOpenChat = message.onOpenChat;
  const tmp = closure_7();
  const name = UserUtils.useName(message.author);
  const trimmed = message.content.replace(/\s+/g, " ").trim();
  if ("" !== trimmed) {
    items = [message, onOpenChat];
    const obj2 = { style: tmp.opaque, children: null };
    const callback = noop.useCallback(() => onOpenChat(message), items);
    const obj3 = {
      variant: "primary",
      shadow: "high",
      border: "subtle",
      style: tmp.card,
      onPress: callback,
      children: null,
    };
    const obj4 = { size: native.AvatarSizes.SMALL, user: message.author, guildId: "fileFinishedImporting" };
    const items1 = [hasOwnProperty(native.Avatar, obj4)];
    const obj5 = { style: tmp.body, children: null };
    const obj6 = { variant: "body-xs/semibold", color: "text-default", lineClamp: 1, children: name };
    const items2 = [hasOwnProperty(Text_Text.Text, obj6)];
    const obj7 = { variant: "body-sm/normal", color: "text-default", lineClamp: 1, children: trimmed };
    items2[1] = hasOwnProperty(Text_Text.Text, obj7);
    obj5.children = items2;
    items1[1] = timestampProducer(View, obj5);
    obj3.children = items1;
    obj2.children = timestampProducer(Card.Card, obj3);
    return hasOwnProperty(View, obj2);
  } else if (message.stickerItems.length > 0) {
    const intl2 = util.intl;
    let stringResult = intl2.string(util.t.kHdYCW);
  } else {
    const intl = util.intl;
    stringResult = intl.string(util.t["6hGo0c"]);
  }
  const str2 = message.content.replace(/\s+/g, " ");
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const createStyles = fn(5244);
let obj2 = { column: null, opaque: null, card: null, body: null };
const rect = {
  position: "absolute",
  top: nativeDefault.space.PX_8,
  right: nativeDefault.space.PX_12,
  left: nativeDefault.space.PX_12,
  alignItems: "flex-end",
  gap: nativeDefault.space.PX_8,
};
obj2.column = rect;
obj2.opaque = {
  width: 304,
  maxWidth: "100%",
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
  borderRadius: nativeDefault.modules.mobile.CARD_DEFAULT_RADIUS,
};
let obj3 = {
  width: 304,
  maxWidth: "100%",
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
  borderRadius: nativeDefault.modules.mobile.CARD_DEFAULT_RADIUS,
};
obj2.card = {
  padding: nativeDefault.space.PX_8,
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_8,
};
obj2.body = { flex: 1 };
let closure_7 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/app_channel/native/ConjureChannelChatToasts.tsx");

export default function ConjureChannelChatToasts(onOpenChat) {
  onOpenChat = onOpenChat.onOpenChat;
  const arr = useConjureChatToastMessagesDefault(onOpenChat.channelId, true);
  let tmp2 = null;
  if (0 !== arr.length) {
    const obj = {
      style: tmp.column,
      pointerEvents: "box-none",
      accessibilityLiveRegion: "polite",
      children: arr.map((message) => hasOwnProperty(ChatToast, { message, onOpenChat }, message.id)),
    };
    tmp2 = closure_5(View, obj);
  }
  return tmp2;
}
