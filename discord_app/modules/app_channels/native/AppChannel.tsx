// discord_app/modules/app_channels/native/AppChannel.tsx
import DispatcherDefault from "../../../Dispatcher.tsx";
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import AvatarUtilsDefault from "../../../utils/AvatarUtils.tsx";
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
  return experimental_accessibilityOrder(FrameSurfaceState.FrameSurfaceExplanation, obj);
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
  return experimental_accessibilityOrder(FrameSurfaceState.FrameSurfaceExplanation, obj3);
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
  const tmp8Result = closure_10(id1);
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
      tmp19 = iframeId(tmp8Result.backgroundColor, tmp8Result.tone);
    }
  }
  const tmp22 = closure_9(tmp19);
  let tmp23 = null;
  if (flag) {
    tmp23 = null;
    if (flag2) {
      if (tmp18) {
        let tmp27 = null;
        if (null != tmp22) {
          let tmp29 = id(tmp22, "auto");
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
  const tmp31Result = closure_28(bound1, num3, tmp22);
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
  tmp11Result = id2(mode);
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
    const tmp62 = closure_22(tmp(tmp2[27]), obj4);
    if (!tmp46Result) {
      if (flag2) {
        const obj5 = { children: null };
        const items4 = [tmp62, null];
        obj5.children = items4;
        let tmp65Result = closure_24(closure_23, obj5);
      } else if (tmp14) {
        const obj6 = { style: tmp31Result.frameStage, children: null };
        const items5 = [null];
        const obj7 = { children: tmp62 };
        items5[1] = closure_22(tmp4(tmp2[10]).InsetFrameCard, obj7);
        obj6.children = items5;
        tmp65Result = closure_24(closure_5, obj6);
      } else {
        const obj8 = { children: null };
        const items6 = [tmp62, null];
        obj8.children = items6;
        tmp65Result = closure_24(closure_23, obj8);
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
      closure_22(tmp4(tmp2[29]).ConjureFrameUpdateBarContent, obj10);
    }
    const tmpResult5 = tmp(tmp2[27]);
  } else {
    if (tmp4(tmp2[19]).FrameLifecycleState.RenderingElsewhere === state) {
      const obj11 = { description: null };
      const intl3 = tmp4(tmp2[14]).intl;
      obj11.description = intl3.string(tmp4(tmp2[14]).t["2KIDX+"]);
      let tmp50 = closure_22(AppChannelMessage, obj11);
    } else if (tmp4(tmp2[19]).FrameLifecycleState.NoApplication === state) {
      const obj12 = { description: null };
      const intl2 = tmp4(tmp2[14]).intl;
      obj12.description = intl2.string(tmp4(tmp2[14]).t.izggZO);
      tmp50 = closure_22(AppChannelMessage, obj12);
    } else if (tmp4(tmp2[19]).FrameLifecycleState.DoesNotSupportSurface === state) {
      const obj13 = { description: null };
      const intl = tmp4(tmp2[14]).intl;
      obj13.description = intl.string(tmp4(tmp2[14]).t["iUWcU/"]);
      tmp50 = closure_22(AppChannelMessage, obj13);
    } else if (tmp4(tmp2[19]).FrameLifecycleState.Error === state) {
      tmp50 = closure_22(AppChannelError, {});
    } else if (tmp4(tmp2[19]).FrameLifecycleState.AwaitingLaunch === state) {
      tmp50 = closure_22(tmp4(tmp2[12]).FrameSurfaceLoading, {});
    }
    if (flag2) {
      const obj14 = {
        channel,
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
      let tmp72Result = closure_22(AppChannelBottomBarShell, obj14);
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
          tmp75Result = closure_22(tmp(tmp2[31]), obj16);
          const tmpResult6 = tmp(tmp2[31]);
        }
        items7[1] = tmp75Result;
        obj15.children = items7;
        tmp72Result = closure_24(closure_5, obj15);
      }
    }
    return tmp72Result;
  }
  tmp46Result = closure_11(id3);
}
function ClosedAppChannel(arg0) {
  ({ applicationId, onLaunch } = arg0);
  const tmp = closure_27();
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
    let tmp4Result = experimental_accessibilityOrder(tmp11, obj2);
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
      obj7.children = experimental_accessibilityOrder(ConjureAppIconTileDefault, {
        applicationId: null,
        name: null,
        size: 64,
      });
      tmp4Result = experimental_accessibilityOrder(View, obj7);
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
  obj14.action = experimental_accessibilityOrder(components_Button_Button.Button, obj15);
  return experimental_accessibilityOrder(FrameSurfaceState.FrameSurfaceExplanation, obj14);
}
function AppChannelBottomBarShell(channel) {
  channel = channel.channel;
  let flag = channel.isActive;
  ({ frameId, iframeId } = channel);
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
  let obj = channel(12169);
  const connectedConjureAppsDockHeight = obj.useConnectedConjureAppsDockHeight(
    channel(12159).useChannelDockHeight(),
    bottom,
    channel.id,
  );
  let num = 0;
  if (flag2) {
    num = top;
  }
  const tmp8Result = closure_28(0, num, topSpacerBg);
  let tmp10 = null;
  if (useIsUsingClientThemeDefault()) {
    tmp10 = closure_22(tmp3(19664), {});
  }
  ref = noop.useRef(null);
  const ref1 = noop.useRef(null);
  importDefault = tmp14;
  const tmp15 = closure_16(channel.id);
  dependencyMap = tmp15;
  const tmp17 = first(
    noop.useState(() => closure_2),
    2,
  );
  first = tmp17[0];
  noop = tmp19;
  let obj2 = channel(12159);
  const tmp16 = first;
  if (tmp20[0] !== channel.id) {
    tmp21(channel.id);
    tmp19(tmp15);
  } else {
    let tmp22 = tmp15;
    if (tmp15) {
      tmp22 = !first;
    }
    if (tmp22) {
      tmp19(true);
    }
  }
  ref = obj3.useRef(tmp15);
  items = [tmp15];
  const layoutEffect = obj3.useLayoutEffect(() => {
    closure_5.current = current;
  }, items);
  if (!tmp15) {
    const _Math = Math;
    bound = Math.max(tmp5, connectedConjureAppsDockHeight);
  } else {
    bound = connectedConjureAppsDockHeight;
  }
  tmp20 = first(noop.useState(channel.id), 2);
  const token = channel(5917).useToken(tmp3(575).modules.mobile.SHEET_HANDLE_MARGIN_TOP);
  const tmp6Result = channel(5917);
  closure_7 = token + channel(5917).useToken(tmp3(575).modules.mobile.SHEET_HANDLE_HEIGHT) + token;
  const tmp6Result5 = channel(5917);
  let num2 = 0;
  if (bound <= 0) {
    num2 = bottom;
  }
  bottomBarDefaultHeight = channel(19983).getBottomBarDefaultHeight(num2);
  const tmp6Result6 = channel(19983);
  [tmp32, tmp33] = tmp16(
    noop.useState(() => closure_7 + bottomBarDefaultHeight + bound),
    2,
  );
  const tmp16Result = tmp16(
    noop.useState(() => closure_7 + bottomBarDefaultHeight + bound),
    2,
  );
  let num3 = 0;
  if (tmp15) {
    num3 = 1;
  }
  sharedValue = channel(1662).useSharedValue(num3);
  onCloseSettled = obj3.useCallback(() => {
    if (!ref.current) {
      closure_4(false);
    }
  }, []);
  let items1 = [tmp15, onCloseSettled, sharedValue];
  const effect = obj3.useEffect(() => {
    let num = 0;
    if (closure_2) {
      num = 1;
    }
    items = [closure_33, num, _mod1715.scheduleOnRN, callback];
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
  const items2 = [channel.id, tmp15, channel.type === constants4.GUILD_APP];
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
    if (channel.guild_id !== nativeID2) {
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
    gesture(channel.id);
  }, items5);
  callback4 = obj3.useCallback((arg0) => {
    if (arg0) {
      if (!first) {
        closure_4(true);
        callback1();
      }
      gesture(channel.id);
    } else {
      ChatInputUtils.dismissKeyboard();
      application_id(channel.id);
    }
  }, items6);
  const items7 = [tmp15, callback4];
  const callback5 = obj3.useCallback(() => {
    let flag = closure_2;
    if (flag) {
      callback4(false);
      flag = true;
    }
    return flag;
  }, items7);
  const tmp6Result7 = channel(1662);
  channel(7057).useNavigatorBackPressHandler(callback5);
  const tmp6Result8 = channel(7057);
  if (!edgeSwipeOnlyActive) {
    edgeSwipeOnlyActive = tmp15;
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
  let tmp48;
  if (channel.type === constants4.GUILD_APP) {
    tmp48 = callback3;
  }
  obj4.onOpenChat = tmp48;
  let tmp49;
  if (channel.type === constants4.GUILD_APP) {
    tmp49 = ref1;
  }
  obj4.chatButtonRef = tmp49;
  obj4.isNavigationScreen = isNavigationScreen;
  obj4.viewTargets = viewTargets;
  obj4.activeViewKey = activeViewKey;
  obj4.onSelectView = onSelectView;
  obj4.onReorderViews = onReorderViews;
  const tmp46Result = closure_22(ConjureAppChannelBottomBarDefault, obj4);
  const items8 = [tmp8Result.bottomBarContainer];
  let tmp53 = null;
  if (channel.type !== constants4.GUILD_APP) {
    const obj5 = { paddingBottom: bound };
    tmp53 = obj5;
  }
  const obj6 = { style: items8, children: null };
  items8[1] = tmp53;
  let tmp46Result6 = null;
  if (null != statusBarTheme) {
    let str = "light-content";
    if ("light" === statusBarTheme) {
      str = "dark-content";
    }
    const obj7 = { barStyle: str };
    tmp46Result6 = closure_22(tmp3(10135), obj7);
    const tmp3Result6 = tmp3(10135);
  }
  const items9 = [tmp46Result6, , ,];
  const items10 = [tmp8Result.appStage];
  let tmp56 = null;
  if (channel.type === constants4.GUILD_APP) {
    const obj8 = { paddingBottom: tmp32 };
    tmp56 = obj8;
  }
  const obj9 = { style: items10, accessibilityElementsHidden: null, importantForAccessibility: null, children: null };
  items10[1] = tmp56;
  let tmp57 = tmp14;
  if (channel.type === constants4.GUILD_APP) {
    tmp57 = tmp15;
  }
  obj9.accessibilityElementsHidden = tmp57;
  let str3 = "auto";
  if (channel.type === constants4.GUILD_APP) {
    str3 = "auto";
    if (tmp15) {
      str3 = "no-hide-descendants";
    }
  }
  obj9.importantForAccessibility = str3;
  const obj10 = { style: tmp8Result.fullBleedCardShadow, children: null };
  const obj11 = { style: tmp8Result.fullBleedViewport, children: null };
  let tmp46Result7 = null;
  if (flag2) {
    const obj12 = { style: tmp8Result.topSpacer };
    tmp46Result7 = closure_22(tmp52, obj12);
  }
  const items11 = [tmp46Result7, channel.children];
  obj11.children = items11;
  obj10.children = closure_24(ref, obj11);
  obj9.children = closure_22(ref, obj10);
  items9[1] = closure_22(ref, obj9);
  let tmp46Result9 = tmp46Result;
  if (channel.type === constants4.GUILD_APP) {
    const obj13 = {
      progress: sharedValue,
      open: tmp15,
      top: top + PX_16,
      initialBarHeight: bottomBarDefaultHeight,
      restingBottomOffset: bound,
      themeGradient: tmp10,
      returnFocusRef: ref1,
      onOpenChange: callback4,
      onDragStart: callback2,
      onCloseSettled,
      onRestingHeightChange: tmp33,
      bar: tmp46Result,
      children: null,
    };
    let tmp46Result8 = null;
    if (first) {
      const obj14 = {
        guildId: null,
        channelId: null,
        isActive: null,
        chatInputRef: null,
        screenIndex: "channel-secondary-view-chat",
      };
      ({ guild_id: obj19.guildId, id: obj19.channelId } = channel);
      if (flag) {
        flag = tmp15;
      }
      obj14.isActive = flag;
      obj14.chatInputRef = ref;
      tmp46Result8 = closure_22(tmp3(12124), obj14);
      const tmp3Result8 = tmp3(12124);
    }
    obj13.children = tmp46Result8;
    tmp46Result9 = closure_22(tmp3(19984), obj13);
    const tmp3Result7 = tmp3(19984);
  }
  items9[2] = tmp46Result9;
  let tmp46Result10 = null;
  if (flag3) {
    tmp46Result10 = null;
    if (!tmp15) {
      tmp46Result10 = null;
      if (null != onOpenChatFromToast) {
        const obj15 = { channelId: channel.id, topInset: top, onOpenChat: onOpenChatFromToast };
        tmp46Result10 = closure_22(tmp3(19980), obj15);
      }
    }
  }
  items9[3] = tmp46Result10;
  obj6.children = items9;
  return closure_24(ref, obj6);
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
    const tmp7Result = closure_22(ClosedAppChannel, obj2);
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
        tmp7Result2 = closure_22(AppChannelBottomBarShell, obj3);
      }
    }
    return tmp7Result2;
  } else {
    const obj7 = {};
    let merged = Object.assign(headerVisible);
    obj7.surface = memo;
    return closure_22(OpenAppChannel, obj7);
  }
  let obj = {
    applicationId,
    surface: memo,
    shouldStartClosed() {
      let tmp2 = state(channel.id);
      if (!tmp2) {
        tmp2 = -1 !== openChannelSecondaryViewChat.getChannelSecondaryViewChatIndex(channel.id);
      }
      return tmp2;
    },
    isActive: undefined === isActive || isActive,
  };
  tmp = undefined === headerVisible || headerVisible;
  tmp3 = undefined !== useBottomNavBar && useBottomNavBar;
  tmp5 = viewId(14370)({
    applicationId,
    surface: memo,
    shouldStartClosed() {
      let tmp2 = state(channel.id);
      if (!tmp2) {
        tmp2 = -1 !== openChannelSecondaryViewChat.getChannelSecondaryViewChatIndex(channel.id);
      }
      return tmp2;
    },
    isActive: undefined === isActive || isActive,
  });
}
const View = fn(17).View;
const ConjureAppChannelHeaderOverlayStore = fn(14847);
({
  isFloatingHeaderOverlayMode: closure_6,
  resolveHeaderOverlaySurface: metroImportDefault,
  resolveHeaderOverlayTheme: closure_8,
  resolveNativeHeaderColor: closure_9,
  useConjureHeaderOverlay: closure_10,
} = ConjureAppChannelHeaderOverlayStore);
let closure_11 = fn(19974).useConjureFrameUpdateAvailable;
const AppChannelInlineChatStore = fn(9309);
({
  closeAppChannelInlineChat: closure_12,
  isAppChannelInlineChatOpen: map1,
  openAppChannelInlineChat: closure_14,
  useAppChannelInlineChatOwner: closure_15,
  useIsAppChannelInlineChatOpen: closure_16,
} = AppChannelInlineChatStore);
const Constants = fn(1071);
({
  AnalyticsObjectTypes: closure_17,
  AnalyticsObjects: closure_18,
  AnalyticsSections: closure_19,
  ChannelTypes: closure_20,
  ME: closure_21,
} = Constants);
const jsxProd = fn(21);
({ jsx: closure_22, Fragment: closure_23, jsxs: closure_24 } = jsxProd);
const PX_20 = nativeDefault.space.PX_20;
const PX_16 = nativeDefault.space.PX_16;
let createStyles = fn(5398);
let obj2 = { icon: null };
let size = { width: 64, height: 64, borderRadius: nativeDefault.radii.lg, overflow: "hidden" };
obj2.icon = size;
let closure_27 = createStyles.createStyles(obj2);
createStyles = fn(5398);
let closure_28 = createStyles.createStyles((paddingBottom, height, arg2) => {
  let BACKGROUND_BASE_LOWEST = arg2;
  const obj = {
    container: { flex: 1, paddingBottom },
    bottomBarContainer: { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST },
    appStage: { flex: 1, zIndex: 1 },
    topSpacer: null,
    fullBleedCardShadow: null,
    fullBleedViewport: null,
    frameStage: null,
    framedUpdateBar: null,
  };
  const obj4 = { height, backgroundColor: null };
  if (arg2 == null) {
    BACKGROUND_BASE_LOWEST = nativeDefault.colors.BACKGROUND_BASE_LOWEST;
  }
  obj4.backgroundColor = BACKGROUND_BASE_LOWEST;
  obj.topSpacer = obj4;
  const obj2 = { flex: 1, paddingBottom };
  const obj3 = { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
  const merged = Object.assign(nativeDefault.shadows.SHADOW_HIGH);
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
  const obj5 = {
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
  const obj7 = {};
  const merged1 = Object.assign(InsetFrame.insetFrameStage);
  obj7.paddingTop = nativeDefault.space.PX_0;
  obj7.paddingBottom = PX_20;
  obj7.gap = nativeDefault.space.PX_8;
  obj.frameStage = obj7;
  const obj6 = {
    flex: 1,
    borderBottomLeftRadius: nativeDefault.radii.xl - 1,
    borderBottomRightRadius: nativeDefault.radii.xl - 1,
    overflow: "hidden",
  };
  obj.framedUpdateBar = { position: "relative", borderRadius: nativeDefault.radii.lg };
  return obj;
});
let closure_33 = {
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
    activeFrameTarget = tmp(15293).resolveActiveFrameTarget(frameTargets, null, tmp10);
    const tmpResult5 = tmp(15293);
  }
  let previewTargetKeyResult = null;
  if (null != activeFrameTarget) {
    previewTargetKeyResult = tmp(8011).previewTargetKey(activeFrameTarget);
    const tmpResult6 = tmp(8011);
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
  closure_15(channel.id, flag2, channel(5992).dismissKeyboard);
  useChannelAppFrameTeardownDefault(channel);
  const tmp8 = useConjureProjectInteractiveTargetsDefault(tmp5Result, { connect: channel.type === constants4.DM });
  const channelContentGate = channel(12125).useChannelContentGate(channel.guild_id, channel);
  if (null != channelContentGate) {
    let result = tmp(12125).renderChannelContentGate(channelContentGate);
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
          tmp37Result = closure_22(AppChannelBottomBarShell, obj2);
        }
      }
      let tmp35 = tmp37Result;
    } else {
      tmp35 = closure_22(View, {});
    }
    return tmp35;
  } else {
    if (null == application_id) {
      const obj3 = { heading: null, description: null };
      const intl = tmp(1114).intl;
      obj3.heading = intl.string(tmp(1114).t.tU5fiM);
      const intl2 = tmp(1114).intl;
      obj3.description = intl2.string(tmp(1114).t.E94mJf);
      const tmp27 = closure_22(AppChannelMessage, obj3);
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
          tmp25Result = closure_22(AppChannelBottomBarShell, obj4);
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
      tmp20Result = closure_22(AppChannel, obj5);
    }
    return tmp20Result;
  }
  const tmpResult7 = channel(12125);
}
