// discord_app/modules/app_channels/native/AppChannel.tsx
import DispatcherDefault from "../../../Dispatcher.tsx";
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import AvatarUtilsDefault from "../../../utils/AvatarUtils.tsx";
import _modDef1662 from "../../../../_runtime/metro/01662__.js";
import _mod1715 from "../../../../_runtime/metro/01715__.js";
import useSystemKeyboardHeightDefault from "../../keyboard/native/useSystemKeyboardHeight.native.tsx";
import EmbeddedSurfaceType from "../../../../discord_common/js/shared/shared-constants/EmbeddedSurfaceType.tsx";
import spring_spring from "../../../design/animation/reanimated/spring/spring.tsx";
import components_Button_Button from "../../../design/components/Button/native/Button.native.tsx";
import springPresets from "../../../design/animation/reanimated/spring/springPresets.tsx";
import transitionToChannel from "../../routing/transitionToChannel.tsx";
import ChatInputUtils from "../../../utils/native/ChatInputUtils.tsx";
import FastImageDefault from "../../../components_native/common/FastImage.tsx";
import useSafeAreaInsetsKeyboardAwareDefault from "../../safe_area/useSafeAreaInsetsKeyboardAware.native.tsx";
import ApplicationActionCreators from "../../applications/ApplicationActionCreators.tsx";
import conjureDMAppChannel from "../../conjure/app_channel/conjureDMAppChannel.tsx";
import MessageManagerDefault from "../../messages/MessageManager.tsx";
import useIsUsingClientThemeDefault from "../../client_themes/native/useIsUsingClientTheme.tsx";
import useActiveTheme from "../../client_themes/native/useActiveTheme.tsx";
import openChannelSecondaryViewChat from "openChannelSecondaryViewChat.tsx";
import ConjurePreviewActionCreators from "../../conjure/preview/ConjurePreviewActionCreators.tsx";
import ConjureAppIconTileDefault from "../../conjure/projects/native/ConjureAppIconTile.tsx";
import useConjureChannelProjectDefault from "../../conjure/app_channel/useConjureChannelProject.tsx";
import conjureHeaderOverlayBridge from "../../conjure/app_channel/native/conjureHeaderOverlayBridge.tsx";
import useConjureProjectInteractiveTargetsDefault from "../../conjure/rail/useConjureProjectInteractiveTargets.tsx";
import ConjureSurfaceOrderSheet from "../../conjure/rail/native/ConjureSurfaceOrderSheet.tsx";
import InsetFrame from "../../conjure/shared/native/InsetFrame.tsx";
import useEdgeOnlySwipeExitDefault from "../../main_tabs_v2/native/panels/useEdgeOnlySwipeExit.tsx";
import getInlineFramePresentationDefault from "../../frames/native/getInlineFramePresentation.tsx";
import FrameSurfaceState from "../../frames/native/FrameSurfaceState.tsx";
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
  return dependencyMap(FrameSurfaceState.FrameSurfaceExplanation, obj);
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
  return dependencyMap(FrameSurfaceState.FrameSurfaceExplanation, obj3);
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
  ({ viewTargets, activeViewKey, onSelectView, onReorderViews } = applicationId);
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
  let tmp14 = channel.type === constants4.GUILD_APP;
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
  const tmp31Result = closure_29(bound1, num3, tmp22);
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
    const tmp62 = closure_23(tmp(tmp2[27]), obj4);
    if (!tmp46Result) {
      if (flag2) {
        const obj5 = { children: null };
        const items4 = [tmp62, null];
        obj5.children = items4;
        let tmp65Result = closure_25(closure_24, obj5);
      } else if (tmp14) {
        const obj6 = { style: tmp31Result.frameStage, children: null };
        const items5 = [null];
        const obj7 = { children: tmp62 };
        items5[1] = closure_23(tmp4(tmp2[10]).InsetFrameCard, obj7);
        obj6.children = items5;
        tmp65Result = closure_25(id2, obj6);
      } else {
        const obj8 = { children: null };
        const items6 = [tmp62, null];
        obj8.children = items6;
        tmp65Result = closure_25(closure_24, obj8);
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
      closure_23(tmp4(tmp2[29]).ConjureFrameUpdateBarContent, obj10);
    }
    const tmpResult5 = tmp(tmp2[27]);
  } else {
    if (tmp4(tmp2[19]).FrameLifecycleState.RenderingElsewhere === state) {
      const obj11 = { description: null };
      const intl3 = tmp4(tmp2[14]).intl;
      obj11.description = intl3.string(tmp4(tmp2[14]).t["2KIDX+"]);
      let tmp50 = closure_23(AppChannelMessage, obj11);
    } else if (tmp4(tmp2[19]).FrameLifecycleState.NoApplication === state) {
      const obj12 = { description: null };
      const intl2 = tmp4(tmp2[14]).intl;
      obj12.description = intl2.string(tmp4(tmp2[14]).t.izggZO);
      tmp50 = closure_23(AppChannelMessage, obj12);
    } else if (tmp4(tmp2[19]).FrameLifecycleState.DoesNotSupportSurface === state) {
      const obj13 = { description: null };
      const intl = tmp4(tmp2[14]).intl;
      obj13.description = intl.string(tmp4(tmp2[14]).t["iUWcU/"]);
      tmp50 = closure_23(AppChannelMessage, obj13);
    } else if (tmp4(tmp2[19]).FrameLifecycleState.Error === state) {
      tmp50 = closure_23(AppChannelError, {});
    } else if (tmp4(tmp2[19]).FrameLifecycleState.AwaitingLaunch === state) {
      tmp50 = closure_23(tmp4(tmp2[12]).FrameSurfaceLoading, {});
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
        viewTargets,
        activeViewKey,
        onSelectView,
        onReorderViews,
        edgeSwipeOnlyActive: state === tmp4(tmp2[19]).FrameLifecycleState.Launched,
        showChatToasts: state === tmp4(tmp2[19]).FrameLifecycleState.Launched && isConjureChannelCandidate,
        onOpenChatFromToast: callback,
        children: tmp50,
      };
      let tmp72Result = closure_23(AppChannelBottomBarShell, obj14);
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
          tmp75Result = closure_23(tmp(tmp2[31]), obj16);
          const tmpResult6 = tmp(tmp2[31]);
        }
        items7[1] = tmp75Result;
        obj15.children = items7;
        tmp72Result = closure_25(id2, obj15);
      }
    }
    return tmp72Result;
  }
  tmp46Result = closure_12(id3);
}
function ClosedAppChannel(arg0) {
  ({ applicationId, onLaunch } = arg0);
  const tmp = closure_28();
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
    let tmp4Result = dependencyMap(tmp11, obj2);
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
      obj7.children = dependencyMap(ConjureAppIconTileDefault, { applicationId: null, name: null, size: 64 });
      tmp4Result = dependencyMap(timestampProducer, obj7);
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
  obj14.action = dependencyMap(components_Button_Button.Button, obj15);
  return dependencyMap(FrameSurfaceState.FrameSurfaceExplanation, obj14);
}
function AppChannelBottomBarShell(channel) {
  channel = channel.channel;
  let flag = channel.isActive;
  ({ frame, frameId, iframeId } = channel);
  if (flag === undefined) {
    flag = true;
  }
  let flag2 = channel.padTop;
  if (flag2 === undefined) {
    flag2 = true;
  }
  let topSpacerBg = channel.topSpacerBg;
  if (topSpacerBg === undefined) {
    topSpacerBg = null;
  }
  let statusBarTheme = channel.statusBarTheme;
  if (statusBarTheme === undefined) {
    statusBarTheme = null;
  }
  ({
    edgeSwipeOnlyActive,
    minimizeAppChannel,
    isNavigationScreen,
    viewTargets,
    activeViewKey,
    onSelectView,
    onReorderViews,
  } = channel);
  if (edgeSwipeOnlyActive === undefined) {
    edgeSwipeOnlyActive = false;
  }
  let flag3 = channel.showChatToasts;
  if (flag3 === undefined) {
    flag3 = false;
  }
  const onOpenChatFromToast = channel.onOpenChatFromToast;
  importDefault = undefined;
  dependencyMap = undefined;
  let first;
  noop = undefined;
  let ref;
  let bound;
  closure_7 = undefined;
  let bottomBarDefaultHeight;
  let sharedValue;
  let onCloseSettled;
  let callback1;
  let callback4;
  ({ top, bottom } = useSafeAreaInsetsKeyboardAwareDefault().insets);
  const tmp5 = useSystemKeyboardHeightDefault();
  let obj = channel(12294);
  const connectedConjureAppsDockHeight = obj.useConnectedConjureAppsDockHeight(
    channel(12284).useChannelDockHeight(),
    bottom,
    channel.id,
  );
  let num = 0;
  if (flag2) {
    num = top;
  }
  const tmp8Result = closure_29(0, num, topSpacerBg);
  let tmp10 = null;
  if (useIsUsingClientThemeDefault()) {
    tmp10 = closure_23(tmp3(19668), {});
  }
  ref = noop.useRef(null);
  const ref1 = noop.useRef(null);
  importDefault = tmp14;
  let obj2 = channel(12284);
  const appChannelZoomTransitionStyles = channel(12325).useAppChannelZoomTransitionStyles(channel.id, tmp14, frame);
  let zoomEnabled = appChannelZoomTransitionStyles.zoomEnabled;
  ({ onCardLayout, backdropStyle, cardStyle, viewportStyle, bottomBarStyle, toastsStyle } =
    appChannelZoomTransitionStyles);
  const tmp16 = closure_17(channel.id);
  dependencyMap = tmp16;
  const tmp18 = first(
    noop.useState(() => closure_2),
    2,
  );
  first = tmp18[0];
  noop = tmp20;
  const tmp17 = first;
  const tmp6Result = channel(12325);
  if (tmp21[0] !== channel.id) {
    tmp22(channel.id);
    tmp20(tmp16);
  } else {
    let tmp23 = tmp16;
    if (tmp16) {
      tmp23 = !first;
    }
    if (tmp23) {
      tmp20(true);
    }
  }
  ref = obj3.useRef(tmp16);
  items = [tmp16];
  const layoutEffect = obj3.useLayoutEffect(() => {
    closure_5.current = current;
  }, items);
  if (!tmp16) {
    const _Math = Math;
    bound = Math.max(tmp5, connectedConjureAppsDockHeight);
  } else {
    bound = connectedConjureAppsDockHeight;
  }
  tmp21 = first(noop.useState(channel.id), 2);
  const token = channel(5917).useToken(tmp3(575).modules.mobile.SHEET_HANDLE_MARGIN_TOP);
  const tmp6Result6 = channel(5917);
  closure_7 = token + channel(5917).useToken(tmp3(575).modules.mobile.SHEET_HANDLE_HEIGHT) + token;
  const tmp6Result7 = channel(5917);
  let num2 = 0;
  if (bound <= 0) {
    num2 = bottom;
  }
  bottomBarDefaultHeight = channel(20001).getBottomBarDefaultHeight(num2);
  const tmp6Result8 = channel(20001);
  [tmp33, tmp34] = tmp17(
    noop.useState(() => closure_7 + bottomBarDefaultHeight + bound),
    2,
  );
  const tmp17Result = tmp17(
    noop.useState(() => closure_7 + bottomBarDefaultHeight + bound),
    2,
  );
  let num3 = 0;
  if (tmp16) {
    num3 = 1;
  }
  sharedValue = channel(1662).useSharedValue(num3);
  onCloseSettled = obj3.useCallback(() => {
    if (!ref.current) {
      closure_4(false);
    }
  }, []);
  let items1 = [tmp16, onCloseSettled, sharedValue];
  const effect = obj3.useEffect(() => {
    let num = 0;
    if (closure_2) {
      num = 1;
    }
    items = [closure_34, num, _mod1715.scheduleOnRN, callback];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    [tmp2, tmp3, tmp4, tmp5] = items;
    class AppChannelTsx1 {
      constructor(arg0) {
        tmp = true === arg0;
        if (tmp) {
          tmp2 = closure_0;
          num = 0;
          tmp = 0 === closure_0;
        }
        if (tmp) {
          tmp3 = closure_1;
          tmp4 = closure_2;
          tmp5 = closure_1(closure_2);
        }
        return;
      }
    }
    const items1 = [tmp3, tmp4, tmp5];
    AppChannelTsx1.__closure = items1;
    AppChannelTsx1.__workletHash = 6542212000255;
    AppChannelTsx1.__initData = tmp2;
    const result = sharedValue.set(
      spring_spring.withSpring(num, springPresets.springStandard, "respect-motion-settings", AppChannelTsx1),
    );
  }, items1);
  noop.useRef(null);
  const items2 = [channel.id, tmp16, channel.type === constants4.GUILD_APP];
  const effect1 = obj3.useEffect(() => {
    if (closure_1) {
      if (closure_2) {
        if (ref2.current !== channel.id) {
          tmp2.current = channel.id;
          const obj2 = { type: "TRY_ACK", location: null, channelId: null };
          const obj3 = {
            section: constants3.CHANNEL,
            object: constants2.ACK_CHANNEL_SELECT_SAME_CHANNEL_DISPATCH,
            objectType: constants.ACK_AUTOMATIC,
          };
          obj2.location = obj3;
          obj2.channelId = channel.id;
          DispatcherDefault.dispatch(obj2);
        }
      }
    }
    ref2.current = null;
  }, items2);
  const items3 = [,];
  ({ guild_id: arr4[0], id: arr4[1] } = channel);
  callback1 = obj3.useCallback(() => {
    let guild_id = null;
    if (channel.guild_id !== experimental_accessibilityOrder) {
      guild_id = channel.guild_id;
    }
    const messages = MessageManagerDefault.fetchMessages({ guildId: guild_id, channelId: channel.id });
    const obj2 = { guildId: guild_id, channelId: channel.id };
  }, items3);
  const items4 = [first, callback1];
  const items5 = [channel.id, callback1];
  const callback2 = obj3.useCallback(() => {
    if (!ref.current) {
      ChatInputUtils.dismissKeyboard();
    }
    if (!first) {
      closure_4(true);
      callback1();
    }
  }, items4);
  const items6 = [channel.id, first, callback1];
  const callback3 = obj3.useCallback(() => {
    ChatInputUtils.dismissKeyboard();
    callback1();
    colors(channel.id);
  }, items5);
  callback4 = obj3.useCallback((arg0) => {
    if (arg0) {
      if (!first) {
        closure_4(true);
        callback1();
      }
      colors(channel.id);
    } else {
      ChatInputUtils.dismissKeyboard();
      state(channel.id);
    }
  }, items6);
  const items7 = [tmp16, callback4];
  const callback5 = obj3.useCallback(() => {
    let flag = closure_2;
    if (flag) {
      callback4(false);
      flag = true;
    }
    return flag;
  }, items7);
  const tmp6Result9 = channel(1662);
  channel(7057).useNavigatorBackPressHandler(callback5);
  const tmp6Result10 = channel(7057);
  if (!edgeSwipeOnlyActive) {
    edgeSwipeOnlyActive = tmp16;
  }
  useEdgeOnlySwipeExitDefault(edgeSwipeOnlyActive);
  const obj4 = {
    channel,
    frameId,
    iframeId,
    safeAreaTop: null,
    safeAreaBottom: null,
    onMinimize: null,
    onOpenChat: null,
    chatButtonRef: null,
    isNavigationScreen: null,
    viewTargets: null,
    activeViewKey: null,
    onSelectView: null,
    onReorderViews: null,
  };
  let num4 = 0;
  const tmp3Result = useEdgeOnlySwipeExitDefault;
  if (!flag2) {
    num4 = top;
  }
  obj4.safeAreaTop = num4;
  let num5 = 0;
  if (bound <= 0) {
    num5 = bottom;
  }
  obj4.safeAreaBottom = num5;
  obj4.onMinimize = minimizeAppChannel;
  let tmp49;
  if (channel.type === constants4.GUILD_APP) {
    tmp49 = callback3;
  }
  obj4.onOpenChat = tmp49;
  let tmp50;
  if (channel.type === constants4.GUILD_APP) {
    tmp50 = ref1;
  }
  obj4.chatButtonRef = tmp50;
  obj4.isNavigationScreen = isNavigationScreen;
  obj4.viewTargets = viewTargets;
  obj4.activeViewKey = activeViewKey;
  obj4.onSelectView = onSelectView;
  obj4.onReorderViews = onReorderViews;
  const tmp47Result = closure_23(ConjureAppChannelBottomBarDefault, obj4);
  const items8 = [tmp8Result.container, ,];
  let bottomBarContainer = !zoomEnabled;
  if (!zoomEnabled) {
    bottomBarContainer = tmp8Result.bottomBarContainer;
  }
  items8[1] = bottomBarContainer;
  let tmp54 = null;
  if (channel.type !== constants4.GUILD_APP) {
    const obj5 = { paddingBottom: bound };
    tmp54 = obj5;
  }
  const obj6 = { style: items8, children: null };
  items8[2] = tmp54;
  let tmp47Result7 = null;
  if (zoomEnabled) {
    const obj7 = { pointerEvents: "none", style: null };
    const items9 = [tmp8Result.backdrop, backdropStyle];
    obj7.style = items9;
    tmp47Result7 = closure_23(tmp3(1662).View, obj7);
  }
  const items10 = [tmp47Result7, , , ,];
  let tmp47Result8 = null;
  if (null != statusBarTheme) {
    let str = "light-content";
    if ("light" === statusBarTheme) {
      str = "dark-content";
    }
    const obj8 = { barStyle: str };
    tmp47Result8 = closure_23(tmp3(10137), obj8);
    const tmp3Result6 = tmp3(10137);
  }
  items10[1] = tmp47Result8;
  const items11 = [tmp8Result.appStage];
  let tmp58 = null;
  if (channel.type === constants4.GUILD_APP) {
    const obj9 = { paddingBottom: tmp33 };
    tmp58 = obj9;
  }
  const obj10 = { style: items11, accessibilityElementsHidden: null, importantForAccessibility: null, children: null };
  items11[1] = tmp58;
  let tmp59 = tmp14;
  if (channel.type === constants4.GUILD_APP) {
    tmp59 = tmp16;
  }
  obj10.accessibilityElementsHidden = tmp59;
  let str3 = "auto";
  if (channel.type === constants4.GUILD_APP) {
    str3 = "auto";
    if (tmp16) {
      str3 = "no-hide-descendants";
    }
  }
  obj10.importantForAccessibility = str3;
  let tmp60;
  if (zoomEnabled) {
    tmp60 = onCardLayout;
  }
  const obj11 = { onLayout: tmp60, style: null, children: null };
  const items12 = [tmp8Result.fullBleedCardShadow];
  let tmp61 = zoomEnabled;
  if (zoomEnabled) {
    tmp61 = cardStyle;
  }
  items12[1] = tmp61;
  obj11.style = items12;
  const items13 = [tmp8Result.fullBleedViewport];
  let tmp62 = zoomEnabled;
  if (zoomEnabled) {
    tmp62 = viewportStyle;
  }
  const obj12 = { style: items13, children: null };
  items13[1] = tmp62;
  let tmp47Result9 = null;
  if (flag2) {
    const obj13 = { style: tmp8Result.topSpacer };
    tmp47Result9 = closure_23(tmp53, obj13);
  }
  const items14 = [tmp47Result9, channel.children];
  obj12.children = items14;
  obj11.children = closure_25(_modDef1662.View, obj12);
  obj10.children = closure_23(_modDef1662.View, obj11);
  items10[2] = closure_23(bound, obj10);
  let tmp47Result11 = tmp47Result;
  if (channel.type === constants4.GUILD_APP) {
    const items15 = [tmp8Result.chatSheetWrap];
    let tmp65 = zoomEnabled;
    if (zoomEnabled) {
      tmp65 = bottomBarStyle;
    }
    const obj14 = { pointerEvents: "box-none", style: null, children: null };
    items15[1] = tmp65;
    obj14.style = items15;
    const obj15 = {
      progress: sharedValue,
      open: tmp16,
      top: top + PX_16,
      initialBarHeight: bottomBarDefaultHeight,
      restingBottomOffset: bound,
      themeGradient: tmp10,
      returnFocusRef: ref1,
      onOpenChange: callback4,
      onDragStart: callback2,
      onCloseSettled,
      onRestingHeightChange: tmp34,
      bar: tmp47Result,
      children: null,
    };
    let tmp47Result10 = null;
    if (first) {
      const obj16 = {
        guildId: null,
        channelId: null,
        isActive: null,
        chatInputRef: null,
        screenIndex: "channel-secondary-view-chat",
      };
      ({ guild_id: obj22.guildId, id: obj22.channelId } = channel);
      if (flag) {
        flag = tmp16;
      }
      obj16.isActive = flag;
      obj16.chatInputRef = ref;
      tmp47Result10 = closure_23(tmp3(12250), obj16);
      const tmp3Result8 = tmp3(12250);
    }
    obj15.children = tmp47Result10;
    obj14.children = closure_23(tmp3(20002), obj15);
    tmp47Result11 = closure_23(tmp3(1662).View, obj14);
    const tmp3Result7 = tmp3(20002);
  }
  items10[3] = tmp47Result11;
  let tmp47Result12 = null;
  if (flag3) {
    tmp47Result12 = null;
    if (!tmp16) {
      tmp47Result12 = null;
      if (null != onOpenChatFromToast) {
        const items16 = [tmp8Result.toastsLayer];
        if (zoomEnabled) {
          zoomEnabled = toastsStyle;
        }
        const obj17 = { pointerEvents: "box-none", style: null, children: null };
        items16[1] = zoomEnabled;
        obj17.style = items16;
        const obj18 = { channelId: channel.id, topInset: top, onOpenChat: onOpenChatFromToast };
        obj17.children = closure_23(tmp3(19998), obj18);
        tmp47Result12 = closure_23(tmp3(1662).View, obj17);
      }
    }
  }
  items10[4] = tmp47Result12;
  obj6.children = items10;
  return closure_25(bound, obj6);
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
    const tmp7Result = closure_23(ClosedAppChannel, obj2);
    let tmp7Result2 = tmp7Result;
    if (tmp3) {
      tmp7Result2 = tmp7Result;
      if (!tmp) {
        const obj3 = {
          channel,
          isActive: tmp2,
          minimizeAppChannel: null,
          isNavigationScreen: null,
          viewTargets: null,
          activeViewKey: null,
          onSelectView: null,
          onReorderViews: null,
          children: null,
        };
        ({
          minimizeAppChannel: obj4.minimizeAppChannel,
          isNavigationScreen: obj4.isNavigationScreen,
          viewTargets: obj4.viewTargets,
          activeViewKey: obj4.activeViewKey,
          onSelectView: obj4.onSelectView,
          onReorderViews: obj4.onReorderViews,
        } = headerVisible);
        obj3.children = tmp7Result;
        tmp7Result2 = closure_23(AppChannelBottomBarShell, obj3);
      }
    }
    return tmp7Result2;
  } else {
    const obj7 = {};
    let merged = Object.assign(headerVisible);
    obj7.surface = memo;
    return closure_23(OpenAppChannel, obj7);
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
  tmp5 = viewId(14466)({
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
const ConjureAppChannelHeaderOverlayStore = fn(14941);
({
  isFloatingHeaderOverlayMode: metroImportDefault,
  resolveHeaderOverlaySurface: closure_8,
  resolveHeaderOverlayTheme: closure_9,
  resolveNativeHeaderColor: closure_10,
  useConjureHeaderOverlay: closure_11,
} = ConjureAppChannelHeaderOverlayStore);
let closure_12 = fn(19992).useConjureFrameUpdateAvailable;
const AppChannelInlineChatStore = fn(9311);
({
  closeAppChannelInlineChat: map1,
  isAppChannelInlineChatOpen: closure_14,
  openAppChannelInlineChat: closure_15,
  useAppChannelInlineChatOwner: closure_16,
  useIsAppChannelInlineChatOpen: closure_17,
} = AppChannelInlineChatStore);
const Constants = fn(1071);
({
  AnalyticsObjectTypes: closure_18,
  AnalyticsObjects: closure_19,
  AnalyticsSections: closure_20,
  ChannelTypes: closure_21,
  ME: closure_22,
} = Constants);
const jsxProd = fn(21);
({ jsx: closure_23, Fragment: closure_24, jsxs: closure_25 } = jsxProd);
const PX_20 = nativeDefault.space.PX_20;
const PX_16 = nativeDefault.space.PX_16;
let createStyles = fn(5398);
let obj2 = { icon: null };
let size = { width: 64, height: 64, borderRadius: nativeDefault.radii.lg, overflow: "hidden" };
obj2.icon = size;
let closure_28 = createStyles.createStyles(obj2);
createStyles = fn(5398);
let closure_29 = createStyles.createStyles((paddingBottom, height, arg2) => {
  let BACKGROUND_BASE_LOWEST = arg2;
  const obj = {
    container: { flex: 1, paddingBottom },
    bottomBarContainer: { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST },
    appStage: { flex: 1, zIndex: 1 },
    backdrop: null,
    chatSheetWrap: null,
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
  const obj5 = {};
  const merged1 = Object.assign(hasOwnProperty.absoluteFillObject);
  obj5.zIndex = 2;
  obj.chatSheetWrap = obj5;
  const obj6 = {};
  const merged2 = Object.assign(hasOwnProperty.absoluteFillObject);
  obj6.zIndex = 10;
  obj.toastsLayer = obj6;
  const obj7 = { height, backgroundColor: null };
  if (arg2 == null) {
    BACKGROUND_BASE_LOWEST = nativeDefault.colors.BACKGROUND_BASE_LOWEST;
  }
  obj7.backgroundColor = BACKGROUND_BASE_LOWEST;
  obj.topSpacer = obj7;
  const obj2 = { flex: 1, paddingBottom };
  const obj3 = { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
  const merged3 = Object.assign(nativeDefault.shadows.SHADOW_HIGH);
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
  const obj8 = {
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
  const obj10 = {};
  const merged4 = Object.assign(InsetFrame.insetFrameStage);
  obj10.paddingTop = nativeDefault.space.PX_0;
  obj10.paddingBottom = PX_20;
  obj10.gap = nativeDefault.space.PX_8;
  obj.frameStage = obj10;
  const obj9 = {
    flex: 1,
    borderBottomLeftRadius: nativeDefault.radii.xl - 1,
    borderBottomRightRadius: nativeDefault.radii.xl - 1,
    overflow: "hidden",
  };
  obj.framedUpdateBar = { position: "relative", borderRadius: nativeDefault.radii.lg };
  return obj;
});
let closure_34 = {
  code: "(function AppChannelTsx1(finished){let[targetProgress,scheduleOnRN,handleCloseSettled]=this.__closure;if(finished===true&&targetProgress===0){scheduleOnRN(handleCloseSettled);}})",
};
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
  ({ minimizeAppChannel, isNavigationScreen } = channel);
  importDefault = undefined;
  dependencyMap = undefined;
  application_id = channel.application_id;
  if (application_id == null) {
    application_id = obj.useDMAppChannelApplicationId(channel);
  }
  importDefault = tmp3;
  let tmp6 = null;
  obj = channel(7908);
  if (channel.type === constants4.DM) {
    tmp6 = channel;
  }
  const tmp5Result = useConjureChannelProjectDefault(tmp6);
  dependencyMap = tmp5Result;
  ({ frameTargets, canReorder } = useConjureProjectInteractiveTargetsDefault(tmp5Result, {
    connect: channel.type === constants4.DM,
  }));
  channel(7908);
  if (channel.type === constants4.DM) {
    let id = channel.id;
  }
  let activeFrameTarget = null;
  if (channel.type === constants4.DM) {
    activeFrameTarget = tmp(15333).resolveActiveFrameTarget(frameTargets, null, tmp10);
    const tmpResult5 = tmp(15333);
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
  items = [channel.id, channel.type === constants4.DM];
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
  if (channel.type === constants4.DM) {
    if (null != tmp5Result) {
      if (canReorder) {
        const fn = () => ConjureSurfaceOrderSheet.openConjureSurfaceOrderSheet(closure_2);
      }
    }
  }
  let flag2 = isActive;
  if (isActive == null) {
    flag2 = true;
  }
  closure_16(channel.id, flag2, channel(5992).dismissKeyboard);
  useChannelAppFrameTeardownDefault(channel);
  const tmp8 = useConjureProjectInteractiveTargetsDefault(tmp5Result, { connect: channel.type === constants4.DM });
  const channelContentGate = channel(12251).useChannelContentGate(channel.guild_id, channel);
  if (null != channelContentGate) {
    let result = tmp(12251).renderChannelContentGate(channelContentGate);
    if (null != result) {
      let tmp37Result = result;
      if (useBottomNavBar) {
        tmp37Result = result;
        if (!flag) {
          const obj2 = {
            channel,
            isActive,
            minimizeAppChannel,
            isNavigationScreen,
            viewTargets: null,
            activeViewKey: null,
            onSelectView: null,
            onReorderViews: null,
            children: null,
          };
          let tmp39;
          if (tmp3) {
            tmp39 = frameTargets;
          }
          obj2.viewTargets = tmp39;
          obj2.activeViewKey = previewTargetKeyResult;
          let tmp40;
          if (tmp3) {
            tmp40 = callback;
          }
          obj2.onSelectView = tmp40;
          obj2.onReorderViews = fn;
          obj2.children = result;
          tmp37Result = closure_23(AppChannelBottomBarShell, obj2);
        }
      }
      let tmp35 = tmp37Result;
    } else {
      tmp35 = closure_23(closure_6, {});
    }
    return tmp35;
  } else {
    if (null == application_id) {
      const obj3 = { heading: null, description: null };
      const intl = tmp(1114).intl;
      obj3.heading = intl.string(tmp(1114).t.tU5fiM);
      const intl2 = tmp(1114).intl;
      obj3.description = intl2.string(tmp(1114).t.E94mJf);
      const tmp27 = closure_23(AppChannelMessage, obj3);
      let tmp25Result = tmp27;
      if (useBottomNavBar) {
        tmp25Result = tmp27;
        if (!flag) {
          const obj4 = {
            channel,
            isActive,
            minimizeAppChannel,
            isNavigationScreen,
            viewTargets: null,
            activeViewKey: null,
            onSelectView: null,
            onReorderViews: null,
            children: null,
          };
          let tmp30;
          if (tmp3) {
            tmp30 = frameTargets;
          }
          obj4.viewTargets = tmp30;
          obj4.activeViewKey = previewTargetKeyResult;
          let tmp31;
          if (tmp3) {
            tmp31 = callback;
          }
          obj4.onSelectView = tmp31;
          obj4.onReorderViews = fn;
          obj4.children = tmp27;
          tmp25Result = closure_23(AppChannelBottomBarShell, obj4);
        }
      }
      let tmp20Result = tmp25Result;
    } else {
      const obj5 = {
        applicationId: application_id,
        channel,
        headerVisible: flag,
        isActive,
        useBottomNavBar,
        minimizeAppChannel,
        isNavigationScreen,
        screenIndex: channel.screenIndex,
        viewId: id1,
        viewTargets: null,
        activeViewKey: null,
        onSelectView: null,
        onReorderViews: null,
      };
      let tmp22;
      if (tmp3) {
        tmp22 = frameTargets;
      }
      obj5.viewTargets = tmp22;
      obj5.activeViewKey = previewTargetKeyResult;
      let tmp23;
      if (tmp3) {
        tmp23 = callback;
      }
      obj5.onSelectView = tmp23;
      obj5.onReorderViews = fn;
      tmp20Result = closure_23(AppChannel, obj5);
    }
    return tmp20Result;
  }
  const tmpResult7 = channel(12251);
}
