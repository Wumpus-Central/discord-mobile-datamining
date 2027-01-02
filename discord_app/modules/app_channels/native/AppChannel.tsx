// discord_app/modules/app_channels/native/AppChannel.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import AvatarUtilsDefault from "../../../utils/AvatarUtils.tsx";
import _modDef1662 from "../../../../_runtime/metro/01662__.js";
import useSystemKeyboardHeightDefault from "../../keyboard/native/useSystemKeyboardHeight.native.tsx";
import EmbeddedSurfaceType from "../../../../discord_common/js/shared/shared-constants/EmbeddedSurfaceType.tsx";
import components_Button_Button from "../../../design/components/Button/native/Button.native.tsx";
import transitionToChannel from "../../routing/transitionToChannel.tsx";
import FastImageDefault from "../../../components_native/common/FastImage.tsx";
import useSafeAreaInsetsKeyboardAwareDefault from "../../safe_area/useSafeAreaInsetsKeyboardAware.native.tsx";
import ApplicationActionCreators from "../../applications/ApplicationActionCreators.tsx";
import conjureDMAppChannel from "../../conjure/app_channel/conjureDMAppChannel.tsx";
import useActiveTheme from "../../client_themes/native/useActiveTheme.tsx";
import openChannelSecondaryViewChat from "openChannelSecondaryViewChat.tsx";
import StatusBarDefault from "../../status_bar/native/components/StatusBar.android.tsx";
import ConjurePreviewActionCreators from "../../conjure/preview/ConjurePreviewActionCreators.tsx";
import ConjureAppIconTileDefault from "../../conjure/projects/native/ConjureAppIconTile.tsx";
import VoicePanelDockLayout from "../../voice_panel/native/dock/VoicePanelDockLayout.tsx";
import ConjureConnectedAppsDock from "../../conjure/background_frames/native/ConjureConnectedAppsDock.tsx";
import AppChannelTransition from "AppChannelTransition.tsx";
import useConjureChannelProjectDefault from "../../conjure/app_channel/useConjureChannelProject.tsx";
import conjureHeaderOverlayBridge from "../../conjure/app_channel/native/conjureHeaderOverlayBridge.tsx";
import useConjureProjectInteractiveTargetsDefault from "../../conjure/rail/useConjureProjectInteractiveTargets.tsx";
import ConjureSurfaceOrderSheet from "../../conjure/rail/native/ConjureSurfaceOrderSheet.tsx";
import InsetFrame from "../../conjure/shared/native/InsetFrame.tsx";
import useEdgeOnlySwipeExitDefault from "../../main_tabs_v2/native/panels/useEdgeOnlySwipeExit.tsx";
import getInlineFramePresentationDefault from "../../frames/native/getInlineFramePresentation.tsx";
import FrameSurfaceState from "../../frames/native/FrameSurfaceState.tsx";
import ConjureChannelChatToastsDefault from "../../conjure/app_channel/native/ConjureChannelChatToasts.tsx";
import AppChannelChatPanelDefault from "AppChannelChatPanel.tsx";
import ConjureAppChannelBottomBarDefault from "../../conjure/app_channel/native/ConjureAppChannelBottomBar.tsx";
import useChannelAppFrameTeardownDefault from "../../frames/useChannelAppFrameTeardown.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
function AppChannelMessage(arg0) {
  ({ description, heading } = arg0);
  const obj = { heading, description, descriptionColor: null };
  let str = "text-muted";
  if (tmp) {
    str = "text-default";
  }
  obj.descriptionColor = str;
  return closure_1_17(FrameSurfaceState.FrameSurfaceExplanation, obj);
}
function AppChannelError() {
  const isCustomThemeActive = useActiveTheme.useIsCustomThemeActive();
  const intl = util.intl;
  const stringResult = intl.string(util.t.VquUff);
  const intl2 = util.intl;
  const stringResult1 = intl2.string(util.t["Sd9D/R"]);
  if (isCustomThemeActive) {
    const obj2 = { heading: stringResult, description: stringResult1, descriptionColor: "text-default" };
    let obj3 = obj2;
  } else {
    obj3 = { heading: stringResult, error: stringResult1 };
  }
  return closure_1_17(FrameSurfaceState.FrameSurfaceExplanation, obj3);
}
function OpenAppChannel(applicationId) {
  applicationId = applicationId.applicationId;
  ({ channel, surface, headerVisible } = applicationId);
  if (headerVisible === undefined) {
    headerVisible = true;
  }
  let flag = applicationId.isActive;
  if (flag === undefined) {
    flag = true;
  }
  let flag2 = applicationId.useBottomNavBar;
  if (flag2 === undefined) {
    flag2 = false;
  }
  ({ isNavigationScreen, minimizeAppChannel } = applicationId);
  if (isNavigationScreen === undefined) {
    isNavigationScreen = true;
  }
  const viewId = applicationId.viewId;
  let num2;
  closure_5 = undefined;
  let id2;
  let iframeId;
  let id;
  ({ screenIndex, viewTargets, activeViewKey, onSelectView, onReorderViews } = applicationId);
  const insets = headerVisible(viewId[16])().insets;
  const top = insets.top;
  const bottom = insets.bottom;
  const tmp3 = headerVisible(viewId[15])();
  let obj = applicationId(viewId[17]);
  const connectedConjureAppsDockHeight = obj.useConnectedConjureAppsDockHeight(
    applicationId(viewId[18]).useChannelDockHeight(),
    bottom,
    channel.id,
  );
  items = [viewId];
  const memo = num2.useMemo(() => {
    let tmp2;
    if (null != viewId) {
      const obj = { customId: tmp };
      tmp2 = obj;
    }
    return tmp2;
  }, items);
  const obj2 = applicationId(viewId[18]);
  ({ frame, state } = headerVisible(viewId[19])({ applicationId, surface, launch: memo }));
  let id1;
  if (frame != null) {
    id1 = frame.id;
  }
  const tmp8Result = closure_11(id1);
  if (flag2) {
    flag2 = !headerVisible;
  }
  let mode;
  if (tmp8Result != null) {
    mode = tmp8Result.mode;
  }
  let tmp14 = channel.type === ChannelTypes.GUILD_APP;
  const tmp7 = headerVisible(viewId[19])({ applicationId, surface, launch: memo });
  if (tmp14) {
    tmp14 = !flag2;
  }
  let num = 0;
  if (!flag2) {
    let bound = bottom;
    if (tmp14) {
      const _Math = Math;
      bound = Math.max(0, bottom - PX_20);
    }
    num = bound;
  }
  num2 = 0;
  if (connectedConjureAppsDockHeight <= 0) {
    num2 = num;
  }
  let tmp18 = flag2;
  if (flag2) {
    tmp18 = !tmp11Result;
  }
  closure_5 = tmp18;
  let tmp19 = null;
  if (tmp18) {
    let backgroundColor;
    if (tmp8Result != null) {
      backgroundColor = tmp8Result.backgroundColor;
    }
    tmp19 = null;
    if (null != backgroundColor) {
      tmp19 = id(tmp8Result.backgroundColor, tmp8Result.tone);
    }
  }
  const tmp22 = closure_10(tmp19);
  let tmp23 = null;
  if (flag) {
    tmp23 = null;
    if (flag2) {
      if (tmp18) {
        let tmp27 = null;
        if (null != tmp22) {
          let tmp29 = closure_9(tmp22, "auto");
          if (tmp29 == null) {
            tmp29 = null;
          }
          tmp27 = tmp29;
        }
        let tone1 = tmp27;
      } else {
        let tone;
        if (tmp8Result != null) {
          tone = tmp8Result.tone;
        }
        if ("light" === tone) {
          tone1 = tmp8Result.tone;
        } else {
          let tone2;
          if (tmp8Result != null) {
            tone2 = tmp8Result.tone;
          }
          tone1 = null;
        }
      }
    }
  }
  let num3 = 0;
  const bound1 = Math.max(tmp3, connectedConjureAppsDockHeight);
  if (tmp18) {
    num3 = top;
  }
  const tmp31Result = closure_22(bound1, num3, tmp22);
  const items1 = [top, num2, headerVisible, tmp18];
  const memo1 = obj3.useMemo(() => {
    const rect = { top, bottom: num2, left: 0, right: 0 };
    let tmp2 = headerVisible;
    if (!headerVisible) {
      tmp2 = closure_5;
    }
    return getInlineFramePresentationDefault(rect, tmp2);
  }, items1);
  headerVisible(viewId[21])(applicationId, surface);
  id2 = null;
  if (state === applicationId(viewId[19]).FrameLifecycleState.Launched) {
    id2 = frame.id;
  }
  iframeId = null;
  if (state === applicationId(viewId[19]).FrameLifecycleState.Launched) {
    iframeId = frame.data.iframeId;
  }
  const items2 = [id2, iframeId];
  const effect = obj3.useEffect(() => {
    let tmp2 = null != id2;
    if (tmp2) {
      tmp2 = null != iframeId;
    }
    if (tmp2) {
      const result = conjureHeaderOverlayBridge.queryConjureHeaderOverlay(id2);
    }
  }, items2);
  let tmp40 = !flag2;
  tmp11Result = iframeId(mode);
  if (!flag2) {
    tmp40 = state === tmp4(tmp2[19]).FrameLifecycleState.Launched;
  }
  headerVisible(viewId[23])(tmp40);
  const tmpResult = headerVisible(viewId[23]);
  let tmp43 = null;
  if (state === applicationId(viewId[19]).FrameLifecycleState.Launched) {
    tmp43 = applicationId;
  }
  headerVisible(viewId[24])(tmp43);
  const tmpResult4 = headerVisible(viewId[24]);
  const isConjureChannelCandidate = applicationId(viewId[25]).useIsConjureChannelCandidate(channel, "AppChannel");
  let id3;
  if (frame != null) {
    id3 = frame.id;
  }
  id = channel.id;
  const items3 = [id];
  const tmp4Result = applicationId(viewId[25]);
  const callback = obj3.useCallback((id) => {
    transitionToChannel.transitionToMessage(id, id.id);
  }, items3);
  if (applicationId(viewId[19]).FrameLifecycleState.Launched === state) {
    const obj4 = { frameId: frame.id, level: tmp4(tmp2[28]).FrameStackLevel.WithinAppContent, presentation: memo1 };
    const tmp62 = closure_17(tmp(tmp2[27]), obj4);
    if (!tmp46Result) {
      if (flag2) {
        const obj5 = { children: null };
        const items4 = [tmp62, null];
        obj5.children = items4;
        let tmp65Result = closure_19(closure_18, obj5);
      } else if (tmp14) {
        const obj6 = { style: tmp31Result.frameStage, children: null };
        const items5 = [null];
        const obj7 = { children: tmp62 };
        items5[1] = closure_17(tmp4(tmp2[10]).InsetFrameCard, obj7);
        obj6.children = items5;
        tmp65Result = closure_19(id2, obj6);
      } else {
        const obj8 = { children: null };
        const items6 = [tmp62, null];
        obj8.children = items6;
        tmp65Result = closure_19(closure_18, obj8);
      }
    } else {
      if (flag2) {
        const obj9 = { top };
        let framedUpdateBar = obj9;
      } else if (tmp14) {
        framedUpdateBar = tmp31Result.framedUpdateBar;
      }
      const obj10 = {
        style: framedUpdateBar,
        onReload() {
          return ConjurePreviewActionCreators.reloadConjureAppFrames(applicationId, { refresh: true });
        },
      };
      closure_17(tmp4(tmp2[29]).ConjureFrameUpdateBarContent, obj10);
    }
    const tmpResult5 = tmp(tmp2[27]);
  } else {
    if (tmp4(tmp2[19]).FrameLifecycleState.RenderingElsewhere === state) {
      const obj11 = { description: null };
      const intl3 = tmp4(tmp2[14]).intl;
      obj11.description = intl3.string(tmp4(tmp2[14]).t["2KIDX+"]);
      let tmp50 = closure_17(AppChannelMessage, obj11);
    } else if (tmp4(tmp2[19]).FrameLifecycleState.NoApplication === state) {
      const obj12 = { description: null };
      const intl2 = tmp4(tmp2[14]).intl;
      obj12.description = intl2.string(tmp4(tmp2[14]).t.izggZO);
      tmp50 = closure_17(AppChannelMessage, obj12);
    } else if (tmp4(tmp2[19]).FrameLifecycleState.DoesNotSupportSurface === state) {
      const obj13 = { description: null };
      const intl = tmp4(tmp2[14]).intl;
      obj13.description = intl.string(tmp4(tmp2[14]).t["iUWcU/"]);
      tmp50 = closure_17(AppChannelMessage, obj13);
    } else if (tmp4(tmp2[19]).FrameLifecycleState.Error === state) {
      tmp50 = closure_17(AppChannelError, {});
    } else if (tmp4(tmp2[19]).FrameLifecycleState.AwaitingLaunch === state) {
      tmp50 = closure_17(tmp4(tmp2[12]).FrameSurfaceLoading, {});
    }
    if (flag2) {
      const obj14 = {
        channel,
        frame,
        frameId: id2,
        iframeId,
        isActive: flag,
        padTop: tmp18,
        topSpacerBg: tmp22,
        statusBarTheme: tmp23,
        minimizeAppChannel,
        isNavigationScreen,
        screenIndex,
        viewTargets,
        activeViewKey,
        onSelectView,
        onReorderViews,
        edgeSwipeOnlyActive: state === tmp4(tmp2[19]).FrameLifecycleState.Launched,
        showChatToasts: state === tmp4(tmp2[19]).FrameLifecycleState.Launched && isConjureChannelCandidate,
        onOpenChatFromToast: callback,
        children: tmp50,
      };
      let tmp72Result = closure_17(AppChannelBottomBarShell, obj14);
      const tmp79 = state === tmp4(tmp2[19]).FrameLifecycleState.Launched && isConjureChannelCandidate;
    } else {
      tmp72Result = tmp50;
      if (state === tmp4(tmp2[19]).FrameLifecycleState.Launched) {
        const obj15 = { style: tmp31Result.container, children: null };
        const items7 = [tmp50];
        let tmp75Result = null;
        if (isConjureChannelCandidate) {
          const obj16 = { channelId: id, topInset: null, onOpenChat: null };
          let num4 = 0;
          if (!headerVisible) {
            num4 = top;
          }
          obj16.topInset = num4;
          obj16.onOpenChat = callback;
          tmp75Result = closure_17(tmp(tmp2[31]), obj16);
          const tmpResult6 = tmp(tmp2[31]);
        }
        items7[1] = tmp75Result;
        obj15.children = items7;
        tmp72Result = closure_19(id2, obj15);
      }
    }
    return tmp72Result;
  }
  tmp46Result = closure_12(id3);
}
function ClosedAppChannel(arg0) {
  ({ applicationId, onLaunch } = arg0);
  const tmp = closure_21();
  const data = ApplicationActionCreators.useApplication(applicationId).data;
  let icon;
  if (data != null) {
    icon = data.icon;
  }
  if (null != icon) {
    const obj2 = { source: null, style: null };
    const tmp11 = FastImageDefault;
    ({ id: obj6.id, icon: obj6.icon } = data);
    obj2.source = AvatarUtilsDefault.getApplicationIconSource({ id: null, icon: null, size: 64 });
    obj2.style = tmp.icon;
    let tmp4Result = closure_1_17(tmp11, obj2);
    const obj4 = { id: null, icon: null, size: 64 };
  } else {
    let conjureProjectId;
    if (data != null) {
      conjureProjectId = data.conjureProjectId;
    }
    tmp4Result = null;
    if (null != conjureProjectId) {
      const obj7 = { style: tmp.icon, children: null };
      ({ id: obj3.applicationId, name: obj3.name } = data);
      obj7.children = closure_1_17(ConjureAppIconTileDefault, { applicationId: null, name: null, size: 64 });
      tmp4Result = closure_1_17(timestampProducer, obj7);
      const obj8 = { applicationId: null, name: null, size: 64 };
    }
  }
  const obj14 = { icon: tmp4Result, heading: null, action: null };
  let name;
  if (data != null) {
    name = data.name;
  }
  obj14.heading = name;
  const obj15 = { text: null, onPress: null };
  const intl = util.intl;
  obj15.text = intl.string(util.t.PPYvuv);
  obj15.onPress = onLaunch;
  obj14.action = closure_1_17(components_Button_Button.Button, obj15);
  return closure_1_17(FrameSurfaceState.FrameSurfaceExplanation, obj14);
}
function AppChannelBottomBarShell(padTop) {
  ({ channel, frame } = padTop);
  if (frame === undefined) {
    frame = null;
  }
  ({ isActive, frameId, iframeId } = padTop);
  if (isActive === undefined) {
    isActive = true;
  }
  let flag = padTop.padTop;
  if (flag === undefined) {
    flag = true;
  }
  let topSpacerBg = padTop.topSpacerBg;
  if (topSpacerBg === undefined) {
    topSpacerBg = null;
  }
  let statusBarTheme = padTop.statusBarTheme;
  if (statusBarTheme === undefined) {
    statusBarTheme = null;
  }
  ({
    edgeSwipeOnlyActive,
    minimizeAppChannel,
    isNavigationScreen,
    screenIndex,
    viewTargets,
    activeViewKey,
    onSelectView,
    onReorderViews,
  } = padTop);
  if (edgeSwipeOnlyActive === undefined) {
    edgeSwipeOnlyActive = false;
  }
  let flag2 = padTop.showChatToasts;
  if (flag2 === undefined) {
    flag2 = false;
  }
  const onOpenChatFromToast = padTop.onOpenChatFromToast;
  const tmp3 = colors(channel.id);
  ({ top, bottom } = useSafeAreaInsetsKeyboardAwareDefault({
    isKeyboardAwareOnIOS: !tmp3,
    isKeyboardAwareOnAndroid: !tmp3,
  }).insets);
  const obj = { isKeyboardAwareOnIOS: !tmp3, isKeyboardAwareOnAndroid: !tmp3 };
  const tmp6 = useSystemKeyboardHeightDefault();
  const obj2 = ConjureConnectedAppsDock;
  const connectedConjureAppsDockHeight = obj2.useConnectedConjureAppsDockHeight(
    VoicePanelDockLayout.useChannelDockHeight(),
    bottom,
    channel.id,
  );
  let bound = connectedConjureAppsDockHeight;
  if (!tmp3) {
    const _Math = Math;
    bound = Math.max(tmp6, connectedConjureAppsDockHeight);
  }
  let num = 0;
  if (flag) {
    num = top;
  }
  const tmp11Result = closure_22(0, num, topSpacerBg);
  const tmp13 = state(channel, useConjureChannelProjectDefault(channel));
  [tmp15, tmp16] = noop.useState(null);
  const tmp14 = _slicedToArray(noop.useState(null), 2);
  const appChannelZoomTransitionStyles = AppChannelTransition.useAppChannelZoomTransitionStyles(
    channel.id,
    true,
    frame,
  );
  ({ zoomEnabled, onCardLayout, backdropStyle, cardStyle, viewportStyle, bottomBarStyle, toastsStyle } =
    appChannelZoomTransitionStyles);
  useEdgeOnlySwipeExitDefault(edgeSwipeOnlyActive, tmp15);
  const obj4 = { channel, isActive, canOpenChat: tmp13, bottomBarZone: tmp15, screenIndex, children: null };
  items = [tmp11Result.container, ,];
  let bottomBarContainer = !zoomEnabled;
  const tmp7Result = AppChannelTransition;
  if (!zoomEnabled) {
    bottomBarContainer = tmp11Result.bottomBarContainer;
  }
  const obj5 = { style: items, children: null };
  items[1] = bottomBarContainer;
  items[2] = { paddingBottom: bound };
  let tmp19Result = null;
  if (zoomEnabled) {
    const obj6 = { pointerEvents: "none", style: null };
    const items1 = [tmp11Result.backdrop, backdropStyle];
    obj6.style = items1;
    tmp19Result = closure_1_17(_modDef1662.View, obj6);
  }
  const items2 = [tmp19Result, , , ,];
  let tmp19Result4 = null;
  if (null != statusBarTheme) {
    let str = "light-content";
    if ("light" === statusBarTheme) {
      str = "dark-content";
    }
    const obj7 = { barStyle: str };
    tmp19Result4 = closure_1_17(StatusBarDefault, obj7);
    const tmp4Result3 = StatusBarDefault;
  }
  items2[1] = tmp19Result4;
  const obj8 = { style: tmp11Result.appStage, children: null };
  let tmp26;
  if (zoomEnabled) {
    tmp26 = onCardLayout;
  }
  const obj9 = { onLayout: tmp26, style: null, children: null };
  const items3 = [tmp11Result.fullBleedCardShadow];
  let tmp27 = zoomEnabled;
  if (zoomEnabled) {
    tmp27 = cardStyle;
  }
  items3[1] = tmp27;
  obj9.style = items3;
  const items4 = [tmp11Result.fullBleedViewport];
  let tmp28 = zoomEnabled;
  if (zoomEnabled) {
    tmp28 = viewportStyle;
  }
  const obj10 = { style: items4, children: null };
  items4[1] = tmp28;
  let tmp19Result5 = null;
  if (flag) {
    const obj11 = { style: tmp11Result.topSpacer };
    tmp19Result5 = closure_1_17(timestampProducer, obj11);
  }
  const items5 = [tmp19Result5, padTop.children];
  obj10.children = items5;
  obj9.children = closure_1_19(_modDef1662.View, obj10);
  obj8.children = closure_1_17(_modDef1662.View, obj9);
  items2[2] = closure_1_17(timestampProducer, obj8);
  const obj12 = {
    channel,
    frameId,
    iframeId,
    safeAreaTop: null,
    safeAreaBottom: null,
    onMinimize: null,
    isNavigationScreen: null,
    viewTargets: null,
    activeViewKey: null,
    onSelectView: null,
    onReorderViews: null,
    onSwipeZoneChange: null,
    animatedStyle: null,
  };
  let num2 = 0;
  const tmp4Result = AppChannelChatPanelDefault;
  if (!flag) {
    num2 = top;
  }
  obj12.safeAreaTop = num2;
  let num3 = 0;
  if (bound <= 0) {
    num3 = bottom;
  }
  obj12.safeAreaBottom = num3;
  obj12.onMinimize = minimizeAppChannel;
  obj12.isNavigationScreen = isNavigationScreen;
  obj12.viewTargets = viewTargets;
  obj12.activeViewKey = activeViewKey;
  obj12.onSelectView = onSelectView;
  obj12.onReorderViews = onReorderViews;
  obj12.onSwipeZoneChange = tmp16;
  let tmp31;
  if (zoomEnabled) {
    tmp31 = bottomBarStyle;
  }
  obj12.animatedStyle = tmp31;
  items2[3] = closure_1_17(ConjureAppChannelBottomBarDefault, obj12);
  let tmp19Result6 = null;
  if (flag2) {
    tmp19Result6 = null;
    if (!tmp3) {
      tmp19Result6 = null;
      if (null != onOpenChatFromToast) {
        const items6 = [tmp11Result.toastsLayer];
        if (zoomEnabled) {
          zoomEnabled = toastsStyle;
        }
        const obj13 = { pointerEvents: "box-none", style: null, children: null };
        items6[1] = zoomEnabled;
        obj13.style = items6;
        const obj14 = { channelId: channel.id, topInset: top, onOpenChat: onOpenChatFromToast };
        obj13.children = closure_1_17(ConjureChannelChatToastsDefault, obj14);
        tmp19Result6 = closure_1_17(_modDef1662.View, obj13);
      }
    }
  }
  items2[4] = tmp19Result6;
  obj5.children = items2;
  obj4.children = closure_1_19(timestampProducer, obj5);
  return closure_1_17(tmp4Result, obj4, channel.id);
}
function AppChannel(headerVisible) {
  ({ applicationId, channel } = headerVisible);
  headerVisible = headerVisible.headerVisible;
  const isActive = headerVisible.isActive;
  const useBottomNavBar = headerVisible.useBottomNavBar;
  const viewId = headerVisible.viewId;
  items = [, ,];
  ({ id: arr[0], guild_id: arr[1] } = channel);
  items[2] = viewId;
  const memo = noop.useMemo(() => {
    let tmp2 = null;
    if (null != viewId) {
      const obj2 = { instanceKey: tmp };
      tmp2 = obj2;
    }
    const merged = Object.assign(tmp2);
    return {
      type: EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL,
      channelId: channel.id,
      guildId: channel.guild_id,
    };
  }, items);
  if (tmp5.isClosed) {
    let obj2 = { applicationId, onLaunch: tmp6 };
    const tmp7Result = closure_17(ClosedAppChannel, obj2);
    let tmp7Result2 = tmp7Result;
    if (tmp3) {
      tmp7Result2 = tmp7Result;
      if (!tmp) {
        const obj3 = {
          channel,
          isActive: tmp2,
          minimizeAppChannel: null,
          isNavigationScreen: null,
          screenIndex: null,
          viewTargets: null,
          activeViewKey: null,
          onSelectView: null,
          onReorderViews: null,
          children: null,
        };
        ({
          minimizeAppChannel: obj4.minimizeAppChannel,
          isNavigationScreen: obj4.isNavigationScreen,
          screenIndex: obj4.screenIndex,
          viewTargets: obj4.viewTargets,
          activeViewKey: obj4.activeViewKey,
          onSelectView: obj4.onSelectView,
          onReorderViews: obj4.onReorderViews,
        } = headerVisible);
        obj3.children = tmp7Result;
        tmp7Result2 = closure_17(AppChannelBottomBarShell, obj3);
      }
    }
    return tmp7Result2;
  } else {
    const obj7 = {};
    let merged = Object.assign(headerVisible);
    obj7.surface = memo;
    return closure_17(OpenAppChannel, obj7);
  }
  let obj = {
    applicationId,
    surface: memo,
    shouldStartClosed() {
      let tmp2 = gesture(channel.id);
      if (!tmp2) {
        tmp2 = -1 !== openChannelSecondaryViewChat.getChannelSecondaryViewChatIndex(channel.id);
      }
      return tmp2;
    },
    isActive: undefined === isActive || isActive,
  };
  tmp = undefined === headerVisible || headerVisible;
  tmp3 = undefined !== useBottomNavBar && useBottomNavBar;
  tmp5 = viewId(14470)({
    applicationId,
    surface: memo,
    shouldStartClosed() {
      let tmp2 = gesture(channel.id);
      if (!tmp2) {
        tmp2 = -1 !== openChannelSecondaryViewChat.getChannelSecondaryViewChatIndex(channel.id);
      }
      return tmp2;
    },
    isActive: undefined === isActive || isActive,
  });
}
get_ActivityIndicator = fn(17);
({ StyleSheet: hasOwnProperty, View: closure_6 } = get_ActivityIndicator);
const ConjureAppChannelHeaderOverlayStore = fn(14945);
({
  isFloatingHeaderOverlayMode: metroImportDefault,
  resolveHeaderOverlaySurface: closure_8,
  resolveHeaderOverlayTheme: closure_9,
  resolveNativeHeaderColor: closure_10,
  useConjureHeaderOverlay: closure_11,
} = ConjureAppChannelHeaderOverlayStore);
let closure_12 = fn(20004).useConjureFrameUpdateAvailable;
const AppChannelChatPanelStore = fn(9311);
({
  canShowAppChannelBottomBarChatButton: map1,
  isAppChannelChatPanelOpen: closure_14,
  useIsAppChannelChatPanelOpen: closure_15,
} = AppChannelChatPanelStore);
const ChannelTypes = fn(1071).ChannelTypes;
const jsxProd = fn(21);
({ jsx: closure_17, Fragment: closure_18, jsxs: closure_19 } = jsxProd);
const PX_20 = nativeDefault.space.PX_20;
let createStyles = fn(5398);
let obj2 = { icon: null };
let size = { width: 64, height: 64, borderRadius: nativeDefault.radii.lg, overflow: "hidden" };
obj2.icon = size;
let closure_21 = createStyles.createStyles(obj2);
createStyles = fn(5398);
let closure_22 = createStyles.createStyles((paddingBottom, height, arg2) => {
  let BACKGROUND_BASE_LOWEST = arg2;
  const obj = {
    container: { flex: 1, paddingBottom },
    bottomBarContainer: { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST },
    backdrop: null,
    appStage: null,
    toastsLayer: null,
    topSpacer: null,
    fullBleedCardShadow: null,
    fullBleedViewport: null,
    frameStage: null,
    framedUpdateBar: null,
  };
  const obj4 = {};
  const merged = Object.assign(hasOwnProperty.absoluteFillObject);
  obj4.backgroundColor = nativeDefault.colors.BACKGROUND_BASE_LOWEST;
  obj.backdrop = obj4;
  obj.appStage = { flex: 1, zIndex: 1 };
  const obj5 = {};
  const merged1 = Object.assign(hasOwnProperty.absoluteFillObject);
  obj5.zIndex = 10;
  obj.toastsLayer = obj5;
  const obj6 = { height, backgroundColor: null };
  if (arg2 == null) {
    BACKGROUND_BASE_LOWEST = nativeDefault.colors.BACKGROUND_BASE_LOWEST;
  }
  obj6.backgroundColor = BACKGROUND_BASE_LOWEST;
  obj.topSpacer = obj6;
  const obj2 = { flex: 1, paddingBottom };
  const obj3 = { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
  const merged2 = Object.assign(nativeDefault.shadows.SHADOW_HIGH);
  obj.fullBleedCardShadow = {
    flex: 1,
    borderBottomLeftRadius: nativeDefault.radii.xl,
    borderBottomRightRadius: nativeDefault.radii.xl,
    borderBottomWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: nativeDefault.colors.BORDER_MUTED,
    backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
  };
  const obj7 = {
    flex: 1,
    borderBottomLeftRadius: nativeDefault.radii.xl,
    borderBottomRightRadius: nativeDefault.radii.xl,
    borderBottomWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: nativeDefault.colors.BORDER_MUTED,
    backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
  };
  obj.fullBleedViewport = {
    flex: 1,
    borderBottomLeftRadius: nativeDefault.radii.xl - 1,
    borderBottomRightRadius: nativeDefault.radii.xl - 1,
    overflow: "hidden",
  };
  const obj9 = {};
  const merged3 = Object.assign(InsetFrame.insetFrameStage);
  obj9.paddingTop = nativeDefault.space.PX_0;
  obj9.paddingBottom = PX_20;
  obj9.gap = nativeDefault.space.PX_8;
  obj.frameStage = obj9;
  const obj8 = {
    flex: 1,
    borderBottomLeftRadius: nativeDefault.radii.xl - 1,
    borderBottomRightRadius: nativeDefault.radii.xl - 1,
    overflow: "hidden",
  };
  obj.framedUpdateBar = { position: "relative", borderRadius: nativeDefault.radii.lg };
  return obj;
});
size = fn(2);
let result = size.fileFinishedImporting("modules/app_channels/native/AppChannel.tsx");

export default function ConnectedAppChannel(channel) {
  channel = channel.channel;
  let flag = channel.headerVisible;
  if (flag === undefined) {
    flag = true;
  }
  ({ isActive, useBottomNavBar } = channel);
  if (useBottomNavBar === undefined) {
    useBottomNavBar = false;
  }
  ({ minimizeAppChannel, isNavigationScreen, screenIndex } = channel);
  importDefault = undefined;
  dependencyMap = undefined;
  application_id = channel.application_id;
  if (application_id == null) {
    application_id = obj.useDMAppChannelApplicationId(channel);
  }
  importDefault = tmp3;
  let tmp6 = null;
  obj = channel(7908);
  if (channel.type === ChannelTypes.DM) {
    tmp6 = channel;
  }
  const tmp5Result = useConjureChannelProjectDefault(tmp6);
  dependencyMap = tmp5Result;
  ({ frameTargets, canReorder } = useConjureProjectInteractiveTargetsDefault(tmp5Result, {
    connect: channel.type === ChannelTypes.DM,
  }));
  channel(7908);
  if (channel.type === ChannelTypes.DM) {
    let id = channel.id;
  }
  let activeFrameTarget = null;
  if (channel.type === ChannelTypes.DM) {
    activeFrameTarget = tmp(15337).resolveActiveFrameTarget(frameTargets, null, tmp10);
    const tmpResult5 = tmp(15337);
  }
  let previewTargetKeyResult = null;
  if (null != activeFrameTarget) {
    previewTargetKeyResult = tmp(8012).previewTargetKey(activeFrameTarget);
    const tmpResult6 = tmp(8012);
  }
  let id1;
  if (activeFrameTarget != null) {
    let view = activeFrameTarget.view;
    if (view != null) {
      id1 = view.id;
    }
  }
  if (id1 == null) {
    let appChannel;
    if (activeFrameTarget != null) {
      appChannel = activeFrameTarget.appChannel;
    }
    id1 = appChannel;
  }
  items = [channel.id, channel.type === ChannelTypes.DM];
  const callback = noop.useCallback((view) => {
    if (closure_1) {
      view = view.view;
      let id;
      if (view != null) {
        id = view.id;
      }
      if (id == null) {
        id = view.appChannel;
      }
      const result = conjureDMAppChannel.setDMAppChannelViewId(channel.id, id);
    }
  }, items);
  if (channel.type === ChannelTypes.DM) {
    if (null != tmp5Result) {
      if (canReorder) {
        const fn = () => ConjureSurfaceOrderSheet.openConjureSurfaceOrderSheet(closure_2);
      }
    }
  }
  useChannelAppFrameTeardownDefault(channel);
  const tmp8 = useConjureProjectInteractiveTargetsDefault(tmp5Result, { connect: channel.type === ChannelTypes.DM });
  const channelContentGate = channel(12262).useChannelContentGate(channel.guild_id, channel);
  if (null != channelContentGate) {
    let result = tmp(12262).renderChannelContentGate(channelContentGate);
    if (null != result) {
      let tmp35Result = result;
      if (useBottomNavBar) {
        tmp35Result = result;
        if (!flag) {
          const obj2 = {
            channel,
            isActive,
            minimizeAppChannel,
            isNavigationScreen,
            screenIndex,
            viewTargets: null,
            activeViewKey: null,
            onSelectView: null,
            onReorderViews: null,
            children: null,
          };
          let tmp37;
          if (tmp3) {
            tmp37 = frameTargets;
          }
          obj2.viewTargets = tmp37;
          obj2.activeViewKey = previewTargetKeyResult;
          let tmp38;
          if (tmp3) {
            tmp38 = callback;
          }
          obj2.onSelectView = tmp38;
          obj2.onReorderViews = fn;
          obj2.children = result;
          tmp35Result = closure_17(AppChannelBottomBarShell, obj2);
        }
      }
      let tmp33 = tmp35Result;
    } else {
      tmp33 = closure_17(closure_6, {});
    }
    return tmp33;
  } else {
    if (null == application_id) {
      const obj3 = { heading: null, description: null };
      const intl = tmp(1114).intl;
      obj3.heading = intl.string(tmp(1114).t.tU5fiM);
      const intl2 = tmp(1114).intl;
      obj3.description = intl2.string(tmp(1114).t.E94mJf);
      const tmp25 = closure_17(AppChannelMessage, obj3);
      let tmp23Result = tmp25;
      if (useBottomNavBar) {
        tmp23Result = tmp25;
        if (!flag) {
          const obj4 = {
            channel,
            isActive,
            minimizeAppChannel,
            isNavigationScreen,
            screenIndex,
            viewTargets: null,
            activeViewKey: null,
            onSelectView: null,
            onReorderViews: null,
            children: null,
          };
          let tmp28;
          if (tmp3) {
            tmp28 = frameTargets;
          }
          obj4.viewTargets = tmp28;
          obj4.activeViewKey = previewTargetKeyResult;
          let tmp29;
          if (tmp3) {
            tmp29 = callback;
          }
          obj4.onSelectView = tmp29;
          obj4.onReorderViews = fn;
          obj4.children = tmp25;
          tmp23Result = closure_17(AppChannelBottomBarShell, obj4);
        }
      }
      let tmp18Result = tmp23Result;
    } else {
      const obj5 = {
        applicationId: application_id,
        channel,
        headerVisible: flag,
        isActive,
        useBottomNavBar,
        minimizeAppChannel,
        isNavigationScreen,
        screenIndex,
        viewId: id1,
        viewTargets: null,
        activeViewKey: null,
        onSelectView: null,
        onReorderViews: null,
      };
      let tmp20;
      if (tmp3) {
        tmp20 = frameTargets;
      }
      obj5.viewTargets = tmp20;
      obj5.activeViewKey = previewTargetKeyResult;
      let tmp21;
      if (tmp3) {
        tmp21 = callback;
      }
      obj5.onSelectView = tmp21;
      obj5.onReorderViews = fn;
      tmp18Result = closure_17(AppChannel, obj5);
    }
    return tmp18Result;
  }
  const tmpResult7 = channel(12262);
}
