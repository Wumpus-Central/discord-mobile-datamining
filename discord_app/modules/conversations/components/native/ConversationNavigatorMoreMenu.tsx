// discord_app/modules/conversations/components/native/ConversationNavigatorMoreMenu.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import LinkIcon from "../../../../design/components/Icon/native/redesign/generated/LinkIcon.tsx";
import MoreHorizontalIcon from "../../../../design/components/Icon/native/redesign/generated/MoreHorizontalIcon.tsx";
import IconButton from "../../../../design/components/Button/native/IconButton.native.tsx";
import ThumbsUpIcon from "../../../../design/components/Icon/native/redesign/generated/ThumbsUpIcon.tsx";
import ThumbsDownIcon from "../../../../design/components/Icon/native/redesign/generated/ThumbsDownIcon.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import ConversationStore from "../../ConversationStore.tsx";
import SelectedConversationStore from "../../SelectedConversationStore.tsx";

require = fn;
const View = fn(17).View;
const jsx = fn(21).jsx;
const createStyles = fn(5242);
let obj2 = { container: { paddingHorizontal: nativeDefault.space.PX_12 } };
let closure_7 = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting("modules/conversations/components/native/ConversationNavigatorMoreMenu.tsx");

export default function ConversationNavigatorMoreMenu(channelId) {
  channelId = channelId.channelId;
  const conversationId = channelId.conversationId;
  noop = closure_7();
  items = [SelectedConversationStore, ConversationStore];
  let items1 = [channelId, conversationId];
  const stateFromStores = channelId(conversationId[7]).useStateFromStores(
    items,
    () => {
      const conversation = ConversationStore.getConversation(
        SelectedConversationStore.getSelectedConversationId(channelId),
      );
      let id;
      if (conversation != null) {
        id = conversation.id;
      }
      let tmp3 = null;
      if (id === conversationId) {
        tmp3 = conversation;
      }
      return tmp3;
    },
    items1,
  );
  const items2 = [channelId, conversationId, stateFromStores];
  const memo = noop.useMemo(() => {
    let obj = { label: null, IconComponent: null, action: null };
    const intl = util.intl;
    obj.label = intl.string(util.t["7iRs51"]);
    obj.IconComponent = ThumbsUpIcon.ThumbsUpIcon;
    obj.action = function action() {
      const result = channelId(conversationId[10]).setConversationFeedbackRating(channelId, conversationId, "up");
      const ConversationsAnalytics = channelId(conversationId[11]).ConversationsAnalytics;
      ConversationsAnalytics.trackThumbsClicked({ channelId, conversationId, isThumbsUp: true, isFocusMode: true });
      const obj = channelId(conversationId[10]);
      const obj2 = { channelId, conversationId, isThumbsUp: true, isFocusMode: true };
      channelId(conversationId[12]).presentFeedbackSent();
    };
    items = [obj];
    let obj2 = { label: null, IconComponent: null, action: null };
    const intl2 = util.intl;
    obj2.label = intl2.string(util.t.uNGhdg);
    obj2.IconComponent = ThumbsDownIcon.ThumbsDownIcon;
    obj2.action = function action() {
      const result = channelId(conversationId[10]).setConversationFeedbackRating(channelId, conversationId, "down");
      const ConversationsAnalytics = channelId(conversationId[11]).ConversationsAnalytics;
      ConversationsAnalytics.trackThumbsClicked({ channelId, conversationId, isThumbsUp: false, isFocusMode: true });
      const obj = channelId(conversationId[10]);
      const obj2 = { channelId, conversationId, isThumbsUp: false, isFocusMode: true };
      channelId(conversationId[12]).presentFeedbackSent();
    };
    items[1] = obj2;
    let tmp3 = items;
    if (null != stateFromStores) {
      const items1 = [];
      const obj3 = { label: null, IconComponent: null, action: null };
      const intl3 = util.intl;
      obj3.label = intl3.string(util.t.WqhZss);
      obj3.IconComponent = LinkIcon.LinkIcon;
      obj3.action = function action() {
        const obj = channelId(conversationId[15]);
        obj.copy(channelId(conversationId[16]).getConversationPermalink(stateFromStores));
        const obj2 = channelId(conversationId[16]);
        channelId(conversationId[12]).presentLinkCopied();
      };
      items1[HermesBuiltin.arraySpread(items, 0)] = obj3;
      tmp3 = items1;
      const arraySpreadResult = HermesBuiltin.arraySpread(items, 0);
    }
    return tmp3;
  }, items2);
  return jsx(channelId(conversationId[17]).ContextMenu, {
    items: memo,
    children(ref) {
      const obj = { style: container.container, ref: ref.ref, children: null };
      const merged = Object.assign(ref, Object.assign({ ref: 0 }));
      const obj2 = {};
      const merged1 = Object.assign(merged);
      obj2.size = "sm";
      obj2.variant = "tertiary";
      const intl = util.intl;
      obj2.accessibilityLabel = intl.string(util.t["6Ic4Ev"]);
      obj2.icon = jsx(MoreHorizontalIcon.MoreHorizontalIcon, { size: "sm" });
      obj.children = jsx(IconButton.IconButton, {});
      return (
        <View style={container.container} ref={ref.ref}>
          {null}
        </View>
      );
    },
  });
}
