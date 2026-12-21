// discord_app/modules/launchpad/native/LaunchPadSearchResultUser.tsx
import SnowflakeUtilsDefault from "../../../utils/SnowflakeUtils.tsx";
import initialize from "../../../../discord_common/js/packages/flux/index.tsx";
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import UserUtilsDefault from "../../../utils/UserUtils.tsx";
import isStreamingDefault from "../../activities/utils/isStreaming.tsx";
import useChannelUnreadBadgeState from "shared/useChannelUnreadBadgeState.tsx";
import getLayoutStylesDefault from "shared/getLayoutStyles.tsx";
import renderChannelWrapperDefault from "shared/renderChannelWrapper.tsx";
import renderChannelContentDefault from "shared/renderChannelContent.tsx";
import renderChannelPressableWrapperDefault from "shared/renderChannelPressableWrapper.tsx";
import UnreadBadgeDefault from "shared/UnreadBadge.tsx";
import shared_renderChannelBadgeDefault from "shared/renderChannelBadge.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../a11y/AccessibilityStore.tsx";
import LocaleStore from "../../user_settings/LocaleStore.tsx";
import ChannelStore from "../../../stores/ChannelStore.tsx";
import PresenceStore from "../../../stores/PresenceStore.tsx";
import TypingStore from "../../../stores/TypingStore.tsx";
import UserGuildSettingsStore from "../../../stores/UserGuildSettingsStore.tsx";

require = fn;
function UserResult(user) {
  user = user.user;
  ({ comparator, channel, lastMessage, unread } = user);
  if (unread === undefined) {
    unread = false;
  }
  let num = user.mentionCount;
  if (num === undefined) {
    num = 0;
  }
  let flag = user.muted;
  if (flag === undefined) {
    flag = false;
  }
  let flag2 = user.isTyping;
  if (flag2 === undefined) {
    flag2 = false;
  }
  const tmp = closure_16();
  const tmp4 = getLayoutStylesDefault();
  items = [user.id];
  const callback = noop.useCallback(
    asyncGeneratorStep(async () => {
      const obj6 = { recipientIds: null };
      items = [user.id];
      obj6.recipientIds = items;
      await tmp3(tmp19[14]).openPrivateChannel(obj6);
      if (1 === tmp7) {
        c3 = 0;
        closure_128_0 = tmp19;
        const result = user(tmp19[15]).presentPrivateChannelOpenFailed(closure_128_0);
        c5 = 3;
        user(tmp19[15]);
      } else if (arg0 === 1) {
        c5 = 3;
        throw value;
      } else if (arg0 !== 2) {
        c3 = 0;
      }
      return value;
    }),
    items,
  );
  const fontScale = user(5848).useFontScale();
  const obj = user(5848);
  const items1 = [LocaleStore];
  const stateFromStores = user(504).useStateFromStores(items1, () => locale.locale);
  const obj2 = user(504);
  const items2 = [AccessibilityStore];
  const stateFromStores1 = user(504).useStateFromStores(items2, () => useReducedMotion.useReducedMotion);
  const obj3 = user(504);
  const items3 = [PresenceStore];
  const stateFromStoresObject = user(504).useStateFromStoresObject(items3, () => ({
    isMobileOnline: PresenceStore.isMobileOnline(user.id),
    isVROnline: PresenceStore.isVROnline(user.id),
    status: PresenceStore.getStatus(user.id),
    activities: PresenceStore.getActivities(user.id),
  }));
  const status = stateFromStoresObject.status;
  let extractTimestampResult;
  ({ isMobileOnline, isVROnline, activities } = stateFromStoresObject);
  if (null != lastMessage) {
    extractTimestampResult = SnowflakeUtilsDefault.extractTimestamp(lastMessage.id);
    const tmp2Result = SnowflakeUtilsDefault;
  }
  let relativeTimestamp = null;
  if (null != extractTimestampResult) {
    relativeTimestamp = tmp6(9174).getRelativeTimestamp(extractTimestampResult);
    const tmp6Result = tmp6(9174);
  }
  let str = "text-muted";
  if (unread) {
    str = "text-muted";
    if (!flag) {
      str = "text-default";
    }
  }
  const obj4 = user(504);
  const obj5 = {
    onPress: callback,
    underlayColor: tmp.pressableUnderlayColor.backgroundColor,
    style: null,
    children: null,
  };
  const items4 = [tmp.pressable, { borderRadius: tmp4.container.borderRadius }];
  obj5.style = items4;
  const tmp2Result5 = renderChannelPressableWrapperDefault;
  const items5 = [closure_13(UnreadBadgeDefault, { unread, resolvedUnreadSetting: UnreadSetting.ALL_MESSAGES }), ,];
  const obj7 = {
    user,
    guildId: "Date",
    isMobileOnline,
    isVROnline,
    status: null,
    streaming: "d908a88043c538025668cbffc4a7b504",
    style: "pt-BR.messages.d908a88043c538025668cbffc4a7b504.compiled.messages",
    size: "jsona",
    animate: "bug",
    typing: "<string:16777533>",
    autoStatusCutout: "<string:27062081>",
  };
  let tmp19 = null;
  if (!user.isSystemUser()) {
    tmp19 = null;
    if (status !== StatusTypes.OFFLINE) {
      tmp19 = status;
    }
  }
  obj7.status = tmp19;
  obj7.streaming = isStreamingDefault(activities);
  obj7.style = tmp4.icon.margin;
  obj7.size = tmp4.icon.avatarSize;
  let tmp21 = !stateFromStores1;
  if (!stateFromStores1) {
    let tmp22 = flag2;
    if (!flag2) {
      tmp22 = unread;
    }
    tmp21 = tmp22;
  }
  obj7.animate = tmp21;
  obj7.typing = flag2;
  items5[1] = closure_13(user(1189).Avatar, obj7);
  let obj6 = { unread, resolvedUnreadSetting: UnreadSetting.ALL_MESSAGES };
  const tmp2Result6 = renderChannelWrapperDefault;
  if (comparator == null) {
    comparator = UserUtilsDefault.getUserTag(user);
    const tmp2Result8 = UserUtilsDefault;
  }
  const obj8 = {
    name: comparator,
    subtitle: null,
    unread: null,
    resolvedUnreadSetting: null,
    muted: null,
    lastMessageTimestampString: null,
    mentionCount: null,
    mentionBadge: null,
  };
  let tmp14Result;
  if (null != lastMessage) {
    if (null != channel) {
      const obj9 = {
        channel,
        message: lastMessage,
        color: str,
        muted: flag,
        layout: tmp6(9189).ChannelListLayoutTypes.COMPACT,
      };
      tmp14Result = closure_13(tmp6(11283).ChannelRowPreview, obj9);
    }
  }
  const obj10 = { children: null };
  obj8.subtitle = tmp14Result;
  obj8.unread = unread;
  obj8.resolvedUnreadSetting = UnreadSetting.ALL_MESSAGES;
  obj8.muted = flag;
  obj8.lastMessageTimestampString = relativeTimestamp;
  obj8.mentionCount = num;
  obj8.mentionBadge = shared_renderChannelBadgeDefault({ mentionCount: num, locale: stateFromStores });
  items5[2] = renderChannelContentDefault(obj8);
  obj10.children = items5;
  obj5.children = tmp2Result6(closure_15(closure_14, obj10), { fontScale });
  return tmp2Result5(closure_13(user(6933).PressableHighlight, obj5));
}
function UserResultWithChannel(arg0) {
  ({ user: require, channel } = arg0);
  items = [UserGuildSettingsStore];
  const stateFromStores = initialize.useStateFromStores(items, () =>
    UserGuildSettingsStore.isChannelMuted(undefined, channel.id),
  );
  const baseChannelUnreadBadgeState = useChannelUnreadBadgeState.useBaseChannelUnreadBadgeState(
    channel,
    stateFromStores,
  );
  ({ unread, mentionCount } = baseChannelUnreadBadgeState);
  const items1 = [TypingStore];
  const stateFromStores1 = initialize.useStateFromStores(items1, () => TypingStore.isTyping(channel.id, id.id));
  const obj4 = {};
  const merged = Object.assign(arg0);
  obj4.channel = channel;
  obj4.lastMessage = channel(17817)(channel, { unread });
  obj4.unread = unread;
  obj4.mentionCount = mentionCount;
  obj4.muted = stateFromStores;
  obj4.isTyping = stateFromStores1;
  return closure_13(UserResult, obj4);
}
const StatusTypes = fn(1071).StatusTypes;
const UnreadSetting = fn(6168).UnreadSetting;
const jsxProd = fn(21);
({ jsx: map1, Fragment: closure_14, jsxs: closure_15 } = jsxProd);
const createStyles = fn(5299);
let obj = {
  pressable: { flex: 1 },
  pressableUnderlayColor: { backgroundColor: nativeDefault.colors.INTERACTIVE_BACKGROUND_ACTIVE },
};
let closure_16 = createStyles.createStyles(obj);
let obj3 = { backgroundColor: nativeDefault.colors.INTERACTIVE_BACKGROUND_ACTIVE };
const size = fn(2);
let result = size.fileFinishedImporting("modules/launchpad/native/LaunchPadSearchResultUser.tsx");

export default noop.memo(function LaunchPadSearchResultUser(user) {
  user = user.user;
  items = [ChannelStore];
  closure_1 = user(504).useStateFromStores(items, () => ChannelStore.getDMFromUserId(user.id));
  const obj = user(504);
  const items1 = [ChannelStore];
  const stateFromStores = user(504).useStateFromStores(items1, () => ChannelStore.getChannel(closure_1));
  if (null != stateFromStores) {
    const obj3 = {};
    const merged = Object.assign(user);
    obj3.channel = stateFromStores;
    let tmp7 = closure_13(UserResultWithChannel, obj3);
  } else {
    const obj4 = {};
    const merged1 = Object.assign(user);
    tmp7 = closure_13(UserResult, obj4);
  }
  return tmp7;
});
