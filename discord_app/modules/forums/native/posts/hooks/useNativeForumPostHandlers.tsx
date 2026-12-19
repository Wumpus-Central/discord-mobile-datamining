// discord_app/modules/forums/native/posts/hooks/useNativeForumPostHandlers.tsx
import _modDef38 from "../../../../../../_runtime/metro/00038__.js";
import PlatformUtils from "../../../../../utils/PlatformUtils.tsx";
import HapticUtils from "../../../../haptics/HapticUtils.native.tsx";
import haptics_HapticFeedbackTypesDefault from "../../../../haptics/HapticFeedbackTypes.tsx";
import transitionToChannel from "../../../../routing/transitionToChannel.tsx";
import ChatInputUtils from "../../../../../utils/native/ChatInputUtils.tsx";
import useChannelName from "../../../../channel/useChannelName.tsx";
import utils_ChannelUtils from "../../../../../utils/native/ChannelUtils.tsx";
import Tracking from "../../../tracking/Tracking.tsx";
import MessageReactionsTypes from "../../../../messages/MessageReactionsTypes.tsx";
import openMediaModal from "../../../../media_viewer/native/components/openMediaModal.tsx";
import showLongPressForumPostActionSheetDefault from "../../../../action_sheet/native/components/showLongPressForumPostActionSheet.tsx";
import messages_MessagesUtils from "../../../../messages/native/MessagesUtils.tsx";
import reactions_ReactionUtils from "../../../../reactions/native/ReactionUtils.tsx";
import noop from "../../../../../../_runtime/metro/00019__.js";
import ActionSheetStore from "../../../../action_sheet/native/ActionSheetStore.tsx";
import ChannelStore from "../../../../../stores/ChannelStore.tsx";
import RelationshipStore from "../../../../../stores/RelationshipStore.tsx";
import UserStore from "../../../../../stores/UserStore.tsx";
import ForumPostMessagesStore from "../../../ForumPostMessagesStore.tsx";
import ForumPostRecentMessageStore from "../../../ForumPostRecentMessageStore.tsx";

require = fn;
const Constants = fn(1071);
({
  AnalyticsObjectTypes: closure_11,
  AnalyticsPages: closure_12,
  AnalyticsSections: map1,
  EMPTY_STRING_SNOWFLAKE_ID: closure_14,
} = Constants);
let closure_15 = fn(1113).OpenThreadAnalyticsLocations;
let size = fn(2);
let result = size.fileFinishedImporting("modules/forums/native/posts/hooks/useNativeForumPostHandlers.tsx");

export default function useNativeForumPostHandlers(threadId) {
  threadId = threadId.threadId;
  let NORMAL = threadId.reactionType;
  if (NORMAL === undefined) {
    NORMAL = threadId(8530).ReactionTypes.NORMAL;
  }
  items = [threadId];
  const items1 = [threadId];
  const callback = noop.useCallback((containerRef) => {
    ({ messageId: threadId, mediaItems, initialIndex } = containerRef);
    if (initialIndex === undefined) {
      initialIndex = 0;
    }
    const channel = ChannelStore.getChannel(threadId);
    if (null != channel) {
      const obj = useChannelName;
      const channelName = obj.computeChannelName(channel, UserStore, RelationshipStore, false);
      const channelIcon = utils_ChannelUtils.getChannelIcon(channel);
      const mapped = mediaItems.map((src) => {
        src = src.src;
        const toURLSafeResult = NORMAL(dependencyMap[12]).toURLSafe(src);
        let animatedMediaUrl = src;
        if (null != toURLSafeResult) {
          let srcIsAnimated = callback1(dependencyMap[13]).isAttachmentPathUrl(toURLSafeResult);
          if (!srcIsAnimated) {
            srcIsAnimated = callback1(dependencyMap[13]).isExternalProxiedAttachmentUrl(toURLSafeResult);
            const tmp4Result = callback1(dependencyMap[13]);
          }
          const obj4 = threadId(dependencyMap[14]);
          const pathname = toURLSafeResult.pathname;
          if (srcIsAnimated) {
            srcIsAnimated = src.srcIsAnimated;
          }
          animatedMediaUrl = obj4.getAnimatedMediaUrl(src, pathname, srcIsAnimated, true);
          const obj2 = callback1(dependencyMap[13]);
        }
        const size = {
          uri: animatedMediaUrl,
          sourceURI: animatedMediaUrl,
          guildId: channel.guild_id,
          messageId: null,
          channelId: null,
          mediaIndex: null,
          width: null,
          height: null,
          accessoryType: null,
          attachmentId: null,
        };
        let tmp11 = closure_1_0;
        if (closure_1_0 == null) {
          tmp11 = closure_2_14;
        }
        size.messageId = tmp11;
        size.channelId = channel.id;
        ({
          mediaIndex: obj5.mediaIndex,
          width: obj5.width,
          height: obj5.height,
          type: obj5.accessoryType,
          attachmentId: obj5.attachmentId,
        } = src);
        return size;
      });
      let obj4 = {
        initialIndex,
        initialSources: mapped,
        channelId: channel.id,
        contextName: channelName,
        contextIcon: channelIcon,
        originViewOrOriginLayout: containerRef.containerRef.current,
      };
      openMediaModal.openMediaModal(obj4);
    }
  }, items);
  const callback1 = noop.useCallback(() => {
    const channel = ChannelStore.getChannel(threadId);
    if (null != channel) {
      const channel1 = ChannelStore.getChannel(channel.parent_id);
      if (null != channel1) {
        if (obj8.isAndroid()) {
          const result = HapticUtils.triggerHapticFeedback(haptics_HapticFeedbackTypesDefault.IMPACT_LIGHT);
          const tmp11Result = HapticUtils;
        }
        obj8 = PlatformUtils;
        const obj2 = { guildId: null, channelId: null, postId: null, location: null };
        ({ guild_id: obj4.guildId, id: obj4.channelId } = channel1);
        obj2.postId = threadId;
        const obj3 = { page: constants2.GUILD_CHANNEL, section: constants3.FORUM_CHANNEL_POST };
        obj2.location = obj3;
        const result1 = Tracking.trackForumPostClicked(obj2);
        const tmp11Result3 = Tracking;
        const obj5 = { source: constants.FORUM, navigationReplace: false };
        transitionToChannel.transitionToThread(channel, obj5);
        const tmp11Result4 = transitionToChannel;
      }
    }
  }, items1);
  const items2 = [callback1, threadId];
  const items3 = [threadId];
  const callback2 = noop.useCallback(() => {
    const channel = ChannelStore.getChannel(threadId);
    if (null != channel) {
      const channel1 = ChannelStore.getChannel(channel.parent_id);
      if (null != channel1) {
        const messageState = ForumPostRecentMessageStore.getMessageState(threadId);
        const message = messageState.message;
        if (messageState.loaded) {
          if (null != message) {
            const obj4 = { guildId: null, channelId: null, postId: null, location: null };
            ({ guild_id: obj3.guildId, id: obj3.channelId } = channel1);
            obj4.postId = threadId;
            const obj6 = { page: constants2.GUILD_CHANNEL, section: constants3.FORUM_CHANNEL_POST };
            obj4.location = obj6;
            const result = Tracking.trackForumPostClicked(obj4);
            const obj9 = { source: constants.FORUM, navigationReplace: false };
            const result1 = transitionToChannel.transitionToThreadMessage(channel, message.id, obj9);
          }
        }
        callback1();
      }
    }
  }, items2);
  const items4 = [threadId];
  const callback3 = noop.useCallback(() => {
    const channel = ChannelStore.getChannel(threadId);
    if (null != channel) {
      const channel1 = ChannelStore.getChannel(channel.parent_id);
      if (null != channel1) {
        _modDef38(channel1.isForumLikeChannel(), "Forum parents must be forum channels");
        let tmp2 = null != ActionSheetStore.getContent();
        if (!tmp2) {
          tmp2 = null == UserStore.getUser(channel.ownerId);
        }
        if (!tmp2) {
          ChatInputUtils.dismissKeyboard();
          showLongPressForumPostActionSheetDefault(channel, channel1);
        }
      }
    }
  }, items3);
  const items5 = [threadId];
  const callback4 = noop.useCallback((arg0) => {
    ({ reaction, reactionLocation } = arg0);
    ({ disableReactionCreates, disableReactionUpdates, locationAnalyticsObject } = arg0);
    const channel = ChannelStore.getChannel(threadId);
    if (null != channel) {
      const firstMessage = ForumPostMessagesStore.getMessage(threadId).firstMessage;
      if (null != firstMessage) {
        if (disableReactionCreates) {
          if (disableReactionUpdates) {
            const obj3 = {
              messageId: firstMessage.id,
              channelId: threadId,
              reactions: firstMessage.reactions,
              location: null,
            };
            const obj4 = { object: locationAnalyticsObject, objectType: constants.CANT_ADD_OR_REMOVE };
            obj3.location = obj4;
            reactions_ReactionUtils.handleViewReactions(obj3);
          }
        }
        let tmp3 = null != reaction;
        if (tmp3) {
          tmp3 = reaction.burst_count > 0;
        }
        const obj = messages_MessagesUtils;
        const result = obj.handleAddOrRemoveReaction(firstMessage.id, channel, reaction, tmp3, reactionLocation);
      }
    }
  }, items4);
  const items6 = [threadId];
  const callback5 = noop.useCallback((emoji) => {
    const firstMessage = ForumPostMessagesStore.getMessage(threadId).firstMessage;
    if (null != firstMessage) {
      const obj2 = {
        messageId: firstMessage.id,
        channelId: threadId,
        emoji: emoji.emoji,
        reactions: firstMessage.reactions,
      };
      reactions_ReactionUtils.handleViewReactions(obj2);
    }
  }, items5);
  const items7 = [threadId, NORMAL];
  const callback6 = noop.useCallback(() => {
    const firstMessage = ForumPostMessagesStore.getMessage(threadId).firstMessage;
    if (null != firstMessage) {
      const obj2 = { messageId: firstMessage.id, channelId: threadId, reactions: firstMessage.reactions };
      reactions_ReactionUtils.handleViewReactions(obj2);
    }
  }, items6);
  return {
    onTapMedia: callback,
    onTapPost: callback1,
    onLongTapPost: callback3,
    onTapReaction: callback4,
    onLongTapReaction: callback5,
    onTapReactionCount: callback6,
    onTapAddReaction: noop.useCallback(() => {
      const channel = ChannelStore.getChannel(threadId);
      if (null != channel) {
        const firstMessage = ForumPostMessagesStore.getMessage(threadId).firstMessage;
        if (null != firstMessage) {
          const obj = messages_MessagesUtils;
          const id = firstMessage.id;
          const result = obj.handleAddOrRemoveReaction(
            id,
            channel,
            null,
            NORMAL === MessageReactionsTypes.ReactionTypes.BURST,
          );
        }
      }
    }, items7),
    onTapMostRecentMessage: callback2,
  };
}
