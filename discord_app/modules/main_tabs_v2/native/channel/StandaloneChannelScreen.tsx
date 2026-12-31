// discord_app/modules/main_tabs_v2/native/channel/StandaloneChannelScreen.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import NavigationRouteUtils from "../../helpers/NavigationRouteUtils.native.tsx";
import conjureDMAppChannel from "../../../conjure/app_channel/conjureDMAppChannel.tsx";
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
const MainTabsV2Constants = fn(9284);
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
let result = size.fileFinishedImporting("modules/main_tabs_v2/native/channel/StandaloneChannelScreen.tsx");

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
  let stateFromStores;
  c14 = undefined;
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
  const tmp2Result7 = guildId(isNavigationScreen[29]);
  const items2 = [screenIndex];
  const items3 = [channelId];
  stateFromStores = guildId(isNavigationScreen[10]).useStateFromStores(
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
  const tmp2Result8 = guildId(isNavigationScreen[10]);
  const dMAppChannelApplicationId = guildId(isNavigationScreen[30]).useDMAppChannelApplicationId(stateFromStores);
  const tmp2Result9 = guildId(isNavigationScreen[30]);
  let id;
  if (stateFromStores != null) {
    id = stateFromStores.id;
  }
  const tmp20 = null != dMAppChannelApplicationId && guildId(isNavigationScreen[30]).useIsDMAppChannelOpen(id);
  let type;
  if (stateFromStores != null) {
    type = stateFromStores.type;
  }
  let tmp23 = type === navigation.GUILD_APP;
  if (!tmp23) {
    tmp23 = tmp20;
  }
  const tmp22 = navigation;
  const tmp2Result10 = guildId(isNavigationScreen[30]);
  let tmp24 = null;
  if (tmp23) {
    tmp24 = channelId;
  }
  const dismissChannelSecondaryViewChatOnFrameDeepLink = guildId(
    isNavigationScreen[31],
  ).useDismissChannelSecondaryViewChatOnFrameDeepLink(tmp24);
  let id1;
  if (stateFromStores != null) {
    id1 = stateFromStores.id;
  }
  const items4 = [id1];
  let type1;
  if (stateFromStores != null) {
    type1 = stateFromStores.type;
  }
  items4[1] = type1;
  const effect = obj4.useEffect(() => {
    let type;
    if (stateFromStores != null) {
      type = stateFromStores.type;
    }
    let id = null;
    if (type === constants.DM) {
      id = stateFromStores.id;
    }
    return () => {
      if (null != id) {
        guildId(isNavigationScreen[30]).closeDMAppChannel(tmp);
        const obj = guildId(isNavigationScreen[30]);
      }
    };
  }, items4);
  if (null != channelId) {
    if (null != guildId) {
      if (!isActive) {
        let tmp29 = frame;
      } else {
        tmp29 = null;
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
          frame: flag3 ? c14 : frame,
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
      c14 = tmp29;
      if (channelId !== StaticChannelRoute.ROLE_SUBSCRIPTIONS) {
        if (!needSubscriptionToAccess) {
          if (channelId === tmp30.GUILD_HOME) {
            const obj5 = { style: memo, children: null };
            const items5 = [renderHeader()];
            const obj6 = { style: contentContainer, children: null };
            let tmp59 = null;
            if (canSeeOnboardingHome) {
              const obj7 = { guildId };
              tmp59 = onBackPress(tmp6(tmp3[36]), obj7);
            }
            const items6 = [tmp59, onBackPress(tmp6(tmp3[35]), {})];
            obj6.children = items6;
            items5[1] = stateFromStores(showCreateThread, obj6);
            obj5.children = items5;
            return stateFromStores(showCreateThread, obj5);
          } else if (channelId === tmp30.MEMBER_SAFETY) {
            const obj8 = { style: tmp.container, children: null };
            const items7 = [onBackPress(tmp6(tmp3[33]), { absolute: true }), ,];
            const obj9 = { guildId };
            items7[1] = onBackPress(tmp6(tmp3[37]), obj9);
            items7[2] = onBackPress(tmp6(tmp3[35]), {});
            obj8.children = items7;
            return stateFromStores(showCreateThread, obj8);
          } else if (channelId === tmp30.CONJURE_PROJECT) {
            const obj10 = { guildId, projectId: subRouteId, inline: true, onBack: null };
            let tmp52;
            if (tmp15) {
              tmp52 = onBackPress;
            }
            obj10.onBack = tmp52;
            if (subRouteId == null) {
              subRouteId = "";
            }
            const _HermesInternal = HermesInternal;
            return onBackPress(tmp6(tmp3[38]), obj10, "" + guildId + ":" + subRouteId);
          } else if (showCreateThread) {
            const obj11 = { style: contentContainer, children: null };
            const items8 = [renderHeader()];
            const obj12 = { channelId, screenIndex };
            items8[1] = onBackPress(tmp2(tmp3[39]).CreateThreadView, obj12);
            obj11.children = items8;
            return stateFromStores(showCreateThread, obj11);
          } else {
            if (null != stateFromStores) {
              if (tmp23) {
                let tmp38 = tmp37;
                if (stateFromStores.type !== tmp22.GUILD_APP) {
                  tmp38 = tmp20;
                }
                let result = tmp20;
                if (tmp20) {
                  result = tmp2(tmp3[30]).isDMAppChannelOpenedFromPin(stateFromStores.id);
                  const tmp2Result12 = tmp2(tmp3[30]);
                }
                if (tmp20) {
                  if (!result) {
                    let container = memo;
                    const fn = () => conjureDMAppChannel.closeDMAppChannel(stateFromStores.id);
                    if (tmp38) {
                      container = memo;
                      if (!isChatBesideChannelList) {
                        container = tmp.container;
                      }
                    }
                    const obj13 = { style: container, children: null };
                    let tmp43 = null;
                    if (tmp36) {
                      tmp43 = null;
                      if (!tmp38) {
                        const obj14 = { framed: null != tmp29 };
                        tmp43 = onBackPress(tmp6(tmp3[40]), obj14);
                      }
                    }
                    const items9 = [tmp43, ,];
                    let renderHeaderResult = null;
                    if (!tmp38) {
                      const obj15 = { hideBottomBorder: tmp37, appChannelGradient: tmp36 };
                      renderHeaderResult = renderHeader(obj15);
                    }
                    items9[1] = renderHeaderResult;
                    if (tmp36) {
                      let container2 = tmp.container;
                    } else {
                      container2 = contentContainer;
                    }
                    const obj16 = { style: container2, children: null };
                    const obj17 = {
                      channel: stateFromStores,
                      headerVisible: !tmp38,
                      isActive,
                      useBottomNavBar: tmp38,
                      minimizeAppChannel: fn,
                      isNavigationScreen,
                      screenIndex,
                    };
                    obj16.children = onBackPress(tmp6(tmp3[41]), obj17);
                    items9[2] = onBackPress(showCreateThread, obj16);
                    obj13.children = items9;
                    return stateFromStores(showCreateThread, obj13);
                  }
                }
                if (result) {
                  let fn2 = () => {
                    conjureDMAppChannel.closeDMAppChannel(stateFromStores.id);
                    callback();
                  };
                }
                if (stateFromStores.type === tmp22.GUILD_APP) {
                  if (tmp15) {
                    if (isNavigationScreen) {
                      fn2 = onBackPress;
                    }
                  }
                }
              }
            }
            const obj18 = { children: null };
            const items10 = [renderHeader({ measureNavigationTTI: true })];
            const obj19 = { name: "chat_container", tracking: "include", style: contentContainer, children: null };
            const obj20 = { guildId, channelId, isActive, chatInputRef: ref, screenIndex };
            obj19.children = onBackPress(tmp6(tmp3[42]), obj20);
            items10[1] = onBackPress(tmp2(tmp3[21]).NavTTIView, obj19);
            obj18.children = items10;
            const tmp34 = stateFromStores(c14, obj18);
            if (isSwipeToMemberListEnabled) {
              const obj21 = {
                style: memo,
                channelId,
                isNavigationTTIVisible,
                screenIndex,
                isBackEnabled: tmp15,
                children: tmp34,
              };
              let tmp33Result = tmp33(tmp6(tmp3[43]), obj21);
            } else {
              const obj22 = {
                name: "channel_screen",
                navigationKey: channelId,
                definition: tmp2(tmp3[45]).CHANNEL_NAVIGATION_TTI,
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
                children: tmp34,
              };
              tmp33Result = tmp33(tmp2(tmp3[44]).NavTTISurfaceProvider, obj22);
            }
            return tmp33Result;
          }
        }
      }
      const obj23 = { style: memo, children: null };
      const items11 = [renderHeader()];
      const obj24 = { style: contentContainer, children: null };
      const items12 = [onBackPress(tmp6(tmp3[33]), { absolute: true }), ,];
      const obj25 = { guildId, gatedChannelId: null };
      let tmp66;
      if (needSubscriptionToAccess) {
        tmp66 = channelId;
      }
      obj25.gatedChannelId = tmp66;
      items12[1] = onBackPress(tmp6(tmp3[34]), obj25);
      items12[2] = onBackPress(tmp6(tmp3[35]), {});
      obj24.children = items12;
      items11[1] = stateFromStores(showCreateThread, obj24);
      obj23.children = items11;
      return stateFromStores(showCreateThread, obj23);
    }
  }
  const obj26 = { style: null, children: null };
  const items13 = [memo, tmp.containerEmpty];
  obj26.style = items13;
  const obj27 = { title: null, body: null };
  const intl = tmp2(tmp3[13]).intl;
  obj27.title = intl.string(guildId(isNavigationScreen[13]).t.ai6Lbr);
  const intl2 = tmp2(tmp3[13]).intl;
  obj27.body = intl2.string(guildId(isNavigationScreen[13]).t["LTr+x9"]);
  obj26.children = onBackPress(guildId(isNavigationScreen[32]).EmptyState, obj27);
  return onBackPress(showCreateThread, obj26);
});
