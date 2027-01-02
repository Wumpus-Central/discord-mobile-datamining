// discord_app/modules/main_tabs_v2/native/panels/MainTabsNavigatorPanel.tsx
import LoggerDefault from "../../../debug/Logger.tsx";
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import ComponentDispatchUtils from "../../../../utils/ComponentDispatchUtils.tsx";
import RootNavigationRef from "../../RootNavigationRef.native.tsx";
import useChatLayoutDefault from "../../../chat/native/useChatLayout.tsx";
import transitionToChannel from "../../../routing/transitionToChannel.tsx";
import ChatInputUtils from "../../../../utils/native/ChatInputUtils.tsx";
import conjureDMAppChannel from "../../../conjure/app_channel/conjureDMAppChannel.tsx";
import ChannelActionCreatorsDefault from "../../../../actions/ChannelActionCreators.tsx";
import AppChannelTransition from "../../../app_channels/native/AppChannelTransition.tsx";
import useFoldSeamDefault from "../../../screen/native/useFoldSeam.tsx";
import useChatWidthDefault from "../../../chat/native/useChatWidth.tsx";
import useChannelScreensFromNavigation from "useChannelScreensFromNavigation.tsx";
import PanelsNavigationUtils from "PanelsNavigationUtils.tsx";
import useMainTabsPanelsGestureDefault from "useMainTabsPanelsGesture.tsx";
import ChannelScreenAnimatedFrameDefault from "ChannelScreenAnimatedFrame.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;
const useChannelScreensFromNavigationDefault = useChannelScreensFromNavigation;

require = fn;
get_ActivityIndicator = fn(17);
({ View: hasOwnProperty, StyleSheet: closure_6, Pressable: metroImportDefault } = get_ActivityIndicator);
const Constants = fn(1071);
({ ComponentActions: closure_8, ME: closure_9 } = Constants);
const isStaticChannelRoute = fn(5256).isStaticChannelRoute;
const jsxProd = fn(21);
({ jsx: closure_11, jsxs: closure_12 } = jsxProd);
let closure_13 = new LoggerDefault("MainTabsNavigatorPanel");
const createStyles = fn(5398);
let obj = { container: { flex: 1 }, containerBackground: null, tabsContainer: null };
const tmp5 = new LoggerDefault("MainTabsNavigatorPanel");
obj.containerBackground = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
obj.tabsContainer = { flex: 1 };
let closure_14 = createStyles.createStyles(obj);
let closure_15 = {
  code: "(function MainTabsNavigatorPanelTsx1(){let[translateX,highestFullyRenderedScreenIndex,usePipZoomTransition,maxWidth,interpolate,workletClamp]=this.__closure;const currentTranslateX=translateX.get();const visible=currentTranslateX>0&&highestFullyRenderedScreenIndex.get()<1;if(!usePipZoomTransition){return{opacity:visible?1:0,transform:[{scale:1}]};}const progress=maxWidth>0?Math.max(0,Math.min(1,1-currentTranslateX/maxWidth)):1;return{opacity:visible?1:0,transform:[{scale:interpolate(progress,[0,1],[1,0.94],workletClamp)}]};})",
};
let obj3 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
const size = fn(2);
let result = size.fileFinishedImporting("modules/main_tabs_v2/native/panels/MainTabsNavigatorPanel.tsx");

export default noop.memo(function MainTabsNavigatorPanel(showHeaderGradient) {
  let flag = showHeaderGradient.showHeaderGradient;
  if (flag === undefined) {
    flag = true;
  }
  _require = undefined;
  _slicedToArray = undefined;
  noop = undefined;
  c5 = undefined;
  closure_6 = undefined;
  c7 = undefined;
  let first2;
  let handleExit;
  c12 = undefined;
  let logger;
  closure_14 = undefined;
  let panelGestureContext;
  let translateX;
  let movePanel;
  let maxWidth;
  let isDraggingRef;
  let obj5;
  let callback4;
  let tmp = closure_14();
  const navigation = require("Link").useNavigation();
  _require = navigation;
  let obj = require("Link");
  ({ isChatBesideChannelList, isChatLockedOpen } = useChatLayoutDefault());
  importDefault = isChatLockedOpen;
  let tmp6 = useChatLayoutDefault();
  const drawerWidth = require("useDrawerWidth").useDrawerWidth();
  dependencyMap = drawerWidth;
  let obj2 = require("useDrawerWidth");
  const tmp9 = useFoldSeamDefault();
  let seam;
  if (tmp9 != null) {
    seam = tmp9.seam;
  }
  if (seam == null) {
    seam = null;
  }
  _slicedToArray = noop.useRef(isChatLockedOpen);
  noop = noop.useRef(false);
  items = [isChatLockedOpen];
  const layoutEffect = noop.useLayoutEffect(() => {
    if (_undefined2.current !== current) {
      tmp.current = current;
      let obj = require;
      let result = dependencyMap;
      if (current) {
        obj = obj(18858);
        result = obj.convertPortraitToLandscapeScreens();
      } else {
        obj(5992).dismissKeyboard();
        const objResult = obj(5992);
        const result1 = PanelsNavigationUtils.convertLandscapeToPortraitScreens();
      }
      c4.current = true;
    }
  }, items);
  const arr2 = useChannelScreensFromNavigationDefault(navigation);
  const first = arr2[0];
  let type;
  if (first != null) {
    type = first.type;
  }
  const tmp14 = type === require("useChannelScreensFromNavigation").ChannelScreenType.DEFAULT;
  [first1, closure_6] = noop.useState(tmp14);
  c5 = first1;
  const tmp8 = useChatWidthDefault();
  [tmp18, c7] = noop.useState(tmp14);
  noop.useRef(tmp14);
  let items1 = [first1];
  const layoutEffect1 = obj3.useLayoutEffect(() => {
    closure_8.current = current;
  }, items1);
  first2 = arr2[0];
  noop.useRef(first2);
  const items2 = [first2];
  const effect = obj3.useEffect(() => {
    closure_10.current = first2;
  }, items2);
  const items3 = [navigation];
  handleExit = obj3.useCallback(() => {
    let name1;
    closure_6(false);
    state = _undefined.getState();
    let index = state.index;
    let name;
    if (state.routes[index] != null) {
      name = tmp3.name;
    }
    let num = 0;
    let num2 = 0;
    if ("channel" === name) {
      do {
        let diff = index - 1;
        let tmp6 = state.routes[diff];
        name1 = undefined;
        if (tmp6 != null) {
          name1 = tmp6.name;
        }
        num = num + 1;
        index = diff;
        num2 = num;
      } while ("channel" === name1);
    }
    if (0 < num2) {
      _undefined.pop(num2);
    }
  }, items3);
  closure_129_0 = navigation;
  closure_129_2 = undefined;
  closure_129_3 = undefined;
  [first3, closure_129_2] = noop.useState(() =>
    useChannelScreensFromNavigation.isActiveTabsGuilds(_undefined.getState()),
  );
  closure_129_1 = first3;
  const tmp17 = _slicedToArray(noop.useState(tmp14), 2);
  [tmp26, closure_129_3] = noop.useState(() => c1);
  const items4 = [navigation];
  const effect1 = obj3.useEffect(() => {
    const rootNavigationRef = _undefined(drawerWidth[10]).getRootNavigationRef();
    current = undefined;
    if (rootNavigationRef != null) {
      current = rootNavigationRef.current;
    }
    function handleStateChange() {
      addListenerResult1(state(addListenerResult1[9]).isActiveTabsGuilds(state.getState()));
    }
    _undefined = _undefined.addListener("state", handleStateChange);
    let addListenerResult;
    if (current != null) {
      addListenerResult = current.addListener("state", handleStateChange);
    }
    c1 = addListenerResult;
    let addListenerResult1;
    if (current != null) {
      addListenerResult1 = current.addListener("ready", handleStateChange);
    }
    const obj = _undefined(drawerWidth[10]);
    const obj2 = _undefined;
    addListenerResult1(_undefined(drawerWidth[9]).isActiveTabsGuilds(obj2.getState()));
    return () => {
      state();
      if (addListenerResult != null) {
        addListenerResult();
      }
      if (addListenerResult1 != null) {
        addListenerResult1();
      }
    };
  }, items4);
  const items5 = [first3];
  const effect2 = obj3.useEffect(() => {
    _undefined2(c1);
  }, items5);
  require("MainTabsBackgroundChat");
  let tmp31 = isChatBesideChannelList;
  if (isChatBesideChannelList) {
    let tmp32 = isChatBesideChannelList;
    if (!isChatBesideChannelList) {
      tmp32 = tmp30;
    }
    tmp31 = tmp32;
  }
  c12 = tmp31;
  logger = obj3.useRef(false);
  const items6 = [navigation, handleExit, isChatLockedOpen];
  const callback1 = obj3.useCallback((arg0) => {
    current = ref.current;
    closure_6(arg0);
    _undefined4(arg0);
    closure_13.current = false;
    const current2 = ref2.current;
    if (arg0) {
      if (null != current2) {
        if ("channel" !== _undefined.getState().routes[_undefined.getState(_undefined).index].name) {
          const rootNavigationRef = RootNavigationRef.getRootNavigationRef();
          let name;
          if (rootNavigationRef != null) {
            state = rootNavigationRef.getState();
            if (state != null) {
              let index;
              if (rootNavigationRef != null) {
                const state1 = rootNavigationRef.getState();
                if (state1 != null) {
                  index = state1.index;
                }
              }
              if (state.routes[index] != null) {
                name = tmp17.name;
              }
            }
          }
          if ("modal" !== name) {
            tmp3.current = true;
            ({ guildId, channelId: channelId2 } = tmp4.current);
            if (null != guildId) {
              if (isStaticChannelRoute(channelId2)) {
                const result = transitionToChannel.transitionToStaticChannelRoute(guildId, channelId2);
              }
            }
            transitionToChannel.transitionToChannel(channelId2);
          }
        }
      }
    } else {
      if (current2 != null) {
        const channelId = current2.channelId;
      }
      if (current) {
        current = !c1;
      }
      if (current) {
        current = null != channelId;
      }
      if (current) {
        current = conjureDMAppChannel.isDMAppChannelOpenedFromPin(channelId);
      }
      if (current) {
        conjureDMAppChannel.closeDMAppChannel(channelId);
      }
      callback();
    }
  }, items6);
  const callback2 = obj3.useCallback((arg0) => {
    if (arg0) {
      _undefined4(true);
    }
  }, []);
  let tmp36 = null != first2;
  const callback3 = obj3.useCallback(() => {
    const ComponentDispatch = ComponentDispatchUtils.ComponentDispatch;
    ComponentDispatch.dispatch(constants.BOTTOM_CHANNEL_SCREEN_DRAG_START);
    ChatInputUtils.dismissKeyboard();
    let result = null != ref2.current;
    if (result) {
      result = !ref.current;
    }
    if (result) {
      result = AppChannelTransition.captureAppChannelPipOrigin(ref2.current.channelId);
      const tmpResult = AppChannelTransition;
    }
    if (result) {
      _undefined4(true);
    }
  }, []);
  if (tmp36) {
    tmp36 = first2.type !== tmp2(18857).ChannelScreenType.FALLBACK_RENDERED;
  }
  closure_14 = tmp36;
  const tmp25 = _slicedToArray(
    noop.useState(() => c1),
    2,
  );
  let channelId;
  if (first2 != null) {
    channelId = first2.channelId;
  }
  let showCreateThread;
  if (first2 != null) {
    showCreateThread = first2.showCreateThread;
  }
  const tmp39 =
    require("AppChannelTransition").useIsAppChannelPipZoom(channelId, showCreateThread) && !isChatBesideChannelList;
  let tmp41 = tmp31;
  const tmp2Result6 = require("AppChannelTransition");
  if (tmp31) {
    tmp41 = isChatLockedOpen;
  }
  let tmp42 = !tmp41;
  if (!tmp41) {
    tmp42 = tmp36;
  }
  let obj4 = {
    canDrag: tmp42,
    onVisibilityChange: callback1,
    onPreMovement: callback2,
    onDragStart: callback3,
    startShown: null,
    openWidth: null,
    foldSeam: null,
    openAnimationConfig: null,
    closeAnimationConfig: null,
  };
  const first4 = arr2[0];
  let type1;
  if (first4 != null) {
    type1 = first4.type;
  }
  obj4.startShown = type1 === require("useChannelScreensFromNavigation").ChannelScreenType.DEFAULT;
  let tmp45;
  if (tmp31) {
    tmp45 = drawerWidth;
  }
  obj4.openWidth = tmp45;
  obj4.foldSeam = seam;
  let prop;
  if (tmp39) {
    prop = tmp2(12340).APP_CHANNEL_ZOOM_OPEN_CONFIG;
  }
  obj4.openAnimationConfig = prop;
  let prop1;
  if (tmp39) {
    prop1 = tmp2(12340).APP_CHANNEL_ZOOM_CLOSE_CONFIG;
  }
  obj4.closeAnimationConfig = prop1;
  const tmp5ResultResult = useMainTabsPanelsGestureDefault(obj4);
  panelGestureContext = tmp5ResultResult.panelGestureContext;
  translateX = tmp5ResultResult.translateX;
  movePanel = tmp5ResultResult.movePanel;
  maxWidth = tmp5ResultResult.maxWidth;
  isDraggingRef = tmp5ResultResult.isDraggingRef;
  const items7 = [tmp31, drawerWidth];
  ({ gesture, isDragging } = tmp5ResultResult);
  const effect3 = obj3.useEffect(() => {
    logger.log("Chat Layout Changed", { isNavigatorPanelsBesideChannelList, drawerWidth });
  }, items7);
  const items8 = [panelGestureContext, tmp31];
  obj5 = { handleExit, maxWidth, movePanel, screens: arr2, firstScreen: first2 };
  const memo = obj3.useMemo(() => {
    const obj = {};
    const merged = Object.assign(panelGestureContext);
    obj.isInMainTabs = true;
    obj.isNavigatorPanelsBesideChannelList = isNavigatorPanelsBesideChannelList;
    return obj;
  }, items8);
  noop.useRef(obj5);
  const effect4 = obj3.useEffect(() => {
    closure_21.current = obj5;
  });
  let type2;
  if (first2 != null) {
    type2 = first2.type;
  }
  const items9 = [type2, translateX, isDraggingRef];
  const effect5 = obj3.useEffect(() => {
    if (!isDraggingRef.current) {
      current = ref3.current;
      ({ maxWidth, movePanel } = current);
      let type;
      ({ handleExit, screens } = current);
      if (first2 != null) {
        type = first2.type;
      }
      const tmp6 = type === useChannelScreensFromNavigation.ChannelScreenType.DEFAULT;
      if (screens.length >= 2) {
        let num4 = 0;
        if (!tmp6) {
          num4 = maxWidth;
        }
        const result = translateX.set(num4);
        closure_6(tmp6);
        _undefined4(tmp6);
      } else if (tmp6) {
        if (logger.current) {
          logger.current = false;
          if (translateX.get() === maxWidth) {
            handleExit();
          }
        } else {
          movePanel(true, false, 0, true);
        }
      } else if (movePanel(false, false, 0, false)) {
        ChatInputUtils.dismissKeyboard();
        const tmp4Result = ChatInputUtils;
      }
    }
  }, items9);
  let channelId1;
  if (first2 != null) {
    channelId1 = first2.channelId;
  }
  const items10 = [channelId1];
  const effect6 = obj3.useEffect(() => {
    const firstScreen = ref3.current.firstScreen;
    let type;
    if (firstScreen != null) {
      type = firstScreen.type;
    }
    if (type === useChannelScreensFromNavigation.ChannelScreenType.BACKGROUND_SAVED) {
      let guildId = firstScreen.guildId;
      if (guildId == null) {
        guildId = React6;
      }
      ChannelActionCreatorsDefault.preload(guildId, firstScreen.channelId);
    }
  }, items10);
  const items11 = [movePanel, tmp36];
  callback4 = obj3.useCallback(() => {
    if (closure_14) {
      movePanel(true, false, 0, false);
    }
  }, items11);
  const items12 = [callback4, first1, isChatLockedOpen, tmp31];
  if (tmp31) {
    if (isChatLockedOpen) {
      let tmp58 = arr2.length <= 1;
    }
    let tmp59 = first1;
    if (!first1) {
      let tmp60 = isChatBesideChannelList;
      if (isChatBesideChannelList) {
        tmp60 = isChatLockedOpen;
      }
      tmp59 = tmp60;
    }
    const items13 = [isChatLockedOpen, tmp31, maxWidth, translateX];
    const memo1 = obj3.useMemo(() => {
      let tmp = null;
      if (c12) {
        const obj = { translateX, maxWidth, isChatLockedOpen };
        tmp = closure_2_11(ChannelScreenAnimatedFrameDefault, obj);
      }
      return tmp;
    }, items13);
    let num3 = 0;
    if (translateX.get() > 0) {
      num3 = -1;
    }
    const sharedValue = tmp2(1662).useSharedValue(num3);
    const tmp2Result7 = tmp2(1662);
    const items14 = [
      panelGestureContext,
      translateX,
      sharedValue,
      tmp39,
      maxWidth,
      tmp2(1662).interpolate,
      tmp2(1662).Extrapolation.CLAMP,
    ];
    _require = undefined;
    importDefault = undefined;
    dependencyMap = undefined;
    _slicedToArray = undefined;
    noop = undefined;
    c5 = undefined;
    [tmp65, tmp66, tmp67, tmp68, tmp69, tmp70, tmp71] = items14;
    class MainTabsNavigatorPanelTsx1 {
      constructor() {
        value = closure_0.get();
        tmp2 = value > 0;
        if (tmp2) {
          tmp3 = closure_1;
          num = 1;
          tmp2 = closure_1.get() < 1;
        }
        if (closure_2) {
          num3 = 1;
          num4 = 1;
          if (closure_3 > 0) {
            tmp5 = globalThis;
            _Math = Math;
            _Math2 = Math;
            num4 = Math.max(0, Math.min(1, 1 - value / tmp4));
          }
          num5 = 0;
          if (tmp2) {
            num5 = 1;
          }
          obj1 = { opacity: null, transform: null };
          obj1.opacity = num5;
          obj4 = { scale: null };
          tmp6 = closure_4;
          tmp7 = closure_5;
          tmp8 = num4;
          obj4.scale = closure_4(num4, [0, 1], [1, 0.94], closure_5);
          items = [];
          items[0] = obj4;
          obj1.transform = items;
          return obj1;
        } else {
          num2 = 0;
          if (tmp2) {
            num2 = 1;
          }
          obj = { opacity: null, transform: null };
          obj.opacity = num2;
          items1 = [];
          items1[0] = { scale: 1 };
          obj.transform = items1;
          return obj;
        }
      }
    }
    const items15 = [tmp66, tmp67, tmp68, tmp69, tmp70, tmp71];
    MainTabsNavigatorPanelTsx1.__closure = items15;
    MainTabsNavigatorPanelTsx1.__workletHash = 8030760461288;
    MainTabsNavigatorPanelTsx1.__initData = tmp65;
    const animatedStyle = tmp2(1662).useAnimatedStyle(MainTabsNavigatorPanelTsx1);
    const tmp2Result8 = tmp2(1662);
    const tmp73 = tmp5(7053)("channel_list_scrim");
    const isCustomThemeActive = tmp2(9303).useIsCustomThemeActive();
    const obj6 = { value: memo, children: null };
    const tmp2Result9 = tmp2(9303);
    let tmp77Result = null;
    if (tmp2Result10.isJankScreenReportingEnabled()) {
      const obj7 = { translateX, maxWidth, channelId: null, showCreateThread: null };
      let channelId2;
      if (first2 != null) {
        channelId2 = first2.channelId;
      }
      obj7.channelId = channelId2;
      let flag2;
      if (first2 != null) {
        flag2 = first2.showCreateThread;
      }
      if (flag2 == null) {
        flag2 = false;
      }
      obj7.showCreateThread = flag2;
      tmp77Result = handleExit(tmp5(18865), obj7);
      const tmp5Result4 = tmp5(18865);
    }
    const items16 = [tmp77Result];
    const obj8 = { gesture, children: null };
    const items17 = [tmp.container];
    let containerBackground = !isCustomThemeActive;
    if (!isCustomThemeActive) {
      containerBackground = tmp.containerBackground;
    }
    const obj9 = { style: null, collapsable: false, children: null };
    items17[1] = containerBackground;
    obj9.style = items17;
    const obj10 = { enabled: isChatBesideChannelList, children: null };
    const obj11 = { style: null, accessibilityElementsHidden: null, importantForAccessibility: null, children: null };
    const items18 = [tmp.tabsContainer, animatedStyle];
    obj11.style = items18;
    obj11.accessibilityElementsHidden = !tmp58;
    obj11.importantForAccessibility = "no-hide-descendants";
    const items19 = [handleExit(tmp5(18873), {})];
    let tmp80Result;
    if (tmp73) {
      if (!tmp39) {
        const obj12 = { translateX, maxWidth };
        tmp80Result = tmp80(tmp2(19578).MainTabsContentScrim, obj12);
      }
    }
    items19[1] = tmp80Result;
    obj11.children = items19;
    const items20 = [c12(tmp5(1662).View, obj11), , , ,];
    let tmp80Result3 = null;
    if (flag) {
      tmp80Result3 = tmp80(tmp5(19579), {});
    }
    items20[1] = tmp80Result3;
    if (arr2.length > 0) {
      const obj13 = {
        screens: arr2,
        screenStackActive: tmp59,
        screenStackVisible: null,
        navigationTTIStackVisible: null,
        translateX: null,
        isDragging: null,
        maxWidth: null,
        highestFullyRenderedScreenIndex: null,
        shouldFreeze: null,
        focusChatPressableComponent: null,
        firstScreenWidth: null,
        firstScreenFrame: null,
        useFirstScreenZoomTransition: null,
      };
      let tmp87 = tmp59;
      if (!tmp59) {
        let tmp88 = tmp39;
        if (tmp39) {
          tmp88 = tmp18;
        }
        tmp87 = tmp88;
      }
      if (!tmp87) {
        tmp87 = tmp31;
      }
      obj13.screenStackVisible = tmp87;
      if (!tmp59) {
        tmp59 = tmp18;
      }
      obj13.navigationTTIStackVisible = tmp59;
      obj13.translateX = translateX;
      obj13.isDragging = isDragging;
      obj13.maxWidth = maxWidth;
      obj13.highestFullyRenderedScreenIndex = sharedValue;
      obj13.shouldFreeze = !tmp31;
      obj13.focusChatPressableComponent = tmp57;
      let tmp89;
      if (tmp31) {
        if (isChatLockedOpen) {
          tmp89 = tmp8;
        }
      }
      obj13.firstScreenWidth = tmp89;
      obj13.firstScreenFrame = memo1;
      obj13.useFirstScreenZoomTransition = tmp39;
      let tmp80Result4 = tmp80(tmp5(19580), obj13);
      const tmp5Result5 = tmp5(19580);
    } else {
      tmp80Result4 = null;
      if (tmp31) {
        tmp80Result4 = null;
        if (isChatLockedOpen) {
          const obj14 = { children: tmp80(tmp5(20160), {}) };
          tmp80Result4 = tmp80(tmp2(18859).BackgroundChatPortal, obj14);
        }
      }
    }
    items20[2] = tmp80Result4;
    items20[3] = handleExit(tmp5(19364), { placement: "main-tabs" });
    const obj15 = { placement: "main-tabs", isChannelOpen: first1, activeChannelId: null };
    let tmp91;
    tmp2Result10 = tmp2(18864);
    const tmp81 = c5;
    const tmp82 = !tmp58;
    if (first1) {
      let channelId3;
      if (arr2[arr2.length - 1] != null) {
        channelId3 = tmp92.channelId;
      }
      tmp91 = channelId3;
    }
    obj15.activeChannelId = tmp91;
    items20[4] = handleExit(tmp5(12305), obj15);
    obj10.children = items20;
    obj9.children = c12(tmp2(18872).SidebarCoachmarkOverlay, obj10);
    obj8.children = handleExit(tmp81, obj9);
    items16[1] = handleExit(tmp2(7190).GestureDetector, obj8);
    obj6.children = items16;
    return c12(tmp5(12304).Provider, obj6);
  }
  tmp58 = !first1;
  const tmp5Result = useMainTabsPanelsGestureDefault;
});
