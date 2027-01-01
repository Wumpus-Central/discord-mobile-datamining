// discord_app/modules/main_tabs_v2/native/channel/header/ChannelHeaderShared.tsx
import nativeDefault from "../../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../../intl/index.native.tsx";
import native from "../../../../../design/void/native.tsx";
import PlatformUtils from "../../../../../utils/PlatformUtils.tsx";
import useToken from "../../../../../design/tokens/native/useToken.tsx";
import Text_Text from "../../../../../design/components/Text/native/Text.tsx";
import useChannelName from "../../../../channel/useChannelName.tsx";
import utils_ChannelUtils from "../../../../../utils/native/ChannelUtils.tsx";
import Pressables from "../../../../../design/void/Pressables/native/Pressables.tsx";
import GroupDMAvatarDefault from "../../../../group_dm/native/GroupDMAvatar.tsx";
import UsernameWithEffectsDefault from "../../../../display_name_styles/native/UsernameWithEffects.tsx";
import _modDef12475 from "../../../../../../_runtime/metro/12475__.js";
import GuildActionSheetMemberCount from "../../../../guild_action_sheet/native/components/GuildActionSheetMemberCount.tsx";
import AppChannelIconDefault from "../../../../app_channels/native/AppChannelIcon.tsx";
import _slicedToArray from "../../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../../_runtime/metro/00019__.js";
import RelationshipStore from "../../../../../stores/RelationshipStore.tsx";
import UserStore from "../../../../../stores/UserStore.tsx";

const GuildActionSheetMemberCountDefault = GuildActionSheetMemberCount;

require = fn;
function TitleWrapper(headerAccessibilityLabel) {
  ({ children, onPress, titleContentHeight } = headerAccessibilityLabel);
  c1 = undefined;
  const tmp = closure_11();
  [tmp3, c1] = noop.useState(undefined);
  [][0] = titleContentHeight;
  const callback = noop.useCallback((nativeEvent) => {
    _undefined({ borderless: true, radius: nativeEvent.nativeEvent.layout.width });
  }, []);
  if (null == onPress) {
    const obj2 = { style: tmp.wrapper, accessibilityRole: "header", children };
    let tmp6Result = React5(hasOwnProperty, obj2);
  } else {
    let tmp9;
    if (obj.isAndroid()) {
      tmp9 = callback;
    }
    const obj3 = {
      onLayout: tmp9,
      onPress,
      androidRippleConfig: tmp3,
      accessibilityRole: "header",
      accessibilityLabel: headerAccessibilityLabel.headerAccessibilityLabel,
      hitSlop: tmp5,
      style: tmp.wrapper,
      children,
    };
    tmp6Result = React5(Pressables.PressableOpacity, obj3);
    obj = PlatformUtils;
  }
  return tmp6Result;
}
function ChannelTitleArrow() {
  const tmp = closure_11();
  return React5(native.Icon, {
    source: _modDef12475,
    size: native.Icon.Sizes.REFRESH_SMALL_16,
    style: closure_11().arrowIcon,
  });
}
function ChannelTitle(guildId) {
  ({ title, accessibleTitle, subtitle, disableArrow } = guildId);
  if (disableArrow === undefined) {
    disableArrow = false;
  }
  ({ userId, icon } = guildId);
  const tmp = closure_11();
  const obj = { style: tmp.channelContent, children: null };
  const obj2 = { style: tmp.nameWithArrow, children: null };
  let tmp4 = null;
  if (null != icon) {
    tmp4 = icon;
  }
  items = [tmp4, ,];
  if (null != userId) {
    const obj3 = {
      userId,
      guildId: guildId.guildId,
      userName: title,
      variant: "heading-md/semibold",
      defaultColor: "mobile-text-heading-primary",
      lineClamp: 1,
      style: null,
      containerStyle: null,
      accessibilityLabel: null,
      accessibilityRole: "header",
      maxFontSizeMultiplier: 2,
    };
    ({ channelName: obj4.style, channelNameContainer: obj4.containerStyle } = tmp);
    obj3.accessibilityLabel = accessibleTitle;
    let tmp8 = React5(UsernameWithEffectsDefault, obj3);
    let tmp5 = React5;
  } else {
    tmp5 = React5;
    const obj5 = {
      variant: "heading-md/semibold",
      color: "mobile-text-heading-primary",
      lineClamp: 1,
      style: tmp.channelName,
      accessibilityLabel: accessibleTitle,
      accessibilityRole: "header",
      maxFontSizeMultiplier: 2,
      children: title,
    };
    tmp8 = React5(Text_Text.Text, obj5);
  }
  items[1] = tmp8;
  let tmp5Result = !disableArrow;
  if (!disableArrow) {
    tmp5Result = tmp5(ChannelTitleArrow, {});
  }
  items[2] = tmp5Result;
  obj2.children = items;
  const items1 = [React6(hasOwnProperty, obj2)];
  let tmp5Result2 = null != subtitle;
  if (tmp5Result2) {
    const obj9 = { style: tmp.subTitleContainer, children: subtitle };
    tmp5Result2 = tmp5(hasOwnProperty, obj9);
  }
  items1[1] = tmp5Result2;
  obj.children = items1;
  return React6(hasOwnProperty, obj);
}
function GroupDMIcon(channel) {
  const obj = { size: native.AvatarSizes.REFRESH_MEDIUM_32, channel: channel.channel };
  return React5(GroupDMAvatarDefault, obj);
}
function UserAvatar(user) {
  user = user.user;
  ({ status, isMobileOnline, isVROnline } = user);
  const obj = {
    user,
    avatarDecoration: user.avatarDecoration,
    guildId: "y",
    size: native.AvatarSizes.REFRESH_MEDIUM_32,
    status: "done",
    isMobileOnline: true,
    isVROnline: null,
    style: "body-sm/medium",
    autoStatusCutout: 1.5,
  };
  let tmp3 = null;
  if (!user.isSystemUser()) {
    tmp3 = status;
  }
  obj.status = tmp3;
  obj.isMobileOnline = isMobileOnline;
  obj.isVROnline = isVROnline;
  obj.style = closure_11().channelIcon;
  return React5(native.Avatar, obj);
}
function ChannelIconRaw(IconComponent) {
  IconComponent = IconComponent.IconComponent;
  const token = useToken.useToken(nativeDefault.modules.mobile.CHANNEL_HEADER_ICON_SIZE);
  if (null != IconComponent) {
    const obj2 = { size: token, color: "icon-strong", style: { marginEnd: 4 } };
    let tmp6 = React5(IconComponent, obj2);
  } else {
    const obj3 = {
      size: native.Icon.Sizes.SMALL_20,
      source: IconComponent.icon,
      color: tmp4.guildChannelIcon.tintColor,
    };
    tmp6 = React5(native.Icon, obj3);
  }
  return tmp6;
}
function MemberCountText(arg0) {
  ({ presenceCount, memberCount } = arg0);
  let str = "online";
  ({ withSeparator, leadingAccessoryWidth } = arg0);
  if (0 === presenceCount) {
    str = "online";
    if (null !== memberCount) {
      str = "total";
    }
  }
  const obj = { type: str, count: null, color: "text-subtle", dotContainerWidth: null, textVariant: "body-xs/normal" };
  if ("online" === str) {
    memberCount = presenceCount;
  }
  obj.count = memberCount;
  obj.dotContainerWidth = leadingAccessoryWidth;
  const children = [React5(GuildActionSheetMemberCountDefault, obj)];
  let tmp4Result = null;
  if (withSeparator) {
    tmp4Result = React5(Text_Text.Text, { variant: "body-xs/normal", color: "text-subtle", children: "\u2022" });
  }
  children[1] = tmp4Result;
  return React6(refs, { children });
}
class SubtitleText {
  constructor(arg0) {
    obj = {};
    merged = Object.assign(global);
    obj.variant = "body-sm/medium";
    obj.color = "text-subtle";
    obj.maxFontSizeMultiplier = 2;
    return jsx(closure_0(closure_2[8]).Text, obj);
  }
}
function ParentChannelSubTitle(channel) {
  channel = channel.channel;
  const obj = { lineClamp: 1, accessibilityLabel: null, style: null, children: null };
  const intl = util.intl;
  const obj2 = { channelName: null };
  const tmp = closure_11();
  obj2.channelName = useChannelName.computeChannelName(channel, UserStore, RelationshipStore);
  obj.accessibilityLabel = intl.formatToPlainString(util.t.BjYvHO, obj2);
  obj.style = tmp.parentChannelName;
  obj.children = useChannelName.computeChannelName(channel, UserStore, RelationshipStore);
  return React5(SubtitleText, obj);
}
function EmptyIcon() {
  return React5(hasOwnProperty, { style: closure_11().channelIconWrapper });
}
get_ActivityIndicator = fn(17);
({ View: hasOwnProperty, Platform } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9, Fragment: closure_10 } = jsxProd);
const createStyles = fn(5398);
let closure_11 = createStyles.createStyles(() => {
  const obj = {
    wrapper: { flex: 1, alignItems: "center", flexShrink: 1, flexDirection: "row", paddingEnd: 8 },
    channelContent: { flex: 1, flexShrink: 1, justifyContent: "center", marginTop: 4 },
    nameWithArrow: { flexDirection: "row", alignItems: "center", flexShrink: 1 },
    channelNameContainer: { flexShrink: 1 },
    channelName: { flexShrink: 1 },
    arrowIcon: {
      tintColor: nativeDefault.colors.INTERACTIVE_TEXT_DEFAULT,
      flexShrink: 0,
      flexGrow: 0,
      marginTop: 2,
      marginLeft: 2,
    },
    channelIcon: { marginRight: 12, flexShrink: 0 },
    channelIconWrapper: { width: 32, height: 32, justifyContent: "center", alignItems: "center" },
    guildChannelIcon: null,
    subTitleContainer: null,
    appTitle: null,
    appNameWithArrow: null,
    appSubtitle: null,
    parentChannelName: null,
  };
  const obj2 = {
    tintColor: nativeDefault.colors.INTERACTIVE_TEXT_DEFAULT,
    flexShrink: 0,
    flexGrow: 0,
    marginTop: 2,
    marginLeft: 2,
  };
  obj.guildChannelIcon = { tintColor: nativeDefault.colors.TEXT_STRONG };
  obj.subTitleContainer = { flexDirection: "row", alignItems: "center", gap: 4, marginBottom: 4 };
  const obj3 = { tintColor: nativeDefault.colors.TEXT_STRONG };
  obj.appTitle = { flexDirection: "row", alignItems: "center", flex: 1, gap: nativeDefault.space.PX_8 };
  const obj4 = { flexDirection: "row", alignItems: "center", flex: 1, gap: nativeDefault.space.PX_8 };
  obj.appNameWithArrow = {
    minHeight: Text_Text.TextStyleSheet["heading-md/semibold"].lineHeight,
    flexDirection: "row",
    alignItems: "center",
  };
  obj.appSubtitle = { marginTop: -2 };
  obj.parentChannelName = { lineHeight: 20, flexShrink: 1 };
  return obj;
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/main_tabs_v2/native/channel/header/ChannelHeaderShared.tsx");

export function renderTitleWrapper(tmp33Result, callback, joined, titleContentHeight) {
  return React5(TitleWrapper, {
    onPress: callback,
    headerAccessibilityLabel: joined,
    titleContentHeight,
    children: tmp33Result,
  });
}
export function renderChannelTitle(channelName, arg1) {
  let obj = arg1;
  if (arg1 === undefined) {
    obj = {};
  }
  const disableArrow = obj.disableArrow;
  let tmp = undefined !== disableArrow;
  ({ accessibleTitle, subtitle } = obj);
  if (tmp) {
    tmp = disableArrow;
  }
  return React5(ChannelTitle, {
    title: channelName,
    accessibleTitle,
    subtitle,
    disableArrow: tmp,
    userId: obj.userId,
    guildId: obj.guildId,
    icon: obj.icon,
  });
}
export function renderGroupDMIcon(stateFromStores) {
  return React5(GroupDMIcon, { channel: stateFromStores });
}
export function renderUserAvatar(stateFromStores1, status, isMobileOnline, isVROnline) {
  return React5(UserAvatar, { user: stateFromStores1, status, isMobileOnline, isVROnline });
}
export function renderChannelIconRaw(icon, IconComponent) {
  return React5(ChannelIconRaw, { icon, IconComponent });
}
export function renderChannelIcon(id, rulesChannelId) {
  const channelIconWithGuild = utils_ChannelUtils.getChannelIconWithGuild(id, rulesChannelId);
  rulesChannelId = undefined;
  if (rulesChannelId != null) {
    rulesChannelId = rulesChannelId.rulesChannelId;
  }
  const obj3 = { isRulesChannel: rulesChannelId === id.id };
  return React5(ChannelIconRaw, {
    icon: channelIconWithGuild,
    IconComponent: utils_ChannelUtils.getChannelIconComponent(id, { isRulesChannel: rulesChannelId === id.id }),
  });
}
export function renderMemberCountText(online, memberCount) {
  if (flag === undefined) {
    flag = false;
  }
  if (null != online) {
    const obj = { presenceCount: online, memberCount, withSeparator: flag, leadingAccessoryWidth };
    let tmp = React5(MemberCountText, obj);
  } else {
    tmp = null;
  }
  return tmp;
}
export { SubtitleText };
export function renderParentChannelSubTitle(stateFromStores2) {
  return React5(ParentChannelSubTitle, { channel: stateFromStores2 });
}
export function AppChannelTitle(arg0) {
  ({ application, subtitle, disableArrow } = arg0);
  ({ title, accessibleTitle } = arg0);
  const tmp = closure_11();
  const obj2 = { style: tmp.appTitle, children: null };
  let tmp7 = null;
  const memberCountTextStyle = GuildActionSheetMemberCount.useMemberCountTextStyle();
  if (null != application) {
    const obj3 = { application, variant: "header" };
    tmp7 = React5(AppChannelIconDefault, obj3);
  }
  items = [tmp7];
  const obj4 = { style: tmp.channelContent, children: null };
  const obj5 = { style: tmp.appNameWithArrow, children: null };
  const items1 = [
    React5(Text_Text.Text, {
      variant: "body-md/medium",
      color: "text-default",
      accessibilityLabel: accessibleTitle,
      accessibilityRole: "header",
      lineClamp: 1,
      maxFontSizeMultiplier: 2,
      style: tmp.channelName,
      children: title,
    }),
  ];
  let tmp10Result = !disableArrow;
  if (!disableArrow) {
    tmp10Result = React5(ChannelTitleArrow, {});
  }
  items1[1] = tmp10Result;
  obj5.children = items1;
  const items2 = [React6(hasOwnProperty, obj5)];
  const obj7 = { style: tmp.subTitleContainer, children: null };
  let tmp10Result2 = null;
  if (null != subtitle) {
    const obj8 = {
      variant: "body-xs/normal",
      color: "text-subtle",
      lineClamp: 1,
      maxFontSizeMultiplier: 2,
      style: null,
      children: null,
    };
    const items3 = [memberCountTextStyle, ,];
    ({ channelNameContainer: arr4[1], appSubtitle: arr4[2] } = tmp);
    obj8.style = items3;
    obj8.children = subtitle;
    tmp10Result2 = React5(Text_Text.Text, obj8);
  }
  obj7.children = tmp10Result2;
  items2[1] = React5(hasOwnProperty, obj7);
  obj4.children = items2;
  items[1] = React6(hasOwnProperty, obj4);
  obj2.children = items;
  return React6(hasOwnProperty, obj2);
}
export function renderEmptyIcon() {
  return React5(EmptyIcon, {});
}
