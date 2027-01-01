// discord_app/modules/chat/native/ChatView.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import PlatformUtils from "../../../utils/PlatformUtils.tsx";
import ChatInputUtils from "../../../utils/native/ChatInputUtils.tsx";
import LazyLoadedThreadManagerDefault from "../../threads/LazyLoadedThreadManager.tsx";
import SummaryActionCreators from "../../summaries/SummaryActionCreators.tsx";
import ChatViewWrapperDefault from "ChatViewWrapper.tsx";
import ChatViewStickyHeaderDefault from "ChatViewStickyHeader.tsx";
import MessagesDefault from "../../messages/native/Messages.tsx";
import ChatInputDefault from "../../chat_input/native/ChatInput.tsx";
import JumpToPresentButtonDefault from "../../../components_native/chat/JumpToPresentButton.tsx";
import ChatBeginningRowDefault from "../../../components_native/chat/ChatBeginningRow.tsx";
import PortalKeyboardInlineComponentDefault from "../../keyboard/native/PortalKeyboardInlineComponent.ios.tsx";
import ChatPlaceholderDefault from "placeholder/ChatPlaceholder.tsx";
import ChannelSafeAreaBottomDefault from "../../main_tabs_v2/native/channel/ChannelSafeAreaBottom.android.tsx";
import VoiceMessageOverlayDefault from "../../voice_messages/native/components/VoiceMessageOverlay.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import GatewayConnectionStore from "../../gateway/GatewayConnectionStore.tsx";
import ChannelStore from "../../../stores/ChannelStore.tsx";
import MessageStore from "../../../stores/MessageStore.tsx";

require = fn;
const createChannelRecord = fn(5253).createChannelRecord;
const ChannelTypes = fn(1071).ChannelTypes;
const jsxProd = fn(21);
({ jsx: closure_9, jsxs: closure_10, Fragment: closure_11 } = jsxProd);
const createStyles = fn(5398);
let obj = {
  empty: {
    flex: 1,
    borderTopWidth: fn(17).StyleSheet.hairlineWidth,
    borderTopColor: nativeDefault.colors.BORDER_SUBTLE,
  },
  messages: { flex: 1, overflow: "hidden" },
  chat: null,
};
let obj3 = {
  flex: 1,
  borderTopWidth: fn(17).StyleSheet.hairlineWidth,
  borderTopColor: nativeDefault.colors.BORDER_SUBTLE,
};
obj.chat = {
  backgroundColor: nativeDefault.colors.CHANNEL_BACKGROUND_DEFAULT,
  justifyContent: "flex-start",
  overflow: "hidden",
  flex: 1,
};
let closure_12 = createStyles.createStyles(obj);
let obj4 = {
  backgroundColor: nativeDefault.colors.CHANNEL_BACKGROUND_DEFAULT,
  justifyContent: "flex-start",
  overflow: "hidden",
  flex: 1,
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/chat/native/ChatView.tsx");

export default noop.memo(function ChatView(alwaysRespectKeyboard) {
  let flag = alwaysRespectKeyboard.alwaysRespectKeyboard;
  if (flag === undefined) {
    flag = false;
  }
  const channelId = alwaysRespectKeyboard.channelId;
  ({ isActive: dependencyMap, chatInputRef } = alwaysRespectKeyboard);
  let flag2 = alwaysRespectKeyboard.disableGradient;
  if (flag2 === undefined) {
    flag2 = false;
  }
  let flag3 = alwaysRespectKeyboard.hideSafeAreaBottom;
  if (flag3 === undefined) {
    flag3 = false;
  }
  ({
    guildId,
    HACK_fixModalInteraction: createChannelRecord,
    screenIndex: ChannelStore,
    secondaryTextFieldRef: MessageStore,
    setNoExtractUI: ChannelTypes,
  } = alwaysRespectKeyboard);
  channel = undefined;
  closure_12 = undefined;
  let ref;
  let isResourceChannel;
  c17 = undefined;
  c18 = undefined;
  let onScroll;
  let onPressKey;
  let scrollToNewMessages;
  let onJumpToPresent;
  let tmp = closure_12();
  closure_9 = tmp;
  items = [channelId, flag];
  const effect = chatInputRef.useEffect(() => {
    if (!flag) {
      ChatInputUtils.dismissKeyboard();
    }
  }, items);
  let items1 = [ChannelStore];
  let stateFromStores = flag(504).useStateFromStores(items1, () => ChannelStore.getChannel(channelId));
  let items2 = [stateFromStores, channelId];
  const memo = chatInputRef.useMemo(() => {
    let tmp2 = stateFromStores;
    if (null == stateFromStores) {
      const obj = { id: channelId, type: ChannelTypes.GUILD_TEXT, name: null };
      const intl = util.intl;
      obj.name = intl.string(util.t.ZTNur7);
      tmp2 = createChannelRecord(obj);
    }
    return { channel: tmp2, channelIsLoading: null == stateFromStores };
  }, items2);
  ({ channelIsLoading, channel } = memo);
  let obj2 = flag(504);
  if (stateFromStores == null) {
    stateFromStores = null;
  }
  const channelContentGate = flag(12251).useChannelContentGate(guildId, stateFromStores);
  closure_12 = chatInputRef.useRef(channelId);
  chatInputRef.useRef(null);
  ref = chatInputRef.useRef(null);
  channelId(6885)(() => new channelId(isActive[15])());
  const tmp10 = channelId(12273)(channelId);
  isResourceChannel = tmp10;
  let obj3 = flag(12251);
  const items3 = [MessageStore];
  const items4 = [channelId, tmp10];
  const stateFromStoresObject = flag(504).useStateFromStoresObject(
    items3,
    () => {
      const messages = MessageStore.getMessages(channelId);
      let tmp = 0 === messages.length;
      if (tmp) {
        tmp = messages.loadingMore || !messages.ready;
        const tmp2 = messages.loadingMore || !messages.ready;
      }
      const obj = { shouldRenderPlaceholder: tmp, shouldRenderBegginingRow: null };
      const hasMoreBefore = messages.hasMoreBefore;
      let tmp3 = !hasMoreBefore;
      if (!hasMoreBefore) {
        tmp3 = !closure_16;
      }
      obj.shouldRenderBegginingRow = tmp3;
      return obj;
    },
    items4,
  );
  ({ shouldRenderPlaceholder: c17, shouldRenderBegginingRow: c18 } = stateFromStoresObject);
  onScroll = chatInputRef.useCallback((isFirstMessageVisible) => {
    const current = ref.current;
    if (current != null) {
      current.onChatViewScrolled(isFirstMessageVisible);
    }
  }, []);
  const items5 = [chatInputRef];
  onPressKey = chatInputRef.useCallback((arg0) => {
    const current = chatInputRef.current;
    if (current != null) {
      current.handlePressKey(tmp);
    }
  }, items5);
  const items6 = [ref];
  scrollToNewMessages = chatInputRef.useCallback(() => {
    const current = ref.current;
    if (current != null) {
      current.scrollToNewMessages();
    }
  }, items6);
  const items7 = [ref];
  onJumpToPresent = chatInputRef.useCallback(() => {
    const current = ref.current;
    if (current != null) {
      current.jumpToPresent();
    }
  }, items7);
  const layoutEffect = chatInputRef.useLayoutEffect(() => flag(isActive[17]).trackAppUIViewed(), []);
  const items8 = [channelId];
  const effect1 = chatInputRef.useEffect(() => {
    const thread = LazyLoadedThreadManagerDefault.loadThread(channelId);
    const summaries = SummaryActionCreators.fetchSummaries(channelId);
  }, items8);
  const items9 = [channel.id];
  const effect2 = chatInputRef.useEffect(() => {
    closure_12.current = channel.id;
  }, items9);
  const effect3 = chatInputRef.useEffect(
    () => () => {
      const result = flag(isActive[20]).clearOldestUnreadMessageId(ref.current);
    },
    [],
  );
  let obj4 = { profile: null, children: null };
  const tmp16 = stateFromStores;
  const tmp3Result = flag(504);
  obj4.profile = flag(12591).Profiles.ChatView;
  let setInterstitial = closure_9;
  const items10 = [closure_9(channelId(14288), { channelId, guildId }), ,];
  let setInterstitialResult = null;
  if (!flag2) {
    setInterstitialResult = setInterstitial(tmp9(10820), { absolute: true });
  }
  items10[1] = setInterstitialResult;
  if (null != channelContentGate) {
    let result = tmp3(12251).renderChannelContentGate(channelContentGate);
    const tmp3Result2 = tmp3(12251);
    tmp9(9).setInterstitial(channelContentGate.kind);
    const tmp9Result = tmp9(9);
  } else {
    function renderMessagesWrapper() {
      const obj = {
        style: closure_9.messages,
        channelId,
        stickyHeader: React6(ChatViewStickyHeaderDefault, { channel, ref, scrollToNewMessages }),
        children: null,
      };
      const obj3 = {
        alwaysRespectKeyboard: flag,
        channel,
        isActive,
        screenIndex,
        chatInputRef,
        HACK_fixModalInteraction,
        isResourceChannel,
        onPressKey,
        onScroll,
        ref,
        style: closure_9.chat,
        visibleMessagesWindowHandler,
        children: null,
      };
      const obj2 = { channel, ref, scrollToNewMessages };
      const tmp5 = ChatViewWrapperDefault;
      items = [
        React6(ChatInputDefault, {
          ref: chatInputRef,
          channel,
          isResourceChannel,
          screenIndex,
          secondaryTextFieldRef,
          setNoExtractUI,
          onJumpToPresent,
        }),
      ];
      const obj5 = { channelId, guildId: null, shouldRender: null, hideBotDmActions: null };
      const obj4 = {
        ref: chatInputRef,
        channel,
        isResourceChannel,
        screenIndex,
        secondaryTextFieldRef,
        setNoExtractUI,
        onJumpToPresent,
      };
      const tmp9 = MessagesDefault;
      obj5.guildId = channel.getGuildId();
      obj5.shouldRender = shouldRender;
      obj5.hideBotDmActions = "conjure-preview" === screenIndex;
      items[1] = React6(ChatBeginningRowDefault, obj5);
      obj3.children = items;
      const items1 = [refs(tmp9, obj3), , ,];
      let tmp7Result = null;
      if (!obj6.isAndroid()) {
        const obj7 = { channelId: channel.id, messagesRef: ref };
        tmp7Result = React6(PortalKeyboardInlineComponentDefault, obj7);
      }
      items1[1] = tmp7Result;
      let tmp7Result4 = null;
      if (c17) {
        const obj8 = { screenIndex };
        tmp7Result4 = React6(ChatPlaceholderDefault, obj8);
      }
      items1[2] = tmp7Result4;
      obj6 = PlatformUtils;
      let tmp7Result5 = null;
      if (tmp14Result.isAndroid()) {
        const obj9 = { channelId, screenIndex, onJumpToPresent };
        tmp7Result5 = React6(JumpToPresentButtonDefault, obj9);
      }
      items1[3] = tmp7Result5;
      obj.children = items1;
      const items2 = [refs(tmp5, obj), ,];
      let tmp7Result6 = null;
      if (!flag3) {
        const obj10 = { channelId };
        tmp7Result6 = React6(ChannelSafeAreaBottomDefault, obj10);
      }
      const obj11 = { children: null };
      items2[1] = tmp7Result6;
      items2[2] = React6(VoiceMessageOverlayDefault, { channelId });
      obj11.children = items2;
      return refs(closure_2_11, obj11);
    }
    if (channelIsLoading) {
      if (!flag3.isConnected()) {
        result = renderMessagesWrapper();
      }
    }
    if (channelIsLoading) {
      let obj5 = { style: tmp.empty, title: null, body: null };
      let intl = tmp3(1114).intl;
      obj5.title = intl.string(tmp3(1114).t.ai6Lbr);
      const intl2 = tmp3(1114).intl;
      obj5.body = intl2.string(tmp3(1114).t["LTr+x9"]);
      let setInterstitialResult2 = setInterstitial(tmp3(1189).EmptyState, obj5);
      tmp = tmp9(9);
      setInterstitial = tmp.setInterstitial;
      setInterstitial("EmptyState");
    } else if (channel.isDirectory()) {
      let obj6 = { channel, guildId };
      setInterstitialResult2 = setInterstitial(tmp9(14302), obj6);
      tmp9(9).setInterstitial("GuildDirectory");
      const tmp9Result3 = tmp9(9);
    } else if (channel.isForumLikeChannel()) {
      let obj7 = { channel };
      setInterstitialResult2 = setInterstitial(tmp9(14442), obj7);
      tmp9(9).setInterstitial("ForumChannel");
      const tmp9Result4 = tmp9(9);
    } else {
      setInterstitialResult2 = renderMessagesWrapper();
    }
  }
  items10[2] = result;
  obj4.children = items10;
  return tmp16(channelId(12591), obj4);
});
