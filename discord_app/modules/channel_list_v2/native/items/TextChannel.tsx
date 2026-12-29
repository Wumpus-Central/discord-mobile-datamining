// discord_app/modules/channel_list_v2/native/items/TextChannel.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import RoutingSourcesDefault from "../../../routing/RoutingSources.tsx";
import transitionToChannel from "../../../routing/transitionToChannel.tsx";
import useChannelRoleSubscriptionStatus from "../../../guild_role_subscriptions/useChannelRoleSubscriptionStatus.tsx";
import ChannelActionCreatorsDefault from "../../../../actions/ChannelActionCreators.tsx";
import openChannelLongPressActionSheet from "../../../channel/native/openChannelLongPressActionSheet.tsx";
import closeAndExitAppChannelDefault from "../../../app_channels/native/closeAndExitAppChannel.tsx";
import preloadChannelAppFrame from "../../../frames/preloadChannelAppFrame.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import EmbeddedActivitiesStore from "../../../activities/EmbeddedActivitiesStore.tsx";
import GatedChannelStore from "../../../channel/GatedChannelStore.tsx";
import ChannelStore from "../../../../stores/ChannelStore.tsx";
import PermissionStore from "../../../../stores/PermissionStore.tsx";
import ReadStateStore from "../../../../stores/ReadStateStore.tsx";
import UserGuildSettingsStore from "../../../../stores/UserGuildSettingsStore.tsx";

require = fn;
const View = fn(17).View;
const RedesignChannelListConstants = fn(5963);
({ CHANNEL_MARGIN_VERTICAL: closure_11, CHANNEL_TITLE_LINE_HEIGHT: closure_12 } = RedesignChannelListConstants);
const jsxProd = fn(21);
({ jsx: map1, jsxs: closure_14 } = jsxProd);
const createStyles = fn(5398);
let closure_15 = createStyles.createStyles((arg0, arg1) => {
  const obj = {
    container: {
      position: "relative",
      marginVertical,
      marginHorizontal: 8,
      borderRadius: nativeDefault.modules.mobile.CHANNEL_ITEM_RADIUS,
      flexGrow: 1,
    },
    selected: null,
    selectedBorder: null,
    row: null,
    rowWithSubtitle: null,
    containerWithClose: null,
    pressableWithClose: null,
    appCloseButton: null,
    appSoundIcon: null,
    channelLabel: null,
    channelLabelText: null,
  };
  const obj2 = {
    position: "relative",
    marginVertical,
    marginHorizontal: 8,
    borderRadius: nativeDefault.modules.mobile.CHANNEL_ITEM_RADIUS,
    flexGrow: 1,
  };
  obj.selected = { backgroundColor: nativeDefault.colors.MOBILE_CHANNEL_ITEM_BACKGROUND_SELECTED };
  const rect = {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    borderRadius: nativeDefault.modules.mobile.CHANNEL_ITEM_RADIUS,
  };
  obj.selectedBorder = rect;
  obj.row = { padding: 8, flexDirection: "row", alignItems: "center" };
  obj.rowWithSubtitle = { flexGrow: 1, paddingVertical: 6 };
  obj.containerWithClose = { flexDirection: "row", alignItems: "center" };
  const obj3 = { backgroundColor: nativeDefault.colors.MOBILE_CHANNEL_ITEM_BACKGROUND_SELECTED };
  obj.pressableWithClose = { flex: 1, borderRadius: nativeDefault.modules.mobile.CHANNEL_ITEM_RADIUS };
  const obj4 = { flex: 1, borderRadius: nativeDefault.modules.mobile.CHANNEL_ITEM_RADIUS };
  obj.appCloseButton = { marginEnd: nativeDefault.space.PX_4 };
  const obj5 = { marginEnd: nativeDefault.space.PX_4 };
  obj.appSoundIcon = { marginStart: nativeDefault.space.PX_4 };
  obj.channelLabel = { flexDirection: "column", flex: 1 };
  const obj7 = { textAlign: "left", flex: 1, lineHeight, opacity: null };
  let num = 1;
  if (arg0) {
    num = 1;
    if (!arg1) {
      num = 0.5;
    }
  }
  obj7.opacity = num;
  obj.channelLabelText = obj7;
  return obj;
});
let closure_16 = noop.memo(function AppChannelListCloseButton(arg0) {
  ({ channel: require, frameId: importDefault } = arg0);
  let isChatBesideChannelList;
  isChatBesideChannelList = require("useChatLayout")().isChatBesideChannelList;
  const obj = {
    variant: "tertiary",
    size: "sm",
    icon: closure_13(require("XSmallIcon").XSmallIcon, { size: "sm" }),
    accessibilityLabel: null,
    onPress: null,
  };
  const intl = require("util").intl;
  obj.accessibilityLabel = intl.string(require("util").t.VkMnR2);
  obj.onPress = function onPress() {
    return closeAndExitAppChannelDefault(require, { frameId, exitIfSelected: isChatBesideChannelList });
  };
  return closure_13(require("IconButton").IconButton, obj);
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/channel_list_v2/native/items/TextChannel.tsx");

export default noop.memo(function TextChannel(channel) {
  channel = channel.channel;
  ({ muted, selected, subtitle, isSuggestedSection } = channel);
  const tmp = closure_15(muted, selected);
  const id = channel.id;
  const guild_id = channel.guild_id;
  items = [
    ChannelStore,
    GatedChannelStore,
    PermissionStore,
    ReadStateStore,
    UserGuildSettingsStore,
    EmbeddedActivitiesStore,
  ];
  const items1 = [channel, id];
  const stateFromStoresObject = channel(id[16]).useStateFromStoresObject(
    items,
    () => {
      const channelRoleSubscriptionStatus = useChannelRoleSubscriptionStatus.getChannelRoleSubscriptionStatus(
        id,
        ChannelStore,
        GatedChannelStore,
        PermissionStore,
      );
      const obj2 = {
        hasUnread: ReadStateStore.hasUnread(id),
        mentionCount: ReadStateStore.getMentionCount(id),
        resolvedUnreadSetting: UserGuildSettingsStore.resolveUnreadSetting(channel),
        embeddedActivitiesCount: null,
        isSubscriptionGated: null,
        needSubscriptionToAccess: null,
      };
      ({ isSubscriptionGated, needSubscriptionToAccess } = channelRoleSubscriptionStatus);
      let num = 0;
      if (null != channel) {
        num = 0;
        if (null != channel.id) {
          num = 0;
          if ("" !== channel.id) {
            const embeddedActivitiesForChannel = EmbeddedActivitiesStore.getEmbeddedActivitiesForChannel(channel.id);
            let num2;
            if (embeddedActivitiesForChannel != null) {
              num2 = embeddedActivitiesForChannel.length;
            }
            if (num2 == null) {
              num2 = 0;
            }
            num = num2;
          }
        }
      }
      obj2.embeddedActivitiesCount = num;
      obj2.isSubscriptionGated = isSubscriptionGated;
      obj2.needSubscriptionToAccess = needSubscriptionToAccess;
      return obj2;
    },
    items1,
  );
  ({ hasUnread, mentionCount, isSubscriptionGated, needSubscriptionToAccess, resolvedUnreadSetting } =
    stateFromStoresObject);
  const items2 = [id, guild_id];
  const callback = guild_id.useCallback(() => {
    ChannelActionCreatorsDefault.preload(guild_id, id);
    const result = preloadChannelAppFrame.preloadChannelAppFrame(id);
  }, items2);
  const items3 = [id, isSuggestedSection];
  const callback1 = guild_id.useCallback(() => {
    let tmp3;
    if (isSuggestedSection) {
      const obj2 = { source: RoutingSourcesDefault.CHANNEL_LIST_SUGGESTED_SECTION };
      tmp3 = obj2;
    }
    transitionToChannel.transitionToChannel(id, tmp3);
  }, items3);
  const items4 = [id];
  const callback2 = guild_id.useCallback(() => {
    const result = openChannelLongPressActionSheet.openChannelLongPressActionSheet(id);
  }, items4);
  let tmp8 = hasUnread;
  if (hasUnread) {
    tmp8 = !muted;
  }
  let obj = channel(id[16]);
  const channelMode = channel(id[23]).getChannelMode({
    muted,
    selected,
    unread: tmp8,
    resolvedUnreadSetting,
    mentionCount,
    locked: false,
    channel,
  });
  const tmp2Result = channel(id[23]);
  const isActivitiesInTextEnabled = channel(id[24]).useIsActivitiesInTextEnabled(id);
  const tmp2Result8 = channel(id[24]);
  ({ frameId, runningLabel, userMuted } = isSuggestedSection(id[25])(channel));
  if (userMuted) {
    let WaveformSlashIcon = tmp2(tmp3[26]).WaveformSlashIcon;
  } else {
    WaveformSlashIcon = null;
    if (tmp13) {
      WaveformSlashIcon = tmp2(tmp3[27]).WaveformIcon;
    }
  }
  if (channel.isRulesChannel) {
    let channelIcon = isSuggestedSection(tmp3[12]);
    let BookCheckIcon = tmp2(tmp3[13]).BookCheckIcon;
  } else {
    channelIcon = tmp2(tmp3[14]).getChannelIcon(channel, { isRulesChannel: false });
    const tmp2Result9 = tmp2(tmp3[14]);
    BookCheckIcon = tmp2(tmp3[14]).getChannelIconComponent(channel, { isRulesChannel: false });
    const tmp2Result10 = tmp2(tmp3[14]);
  }
  const tmp12 = isSuggestedSection(id[25])(channel);
  const tmp15 = null != runningLabel;
  const tmp2Result11 = channel(id[15]);
  const BaseChannelIconResult = channel(id[15]).BaseChannelIcon({
    mode: channelMode,
    source: channelIcon,
    IconComponent: BookCheckIcon,
    isChannelLive: tmp15,
  });
  let obj2 = {
    channel,
    unread: hasUnread,
    mentionCount,
    embeddedActivitiesCount: null,
    isSubscriptionGated: null,
    needSubscriptionToAccess: null,
  };
  let num = 0;
  const tmp18 = isSuggestedSection(id[28])(channel);
  if (isActivitiesInTextEnabled) {
    num = stateFromStoresObject.embeddedActivitiesCount;
  }
  obj2.embeddedActivitiesCount = num;
  obj2.isSubscriptionGated = isSubscriptionGated;
  obj2.needSubscriptionToAccess = needSubscriptionToAccess;
  const tmp11Result1Result = isSuggestedSection(id[29])(obj2);
  const obj3 = { experimental_useNativeText: true, lineClamp: 1, style: tmp.channelLabelText };
  const tmp11Result3 = isSuggestedSection(id[29]);
  const merged = Object.assign(channel(id[15]).useChannelNameTextProps(channelMode));
  obj3.children = tmp18;
  const tmp23 = closure_13(channel(id[30]).Text, obj3);
  const items5 = [tmp.row];
  const obj4 = { style: items5, children: null };
  items5[1] = null != subtitle && tmp.rowWithSubtitle;
  const items6 = [BaseChannelIconResult, , ,];
  let tmp24Result = tmp23;
  if (null != subtitle) {
    const obj5 = { style: tmp.channelLabel, children: null };
    const items7 = [tmp23];
    const obj6 = { experimental_useNativeText: true, lineClamp: 1 };
    const merged1 = Object.assign(tmp2(tmp3[15]).getChannelSubtitleTextProps(channelMode));
    const tmp2Result13 = tmp2(tmp3[15]);
    obj6.children = tmp2(tmp3[31]).getChannelSubtitleData(subtitle).subtitle;
    items7[1] = closure_13(tmp2(tmp3[30]).Text, obj6);
    obj5.children = items7;
    tmp24Result = closure_14(View, obj5);
    const tmp2Result14 = tmp2(tmp3[31]);
  }
  items6[1] = tmp24Result;
  if (null == WaveformSlashIcon) {
    items6[2] = null;
    const obj7 = {
      channel,
      isChannelSelected: selected,
      muted,
      isSubscriptionGated,
      needSubscriptionToAccess,
      enableActivities: isActivitiesInTextEnabled,
    };
    items6[3] = closure_13(isSuggestedSection(tmp3[32]), obj7);
    obj4.children = items6;
    const tmp24Result2 = closure_14(View, obj4);
    if (null != frameId) {
      const obj8 = { unread: tmp8, resolvedUnreadSetting };
      const items8 = [closure_13(isSuggestedSection(tmp3[34]), obj8)];
      const items9 = [, ,];
      ({ container: arr10[0], containerWithClose: arr10[1] } = tmp);
      const obj9 = { style: null, children: null };
      items9[2] = channelMode === tmp2(tmp3[15]).ChannelModes.SELECTED && tmp.selected;
      obj9.style = items9;
      let tmp21Result = channelMode === tmp2(tmp3[15]).ChannelModes.SELECTED;
      if (tmp21Result) {
        const obj10 = { style: tmp.selectedBorder };
        tmp21Result = closure_13(View, obj10);
      }
      const items10 = [tmp21Result, ,];
      const obj11 = {
        onPressIn: callback,
        onPress: callback1,
        onLongPress: callback2,
        style: tmp.pressableWithClose,
        accessible: true,
        accessibilityRole: "button",
        accessibilityLabel: null,
        accessibilityState: null,
        children: null,
      };
      let combined = tmp11Result1Result;
      if (null != runningLabel) {
        const _HermesInternal2 = HermesInternal;
        combined = "" + tmp11Result1Result + ", " + runningLabel;
      }
      const obj12 = { children: null };
      obj11.accessibilityLabel = combined;
      const obj13 = { selected };
      obj11.accessibilityState = obj13;
      obj11.children = tmp24Result2;
      items10[1] = closure_13(tmp2(tmp3[35]).AnimatedPressableHighlight, obj11);
      const obj14 = { style: tmp.appCloseButton, children: null };
      const obj15 = { channel, frameId };
      obj14.children = closure_13(closure_16, obj15);
      items10[2] = closure_13(View, obj14);
      obj9.children = items10;
      items8[1] = closure_14(View, obj9);
      obj12.children = items8;
      let obj20 = obj12;
      const tmp36 = channelMode === tmp2(tmp3[15]).ChannelModes.SELECTED && tmp.selected;
    } else {
      const obj16 = { unread: tmp8, resolvedUnreadSetting };
      const items11 = [closure_13(isSuggestedSection(tmp3[34]), obj16)];
      const obj17 = {
        onPressIn: callback,
        onPress: callback1,
        onLongPress: callback2,
        style: null,
        accessible: true,
        accessibilityRole: "button",
        accessibilityLabel: null,
        accessibilityState: null,
        children: null,
      };
      const items12 = [tmp.container, channelMode === tmp2(tmp3[15]).ChannelModes.SELECTED && tmp.selected];
      obj17.style = items12;
      let combined1 = tmp11Result1Result;
      if (null != runningLabel) {
        const _HermesInternal = HermesInternal;
        combined1 = "" + tmp11Result1Result + ", " + runningLabel;
      }
      obj17.accessibilityLabel = combined1;
      const obj18 = { selected };
      obj17.accessibilityState = obj18;
      let tmp21Result3 = channelMode === tmp2(tmp3[15]).ChannelModes.SELECTED;
      if (tmp21Result3) {
        const obj19 = { style: tmp.selectedBorder };
        tmp21Result3 = closure_13(View, obj19);
      }
      obj20 = { children: null };
      const items13 = [tmp21Result3, tmp24Result2];
      obj17.children = items13;
      items11[1] = closure_14(tmp2(tmp3[35]).AnimatedPressableHighlight, obj17);
      obj20.children = items11;
      const tmp32 = channelMode === tmp2(tmp3[15]).ChannelModes.SELECTED && tmp.selected;
    }
    return closure_14(isSuggestedSection(tmp3[33]), obj20);
  } else {
    isSuggestedSection(tmp3[11]).colors;
    colors = { size: "xs", color: null, style: null };
    colors.color = userMuted ? colors.ICON_MUTED : colors.ICON_FEEDBACK_POSITIVE;
    colors.style = tmp.appSoundIcon;
    closure_13(WaveformSlashIcon, colors);
    const tmp28 = userMuted ? colors.ICON_MUTED : colors.ICON_FEEDBACK_POSITIVE;
  }
  const tmp26 = null != subtitle && tmp.rowWithSubtitle;
  const tmp2Result12 = channel(id[15]);
});
