// discord_app/modules/messages/native/MessagesRenderer.tsx
import SnowflakeUtilsDefault from "../../../utils/SnowflakeUtils.tsx";
import applyDefault from "../../../../_runtime/00012_apply.js";
import discord_common_shallowEqualDefault from "../../../../discord_common/js/packages/shallow-equal/shallowEqual.tsx";
import DispatcherDefault from "../../../Dispatcher.tsx";
import SentryUtilsDefault from "../../../utils/SentryUtils.native.tsx";
import PlatformUtils from "../../../utils/PlatformUtils.tsx";
import KeyboardTypes from "../../keyboard/native/KeyboardTypes.tsx";
import CodedLink from "../../coded_links/CodedLink.tsx";
import InviteTypeUtils from "../../instant_invite/InviteTypeUtils.tsx";
import MessageActionCreatorsDefault from "../../../actions/MessageActionCreators.tsx";
import QuestTypes from "../../quests/QuestTypes.tsx";
import Client from "../../../flow/Client.tsx";
import QuestActionCreators from "../../quests/QuestActionCreators.tsx";
import messages_MessagesUtils from "MessagesUtils.tsx";
import computeScrollData from "../../chat/native/computeScrollData.tsx";
import NativeChatUtilsDefault from "../../chat/native/NativeChatUtils.tsx";
import ChatChangesetUpdateTracker from "../../chat/native/ChatChangesetUpdateTracker.tsx";
import MessageImpressionAnalyticsHelpers from "MessageImpressionAnalyticsHelpers.tsx";
import useSocialLayerStorefrontEmbedData from "../../slayer_storefront/native/useSocialLayerStorefrontEmbedData.tsx";
import openMediaModalOverlayAltTextSheetDefault from "../../media_viewer/native/components/overlay/openMediaModalOverlayAltTextSheet.tsx";
import MessagesHandlers from "MessagesHandlers.tsx";
import MessageDataSnowflakeUtils from "snowflake/MessageDataSnowflakeUtils.tsx";
import NavigationSpanTrackerDefault from "../../tti_analytics/native/navigation/NavigationSpanTracker.tsx";
import NavigationTTIDefinition from "../../tti_analytics/native/navigation/NavigationTTIDefinition.tsx";
import MessagesUtilsDefault from "../../../utils/native/MessagesUtils.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import PermissionStore from "../../../stores/PermissionStore.tsx";
import ReadStateStore from "../../../stores/ReadStateStore.tsx";

require = fn;
function handleTapShowAltText(description) {
  openMediaModalOverlayAltTextSheetDefault({ description: description.nativeEvent.description });
}
function handleMediaPlayFinishedAnalytics(nativeEvent) {
  const result = messages_MessagesUtils.handleMediaPlayFinishedAnalytics(nativeEvent.nativeEvent);
}
function isLoadingAtTop(arg0, arg1) {
  if (arg1) {
    const iter = arg0[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      if (nextResult.changeType === Changeset.INSERT) {
        let tmp8 = nextResult.index <= 1;
        iter.return();
        return tmp8;
      }
    }
    return false;
  } else {
    return false;
  }
}
let closure_6 = fn(10023).updateShouldShowJumpToPresentButton;
let closure_7 = fn(5223).getUserCommunicationDisabledVersion;
const Changeset = fn(8492).Changeset;
const Constants = fn(1071);
({
  ActivityActionTypes: closure_11,
  MAX_MESSAGES_PER_CHANNEL: closure_12,
  MessageFlags: map1,
  MessageTypes: closure_14,
  Permissions: closure_15,
} = Constants);
const jsxProd = fn(21);
({ jsx: closure_16, Fragment: closure_17, jsxs: closure_18 } = jsxProd);
class MessagesRenderer {
  constructor(arg0) {
    merged = Object.assign(global, Object.assign({ ref: 0 }));
    closure_0 = merged;
    closure_1 = undefined;
    closure_2 = undefined;
    closure_3 = undefined;
    closure_4 = undefined;
    closure_5 = undefined;
    closure_6 = undefined;
    closure_7 = undefined;
    closure_8 = undefined;
    closure_9 = undefined;
    closure_10 = undefined;
    closure_11 = undefined;
    closure_12 = undefined;
    closure_13 = undefined;
    closure_14 = undefined;
    closure_15 = undefined;
    closure_16 = undefined;
    hasHandledScrollRef = undefined;
    isAtBottomRef = undefined;
    isNearBottomRef = undefined;
    isNearTopRef = undefined;
    deceleratingRef = undefined;
    draggingRef = undefined;
    closure_25 = undefined;
    scrollToTop = undefined;
    updateNativeRows = undefined;
    handleScrollCallbacks = undefined;
    closure_29 = undefined;
    closure_30 = undefined;
    updateRows = undefined;
    scrollToMessageId = undefined;
    closure_40 = undefined;
    handleVisibleMessagesChange = function handleVisibleMessagesChange(arg0) {
      ({ firstVisibleMessageRowIndex, lastVisibleMessageRowIndex } = arg0);
      ({ firstVisibleMessagePercentVisible, lastVisibleMessagePercentVisible, source } = arg0);
      closure_29(firstVisibleMessageRowIndex, lastVisibleMessageRowIndex);
      const visibleMessages = messages_MessagesUtils.getVisibleMessages({
        firstVisibleMessageRowIndex,
        lastVisibleMessageRowIndex,
        firstVisibleMessagePercentVisible,
        lastVisibleMessagePercentVisible,
        chatManager: first,
        channelId: merged.channelId,
      });
      if (visibleMessages.length > 0) {
        const obj3 = { visibleMessages, source };
        const result = QuestActionCreators.questsVisibleMobileMessagesChanged(obj3);
        const tmp2Result6 = MessageImpressionAnalyticsHelpers;
        const result1 = tmp2Result6.handleAnnouncementMessageViewTracking(
          visibleMessages,
          merged.shouldTrackAnnouncementMessageViews,
          merged.guildId,
          merged.channel,
        );
        const tmp2Result7 = MessageImpressionAnalyticsHelpers;
        const result2 = tmp2Result7.handleOfficialMessageViewTracking(
          visibleMessages,
          merged.shouldTrackOfficialMessageViews,
          merged.guildId,
          merged.channel,
        );
        const tmp2Result8 = MessageImpressionAnalyticsHelpers;
        const result3 = tmp2Result8.handleRichPresenceInviteEmbedViewTracking(
          visibleMessages,
          merged.shouldTrackRichPresenceInviteEmbedViews,
          merged.guildId,
          merged.channel,
        );
        const tmp2Result9 = MessageImpressionAnalyticsHelpers;
        const result4 = tmp2Result9.handleVoiceInviteEmbedViewTracking(
          visibleMessages,
          merged.shouldTrackVoiceInviteEmbedViews,
          merged.guildId,
          merged.channel,
        );
        const tmp2Result = QuestActionCreators;
        const result5 = MessageImpressionAnalyticsHelpers.handleGameOrganizationInviteEmbedViewTracking(
          visibleMessages,
          merged.guildId,
          merged.channel,
        );
        const tmp2Result10 = MessageImpressionAnalyticsHelpers;
      }
      const obj2 = {
        firstVisibleMessageRowIndex,
        lastVisibleMessageRowIndex,
        firstVisibleMessagePercentVisible,
        lastVisibleMessagePercentVisible,
        chatManager: first,
        channelId: merged.channelId,
      };
    };
    findMessageIndex = function findMessageIndex(handleVisibleMessagesChange) {
      if (null != handleVisibleMessagesChange) {
        return computeScrollData.findMessageRowIndex(first.getPreviousRows(), handleVisibleMessagesChange);
      }
    };
    closure_31 = async function _handleTapNavBar() {
      if (previousMessages === 2) {
        previousMessages = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp4 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj3 = { value, done: true };
          return obj3;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          previousMessages = 2;
          if (0 === v1) {
            if (arg0 === 1) {
              previousMessages = 3;
              throw value;
            } else if (arg0 === 2) {
              previousMessages = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              closure_0 = tmp2;
              closure_128_0 = undefined;
              ({ channel, useReducedMotion } = merged);
              closure_128_0 = useReducedMotion;
              if (channel.isForumPost()) {
                if (!ref2.current) {
                  if (null == callback2(obj2.castChannelIdAsMessageId(channel.id))) {
                    const obj5 = { channelId: channel.id, jump: null, limit: null };
                    const obj6 = { messageId: channel.id, flash: false };
                    obj5.jump = obj6;
                    obj5.limit = limit;
                    v1 = 1;
                    previousMessages = 1;
                    const obj7 = { value: tmp11(tmp12[28]).fetchMessages(obj5), done: false };
                    return obj7;
                  } else {
                    const tmp26 = findMessageIndex(tmp11(tmp12[22]).castChannelIdAsMessageId(channel.id));
                    if (null == tmp26) {
                      previousMessages = 3;
                      return { value: "IconComponent", done: "IconComponent" };
                    } else {
                      const obj8 = { animated: !useReducedMotion };
                      tmp11(tmp12[17]).scrollTo(ref.current, tmp26, obj8);
                      const _setTimeout2 = setTimeout;
                      const timerId = setTimeout(() => closure_2_26(!closure_1_0), 10 * tmp26);
                      const tmp11Result4 = tmp11(tmp12[17]);
                    }
                    const tmp11Result3 = tmp11(tmp12[22]);
                  }
                  obj2 = v1(previousMessages[22]);
                }
              }
              previousMessages = 3;
            }
          } else if (arg0 === 1) {
            previousMessages = 3;
            throw value;
          } else if (arg0 !== 2) {
            const _setTimeout = setTimeout;
            const timerId1 = setTimeout(() => closure_2_26(!closure_1_0), 50);
          }
          previousMessages = 3;
          const obj = { value, done: true };
          return obj;
        } catch (tmp19) {
          previousMessages = tmp;
          throw tmp19;
        }
      }
    };
    scrollToBottom = function scrollToBottom() {
      let flag = arg0;
      if (arg0 === undefined) {
        flag = true;
      }
      _undefined3({ eventTimestamp: Date.now(), isAtBottom: true });
      const obj = { eventTimestamp: Date.now(), isAtBottom: true };
      if (flag) {
        flag = !merged.useReducedMotion;
      }
      NativeChatUtilsDefault.scrollToBottom(ref5.current, flag);
    };
    jumpToPresent = function jumpToPresent() {
      ({ messages, channel } = merged);
      if (null == messages.jumpReturnTargetId) {
        if (!messages.loadingMore) {
          if (messages.hasMoreAfter) {
            const obj2 = { channelId: channel.id, limit, jump: { present: true } };
            const messages1 = MessageActionCreatorsDefault.fetchMessages(obj2);
          } else {
            const obj3 = { eventTimestamp: null, isAtBottom: true };
            const _Date = Date;
            obj3.eventTimestamp = Date.now();
            _undefined3(obj3);
            NativeChatUtilsDefault.scrollToBottom(ref5.current, !tmp.useReducedMotion);
          }
        }
      } else {
        const obj6 = { channelId: channel.id, messageId: jumpReturnTargetId, flash: true };
        MessageActionCreatorsDefault.jumpToMessage(obj6);
      }
    };
    scrollToNewMessages = function scrollToNewMessages() {
      let id = ReadStateStore.ackMessageId(merged.channel.id);
      const obj2 = { channelId: merged.channel.id, messageId: null, offset: 1, context: "Mark As Read" };
      if (id == null) {
        id = merged.channel.id;
      }
      obj2.messageId = id;
      MessageActionCreatorsDefault.jumpToMessage(obj2);
    };
    getChatRef = function getChatRef() {
      return ref5;
    };
    clearRowsState = function clearRowsState(reason) {
      ref.current = false;
      c19.current = false;
      c21.current = false;
      c20.current = false;
      c22.current = false;
      c23.current = false;
      c24.current = false;
      ref1.current = false;
      ref2.current = [];
      ref4.current = false;
      ref3.current = null;
      const size = chatUpdatesQueue.blockers.size;
      const length2 = first.getPreviousRows().length;
      first.clear();
      chatUpdatesQueue.clear();
      const clearRowsResult = NativeChatUtilsDefault.clearRows(ref5.current);
      const obj3 = {
        category: "chat.queue.clear",
        message:
          "clearRows (" +
          reason +
          "): queue=" +
          chatUpdatesQueue.queue.length +
          " blockers=" +
          size +
          " jsRows=" +
          length2,
        data: null,
      };
      const obj4 = { reason, changesetUpdateId: null, queueLength: null, blockers: null, chatManagerRows: null };
      const obj2 = SentryUtilsDefault;
      obj4.changesetUpdateId = ChatChangesetUpdateTracker.getChangesetIdForChat(ref5.current);
      obj4.queueLength = chatUpdatesQueue.queue.length;
      obj4.blockers = size;
      obj4.chatManagerRows = length2;
      obj3.data = obj4;
      obj2.addBreadcrumb(obj3);
      return clearRowsResult;
    };
    clearRows = function clearRows() {
      const tmp = clearRowsState("channel-change");
      if (null != tmp) {
        const result = NavigationSpanTrackerDefault.recordExpectedChangesetForDestination(
          NavigationTTIDefinition.CHANNEL_NAVIGATION_TTI,
          merged.channelId,
          tmp,
        );
      }
      closure_6(merged.channelId, merged.screenIndex, false);
    };
    tmp3 = closure_2;
    tmp2 = closure_0;
    obj = closure_0(closure_2[14]);
    isVoiceMessagePlaybackSpeedEnabled = obj.useIsVoiceMessagePlaybackSpeedEnabled("MessagesRenderer");
    closure_1 = isVoiceMessagePlaybackSpeedEnabled;
    obj2 = closure_5;
    tmp5 = closure_4;
    first = closure_4(
      closure_5.useState(() => new isVoiceMessagePlaybackSpeedEnabled(first[15])()),
      1,
    )[0];
    closure_2 = first;
    tmp7 = closure_4(closure_5.useState(false), 2);
    [closure_3, closure_4] = tmp7;
    tmp8 = closure_4(closure_5.useState(false), 2);
    first1 = tmp8[0];
    closure_5 = first1;
    closure_6 = tmp8[1];
    ref = closure_5.useRef(false);
    closure_7 = ref;
    ref1 = closure_5.useRef(false);
    closure_8 = ref1;
    ref2 = closure_5.useRef([]);
    closure_9 = ref2;
    ref3 = closure_5.useRef(null);
    closure_10 = ref3;
    ref4 = closure_5.useRef(false);
    closure_11 = ref4;
    ref5 = closure_5.useRef(null);
    closure_12 = ref5;
    callback = closure_5.useCallback((rows) => {
      ({ rows, hasMoreMessagesAfter, scrollData, HACK_iOSForceAnimations, forceReload, isAnimated } = rows);
      const tmp = isLoadingAtTop(rows.rows, ref1.current);
      NativeChatUtilsDefault.updateRows(ref5.current, {
        rows,
        isLoadingAtTop: tmp,
        scrollData,
        HACK_iOSForceAnimations,
        forceReload,
        isAnimated,
      });
      ref1.current = hasMoreMessagesAfter;
    }, []);
    obj3 = closure_0(closure_2[18]);
    chatUpdatesQueue = obj3.useChatUpdatesQueue(ref5, callback);
    closure_13 = chatUpdatesQueue;
    items = [,];
    ({ canChat: arr[0], channel: arr[1] } = merged);
    items1 = [];
    items1[0] = merged.channelId;
    callback1 = closure_5.useCallback(() => {
      let canChat = merged.canChat;
      if (canChat) {
        canChat = PermissionStore.can(constants4.ADD_REACTIONS, merged.channel);
      }
      if (!canChat) {
        const channel = merged.channel;
        canChat = channel.isPrivate();
      }
      return canChat;
    }, items);
    effect = closure_5.useEffect(() => {
      function handleLoadMessagesFailure(jump) {
        jump = jump.jump;
        if (jump.channelId === handleLoadMessagesFailure.channelId) {
          let messageId;
          if (jump != null) {
            messageId = jump.messageId;
          }
          if (null != messageId) {
            if (jump.flash) {
              const result = merged(first[19]).presentMessageJumpLoadFailed();
              const obj2 = merged(first[19]);
            }
          }
          const result1 = merged(first[19]).presentMessagesLoadFailed();
          const obj = merged(first[19]);
        }
      }
      const subscription = isVoiceMessagePlaybackSpeedEnabled(first[20]).subscribe(
        "LOAD_MESSAGES_FAILURE",
        handleLoadMessagesFailure,
      );
      return () => {
        DispatcherDefault.unsubscribe("LOAD_MESSAGES_FAILURE", handleLoadMessagesFailure);
      };
    }, items1);
    items2 = [];
    items2[0] = merged.messages;
    callback2 = closure_5.useCallback((arg0) => {
      closure_0 = arg0;
      const messages = merged.messages;
      return applyDefault.find(messages.toArray(), (id) => id.id === closure_0 || id.nonce === closure_0);
    }, items2);
    closure_14 = callback2;
    items3 = [, ,];
    ({ channel: arr4[0], channelId: arr4[1] } = merged);
    items3[2] = merged.messages.jumpTargetId;
    callback3 = closure_5.useCallback((arg0) => {
      const channel = merged.channel;
      let isForumPostResult = channel.isForumPost();
      if (isForumPostResult) {
        isForumPostResult =
          SnowflakeUtilsDefault.castChannelIdAsMessageId(merged.channelId) === merged.messages.jumpTargetId;
      }
      if (isForumPostResult) {
        isForumPostResult = !arg0;
      }
      return isForumPostResult;
    }, items3);
    closure_15 = callback3;
    tmp22 = closure_1;
    obj1 = {
      channelId: merged.channelId,
      jumpTargetId: merged.messages.jumpTargetId,
      oldestUnreadMessageId: merged.oldestUnreadMessageId,
      shouldJumpToOriginalPost: callback3,
    };
    tmp23 = closure_1(closure_2[23])(obj1);
    ({ startOrCancelLatestMessagesLoad: closure_16, channelLatestMessageLoadingStatsManager } = tmp23);
    obj12 = {
      chatRef: ref5,
      chatManager: first,
      chatUpdatesQueue,
      pendingUpdatesQueueRef: ref2,
      animatedRef: ref,
      fetchMoreBefore() {
        const messages = merged.messages;
        let hasMoreBefore = messages.hasMoreBefore;
        if (hasMoreBefore) {
          hasMoreBefore = !messages.loadingMore;
        }
        if (hasMoreBefore) {
          const obj2 = { channelId: merged.channelId, before: null, limit: null };
          const firstResult = messages.first();
          let id;
          if (firstResult != null) {
            id = firstResult.id;
          }
          obj2.before = id;
          obj2.limit = limit;
          const messages1 = MessageActionCreatorsDefault.fetchMessages(obj2);
        }
      },
      fetchMoreAfter() {
        const messages = merged.messages;
        let hasMoreAfter = messages.hasMoreAfter;
        if (hasMoreAfter) {
          hasMoreAfter = !messages.loadingMore;
        }
        if (hasMoreAfter) {
          const obj2 = { channelId: merged.channelId, after: null, limit: null };
          const lastResult = messages.last();
          let id;
          if (lastResult != null) {
            id = lastResult.id;
          }
          obj2.after = id;
          obj2.limit = limit;
          const messages1 = MessageActionCreatorsDefault.fetchMessages(obj2);
        }
      },
      handleVisibleMessagesChange,
      applyNativeRowsUpdate: callback,
      messages: merged.messages,
      channel: merged.channel,
      channelId: merged.channelId,
      screenIndex: merged.screenIndex,
      onScroll: merged.onScroll,
      useReducedMotion: merged.useReducedMotion,
      isStaff: merged.isStaff,
      visibleMessagesWindowHandler: merged.visibleMessagesWindowHandler,
    };
    tmp24 = closure_1(closure_2[27])(obj12);
    ({
      hasHandledScrollRef,
      isAtBottomRef,
      isNearBottomRef,
      isNearTopRef,
      deceleratingRef,
      draggingRef,
      firstIgnoredScrollEventTimestampRef: closure_25,
      scrollToTop,
      updateNativeRows,
    } = tmp24);
    ({ handleScrollCallbacks, loadMoreBefore, loadMoreAfter, scrollToTopMessage, handleScrollPosition } = tmp24);
    obj6 = closure_0(closure_2[29]);
    isMobileTimestampUpdatingEnabled = obj6.useIsMobileTimestampUpdatingEnabled("MessagesRenderer");
    tmp26 = closure_1(closure_2[30]);
    if (isMobileTimestampUpdatingEnabled) {
      isMobileTimestampUpdatingEnabled = false !== merged.isActive;
    }
    obj13 = {
      isActive: isMobileTimestampUpdatingEnabled,
      chatManager: first,
      onRefresh(rows) {
        const isBlocking = chatUpdatesQueue.isBlocking;
        let flag = !isBlocking;
        if (!isBlocking) {
          const obj = { rows, hasMoreMessagesAfter: ref1.current, isLoadingAtTop: false, isAnimated: false };
          updateNativeRows(obj);
          flag = true;
        }
        return flag;
      },
    };
    closure_29 = tmp26(obj13);
    ref6 = obj2.useRef(null);
    closure_30 = ref6;
    ref6.current = {
      getMessage: callback2,
      chatInputRef: merged.chatInputRef,
      selectedChannelId: merged.channelId,
      revealedMessageId: merged.messages.revealedMessageId,
      uploads: merged.uploads,
      paymentsBlocked: merged.paymentsBlocked,
      loadMoreBefore,
      loadMoreAfter,
    };
    first2 = tmp5(
      obj2.useState(() => new MessagesHandlers.MessagesHandlers(() => ref.current)),
      1,
    )[0];
    imperativeHandle = obj2.useImperativeHandle(global.ref, () => ({
      scrollToBottom,
      jumpToPresent,
      scrollToNewMessages,
      getChatRef,
    }));
    obj14 = {
      chatManager: first,
      rowGenerator: closure_4(
        closure_5.useState(() => new isVoiceMessagePlaybackSpeedEnabled(first[16])()),
        1,
      )[0],
      animatingStickerMessageIdRef: ref3,
      canAddNewReactions: callback1,
      channel: merged.channel,
      messages: merged.messages,
      isMessagesReady: merged.isMessagesReady,
      uploads: merged.uploads,
      roleStyle: merged.roleStyle,
      oldestUnreadMessageId: merged.oldestUnreadMessageId,
      replyingMessageId: merged.replyingMessageId,
      inlineAttachmentMedia: merged.inlineAttachmentMedia,
      inlineEmbedMedia: merged.inlineEmbedMedia,
      renderEmbeds: merged.renderEmbeds,
      renderReactions: merged.renderReactions,
      animateEmoji: merged.animateEmoji,
      gifAutoPlay: merged.gifAutoPlay,
      timestampHourCycle: merged.timestampHourCycle,
      currentUserId: merged.currentUserId,
      renderCommunicationDisabled: merged.renderCommunicationDisabled,
      selectedSummary: merged.selectedSummary,
      selectedConversation: merged.selectedConversation,
      enableSwipeActions: merged.enableSwipeActions,
      isResourceChannel: merged.isResourceChannel,
      shouldObscureSpoiler: merged.shouldObscureSpoiler,
      shouldDisableInteractiveComponents: merged.shouldDisableInteractiveComponents,
      unloadableContentEntryMessageIds: merged.unloadableContentEntryMessageIds,
      containerWidth: merged.containerWidth,
      chatRef: ref5,
      loadedRef: ref4,
      animatedRef: ref,
      hasMoreMessagesAfterForLastUpdateRef: ref1,
      updateNativeRows,
      isLoadingAtTop: isNearBottomRef,
      channelLatestMessageLoadingStatsManager,
      channelId: merged.channelId,
      isMessagesCached: merged.isMessagesCached,
      chatUpdatesQueue,
      shouldJumpToOriginalPost: callback3,
      findMessageIndex,
      scrollToTopMessage,
      useReducedMotion: merged.useReducedMotion,
    };
    tmp30 = tmp22(tmp3[32])(obj14);
    ({ updateRows, scrollToMessageId } = tmp30);
    effect1 = obj2.useEffect(() => {
      messages = messages.messages;
      const oldestUnreadMessageId = messages.oldestUnreadMessageId;
      if (messages.isMessagesReady) {
        const obj5 = {
          scrollToMessageId: null,
          jumpTargetId: null,
          jumpType: null,
          focusTargetId: null,
          hasJumpedToOriginalPost: null,
        };
        ({ jumpTargetId: obj2.scrollToMessageId, jumpTargetId: obj2.jumpTargetId } = messages);
        obj5.jumpType = merged(first[33]).JumpType.INSTANT;
        obj5.focusTargetId = messages.focusTargetId;
        obj5.hasJumpedToOriginalPost = hasJumpedToOriginalPost;
        _undefined4(obj5);
        if (null != messages.jumpTargetId) {
          const obj7 = { scrollToMessageId: null, jumpTargetId: null, jumpType: null, hasJumpedToOriginalPost: null };
          ({ jumpTargetId: obj3.scrollToMessageId, jumpTargetId: obj3.jumpTargetId } = messages);
          obj7.jumpType = merged(first[33]).JumpType.INSTANT;
          obj7.hasJumpedToOriginalPost = hasJumpedToOriginalPost;
          _undefined5(obj7);
        } else if (null != oldestUnreadMessageId) {
          const _setTimeout = setTimeout;
          const timerId = setTimeout(
            () =>
              c37({
                scrollToMessageId: oldestUnreadMessageId,
                jumpTargetId: messages.jumpTargetId,
                jumpType: Client.JumpType.INSTANT,
                hasJumpedToOriginalPost,
              }),
            50,
          );
        }
      } else {
        const obj = { hasJumpedToOriginalPost };
        _undefined4(obj);
      }
      ({ channelId, messages: messages2 } = messages);
      const mapped = messages2.map((id) => id.id);
      let hasFetched = messages2.hasFetched;
      if (!hasFetched) {
        hasFetched = messages2.ready && !messages2.cached;
        const tmp17 = messages2.ready && !messages2.cached;
      }
      isVoiceMessagePlaybackSpeedEnabled(first[10]).recordMessageRender(
        channelId,
        mapped,
        hasFetched,
        messages2.hasMoreAfter,
      );
      ({ channelId: channelId2, messages: messages3 } = messages);
      const obj4 = isVoiceMessagePlaybackSpeedEnabled(first[10]);
      const mapped1 = messages3.map((id) => id.id);
      let hasFetched2 = messages3.hasFetched;
      if (!hasFetched2) {
        hasFetched2 = messages3.ready && !messages3.cached;
        const tmp20 = messages3.ready && !messages3.cached;
      }
      isVoiceMessagePlaybackSpeedEnabled(first[10]).recordMessageRender(
        channelId2,
        mapped1,
        hasFetched2,
        messages3.hasMoreAfter,
      );
      return () => {
        clearRowsState("unmount");
      };
    }, []);
    items4 = [,];
    ({ channelId: arr5[0], screenIndex: arr5[1] } = merged);
    effect2 = obj2.useEffect(
      () => () => {
        closure_6(merged.channelId, merged.screenIndex, false);
      },
      items4,
    );
    closure_40 = obj2.useRef({
      props: merged,
      shouldForceRender: first1,
      playbackSpeedEnabled: isVoiceMessagePlaybackSpeedEnabled,
    });
    layoutEffect = obj2.useLayoutEffect(() => {
      const props = ref.current.props;
      const tmp4 = props;
      ref.current = { props, shouldForceRender, playbackSpeedEnabled };
      if (null != props.currentUserId) {
        const messages4 = tmp4.messages;
        const messages5 = props.messages;
        if (props.channelId !== tmp4.channelId) {
          _undefined(false);
        }
        let tmp8 = !tmp110;
        if (props.channelId === tmp4.channelId) {
          tmp8 = closure_3;
        }
        const channelId = tmp4.channelId;
        let obj2 = {
          clearRows,
          startOrCancelChannelLatestMessagesLoad,
          hasJumpedToOriginalPost: tmp8,
          firstIgnoredScrollEventTimestampRef,
        };
        if (props.channelId !== channelId) {
          obj2.clearRows();
          const result = isVoiceMessagePlaybackSpeedEnabled(first[13]).clearChannelDimensions(channelId);
          const result1 = obj2.startOrCancelChannelLatestMessagesLoad(obj2.hasJumpedToOriginalPost);
          obj2.firstIgnoredScrollEventTimestampRef.current = undefined;
          let obj3 = isVoiceMessagePlaybackSpeedEnabled(first[13]);
        }
        const isMessagesAckable = props.isMessagesAckable;
        let isMessagesAckable2 = !isMessagesAckable;
        if (!isMessagesAckable) {
          isMessagesAckable2 = tmp4.isMessagesAckable;
        }
        if (isMessagesAckable2) {
          tmp17.current = false;
        }
        if (callback3(tmp8)) {
          tmp19(false);
          if (messages5.jumpSequenceId === messages4.jumpSequenceId) {
            tmp20(true);
          }
        }
        const obj4 = {
          isAtBottom: _undefined2.current,
          hasPreviousMessages: null != previousMessages.getPreviousMessages(),
        };
        const tmp26Result = isVoiceMessagePlaybackSpeedEnabled(first[38])(tmp4, obj4, props);
        ({ jumpTargetId, focusTargetId } = tmp26Result);
        let tmp30 = props.theme !== tmp4.theme;
        ({ scrollToMessageId, jumpType, minimizeScrolling, shouldInitialScroll } = tmp26Result);
        if (!tmp30) {
          tmp30 = props.saturation !== tmp4.saturation;
        }
        let tmp31 = tmp2 !== tmp3;
        if (!tmp31) {
          let tmp32 =
            props.theme !== tmp4.theme ||
            props.saturation !== tmp4.saturation ||
            props.inlineAttachmentMedia !== tmp4.inlineAttachmentMedia ||
            props.inlineEmbedMedia !== tmp4.inlineEmbedMedia ||
            props.renderEmbeds !== tmp4.renderEmbeds ||
            props.renderReactions !== tmp4.renderReactions ||
            props.animateEmoji !== tmp4.animateEmoji ||
            props.animateStickers !== tmp4.animateStickers ||
            props.gifAutoPlay !== tmp4.gifAutoPlay ||
            props.timestampHourCycle !== tmp4.timestampHourCycle ||
            props.containerWidth !== tmp4.containerWidth ||
            props.guildSystemChannelFlags !== tmp4.guildSystemChannelFlags ||
            props.userSettingsLocale !== tmp4.userSettingsLocale ||
            props.roleStyle !== tmp4.roleStyle ||
            props.officialMessageStyle !== tmp4.officialMessageStyle ||
            props.canSendMessages !== tmp4.canSendMessages ||
            props.showPushFeedback !== tmp4.showPushFeedback ||
            props.selectedSummary !== tmp4.selectedSummary ||
            props.selectedConversation !== tmp4.selectedConversation ||
            props.shouldObscureSpoiler !== tmp4.shouldObscureSpoiler ||
            props.explicitMediaFalsePositiveInfo !== tmp4.explicitMediaFalsePositiveInfo ||
            props.familyCenterPendingConnection !== tmp4.familyCenterPendingConnection ||
            props.isStaff !== tmp4.isStaff ||
            props.isAgeVerified !== tmp4.isAgeVerified;
          if (!tmp32) {
            tmp32 = tmp !== tmp5 && tmp5;
            const tmp33 = tmp !== tmp5 && tmp5;
          }
          if (!tmp32) {
            tmp32 = props.displayNameStylesEnabled !== tmp4.displayNameStylesEnabled;
          }
          if (!tmp32) {
            tmp32 = props.syntaxHighlighting !== tmp4.syntaxHighlighting;
          }
          tmp31 = tmp32;
        }
        playbackSpeedEnabled = tmp34;
        const tmp37 = isVoiceMessagePlaybackSpeedEnabled(first[39])(props.interactionStates, tmp4.interactionStates);
        previousMessages = !tmp37;
        closure_3 = tmp38;
        _undefined = tmp39;
        shouldForceRender = tmp40;
        closure_6 = props.shouldDisableInteractiveComponents !== tmp4.shouldDisableInteractiveComponents;
        closure_7 = tmp41;
        closure_8 = tmp42;
        closure_9 = tmp43;
        closure_10 = tmp44;
        let channel = tmp4.channel;
        const tmp45 = channel.isForumPost() && props.isFollowingForumPost !== tmp4.isFollowingForumPost;
        closure_11 = tmp45;
        closure_12 = tmp46;
        closure_13 = tmp47;
        constants = tmp48;
        const tmp49 =
          props.activityInstanceIds !== tmp4.activityInstanceIds ||
          props.activityParticipants !== tmp4.activityParticipants ||
          props.applicationAssetFetchingIds !== tmp4.applicationAssetFetchingIds ||
          props.activityInstancePresenceDetails !== tmp4.activityInstancePresenceDetails ||
          props.messagesWithActivitiesLaunching !== tmp4.messagesWithActivitiesLaunching ||
          props.invalidApplicationIds !== tmp4.invalidApplicationIds;
        callback3 = tmp49;
        tmp17 = closure_19;
        tmp19 = closure_26;
        tmp20 = _undefined;
        const tmp23 = tmp4.isMessagesReady && !tmp4.isMessagesCached && props.isMessagesCached;
        const tmp26 = isVoiceMessagePlaybackSpeedEnabled(first[38]);
        const result2 = merged(first[39]).areArraysShallowEqual(
          props.activityInviteMessageIds,
          tmp4.activityInviteMessageIds,
        );
        startOrCancelChannelLatestMessagesLoad = !result2;
        let obj5 = merged(first[39]);
        const result3 = merged(first[39]).areArraysShallowEqual(
          props.resolvedReferralTrialOfferIds,
          tmp4.resolvedReferralTrialOfferIds,
        );
        let tmp55 = !result3;
        if (result3) {
          tmp55 = props.referralTrialOfferId !== tmp4.referralTrialOfferId;
        }
        if (!tmp55) {
          tmp55 = props.isPremiumTier2User !== tmp4.isPremiumTier2User;
        }
        closure_17 = tmp55;
        closure_18 = tmp56;
        closure_19 = tmp57;
        _undefined2 = tmp58;
        closure_21 = tmp59;
        closure_22 = tmp60;
        closure_23 = tmp61;
        const currentUserDisplayNameStyles = props.currentUserDisplayNameStyles;
        let fontId;
        if (currentUserDisplayNameStyles != null) {
          fontId = currentUserDisplayNameStyles.fontId;
        }
        const currentUserDisplayNameStyles2 = tmp4.currentUserDisplayNameStyles;
        let fontId1;
        if (currentUserDisplayNameStyles2 != null) {
          fontId1 = currentUserDisplayNameStyles2.fontId;
        }
        closure_24 = tmp65;
        firstIgnoredScrollEventTimestampRef = tmp66;
        let obj6 = merged(first[39]);
        const tmp64 = props.voiceStatePrivateChannelId !== tmp4.voiceStatePrivateChannelId;
        const result4 = merged(first[39]).areArraysShallowEqual(props.fetchingSkuIds, tmp4.fetchingSkuIds);
        closure_26 = !result4;
        closure_27 = tmp69;
        if (!tmp31) {
          if (!tmp34) {
            if (props.uploads === tmp4.uploads) {
              if (!tmp49) {
                if (props.messages === tmp4.messages) {
                  if (props.editingMessageId === tmp4.editingMessageId) {
                    if (props.replyingMessageId === tmp4.replyingMessageId) {
                      if (!tmp64) {
                        if (props.messageAuthorActivities === tmp4.messageAuthorActivities) {
                          if (props.oldestUnreadMessageId === tmp4.oldestUnreadMessageId) {
                            if (props.invites === tmp4.invites) {
                              if (props.appDirectoryEmbedApplications === tmp4.appDirectoryEmbedApplications) {
                                if (
                                  props.invalidAppDirectoryEmbedApplicationIds ===
                                  tmp4.invalidAppDirectoryEmbedApplicationIds
                                ) {
                                  if (
                                    props.appDirectoryEmbedApplicationFetchStates ===
                                    tmp4.appDirectoryEmbedApplicationFetchStates
                                  ) {
                                    if (props.guildTemplates === tmp4.guildTemplates) {
                                      if (props.gameOrganizationInvites === tmp4.gameOrganizationInvites) {
                                        if (
                                          props.gameOrganizationApplicationConfigs ===
                                          tmp4.gameOrganizationApplicationConfigs
                                        ) {
                                          if (props.gameOrganizationGames === tmp4.gameOrganizationGames) {
                                            if (
                                              props.joinedGameOrganizationGuildIds ===
                                              tmp4.joinedGameOrganizationGuildIds
                                            ) {
                                              if (
                                                props.pendingGameOrganizationJoinFlowCodes ===
                                                tmp4.pendingGameOrganizationJoinFlowCodes
                                              ) {
                                                if (props.userProfileEmbedUsers === tmp4.userProfileEmbedUsers) {
                                                  if (props.buildOverrides === tmp4.buildOverrides) {
                                                    if (props.experimentEmbeds === tmp4.experimentEmbeds) {
                                                      if (
                                                        props.conjureProjectLinkEmbeds === tmp4.conjureProjectLinkEmbeds
                                                      ) {
                                                        if (props.quests === tmp4.quests) {
                                                          if (
                                                            props.isFetchingCurrentQuests ===
                                                            tmp4.isFetchingCurrentQuests
                                                          ) {
                                                            if (props.participantsLength === tmp4.participantsLength) {
                                                              if (props.isMessagesReady === tmp4.isMessagesReady) {
                                                                if (
                                                                  props.channelThreadsVersion ===
                                                                  tmp4.channelThreadsVersion
                                                                ) {
                                                                  if (props.rsvpVersion === tmp4.rsvpVersion) {
                                                                    if (props.repliedIds === tmp4.repliedIds) {
                                                                      if (
                                                                        props.hasLoadedExperiments ===
                                                                        tmp4.hasLoadedExperiments
                                                                      ) {
                                                                        if (
                                                                          props.isMessageRequest ===
                                                                          tmp4.isMessageRequest
                                                                        ) {
                                                                          if (
                                                                            props.isSpamMessageRequest ===
                                                                            tmp4.isSpamMessageRequest
                                                                          ) {
                                                                            if (
                                                                              props.currentUserCommunicationDisabled ===
                                                                              tmp4.currentUserCommunicationDisabled
                                                                            ) {
                                                                              if (
                                                                                props.userSettingsLocale ===
                                                                                tmp4.userSettingsLocale
                                                                              ) {
                                                                                if (
                                                                                  props.selectedSummary ===
                                                                                  tmp4.selectedSummary
                                                                                ) {
                                                                                  if (
                                                                                    props.selectedConversation ===
                                                                                    tmp4.selectedConversation
                                                                                  ) {
                                                                                    if (
                                                                                      props.showPushFeedback ===
                                                                                      tmp4.showPushFeedback
                                                                                    ) {
                                                                                      if (
                                                                                        props.cacheStoreLoaded ===
                                                                                        tmp4.cacheStoreLoaded
                                                                                      ) {
                                                                                        if (!tmp58) {
                                                                                          if (!tmp41) {
                                                                                            if (!tmp42) {
                                                                                              if (!tmp43) {
                                                                                                if (
                                                                                                  props.forwardGuildsVersion ===
                                                                                                  tmp4.forwardGuildsVersion
                                                                                                ) {
                                                                                                  if (!tmp44) {
                                                                                                    if (tmp37) {
                                                                                                      if (!tmp40) {
                                                                                                        if (!tmp45) {
                                                                                                          if (
                                                                                                            null ==
                                                                                                            jumpTargetId
                                                                                                          ) {
                                                                                                            if (
                                                                                                              null ==
                                                                                                              focusTargetId
                                                                                                            ) {
                                                                                                              if (
                                                                                                                props.androidKeyboardHeight ===
                                                                                                                tmp4.androidKeyboardHeight
                                                                                                              ) {
                                                                                                                if (
                                                                                                                  props.mediaPostPreviewEmbeds ===
                                                                                                                  tmp4.mediaPostPreviewEmbeds
                                                                                                                ) {
                                                                                                                  if (
                                                                                                                    props.shouldObscureSpoiler ===
                                                                                                                    tmp4.shouldObscureSpoiler
                                                                                                                  ) {
                                                                                                                    if (
                                                                                                                      props.shouldDisableInteractiveComponents ===
                                                                                                                      tmp4.shouldDisableInteractiveComponents
                                                                                                                    ) {
                                                                                                                      if (
                                                                                                                        !tmp38
                                                                                                                      ) {
                                                                                                                        if (
                                                                                                                          !tmp39
                                                                                                                        ) {
                                                                                                                          if (
                                                                                                                            !tmp46
                                                                                                                          ) {
                                                                                                                            if (
                                                                                                                              props.threadStartingReferenceMessage ===
                                                                                                                              tmp4.threadStartingReferenceMessage
                                                                                                                            ) {
                                                                                                                              if (
                                                                                                                                !tmp47
                                                                                                                              ) {
                                                                                                                                if (
                                                                                                                                  result2
                                                                                                                                ) {
                                                                                                                                  if (
                                                                                                                                    !tmp55
                                                                                                                                  ) {
                                                                                                                                    if (
                                                                                                                                      !tmp56
                                                                                                                                    ) {
                                                                                                                                      if (
                                                                                                                                        props.guildEmojis ===
                                                                                                                                        tmp4.guildEmojis
                                                                                                                                      ) {
                                                                                                                                        if (
                                                                                                                                          !tmp57
                                                                                                                                        ) {
                                                                                                                                          if (
                                                                                                                                            !tmp60
                                                                                                                                          ) {
                                                                                                                                            if (
                                                                                                                                              !tmp61
                                                                                                                                            ) {
                                                                                                                                              if (
                                                                                                                                                props.displayNameStylesEnabled ===
                                                                                                                                                tmp4.displayNameStylesEnabled
                                                                                                                                              ) {
                                                                                                                                                if (
                                                                                                                                                  !tmp65
                                                                                                                                                ) {
                                                                                                                                                  if (
                                                                                                                                                    !tmp59
                                                                                                                                                  ) {
                                                                                                                                                    if (
                                                                                                                                                      !tmp69
                                                                                                                                                    ) {
                                                                                                                                                      if (
                                                                                                                                                        !tmp66
                                                                                                                                                      ) {
                                                                                                                                                        if (
                                                                                                                                                          result4
                                                                                                                                                        ) {
                                                                                                                                                          ({
                                                                                                                                                            channelId:
                                                                                                                                                              channelId2,
                                                                                                                                                            messages,
                                                                                                                                                          } =
                                                                                                                                                            tmp4);
                                                                                                                                                          const obj8 =
                                                                                                                                                            isVoiceMessagePlaybackSpeedEnabled(
                                                                                                                                                              first[10],
                                                                                                                                                            );
                                                                                                                                                          const mapped =
                                                                                                                                                            messages.map(
                                                                                                                                                              (
                                                                                                                                                                id,
                                                                                                                                                              ) =>
                                                                                                                                                                id.id,
                                                                                                                                                            );
                                                                                                                                                          let hasFetched =
                                                                                                                                                            messages.hasFetched;
                                                                                                                                                          if (
                                                                                                                                                            !hasFetched
                                                                                                                                                          ) {
                                                                                                                                                            hasFetched =
                                                                                                                                                              messages.ready &&
                                                                                                                                                              !messages.cached;
                                                                                                                                                            const tmp73 =
                                                                                                                                                              messages.ready &&
                                                                                                                                                              !messages.cached;
                                                                                                                                                          }
                                                                                                                                                          obj8.recordMessageRender(
                                                                                                                                                            channelId2,
                                                                                                                                                            mapped,
                                                                                                                                                            hasFetched,
                                                                                                                                                            messages.hasMoreAfter,
                                                                                                                                                          );
                                                                                                                                                        }
                                                                                                                                                      }
                                                                                                                                                    }
                                                                                                                                                  }
                                                                                                                                                }
                                                                                                                                              }
                                                                                                                                            }
                                                                                                                                          }
                                                                                                                                        }
                                                                                                                                      }
                                                                                                                                    }
                                                                                                                                  }
                                                                                                                                }
                                                                                                                              }
                                                                                                                            }
                                                                                                                          }
                                                                                                                        }
                                                                                                                      }
                                                                                                                    }
                                                                                                                  }
                                                                                                                }
                                                                                                              }
                                                                                                            }
                                                                                                          }
                                                                                                        }
                                                                                                      }
                                                                                                    }
                                                                                                  }
                                                                                                }
                                                                                              }
                                                                                            }
                                                                                          }
                                                                                        }
                                                                                      }
                                                                                    }
                                                                                  }
                                                                                }
                                                                              }
                                                                            }
                                                                          }
                                                                        }
                                                                      }
                                                                    }
                                                                  }
                                                                }
                                                              }
                                                            }
                                                          }
                                                        }
                                                      }
                                                    }
                                                  }
                                                }
                                              }
                                            }
                                          }
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
        const _Set = Set;
        set = new Set();
        if (props.editingMessageId !== tmp4.editingMessageId) {
          if (null != tmp4.editingMessageId) {
            set.add(tmp4.editingMessageId);
          }
          if (null != props.editingMessageId) {
            set.add(props.editingMessageId);
          }
        }
        if (props.replyingMessageId !== tmp4.replyingMessageId) {
          if (null != tmp4.replyingMessageId) {
            set.add(tmp4.replyingMessageId);
          }
          if (null != props.replyingMessageId) {
            set.add(props.replyingMessageId);
          }
        }
        if (props.isMessagesReady === tmp4.isMessagesReady) {
          if (props.isCallActive === tmp4.isCallActive) {
            closure_29 = props.channelThreadsVersion !== tmp4.channelThreadsVersion;
            closure_30 = props.rsvpVersion !== tmp4.rsvpVersion;
            closure_31 = props.repliedIds !== tmp4.repliedIds;
            closure_32 = props.hasLoadedExperiments !== tmp4.hasLoadedExperiments;
            let num = props.communicationDisabledVersion;
            if (num == null) {
              num = -1;
            }
            const cacheStoreLoaded = props.cacheStoreLoaded;
            let cacheStoreLoaded2 = !cacheStoreLoaded;
            if (!cacheStoreLoaded) {
              cacheStoreLoaded2 = tmp4.cacheStoreLoaded;
            }
            let voiceChannelIdChangedAuthorIds = null;
            if (tmp59) {
              let prop = props.voiceStateChannelIdSummaryForGuild;
              if (prop == null) {
                prop = null;
              }
              let prop1 = tmp4.voiceStateChannelIdSummaryForGuild;
              if (prop1 == null) {
                prop1 = null;
              }
              voiceChannelIdChangedAuthorIds = merged(first[12]).getVoiceChannelIdChangedAuthorIds(prop, prop1);
              const tmp50Result2 = merged(first[12]);
            }
            const messages1 = tmp4.messages;
            const item = messages1.forEach((author) => {
              if (closure_21) {
                if (null != voiceChannelIdChangedAuthorIds) {
                  if (null != author.author) {
                    if (voiceChannelIdChangedAuthorIds.has(author.author.id)) {
                      set.add(author.id);
                    }
                  }
                }
              }
              if (closure_20) {
                const activity = author.activity;
                let type;
                if (activity != null) {
                  type = activity.type;
                }
                if (type === constants.STREAM_REQUEST) {
                  set.add(author.id);
                }
              }
              if (closure_32) {
                if (author.type === constants3.USER_JOIN) {
                  set.add(author.id);
                }
              }
              if (closure_31) {
                if (author.type === constants3.REPLY) {
                  const messageReference = author.messageReference;
                  if (null != messageReference) {
                    const repliedIds = merged.repliedIds;
                    if (repliedIds.has(messageReference.message_id)) {
                      set.add(author.id);
                    }
                  }
                }
              }
              if (closure_29) {
                if (author.hasFlag(constants2.HAS_THREAD)) {
                  set.add(author.id);
                }
              }
              if (closure_30) {
                if (author.codedLinks.length > 0) {
                  set.add(author.id);
                }
              }
              if (closure_27) {
                if (author.codedLinks.length > 0) {
                  const codedLinks = author.codedLinks;
                  const iter = codedLinks[Symbol.iterator]();
                  const nextResult = iter.next();
                  while (iter !== undefined) {
                    let code = nextResult.code;
                    if (nextResult.type === CodedLink.CodedLinkType.INVITE) {
                      let invites = merged.invites;
                      value = invites.get(code);
                      let tmp177 = value;
                      if (null != value) {
                        if (null != tmp177.channel) {
                          let obj2 = InviteTypeUtils;
                          if (obj2.isVoiceChannelInvite(tmp177)) {
                            let id = tmp177.channel.id;
                            if (props.voiceInviteDataByChannelId[id] !== merged.voiceInviteDataByChannelId[id]) {
                              let addResult6 = set.add(author.id);
                              iter.return();
                            }
                          }
                        }
                      }
                    }
                    continue;
                  }
                }
              }
              if (!closure_10) {
                if (closure_8) {
                  if (null != merged.guildId) {
                    const messageAuthorMemberUserIds = messages_MessagesUtils.getMessageAuthorMemberUserIds(author);
                    if (
                      messageAuthorMemberUserIds.some(
                        (item) => props.messageAuthorMembers[item] !== messageAuthorMembers.messageAuthorMembers[item],
                      )
                    ) {
                      set.add(author.id);
                    }
                  }
                }
                if (closure_9) {
                  if (author.author.id === merged.currentUserId) {
                    set.add(author.id);
                  }
                }
                if (closure_2) {
                  if (props.interactionStates[author.id] !== merged.interactionStates[author.id]) {
                    set.add(author.id);
                  }
                }
                if (closure_5) {
                  const interactionComponentStates = props.interactionComponentStates;
                  const interactionComponentStates2 = merged.interactionComponentStates;
                  const value2 = interactionComponentStates.get(author.id);
                  if (value2 !== interactionComponentStates2.get(author.id)) {
                    set.add(author.id);
                  }
                }
                if (closure_6) {
                  if (0 !== author.components.length) {
                    set.add(author.id);
                  }
                }
                if (closure_3) {
                  if (props.channelPolls[author.id] !== merged.channelPolls[author.id]) {
                    set.add(author.id);
                  }
                }
                if (closure_4) {
                  const messageReference2 = author.messageReference;
                  let message_id;
                  if (messageReference2 != null) {
                    message_id = messageReference2.message_id;
                  }
                  if (null != message_id) {
                    if (props.messageReferencePolls[message_id] !== merged.messageReferencePolls[message_id]) {
                      set.add(author.id);
                    }
                  }
                }
                if (closure_13) {
                  const unloadedContentEntryMessageIds = props.unloadedContentEntryMessageIds;
                  const unloadedContentEntryMessageIds2 = merged.unloadedContentEntryMessageIds;
                  const hasItem = unloadedContentEntryMessageIds.has(author.id);
                  if (hasItem !== unloadedContentEntryMessageIds2.has(author.id)) {
                    set.add(author.id);
                  }
                }
                const channel = merged.channel;
                if (channel.isForumPost()) {
                  if (closure_11) {
                    if (author.id === obj5.castChannelIdAsMessageId(merged.channelId)) {
                      set.add(author.id);
                    }
                    obj5 = SnowflakeUtilsDefault;
                  }
                }
                if (closure_15) {
                  if (null != author.activityInstance) {
                    set.add(author.id);
                  }
                }
                let tmp72 = closure_16;
                if (closure_16) {
                  const activity2 = author.activity;
                  let party_id;
                  if (activity2 != null) {
                    party_id = activity2.party_id;
                  }
                  tmp72 = null != party_id;
                }
                if (tmp72) {
                  set.add(author.id);
                }
                if (closure_23) {
                  if (null != author.application) {
                    set.add(author.id);
                  }
                }
                if (closure_24) {
                  author = author.author;
                  let id1;
                  if (author != null) {
                    id1 = author.id;
                  }
                  if (id1 === merged.currentUserId) {
                    set.add(author.id);
                  }
                }
                if (!closure_25) {
                  if (null != author.author) {
                    if (!obj10.messageAuthorActivitiesChanged(author, props, merged)) {
                      if (!obj7.codedLinksChanged(author, props, merged)) {
                        if (!closure_1) {
                          if (!obj9.mediaPostPreviewEmbedsChanged(author, props, merged)) {
                            let tmp107 = cacheStoreLoaded2;
                            if (cacheStoreLoaded2) {
                              tmp107 = author.embeds.length > 0;
                            }
                            if (tmp107) {
                              set.add(author.id);
                            }
                            let tmp111 = author.type === constants3.THREAD_STARTER_MESSAGE;
                            if (tmp111) {
                              tmp111 = props.threadStartingReferenceMessage !== merged.threadStartingReferenceMessage;
                            }
                            if (tmp111) {
                              set.add(author.id);
                            }
                            let hasItem1 = closure_14;
                            if (closure_14) {
                              hasItem1 = null != author.applicationId;
                            }
                            if (hasItem1) {
                              const invalidApplicationIds = props.invalidApplicationIds;
                              hasItem1 = invalidApplicationIds.includes(author.applicationId);
                            }
                            if (hasItem1) {
                              set.add(author.id);
                            }
                            if (closure_17) {
                              const referralTrialOfferId = author.referralTrialOfferId;
                              let hasItem2 = null != referralTrialOfferId;
                              if (hasItem2) {
                                const resolvedReferralTrialOfferIds = merged.resolvedReferralTrialOfferIds;
                                hasItem2 = resolvedReferralTrialOfferIds.includes(referralTrialOfferId);
                              }
                              if (hasItem2) {
                                set.add(author.id);
                              }
                            }
                            let tmp124 = closure_18;
                            if (closure_18) {
                              tmp124 = author.codedLinks.length > 0;
                            }
                            if (tmp124) {
                              set.add(author.id);
                            }
                            let tmp127 = closure_19;
                            if (!closure_19) {
                              tmp127 = closure_22;
                            }
                            if (tmp127) {
                              const activity3 = author.activity;
                              let party_id1;
                              if (activity3 != null) {
                                party_id1 = activity3.party_id;
                              }
                              tmp127 = null != party_id1;
                            }
                            if (tmp127) {
                              set.add(author.id);
                            }
                          }
                          obj9 = MessagesUtilsDefault;
                        } else {
                          MessagesUtilsDefault;
                        }
                      }
                      obj7 = MessagesUtilsDefault;
                    }
                    set.add(author.id);
                    obj10 = MessagesUtilsDefault;
                  }
                }
                const obj6 = useSocialLayerStorefrontEmbedData;
                if (
                  obj6.shouldRefreshSocialLayerStorefrontEmbed(
                    author,
                    props.socialLayerStorefrontEmbedData,
                    merged.socialLayerStorefrontEmbedData,
                    props.fetchingSkuIds,
                    props.invalidApplicationIds,
                  )
                ) {
                  set.add(author.id);
                }
              }
              set.add(author.id);
            });
            let obj7 = {
              forceRender: tmp31,
              forceReload: null,
              updateMessageIds: null,
              scrollToMessageId: null,
              jumpTargetId: null,
              jumpType: null,
              focusTargetId: null,
              ignoreEmbedDescriptionCache: null,
              messagesNewlyLoaded: null,
              shouldInitialScroll: null,
              minimizeScrolling: null,
              isAnimated: null,
              hasJumpedToOriginalPost: null,
            };
            if (!tmp30) {
              tmp30 = tmp110;
            }
            obj7.forceReload = tmp30;
            obj7.updateMessageIds = set;
            obj7.scrollToMessageId = scrollToMessageId;
            obj7.jumpTargetId = jumpTargetId;
            obj7.jumpType = jumpType;
            obj7.focusTargetId = focusTargetId;
            obj7.ignoreEmbedDescriptionCache = cacheStoreLoaded2;
            obj7.messagesNewlyLoaded = tmp23;
            obj7.shouldInitialScroll = shouldInitialScroll;
            obj7.minimizeScrolling = minimizeScrolling;
            obj7.isAnimated =
              props.channelId !== tmp4.channelId ||
              messages5.suppressRowAnimationSequenceId === messages4.suppressRowAnimationSequenceId;
            obj7.hasJumpedToOriginalPost = tmp8;
            _undefined4(obj7);
            closure_6(false);
            ({ channelId: channelId3, messages: messages3 } = tmp4);
            const obj13 = isVoiceMessagePlaybackSpeedEnabled(first[10]);
            const mapped1 = messages3.map((id) => id.id);
            let hasFetched2 = messages3.hasFetched;
            if (!hasFetched2) {
              hasFetched2 = messages3.ready && !messages3.cached;
              const tmp104 = messages3.ready && !messages3.cached;
            }
            obj13.recordMessageRender(channelId3, mapped1, hasFetched2, messages3.hasMoreAfter);
            const tmp96 =
              props.channelId !== tmp4.channelId ||
              messages5.suppressRowAnimationSequenceId === messages4.suppressRowAnimationSequenceId;
          }
        }
        const tmp50Result = merged(first[39]);
        const messages2 = tmp4.messages;
        const arr = isVoiceMessagePlaybackSpeedEnabled(first[21]);
        const found = arr.find(messages2.toArray().reverse(), (type) => type.type === constants.CALL);
        if (null != found) {
          set.add(found.id);
        }
        const toArrayResult = messages2.toArray();
      }
      const obj = { props, shouldForceRender, playbackSpeedEnabled };
    });
    obj15 = { children: null };
    obj16 = {
      ref: ref5,
      style: merged.style,
      inverted: true,
      channelId: merged.channelId,
      isActive: merged.isActive,
      alwaysRespectKeyboard: merged.alwaysRespectKeyboard,
      onChatScrollPosition: handleScrollPosition,
      onTapImage: first2.handleTapImage,
      onTapChannel: first2.handleTapChannel,
      onLongPressChannel: first2.handleLongPressChannel,
      onTapAttachmentLink: first2.handleTapAttachmentLink,
      onTapAttachmentTextPreview: first2.handleTapAttachmentTextPreview,
      onLongPressAttachmentLink: first2.handleLongPressAttachmentLink,
      onTapCall: first2.handleTapCall,
      onTapMention: first2.handleTapMention,
      onTapCommandMention: first2.handleTapCommandMention,
      onLongPressCommandMention: first2.handleLongPressCommandMention,
      onTapGameMention: first2.handleTapGameMention,
      onTapLink: first2.handleTapLink,
      onLongPressLink: first2.handleLongPressLink,
      onTapReaction: first2.handleTapReaction,
      onLongPressReaction: first2.handleLongPressReaction,
      onTapAvatar: first2.handleTapAvatar,
      onTapUsername: first2.handleTapUsername,
      onLongPressUsername: first2.handleLongPressUsername,
      onTapSticker: first2.handleOpenSticker,
      onLongPressSticker: function handleLongPressSticker(nativeEvent) {
        const messageId = MessageDataSnowflakeUtils.getNativeSyntheticEventData(nativeEvent).messageId;
        const current = ref3.current;
        items = [messageId];
        set = new Set(items);
        if (null != current) {
          set.add(current);
        }
        let tmp3 = null;
        if (current !== messageId) {
          tmp3 = messageId;
        }
        ref3.current = tmp3;
        _undefined4({ forceRender: true, updateMessageIds: set });
      },
      onLongPressMessage: first2.handleLongPressMessage,
      onInitiateReply: first2.handleInitiateReply,
      onInitiateEdit: first2.handleInitiateEdit,
      onInitiateThread: first2.handleInitiateThread,
      onTapMessage: first2.handleTapMessage,
      onDoubleTapMessage: first2.handleDoubleTapMessage,
      onTapSeparator: first2.handleTapSeparator,
      onTapInviteEmbed: first2.handleTapInviteEmbed,
      onTapInviteEmbedAccept: first2.handleTapInviteEmbedAccept,
      onTapJoinActivity: first2.handleTapJoinActivity,
      onTapJoinRichPresence: first2.handleTapJoinRichPresence,
      onPressKey: merged.onPressKey,
      animateEmoji: merged.animateEmoji,
      onTapGiftCodeEmbed: first2.handleTapGiftCodeEmbed,
      onTapCancelUploadItem: first2.handleTapCancelUploadItem,
      onTapMessageReply: first2.handleTapReply,
      onTapSummary: first2.handleTapSummary,
      onTapSummaryJump: first2.handleTapSummaryJump,
      onTapConversationHeader: first2.handleTapConversationHeader,
      onTapGiftCodeAccept: first2.handleTapGiftCodeAccept,
      onTapReferralRedeem: first2.handleTapReferralRedeem,
      onGiftIntentCardViewed: first2.handleGiftIntentCardViewed,
      onTapGiftIntentPrimaryCta: first2.handleTapGiftIntentPrimaryCta,
      onTapGiftIntentSecondaryCta: first2.handleTapGiftIntentSecondaryCta,
      onTapThreadEmbed: first2.handleTapThreadEmbed,
      onTapEmoji: first2.handleTapEmoji,
      onTapTimestamp: first2.handleTapTimestamp,
      onTapInlineCode: first2.handleTapInlineCode,
      onTapRoleIcon: first2.handleTapRoleIcon,
      onTapVoiceChannelBadge: first2.handleTapVoiceChannelBadge,
      onTapGameIcon: first2.handleTapGameIcon,
      onTapSuppressNotificationsIcon: first2.handleTapSuppressNotificationsIcon,
      onTapConnectionsRoleTag: first2.handleTapConnectionsRoleTag,
      onTapTimeoutIcon: first2.handleTapTimeoutIcon,
      onTapButtonActionComponent: first2.handleTapButtonActionComponent,
      onTapSelectActionComponent: first2.handleTapSelectActionComponent,
      onTapComponent: first2.handleTapComponent,
      onTapWelcomeReply: first2.handleTapWelcomeReply,
      onTapInviteToSpeak: first2.handleTapInviteToSpeak,
      onTapAutoModerationActions: first2.handleTapAutoModerationActions,
      onTapAutoModerationFeedback: first2.handleTapAutoModerationFeedback,
      onTapFollowForumPost: first2.handleTapFollowForumPost,
      onTapShareForumPost: first2.handleTapShareForumPost,
      onTapReactionOverflow: first2.handleTapReactionOverflow,
      onTapNavBar: function handleTapNavBar() {
        const self = this;
        const apply = closure_31.apply;
        if (typeof apply === "unknown") {
          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
        } else {
          applyArgumentsResult = apply(self, arguments);
        }
        return applyArgumentsResult;
      },
      onTapCopyText: first2.handleCopyText,
      onTapOpTag: first2.handleTapOpTag,
      onTapTag: first2.handleTapTag,
      onMediaAttachmentPlaybackEnded: first2.handleMediaAttachmentPlaybackEnded,
      onMediaAttachmentPlaybackStarted: first2.handleMediaAttachmentPlaybackStarted,
      onVoiceMessagePlaybackFailed: first2.handleVoiceMessagePlaybackFailed,
      onTapShowAltText: hasHandledScrollRef,
      onTapPostPreviewEmbed: first2.handleTapPostPreviewEmbed,
      onTapDismissMediaPostSharePrompt: first2.handleTapDismissMediaPostSharePrompt,
      onTapObscuredMediaLearnMore: first2.handleTapObscuredMediaLearnMore,
      onTapObscuredMediaToggle: first2.onTapObscuredMediaToggle,
      onTapSafetyPolicyNoticeEmbed: first2.handleTapSafetyPolicyNoticeEmbed,
      onTapSafetySystemNotificationCta: first2.handleTapSafetySystemNotificationCta,
      onTapPollAnswer: first2.handleTapPollAnswer,
      onTapPollSubmitVote: first2.handleTapPollSubmitVote,
      onTapPollAction: first2.handleTapPollAction,
      onLongPressPollImage: first2.handleLongPressPollImage,
      onTapCtaButton: first2.handleTapCtaButton,
      onMessageAccessibilityAction: first2.handleMessageAccessibilityAction,
      onTapForwardFooter: first2.handleTapForwardFooter,
      onTapInlineForward: first2.handleTapInlineForward,
      onTapClanTagChiplet: first2.handleTapClanTagChiplet,
      onTapContentInventoryEntryEmbed: first2.handleTapContentInventoryEntryEmbed,
      onTapCheckpointCard: first2.handleTapCheckpointCard,
      onTapSoundmoji: first2.handleTapSoundmoji,
      onTapAppMessageEmbed: first2.handleTapAppMessageEmbed,
      onTapPreviewSharedClientTheme: first2.handleTapPreviewSharedClientTheme,
      onSharedClientThemeViewed: first2.handleSharedClientThemeViewed,
      children: merged.children,
      HACK_fixModalInteraction: merged.HACK_fixModalInteraction,
      onTapTableView: function handleTapTableView() {
        let isIOSResult = PlatformUtils.isIOS();
        if (isIOSResult) {
          isIOSResult = merged.keyboardType !== KeyboardTypes.KeyboardTypes.SYSTEM;
        }
        if (isIOSResult) {
          const current = merged.chatInputRef.current;
          if (current != null) {
            current.closeCustomKeyboard();
          }
        }
      },
      onFirstLayout: function handleFirstLayout(nativeEvent) {
        nativeEvent = nativeEvent.nativeEvent;
        handleVisibleMessagesChange({
          firstVisibleMessageRowIndex: nativeEvent.firstVisibleMessageIndex,
          lastVisibleMessageRowIndex: nativeEvent.lastVisibleMessageIndex,
          firstVisibleMessagePercentVisible: nativeEvent.firstVisibleMessagePercentVisible,
          lastVisibleMessagePercentVisible: nativeEvent.lastVisibleMessagePercentVisible,
          source: QuestTypes.QuestsVisibleMessagesChangedSource.FIRST_LAYOUT,
        });
      },
      onMediaPlayFinishedAnalytics: isAtBottomRef,
      onMessageVisibilityChanged: function handleMessageVisibilityChanged(nativeEvent) {
        nativeEvent = nativeEvent.nativeEvent;
        handleVisibleMessagesChange({
          firstVisibleMessageRowIndex: nativeEvent.firstVisibleMessageIndex,
          lastVisibleMessageRowIndex: nativeEvent.lastVisibleMessageIndex,
          firstVisibleMessagePercentVisible: nativeEvent.firstVisibleMessagePercentVisible,
          lastVisibleMessagePercentVisible: nativeEvent.lastVisibleMessagePercentVisible,
          source: QuestTypes.QuestsVisibleMessagesChangedSource.VISIBILITY_CHANGED,
        });
      },
    };
    items5 = [,];
    items5[0] = closure_16(tmp22(tmp3[44]), obj16);
    obj17 = { messages: merged.messages };
    items5[1] = closure_16(tmp2(tmp3[49]).ChatTTITracker, obj17);
    obj15.children = items5;
    return findMessageIndex(handleVisibleMessagesChange, obj15);
  }
}
MessagesRenderer.displayName = "Messages";
let size = fn(2);
let result = size.fileFinishedImporting("modules/messages/native/MessagesRenderer.tsx");

export default noop.memo(
  MessagesRenderer,
  (interactionStates, interactionStates2) =>
    discord_common_shallowEqualDefault(interactionStates, interactionStates2, ["interactionStates"], {
      shouldWarnLargeObjects: false,
    }) && discord_common_shallowEqualDefault(interactionStates.interactionStates, interactionStates2.interactionStates),
);
