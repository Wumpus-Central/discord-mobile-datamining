// discord_app/modules/main_tabs_v2/native/channel/StandaloneChannelScreen.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import NavigationRouteUtils from "../../helpers/NavigationRouteUtils.native.tsx";
import PressableNavigatorBackIcon from "../shared_components/navigator/PressableNavigatorBackIcon.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import ChannelStore from "../../../../stores/ChannelStore.tsx";

require = fn;
function Header(channelId) {
  channelId = channelId.channelId;
  ({ screenIndex, guildId } = channelId);
  ({ isNavigationScreen, frame } = channelId);
  ({ showCreateThread, onBackPress } = channelId);
  const backgroundStyle = channelId.backgroundStyle;
  ({ isBackEnabled, measureNavigationTTI, hideBottomBorder } = channelId);
  let tmp = closure_15();
  const headerWrapper = tmp;
  const top = guildId(frame[9])().top;
  items = [, , , , ,];
  ({ headerWrapper: arr[0], headerWithFadingFrame: arr[1], splitDividerTop: arr[2] } = tmp);
  items[3] = backgroundStyle;
  items[4] = frame;
  items[5] = top;
  const memo = onBackPress.useMemo(() => {
    items = [headerWrapper.headerWrapper, backgroundStyle, , ,];
    let prop;
    if (null != frame) {
      prop = headerWrapper.headerWithFadingFrame;
    }
    items[2] = prop;
    let splitDividerTop;
    if (null != frame) {
      splitDividerTop = headerWrapper.splitDividerTop;
    }
    items[3] = splitDividerTop;
    if (null != frame) {
      const obj2 = { marginTop: top, minHeight };
      let obj = obj2;
    } else {
      obj = { paddingTop: top, minHeight: top + minHeight };
    }
    items[4] = obj;
    return items;
  }, items);
  const items1 = [headerWrapper];
  const items2 = [guildId, channelId];
  const stateFromStores = channelId(frame[10]).useStateFromStores(
    items1,
    () => {
      let tmp = guildId;
      if (obj.isFavoritesGuildId(guildId)) {
        const channel = ChannelStore.getChannel(channelId);
        let guild_id;
        if (channel != null) {
          guild_id = channel.guild_id;
        }
        tmp = guild_id;
      }
      return tmp;
    },
    items2,
  );
  const items3 = [stateFromStores];
  let obj2 = { IconComponent: null, label: null, action: null };
  const memo1 = onBackPress.useMemo(() => {
    let tmp2 = null != stateFromStores;
    if (tmp2) {
      tmp2 = tmp !== React6;
    }
    return tmp2;
  }, items3);
  obj2.IconComponent = channelId(frame[12]).ServerIcon;
  const intl = channelId(frame[13]).intl;
  obj2.label = intl.string(channelId(frame[13]).t.WYj55Y);
  obj2.action = function action() {
    NavigationRouteUtils.navigateToRootTab({
      screen: "guilds",
      guildId: stateFromStores,
      channelId,
      resetRoot: false,
      drawerOpen: false,
    });
  };
  const items4 = [obj2];
  if (memo1) {
    const obj3 = {
      triggerOnLongPress: true,
      align: "below",
      items: items4,
      children(ref) {
        const merged = Object.assign(ref, Object.assign({ ref: 0 }));
        const obj = { ref: ref.ref };
        const merged1 = Object.assign(merged);
        obj.onPress = onBackPress;
        return application_id(PressableNavigatorBackIcon.PressableNavigatorBackIcon, obj);
      },
    };
    let tmp10Result3 = closure_12(tmp5(frame[15]).ContextMenu, obj3);
    let tmp10 = closure_12;
  } else {
    const obj4 = { onPress: onBackPress };
    tmp10Result3 = closure_12(tmp5(frame[16]).PressableNavigatorBackIcon, obj4);
    tmp10 = closure_12;
  }
  let tmp10Result = null;
  if (!hideBottomBorder) {
    const obj5 = { style: tmp.headerBottomBorder };
    tmp10Result = tmp10(backgroundStyle, obj5);
  }
  const items5 = [tmp10Result];
  if (!isBackEnabled) {
    const obj6 = { style: tmp.spacer };
    tmp10Result3 = tmp10(backgroundStyle, obj6);
  }
  const items6 = [tmp10Result3, , ,];
  let tmp10Result4 = null;
  if (!showCreateThread) {
    const obj7 = { channelId };
    tmp10Result4 = tmp10(tmp5(frame[18]).PinotMemberNoticeHeaderArrow, obj7);
  }
  const obj8 = { children: null };
  const obj9 = { children: null };
  items6[1] = tmp10Result4;
  items6[2] = tmp10(guildId(frame[19]), { channelId, isNavigationScreen, screenIndex, showCreateThread });
  items6[3] = tmp10(guildId(frame[20]), {
    containerStyle: tmp.actions,
    channelId,
    screenIndex,
    isNavigationScreen,
    showCreateThread,
  });
  obj9.children = items6;
  items5[1] = closure_13(channelId(frame[17]).LayerScope, obj9);
  obj8.children = items5;
  const tmp11Result = closure_13(closure_14, obj8);
  if (measureNavigationTTI) {
    const obj11 = { name: "channel_header", tracking: "include", style: memo, children: tmp11Result };
    let tmp10Result5 = tmp10(tmp5(frame[21]).NavTTIView, obj11);
  } else {
    const obj12 = { style: memo, children: tmp11Result };
    tmp10Result5 = tmp10(backgroundStyle, obj12);
  }
  const obj13 = { children: null };
  const items7 = [tmp10Result5, frame];
  obj13.children = items7;
  return closure_13(closure_14, obj13);
}
get_ActivityIndicator = fn(17);
({ View: closure_4, StyleSheet } = get_ActivityIndicator);
const MainTabsV2Constants = fn(9287);
({ ONYX_BORDER_WIDTH, MIN_HEADER_HEIGHT: closure_6 } = MainTabsV2Constants);
const Constants = fn(1071);
({
  ChannelTypes: metroImportDefault,
  EMPTY_STRING_SNOWFLAKE_ID: closure_8,
  ME: closure_9,
  ThemeTypes: closure_10,
} = Constants);
let StaticChannelRoute = fn(5256).StaticChannelRoute;
const jsxProd = fn(21);
({ jsx: closure_12, jsxs: map1, Fragment: closure_14 } = jsxProd);
const createStyles = fn(5398);
let obj = {
  container: { flex: 1 },
  onyxContainerBorder: {
    borderLeftWidth: ONYX_BORDER_WIDTH,
    borderLeftColor: nativeDefault.colors.APP_FRAME_BORDER,
    borderTopWidth: ONYX_BORDER_WIDTH,
    borderTopColor: "transparent",
  },
  contentContainer: null,
  containerEmpty: null,
  transparent: null,
  headerWrapper: null,
  headerBottomBorder: null,
  headerWithFadingFrame: null,
  splitDividerTop: null,
  actions: null,
  spacer: null,
};
let obj3 = {
  borderLeftWidth: ONYX_BORDER_WIDTH,
  borderLeftColor: nativeDefault.colors.APP_FRAME_BORDER,
  borderTopWidth: ONYX_BORDER_WIDTH,
  borderTopColor: "transparent",
};
obj.contentContainer = { flex: 1, backgroundColor: nativeDefault.colors.STANDALONE_CHANNEL_CONTENT_BACKGROUND };
let obj4 = { flex: 1, backgroundColor: nativeDefault.colors.STANDALONE_CHANNEL_CONTENT_BACKGROUND };
obj.containerEmpty = { backgroundColor: nativeDefault.colors.STANDALONE_CHANNEL_CONTENT_BACKGROUND };
obj.transparent = { backgroundColor: "transparent" };
let obj5 = { backgroundColor: nativeDefault.colors.STANDALONE_CHANNEL_CONTENT_BACKGROUND };
obj.headerWrapper = {
  zIndex: 1,
  backgroundColor: nativeDefault.colors.STANDALONE_CHANNEL_CONTENT_BACKGROUND,
  flexDirection: "row",
  alignItems: "center",
  flexShrink: 0,
  overflow: "visible",
};
let obj7 = {};
let merged = Object.assign(StyleSheet.absoluteFillObject);
obj7.top = undefined;
obj7.height = 1;
obj7.backgroundColor = nativeDefault.colors.STANDALONE_CHANNEL_HEADER_BORDER;
obj.headerBottomBorder = obj7;
let obj6 = {
  zIndex: 1,
  backgroundColor: nativeDefault.colors.STANDALONE_CHANNEL_CONTENT_BACKGROUND,
  flexDirection: "row",
  alignItems: "center",
  flexShrink: 0,
  overflow: "visible",
};
obj.headerWithFadingFrame = { borderTopLeftRadius: nativeDefault.modules.mobile.CHANNEL_DRAWER_CORNER_RADIUS };
let obj8 = { borderTopLeftRadius: nativeDefault.modules.mobile.CHANNEL_DRAWER_CORNER_RADIUS };
obj.splitDividerTop = {
  borderTopWidth: nativeDefault.modules.mobile.CHANNEL_DRAWER_DIVIDER_WIDTH,
  borderTopColor: nativeDefault.colors.APP_FRAME_BORDER,
};
let obj9 = {
  borderTopWidth: nativeDefault.modules.mobile.CHANNEL_DRAWER_DIVIDER_WIDTH,
  borderTopColor: nativeDefault.colors.APP_FRAME_BORDER,
};
obj.actions = { marginRight: nativeDefault.space.PX_16 };
let obj10 = { marginRight: nativeDefault.space.PX_16 };
obj.spacer = { width: nativeDefault.space.PX_16 };
let closure_15 = createStyles.createStyles(obj);
let obj11 = { width: nativeDefault.space.PX_16 };
const size = fn(2);
const result = size.fileFinishedImporting("modules/main_tabs_v2/native/channel/StandaloneChannelScreen.tsx");

export default noop.memo(function StandaloneChannelScreen(guildId) {
  guildId = guildId.guildId;
  const channelId = guildId.channelId;
  ({ subRouteId, isActive, isNavigationTTIVisible, isNavigationScreen } = guildId);
  const frame = guildId.frame;
  const showCreateThread = guildId.showCreateThread;
  const screenIndex = guildId.screenIndex;
  closure_8 = undefined;
  let isChatBesideChannelList;
  let gradientTop;
  StaticChannelRoute = undefined;
  let onBackPress;
  c13 = undefined;
  const tmp = closure_15();
  closure_6 = tmp;
  const navigation = guildId(isNavigationScreen[22]).useNavigation();
  let obj = guildId(isNavigationScreen[22]);
  const isSwipeToMemberListEnabled = guildId(isNavigationScreen[23]).useIsSwipeToMemberListEnabled();
  const needSubscriptionToAccess = channelId(isNavigationScreen[24])(channelId).needSubscriptionToAccess;
  let obj2 = guildId(isNavigationScreen[23]);
  let tmp7 = guildId;
  if (guildId == null) {
    tmp7 = closure_8;
  }
  const canSeeOnboardingHome = guildId(isNavigationScreen[25]).useCanSeeOnboardingHome(tmp7);
  const obj3 = guildId(isNavigationScreen[25]);
  const obj4 = frame;
  const tmp10 = channelId(isNavigationScreen[26])() === gradientTop.ONYX;
  closure_8 = tmp10;
  const tmp11 = channelId(isNavigationScreen[27])();
  isChatBesideChannelList = tmp11.isChatBesideChannelList;
  const isChatLockedOpen = tmp11.isChatLockedOpen;
  items = [frame, tmp10, isChatBesideChannelList, ,];
  ({ container: arr[3], onyxContainerBorder: arr[4] } = tmp);
  const memo = frame.useMemo(() => {
    items = [closure_6.container];
    let onyxContainerBorder;
    if (null == frame) {
      if (closure_8) {
        if (!isChatBesideChannelList) {
          onyxContainerBorder = tmp.onyxContainerBorder;
        }
      }
    }
    items[1] = onyxContainerBorder;
    return items;
  }, items);
  const contentContainer = tmp.contentContainer;
  const ref = frame.useRef(null);
  gradientTop = guildId(isNavigationScreen[28]).useGradientTop();
  const tmp2Result = guildId(isNavigationScreen[28]);
  let tmp15 = !isChatLockedOpen;
  const isForumChannelSearchActive = guildId(isNavigationScreen[29]).useIsForumChannelSearchActive(channelId);
  if (isChatLockedOpen) {
    tmp15 = isNavigationScreen;
  }
  if (tmp15) {
    tmp15 = !isForumChannelSearchActive;
  }
  StaticChannelRoute = tmp15;
  const items1 = [navigation, isNavigationScreen];
  onBackPress = obj4.useCallback(() => {
    if (isNavigationScreen) {
      navigation.goBack();
    }
  }, items1);
  const tmp2Result5 = guildId(isNavigationScreen[29]);
  const items2 = [screenIndex];
  const items3 = [channelId];
  const stateFromStores = guildId(isNavigationScreen[10]).useStateFromStores(
    items2,
    () => {
      let channel = null;
      if (null != channelId) {
        channel = ChannelStore.getChannel(tmp);
      }
      return channel;
    },
    items3,
  );
  const tmp2Result6 = guildId(isNavigationScreen[10]);
  let type;
  const dMAppChannelApplicationId = guildId(isNavigationScreen[30]).useDMAppChannelApplicationId(stateFromStores);
  if (stateFromStores != null) {
    type = stateFromStores.type;
  }
  let tmp21 = type === navigation.GUILD_APP;
  if (!tmp21) {
    tmp21 = null != dMAppChannelApplicationId;
  }
  const tmp20 = navigation;
  const tmp2Result7 = guildId(isNavigationScreen[30]);
  let tmp22 = null;
  if (tmp21) {
    tmp22 = channelId;
  }
  const dismissChannelSecondaryViewChatOnFrameDeepLink = guildId(
    isNavigationScreen[31],
  ).useDismissChannelSecondaryViewChatOnFrameDeepLink(tmp22);
  if (null != channelId) {
    if (null != guildId) {
      if (!isActive) {
        let tmp24 = frame;
      } else {
        tmp24 = null;
      }
      function renderHeader(arg0) {
        let obj = arg0;
        if (arg0 === undefined) {
          obj = {};
        }
        let flag = obj.measureNavigationTTI;
        if (flag === undefined) {
          flag = false;
        }
        let flag2 = obj.hideBottomBorder;
        if (flag2 === undefined) {
          flag2 = false;
        }
        let flag3 = obj.appChannelGradient;
        if (flag3 === undefined) {
          flag3 = false;
        }
        const obj2 = {
          channelId,
          frame: flag3 ? c13 : frame,
          guildId,
          isNavigationScreen,
          screenIndex,
          showCreateThread,
          isBackEnabled,
          onBackPress,
          measureNavigationTTI: flag,
          hideBottomBorder: flag2,
          backgroundStyle: null,
        };
        if (flag3) {
          let transparent = closure_6.transparent;
        } else {
          transparent = gradientTop;
        }
        obj2.backgroundStyle = transparent;
        return application_id(Header, obj2);
      }
      c13 = tmp24;
      if (channelId !== StaticChannelRoute.ROLE_SUBSCRIPTIONS) {
        if (!needSubscriptionToAccess) {
          if (channelId === tmp25.GUILD_HOME) {
            const obj5 = { style: memo, children: null };
            const items4 = [renderHeader()];
            const obj6 = { style: contentContainer, children: null };
            let tmp49 = null;
            if (canSeeOnboardingHome) {
              const obj7 = { guildId };
              tmp49 = onBackPress(tmp6(isNavigationScreen[36]), obj7);
            }
            const items5 = [tmp49, onBackPress(tmp6(isNavigationScreen[35]), {})];
            obj6.children = items5;
            items4[1] = c13(showCreateThread, obj6);
            obj5.children = items4;
            return c13(showCreateThread, obj5);
          } else if (channelId === tmp25.MEMBER_SAFETY) {
            const obj8 = { style: tmp.container, children: null };
            const items6 = [onBackPress(tmp6(isNavigationScreen[33]), { absolute: true }), ,];
            const obj9 = { guildId };
            items6[1] = onBackPress(tmp6(isNavigationScreen[37]), obj9);
            items6[2] = onBackPress(tmp6(isNavigationScreen[35]), {});
            obj8.children = items6;
            return c13(showCreateThread, obj8);
          } else if (channelId === tmp25.CONJURE_PROJECT) {
            const obj10 = { guildId, projectId: subRouteId, inline: true, onBack: null };
            let tmp42;
            if (tmp15) {
              tmp42 = onBackPress;
            }
            obj10.onBack = tmp42;
            if (subRouteId == null) {
              subRouteId = "";
            }
            const _HermesInternal = HermesInternal;
            return onBackPress(tmp6(isNavigationScreen[38]), obj10, "" + guildId + ":" + subRouteId);
          } else if (showCreateThread) {
            const obj11 = { style: contentContainer, children: null };
            const items7 = [renderHeader()];
            const obj12 = { channelId, screenIndex };
            items7[1] = onBackPress(tmp2(isNavigationScreen[39]).CreateThreadView, obj12);
            obj11.children = items7;
            return c13(showCreateThread, obj11);
          } else {
            if (null != stateFromStores) {
              if (tmp21) {
                const obj13 = { style: memo, children: null };
                let tmp34 = null;
                if (null != gradientTop) {
                  const obj14 = { framed: null != tmp24 };
                  tmp34 = onBackPress(tmp6(isNavigationScreen[40]), obj14);
                }
                const items8 = [tmp34, ,];
                const obj15 = {
                  hideBottomBorder: stateFromStores.type === tmp20.GUILD_APP,
                  appChannelGradient: null != gradientTop,
                };
                items8[1] = renderHeader(obj15);
                let container = contentContainer;
                if (null != gradientTop) {
                  container = tmp.container;
                }
                const obj16 = { style: container, children: null };
                const obj17 = { channel: stateFromStores, isActive };
                obj16.children = onBackPress(tmp6(isNavigationScreen[41]), obj17);
                items8[2] = onBackPress(showCreateThread, obj16);
                obj13.children = items8;
                return c13(showCreateThread, obj13);
              }
            }
            const obj18 = { children: null };
            const items9 = [renderHeader({ measureNavigationTTI: true })];
            const obj19 = { name: "chat_container", tracking: "include", style: contentContainer, children: null };
            const obj20 = { guildId, channelId, isActive, chatInputRef: ref, screenIndex };
            obj19.children = onBackPress(tmp6(isNavigationScreen[42]), obj20);
            items9[1] = onBackPress(tmp2(isNavigationScreen[21]).NavTTIView, obj19);
            obj18.children = items9;
            const tmp29 = c13(closure_14, obj18);
            if (isSwipeToMemberListEnabled) {
              const obj21 = {
                style: memo,
                channelId,
                isNavigationTTIVisible,
                screenIndex,
                isBackEnabled: tmp15,
                children: tmp29,
              };
              let tmp28Result = tmp28(tmp6(isNavigationScreen[43]), obj21);
            } else {
              const obj22 = {
                name: "channel_screen",
                navigationKey: channelId,
                definition: tmp2(isNavigationScreen[45]).CHANNEL_NAVIGATION_TTI,
                visibilityMode: "prerendered",
                isVisible: isNavigationTTIVisible,
                descendantTracking: "included",
                accessible: false,
                onAccessibilityEscape() {
                  if (closure_11) {
                    navigation.goBack();
                  }
                },
                style: memo,
                children: tmp29,
              };
              tmp28Result = tmp28(tmp2(isNavigationScreen[44]).NavTTISurfaceProvider, obj22);
            }
            return tmp28Result;
          }
        }
      }
      const obj23 = { style: memo, children: null };
      const items10 = [renderHeader()];
      const obj24 = { style: contentContainer, children: null };
      const items11 = [onBackPress(tmp6(isNavigationScreen[33]), { absolute: true }), ,];
      const obj25 = { guildId, gatedChannelId: null };
      let tmp56;
      if (needSubscriptionToAccess) {
        tmp56 = channelId;
      }
      obj25.gatedChannelId = tmp56;
      items11[1] = onBackPress(tmp6(isNavigationScreen[34]), obj25);
      items11[2] = onBackPress(tmp6(isNavigationScreen[35]), {});
      obj24.children = items11;
      items10[1] = c13(showCreateThread, obj24);
      obj23.children = items10;
      return c13(showCreateThread, obj23);
    }
  }
  const obj26 = { style: null, children: null };
  const items12 = [memo, tmp.containerEmpty];
  obj26.style = items12;
  const obj27 = { title: null, body: null };
  const intl = tmp2(isNavigationScreen[13]).intl;
  obj27.title = intl.string(guildId(isNavigationScreen[13]).t.ai6Lbr);
  const intl2 = tmp2(isNavigationScreen[13]).intl;
  obj27.body = intl2.string(guildId(isNavigationScreen[13]).t["LTr+x9"]);
  obj26.children = onBackPress(guildId(isNavigationScreen[32]).EmptyState, obj27);
  return onBackPress(showCreateThread, obj26);
});
