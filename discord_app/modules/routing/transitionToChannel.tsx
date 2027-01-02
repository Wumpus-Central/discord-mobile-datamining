// discord_app/modules/routing/transitionToChannel.tsx
import _modDef38 from "../../../_runtime/metro/00038__.js";
import router_utils from "router_utils.tsx";
import useGuildIdForChannelRoute from "useGuildIdForChannelRoute.tsx";
import preloadChannelDefault from "../channel/preloadChannel.tsx";
import ChannelRTCActionCreatorsDefault from "../../actions/ChannelRTCActionCreators.tsx";
import ChannelStore from "../../stores/ChannelStore.tsx";

require = fn;
const Routes = fn(1071).Routes;
const size = fn(2);
const result = size.fileFinishedImporting("modules/routing/transitionToChannel.tsx");

export function transitionToChannel(id, openTextInVoiceIfVoiceChannel) {
  const channel = ChannelStore.getChannel(id);
  if (null != channel) {
    const guildIdForGenericRedirect = useGuildIdForChannelRoute.getGuildIdForGenericRedirect(channel);
    preloadChannelDefault(channel.guild_id, channel.id);
    const obj = { openChannel: true };
    const obj4 = router_utils;
    const merged = Object.assign(openTextInVoiceIfVoiceChannel);
    obj4.transitionTo(Routes.CHANNEL(guildIdForGenericRedirect, channel.id), obj);
    let prop;
    if (openTextInVoiceIfVoiceChannel != null) {
      prop = openTextInVoiceIfVoiceChannel.openTextInVoiceIfVoiceChannel;
    }
    if (prop) {
      prop = channel.isGuildVocal();
    }
    if (prop) {
      ChannelRTCActionCreatorsDefault.updateChatOpen(channel.id, true);
      const tmp7Result = ChannelRTCActionCreatorsDefault;
    }
    const CHANNELResult = Routes.CHANNEL(guildIdForGenericRedirect, channel.id);
  }
}
export function transitionToChannelFromDirectNavigation(id2, openTextInVoiceIfVoiceChannel) {
  const channel = ChannelStore.getChannel(id2);
  if (null != channel) {
    const guildIdForDirectNavigation = useGuildIdForChannelRoute.getGuildIdForDirectNavigation(
      channel,
      "transitionToChannelFromDirectNavigation",
    );
    preloadChannelDefault(channel.guild_id, channel.id);
    const obj = { openChannel: true };
    const obj3 = router_utils;
    const merged = Object.assign(openTextInVoiceIfVoiceChannel);
    obj3.transitionTo(Routes.CHANNEL(guildIdForDirectNavigation, channel.id), obj);
    let prop;
    if (openTextInVoiceIfVoiceChannel != null) {
      prop = openTextInVoiceIfVoiceChannel.openTextInVoiceIfVoiceChannel;
    }
    if (prop) {
      prop = channel.isGuildVocal();
    }
    if (prop) {
      ChannelRTCActionCreatorsDefault.updateChatOpen(channel.id, true);
      const tmp5Result = ChannelRTCActionCreatorsDefault;
    }
    return guildIdForDirectNavigation;
  }
}
export function transitionToThread(channel, arg1) {
  _modDef38(null != channel.parent_id, "Thread must have a parent ID.");
  const guildIdForGenericRedirect = useGuildIdForChannelRoute.getGuildIdForGenericRedirect(channel);
  const obj2 = router_utils;
  const obj3 = { openChannel: true };
  const merged = Object.assign(arg1);
  obj2.transitionTo(Routes.CHANNEL(guildIdForGenericRedirect, channel.id), obj3);
}
export function transitionToThreadMessage(channel, id, arg2) {
  _modDef38(null != channel.parent_id, "Thread must have a parent ID.");
  const guildIdForGenericRedirect = useGuildIdForChannelRoute.getGuildIdForGenericRedirect(channel);
  const obj2 = router_utils;
  const obj3 = { openChannel: true };
  const merged = Object.assign(arg2);
  obj2.transitionTo(Routes.CHANNEL(guildIdForGenericRedirect, channel.id, id), obj3);
}
export function tryTransitionToThreadMessage(parentChannelId, threadId, messageId, arg3) {
  const channel = ChannelStore.getChannel(threadId);
  if (null != channel) {
    _modDef38(null != channel.parent_id, "Thread must have a parent ID.");
    const guildIdForGenericRedirect = useGuildIdForChannelRoute.getGuildIdForGenericRedirect(channel);
    const obj2 = { openChannel: true };
    const obj4 = router_utils;
    const merged = Object.assign(arg3);
    obj4.transitionTo(Routes.CHANNEL(guildIdForGenericRedirect, channel.id, messageId), obj2);
    const CHANNELResult = Routes.CHANNEL(guildIdForGenericRedirect, channel.id, messageId);
  } else {
    const channel1 = ChannelStore.getChannel(parentChannelId);
    if (null != channel1) {
      const guildIdForGenericRedirect1 = useGuildIdForChannelRoute.getGuildIdForGenericRedirect(channel1);
      preloadChannelDefault(channel1.guild_id, channel1.id);
      const obj5 = { openChannel: true };
      const obj8 = router_utils;
      const merged1 = Object.assign(arg3);
      obj8.transitionTo(Routes.CHANNEL(guildIdForGenericRedirect1, channel1.id), obj5);
      let prop;
      if (arg3 != null) {
        prop = arg3.openTextInVoiceIfVoiceChannel;
      }
      if (prop) {
        prop = channel1.isGuildVocal();
      }
      if (prop) {
        ChannelRTCActionCreatorsDefault.updateChatOpen(channel1.id, true);
        const tmp20Result = ChannelRTCActionCreatorsDefault;
      }
      const CHANNELResult1 = Routes.CHANNEL(guildIdForGenericRedirect1, channel1.id);
    }
  }
}
export function transitionToMessage(id, id2, arg2) {
  const channel = ChannelStore.getChannel(id);
  if (null != channel) {
    const guildIdForGenericRedirect = useGuildIdForChannelRoute.getGuildIdForGenericRedirect(channel);
    const obj3 = { openChannel: true };
    const obj2 = router_utils;
    const merged = Object.assign(arg2);
    obj2.transitionTo(Routes.CHANNEL(guildIdForGenericRedirect, channel.id, id2), obj3);
    const CHANNELResult = Routes.CHANNEL(guildIdForGenericRedirect, channel.id, id2);
  }
}
export function transitionToMessageFromDirectNavigation(id, arg1, arg2) {
  const guildIdForDirectNavigation = useGuildIdForChannelRoute.getGuildIdForDirectNavigation(
    id,
    "transitionToMessageFromDirectNavigation",
  );
  const obj2 = router_utils;
  const obj3 = { openChannel: true };
  const merged = Object.assign(arg2);
  obj2.transitionTo(Routes.CHANNEL(guildIdForDirectNavigation, id.id, arg1), obj3);
}
export function transitionToStaticChannelRoute(guildId, channelId2, arg2) {
  const obj = router_utils;
  const obj2 = { openChannel: true };
  const merged = Object.assign(arg2);
  obj.transitionTo(Routes.CHANNEL(guildId, channelId2), obj2);
}
