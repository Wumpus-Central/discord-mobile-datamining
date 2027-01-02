// discord_app/modules/main_tabs_v2/native/panels/MainTabsChannelScreenStack.tsx
import DispatcherDefault from "../../../../Dispatcher.tsx";
import _mod1662 from "../../../../../_runtime/metro/01662__.js";
import _mod1715 from "../../../../../_runtime/metro/01715__.js";
import native from "../../../../../discord_common/js/packages/design/native.tsx";
import useColorThemeBackgroundDefault from "../../../client_themes/native/useColorThemeBackground.tsx";
import useChatLayout from "../../../chat/native/useChatLayout.tsx";
import useBaseAppContainerDimensionsDefault from "../../../screen/native/useBaseAppContainerDimensions.tsx";
import useThemeDefault from "../../../../hooks/useTheme.tsx";
import MainTabsNavigatorPanelContextDefault from "MainTabsNavigatorPanelContext.tsx";
import AppChannelTransition from "../../../app_channels/native/AppChannelTransition.tsx";
import ChatViewWidthContextDefault from "../../../chat/native/ChatViewWidthContext.tsx";
import useChannelScreensFromNavigation from "useChannelScreensFromNavigation.tsx";
import MainTabsBackgroundChat from "MainTabsBackgroundChat.tsx";
import useMainTabsPanelsGestureDefault from "useMainTabsPanelsGesture.tsx";
import HideCoveredChannelsExperimentDefault from "../HideCoveredChannelsExperiment.tsx";
import ChannelScreenFrameContainerDefault from "ChannelScreenFrameContainer.tsx";
import StandaloneChannelScreenDefault from "../channel/StandaloneChannelScreen.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;
const _modDef1662 = _mod1662;
const useChatLayoutDefault = useChatLayout;

const useBackgroundConjureAppChannelIdsDefault = tmp(20159);
require = fn;
function EnabledChannelScreenNavigationTTIVisibility(children) {
  ({ translateX, maxWidth, highestFullyRenderedScreenIndex, index, isStackVisible, alwaysVisible } = children);
  if (alwaysVisible === undefined) {
    alwaysVisible = false;
  }
  c5 = undefined;
  c0 = translateX;
  c1 = maxWidth;
  c2 = highestFullyRenderedScreenIndex;
  c3 = index;
  c4 = isStackVisible;
  if (alwaysVisible === undefined) {
    alwaysVisible = false;
  }
  [tmp2, tmp3] = noop.useState(() => {
    let tmp = c4;
    if (c4) {
      tmp = _undefined3.get() <= c3;
    }
    if (tmp) {
      let tmp4 = c5;
      if (!c5) {
        tmp4 = _undefined.get() < c1;
      }
      tmp = tmp4;
    }
    return tmp;
  });
  let tmp = _slicedToArray(
    noop.useState(() => {
      let tmp = c4;
      if (c4) {
        tmp = _undefined3.get() <= c3;
      }
      if (tmp) {
        let tmp4 = c5;
        if (!c5) {
          tmp4 = _undefined.get() < c1;
        }
        tmp = tmp4;
      }
      return tmp;
    }),
    2,
  );
  items = [closure_17, isStackVisible, highestFullyRenderedScreenIndex, index, alwaysVisible, translateX, maxWidth];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  [tmp6, tmp7, tmp8, tmp9, tmp10, tmp11, tmp12] = items;
  class MainTabsChannelScreenStackTsx1 {
    constructor() {
      tmp = closure_0;
      if (closure_0) {
        tmp2 = closure_1;
        tmp3 = closure_2;
        tmp = closure_1.get() <= closure_2;
      }
      if (tmp) {
        tmp4 = closure_3;
        if (!closure_3) {
          tmp5 = closure_4;
          tmp6 = closure_5;
          tmp4 = closure_4.get() < closure_5;
        }
        tmp = tmp4;
      }
      return tmp;
    }
  }
  const items1 = [tmp7, tmp8, tmp9, tmp10, tmp11, tmp12];
  MainTabsChannelScreenStackTsx1.__closure = items1;
  MainTabsChannelScreenStackTsx1.__workletHash = 1997617240646;
  MainTabsChannelScreenStackTsx1.__initData = tmp6;
  const items2 = [closure_18, _mod1715.scheduleOnRN, tmp3];
  c0 = undefined;
  c1 = undefined;
  [tmp13, tmp14, tmp15] = items2;
  class MainTabsChannelScreenStackTsx2 {
    constructor(arg0, arg1) {
      if (children !== arg1) {
        tmp = closure_0;
        tmp2 = closure_1;
        tmp3 = closure_0(closure_1, children);
      }
      return;
    }
  }
  const items3 = [tmp14, tmp15];
  MainTabsChannelScreenStackTsx2.__closure = items3;
  MainTabsChannelScreenStackTsx2.__workletHash = 2538011711038;
  MainTabsChannelScreenStackTsx2.__initData = tmp13;
  const animatedReaction = _mod1662.useAnimatedReaction(MainTabsChannelScreenStackTsx1, MainTabsChannelScreenStackTsx2);
  return children.children(tmp2);
}
function ChannelScreenNavigationTTIVisibility(children) {
  if (obj.isNavigationTTIEnabled()) {
    const obj2 = {};
    const merged = Object.assign(children);
    let childrenResult = gesture(EnabledChannelScreenNavigationTTIVisibility, obj2);
  } else {
    childrenResult = children.children(false);
  }
  return childrenResult;
}
function useIsCompletelyCovered(index, highestFullyRenderedScreenIndex, translateX) {
  importDefault = highestFullyRenderedScreenIndex;
  const obj = HideCoveredChannelsExperimentDefault;
  items = [closure_21, translateX];
  _require = undefined;
  [tmp3, tmp4] = items;
  class MainTabsChannelScreenStackTsx3 {
    constructor() {
      return closure_0.get() > 0;
    }
  }
  let items1 = [tmp4];
  MainTabsChannelScreenStackTsx3.__closure = items1;
  MainTabsChannelScreenStackTsx3.__workletHash = 14030664707715;
  MainTabsChannelScreenStackTsx3.__initData = tmp3;
  const items2 = [closure_22, highestFullyRenderedScreenIndex, index];
  _require = undefined;
  importDefault = undefined;
  [tmp5, tmp6, tmp7] = items2;
  class MainTabsChannelScreenStackTsx4 {
    constructor(arg0, arg1) {
      if (index !== highestFullyRenderedScreenIndex) {
        obj = closure_0;
        value = closure_0.get();
        tmp2 = closure_1;
        if (index) {
          if (value >= tmp2) {
            num = 1;
            result = obj.set(tmp2 - 1);
          }
        } else if (value < tmp2) {
          result1 = obj.set(tmp2);
        }
      }
      return;
    }
  }
  const items3 = [tmp6, tmp7];
  MainTabsChannelScreenStackTsx4.__closure = items3;
  MainTabsChannelScreenStackTsx4.__workletHash = 15152975546238;
  MainTabsChannelScreenStackTsx4.__initData = tmp5;
  const animatedReaction = require("../../../../../_runtime/metro/01662__.js").useAnimatedReaction(
    MainTabsChannelScreenStackTsx3,
    MainTabsChannelScreenStackTsx4,
  );
  const obj2 = require("../../../../../_runtime/metro/01662__.js");
  const unmountEffect = require("useMountEffect").useUnmountEffect(() => {
    items = [closure_23, c1, c0];
    c0 = undefined;
    c1 = undefined;
    [tmp, tmp2, tmp3] = items;
    class MainTabsChannelScreenStackTsx5 {
      constructor() {
        obj = closure_0;
        if (closure_0.get() >= closure_1) {
          num = 1;
          result = obj.set(tmp - 1);
        }
        return;
      }
    }
    const items1 = [tmp2, tmp3];
    MainTabsChannelScreenStackTsx5.__closure = items1;
    MainTabsChannelScreenStackTsx5.__workletHash = 11869296074582;
    MainTabsChannelScreenStackTsx5.__initData = tmp;
    _mod1715.scheduleOnUI(MainTabsChannelScreenStackTsx5);
  });
  const tmp2Result = require("useMountEffect");
  const items4 = [
    closure_24,
    obj.useConfig({ location: "MainTabsChannelScreenStack" }).enabled,
    highestFullyRenderedScreenIndex,
    index,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  [tmp10, tmp11, tmp12, tmp13] = items4;
  class MainTabsChannelScreenStackTsx6 {
    constructor() {
      tmp = closure_0;
      if (closure_0) {
        tmp2 = closure_1;
        tmp3 = closure_2;
        tmp = closure_1.get() > closure_2;
      }
      return tmp;
    }
  }
  const items5 = [tmp11, tmp12, tmp13];
  MainTabsChannelScreenStackTsx6.__closure = items5;
  MainTabsChannelScreenStackTsx6.__workletHash = 4301094108950;
  MainTabsChannelScreenStackTsx6.__initData = tmp10;
  return require("../../../../../_runtime/metro/01662__.js").useDerivedValue(MainTabsChannelScreenStackTsx6);
}
function getKey(index) {
  return String(index.index);
}
get_ActivityIndicator = fn(17);
({ NativeModules: hasOwnProperty, StyleSheet: closure_6, View: metroImportDefault } = get_ActivityIndicator);
const setVisibleChannelScreen = fn(19581).setVisibleChannelScreen;
const ONYX_BORDER_WIDTH = fn(9286).ONYX_BORDER_WIDTH;
const Constants = fn(1071);
({ AnalyticsObjectTypes: closure_9, AnalyticsObjects: closure_10, AnalyticsSections: closure_11 } = Constants);
const StaticChannelRoute = fn(5256).StaticChannelRoute;
const ThemeTypes = fn(1082).ThemeTypes;
const jsxProd = fn(21);
({ jsx: closure_14, jsxs: closure_15 } = jsxProd);
const createStyles = fn(5398);
let closure_16 = createStyles.createStyles({
  onyxContainerStyles: { marginTop: -ONYX_BORDER_WIDTH, marginLeft: -ONYX_BORDER_WIDTH },
});
let closure_17 = {
  code: "(function MainTabsChannelScreenStackTsx1(){let[isStackVisible,highestFullyRenderedScreenIndex,index,alwaysVisible,translateX,maxWidth]=this.__closure;return isStackVisible&&highestFullyRenderedScreenIndex.get()<=index&&(alwaysVisible||translateX.get()<maxWidth);})",
};
let closure_18 = {
  code: "(function MainTabsChannelScreenStackTsx2(visible,wasVisible){let[scheduleOnRN,setIsVisible]=this.__closure;if(visible===wasVisible)return;scheduleOnRN(setIsVisible,visible);})",
};
let closure_21 = {
  code: "(function MainTabsChannelScreenStackTsx3(){let[translateX]=this.__closure;return translateX.get()>0;})",
};
let closure_22 = {
  code: "(function MainTabsChannelScreenStackTsx4(isVisibleBeneath,wasVisibleBeneath){let[highestFullyRenderedScreenIndex,index]=this.__closure;if(isVisibleBeneath===wasVisibleBeneath)return;if(isVisibleBeneath){if(highestFullyRenderedScreenIndex.get()>=index){highestFullyRenderedScreenIndex.set(index-1);}return;}if(highestFullyRenderedScreenIndex.get()<index){highestFullyRenderedScreenIndex.set(index);}})",
};
let closure_23 = {
  code: "(function MainTabsChannelScreenStackTsx5(){let[highestFullyRenderedScreenIndex,index]=this.__closure;if(highestFullyRenderedScreenIndex.get()>=index){highestFullyRenderedScreenIndex.set(index-1);}})",
};
let closure_24 = {
  code: "(function MainTabsChannelScreenStackTsx6(){let[enabled,highestFullyRenderedScreenIndex,index]=this.__closure;return enabled&&highestFullyRenderedScreenIndex.get()>index;})",
};
let closure_26 = {
  code: "(function MainTabsChannelScreenStackTsx7(){let[maxWidth,translateX]=this.__closure;if(maxWidth<=0)return 1;return Math.max(0,Math.min(1,1-translateX.get()/maxWidth));})",
};
let closure_27 = noop.memo(function FirstChannelScreen(index) {
  ({ guildId: c0, channelId: c1, subRouteId: dependencyMap, showCreateThread: _slicedToArray, frame } = index);
  index = index.index;
  ({ isDragging, translateX, containerWidth } = index);
  const isActive = index.isActive;
  ({ maxWidth, transitionState } = index);
  const cleanup = index.cleanup;
  ({ highestFullyRenderedScreenIndex, useZoomTransition } = index);
  let progress;
  ({ freeze, isNavigationTTIStackVisible, focusChatPressableComponent, parentFreezeValue, isScreenDefault } = index);
  const tmp3 = useThemeDefault();
  const width = useBaseAppContainerDimensionsDefault().width;
  const tmp4 = closure_16();
  items = [closure_26, maxWidth, translateX];
  _require = undefined;
  importDefault = undefined;
  [tmp6, tmp7, tmp8] = items;
  class MainTabsChannelScreenStackTsx7 {
    constructor() {
      num = 1;
      if (closure_0 > 0) {
        tmp2 = globalThis;
        _Math = Math;
        _Math2 = Math;
        tmp3 = closure_1;
        num = Math.max(0, Math.min(1, 1 - closure_1.get() / tmp));
      }
      return num;
    }
  }
  const items1 = [tmp7, tmp8];
  MainTabsChannelScreenStackTsx7.__closure = items1;
  MainTabsChannelScreenStackTsx7.__workletHash = 1748423003396;
  MainTabsChannelScreenStackTsx7.__initData = tmp6;
  progress = require("../../../../../_runtime/metro/01662__.js").useDerivedValue(MainTabsChannelScreenStackTsx7);
  let obj = require("../../../../../_runtime/metro/01662__.js");
  const tmp9 = useIsCompletelyCovered(index, highestFullyRenderedScreenIndex, translateX);
  const items2 = [cleanup, transitionState];
  const mainTabsChannelScreenStyles = require("useMainTabsChannelScreenStyles").useMainTabsChannelScreenStyles(
    isDragging,
    translateX,
    maxWidth,
    { isCompletelyCovered: tmp9, freezeValue: parentFreezeValue, useZoomTransition },
  );
  const effect = frame.useEffect(() => {
    if (transitionState === native.TransitionStates.YEETED) {
      cleanup();
    }
  }, items2);
  const items3 = [mainTabsChannelScreenStyles, ,];
  let tmp13 = null;
  if (null != containerWidth) {
    const obj3 = { width: containerWidth };
    tmp13 = obj3;
  }
  items3[1] = tmp13;
  let onyxContainerStyles;
  if (tmp3 === ThemeTypes.ONYX) {
    if (!useChatLayoutDefault().isChatBesideChannelList) {
      if (!useZoomTransition) {
        onyxContainerStyles = tmp4.onyxContainerStyles;
      }
    }
  }
  const obj4 = { style: items3, children: null };
  items3[2] = onyxContainerStyles;
  const obj5 = { freeze, children: null };
  const obj6 = {
    collapsable: false,
    translateX,
    roundCorners: null,
    pointerEvents: null,
    accessibilityElementsHidden: null,
    importantForAccessibility: null,
    children: null,
  };
  let tmp17 = null == frame;
  let obj2 = { isCompletelyCovered: tmp9, freezeValue: parentFreezeValue, useZoomTransition };
  const tmp5Result = require("useMainTabsChannelScreenStyles");
  if (tmp17) {
    tmp17 = !useZoomTransition;
  }
  obj6.roundCorners = tmp17;
  if (!useZoomTransition) {
    let str2 = "box-only";
    if (isActive) {
      str2 = "auto";
    }
    let str = str2;
  } else {
    str = "none";
  }
  obj6.pointerEvents = str;
  obj6.accessibilityElementsHidden = !isActive;
  obj6.importantForAccessibility = "no-hide-descendants";
  obj6.children = closure_14(ChannelScreenNavigationTTIVisibility, {
    translateX,
    maxWidth,
    highestFullyRenderedScreenIndex,
    index,
    isStackVisible: isNavigationTTIStackVisible,
    alwaysVisible: null != containerWidth,
    children(isNavigationTTIVisible) {
      let tmp5 = containerWidth;
      if (containerWidth == null) {
        tmp5 = width;
      }
      const obj = { value: tmp5, children: null };
      const obj2 = {
        progress,
        enabled: useZoomTransition,
        children: gesture(StandaloneChannelScreenDefault, {
          guildId,
          channelId,
          subRouteId,
          isActive,
          isNavigationTTIVisible,
          showCreateThread,
          isNavigationScreen: null == containerWidth,
          frame,
          screenIndex: index,
        }),
      };
      obj.children = gesture(AppChannelTransition.AppChannelTransitionProvider, obj2);
      return gesture(ChatViewWidthContextDefault.Provider, obj);
    },
  });
  obj5.children = closure_14(ChannelScreenFrameContainerDefault, obj6);
  const items4 = [closure_14(require("Suspender").Freeze, obj5), focusChatPressableComponent];
  obj4.children = items4;
  return closure_15(_modDef1662.View, obj4);
});
let closure_28 = {
  code: "(function MainTabsChannelScreenStackTsx8(){let[maxWidth,translateX]=this.__closure;if(maxWidth<=0)return 1;return Math.max(0,Math.min(1,1-translateX.get()/maxWidth));})",
};
let closure_29 = {
  code: "(function MainTabsChannelScreenStackTsx9(){let[translateX,maxWidth]=this.__closure;return translateX.get()<maxWidth;})",
};
let closure_30 = {
  code: "(function MainTabsChannelScreenStackTsx10(isCoveringMainChat,prev){let[index,mainTabsDisallowGesture]=this.__closure;if(isCoveringMainChat===prev)return;if(index!==1)return;mainTabsDisallowGesture.set(isCoveringMainChat);})",
};
let closure_31 = noop.memo(function ChannelScreen(transitionState) {
  ({ guildId: c0, channelId } = transitionState);
  importDefault = channelId;
  ({ subRouteId: dependencyMap, showCreateThread } = transitionState);
  transitionState = transitionState.transitionState;
  const cleanup = transitionState.cleanup;
  const isActive = transitionState.isActive;
  const index = transitionState.index;
  const highestFullyRenderedScreenIndex = transitionState.highestFullyRenderedScreenIndex;
  let progress;
  let obj4;
  let ref3;
  ({ isNavigationTTIStackVisible, freeze, parentFreezeValue, onZoomExitChange } = transitionState);
  const tmp3 = useThemeDefault();
  const isChatBesideChannelList = useChatLayoutDefault().isChatBesideChannelList;
  const tmp4 = closure_16();
  const tmp6 =
    require("AppChannelTransition").useIsAppChannelPipZoom(channelId, showCreateThread) && !isChatBesideChannelList;
  const enabled = tmp6;
  let obj = require("AppChannelTransition");
  const navigation = require("Link").useNavigation();
  transitionState.useRef(false);
  transitionState.useRef(null);
  items = [cleanup, navigation];
  const callback = transitionState.useCallback((arg0) => {
    if (!arg0) {
      if (ref.current) {
        cleanup();
      } else {
        tmp.current = true;
        navigation.goBack();
      }
    }
  }, items);
  const obj2 = {
    canDrag: null,
    onVisibilityChange: null,
    onDragStart: null,
    startShown: false,
    openAnimationConfig: null,
    closeAnimationConfig: null,
  };
  const tmp5Result = require("Link");
  obj2.canDrag = transitionState !== require("native").TransitionStates.YEETED;
  obj2.onVisibilityChange = callback;
  obj2.onDragStart = require("ChatInputUtils").dismissKeyboard;
  let prop;
  if (tmp6) {
    prop = tmp5(12340).APP_CHANNEL_ZOOM_OPEN_CONFIG;
  }
  obj2.openAnimationConfig = prop;
  let prop1;
  if (tmp6) {
    prop1 = tmp5(12340).APP_CHANNEL_ZOOM_CLOSE_CONFIG;
  }
  obj2.closeAnimationConfig = prop1;
  const tmpResult = useMainTabsPanelsGestureDefault;
  ({ isDragging, translateX, maxWidth, gesture, panelGestureContext, movePanel } =
    useMainTabsPanelsGestureDefault(obj2));
  const tmpResultResult = useMainTabsPanelsGestureDefault(obj2);
  const items1 = [closure_28, maxWidth, translateX];
  _require = undefined;
  importDefault = undefined;
  [tmp13, tmp14, tmp15] = items1;
  class MainTabsChannelScreenStackTsx8 {
    constructor() {
      num = 1;
      if (closure_0 > 0) {
        tmp2 = globalThis;
        _Math = Math;
        _Math2 = Math;
        tmp3 = closure_1;
        num = Math.max(0, Math.min(1, 1 - closure_1.get() / tmp));
      }
      return num;
    }
  }
  const items2 = [tmp14, tmp15];
  MainTabsChannelScreenStackTsx8.__closure = items2;
  MainTabsChannelScreenStackTsx8.__workletHash = 13907540814123;
  MainTabsChannelScreenStackTsx8.__initData = tmp13;
  progress = require("../../../../../_runtime/metro/01662__.js").useDerivedValue(MainTabsChannelScreenStackTsx8);
  const tmp5Result5 = require("../../../../../_runtime/metro/01662__.js");
  const tmp16 = useIsCompletelyCovered(index, highestFullyRenderedScreenIndex, translateX);
  const items3 = [closure_29, translateX, maxWidth];
  _require = undefined;
  importDefault = undefined;
  [tmp17, tmp18, tmp19] = items3;
  class MainTabsChannelScreenStackTsx9 {
    constructor() {
      return closure_0.get() < closure_1;
    }
  }
  const items4 = [tmp18, tmp19];
  MainTabsChannelScreenStackTsx9.__closure = items4;
  MainTabsChannelScreenStackTsx9.__workletHash = 17539872937847;
  MainTabsChannelScreenStackTsx9.__initData = tmp17;
  const items5 = [closure_30, index, transitionState.useContext(MainTabsNavigatorPanelContextDefault).disallowGesture];
  _require = undefined;
  importDefault = undefined;
  [tmp20, tmp21, tmp22] = items5;
  class MainTabsChannelScreenStackTsx10 {
    constructor(arg0, arg1) {
      tmp = transitionState !== arg1;
      if (tmp) {
        tmp2 = closure_0;
        num = 1;
        tmp = 1 === closure_0;
      }
      if (tmp) {
        tmp3 = closure_1;
        result = closure_1.set(transitionState);
      }
      return;
    }
  }
  const items6 = [tmp21, tmp22];
  MainTabsChannelScreenStackTsx10.__closure = items6;
  MainTabsChannelScreenStackTsx10.__workletHash = 15992250736910;
  MainTabsChannelScreenStackTsx10.__initData = tmp20;
  const animatedReaction = require("../../../../../_runtime/metro/01662__.js").useAnimatedReaction(
    MainTabsChannelScreenStackTsx9,
    MainTabsChannelScreenStackTsx10,
  );
  obj4 = { cleanup, movePanel, onZoomExitChange, useZoomTransition: tmp6, channelId };
  ref3 = obj3.useRef(obj4);
  const effect = obj3.useEffect(() => {
    closure_14.current = obj4;
  });
  const items7 = [transitionState];
  const effect1 = obj3.useEffect(() => {
    const current = ref3.current;
    ({ movePanel, onZoomExitChange, channelId } = current);
    ({ cleanup, useZoomTransition } = current);
    if (transitionState !== native.TransitionStates.MOUNTED) {
      if (transitionState !== native.TransitionStates.ENTERED) {
        if (ref.current) {
          const current2 = ref2.current;
          if (null != current2) {
            ref2.current = null;
            if (onZoomExitChange != null) {
              onZoomExitChange(current2, false);
            }
          }
          cleanup();
        } else {
          tmp4.current = true;
          if (useZoomTransition) {
            ref2.current = channelId;
            if (onZoomExitChange != null) {
              onZoomExitChange(channelId, true);
            }
          }
          movePanel(false, false, 0, true);
        }
      }
    }
    ref.current = false;
    const current3 = ref2.current;
    if (null != current3) {
      ref2.current = null;
      if (onZoomExitChange != null) {
        onZoomExitChange(current3, false);
      }
    }
    movePanel(true, false, 0, ref.current);
  }, items7);
  const tmp5Result6 = require("../../../../../_runtime/metro/01662__.js");
  const unmountEffect = require("useMountEffect").useUnmountEffect(() => {
    const current = ref2.current;
    if (null != current) {
      ref2.current = null;
      const current2 = ref3.current;
      const onZoomExitChange = current2.onZoomExitChange;
      if (onZoomExitChange != null) {
        onZoomExitChange(current, false);
      }
    }
  });
  const tmp5Result7 = require("useMountEffect");
  const mainTabsChannelScreenStyles = require("useMainTabsChannelScreenStyles").useMainTabsChannelScreenStyles(
    isDragging,
    translateX,
    maxWidth,
    { isCompletelyCovered: tmp16, freezeValue: parentFreezeValue, useZoomTransition: tmp6 },
  );
  const obj6 = { gesture, children: null };
  const obj7 = { value: panelGestureContext, children: null };
  const items8 = [mainTabsChannelScreenStyles];
  let onyxContainerStyles;
  if (tmp3 === obj4.ONYX) {
    if (!isChatBesideChannelList) {
      if (!tmp6) {
        onyxContainerStyles = tmp4.onyxContainerStyles;
      }
    }
  }
  const obj8 = {
    style: items8,
    accessibilityElementsHidden: !isActive,
    importantForAccessibility: "no-hide-descendants",
    children: null,
  };
  items8[1] = onyxContainerStyles;
  const obj9 = {
    freeze,
    children: ref3(ChannelScreenNavigationTTIVisibility, {
      translateX,
      maxWidth,
      highestFullyRenderedScreenIndex,
      index,
      isStackVisible: isNavigationTTIStackVisible,
      children(isNavigationTTIVisible) {
        const obj = {
          progress,
          enabled,
          children: gesture(StandaloneChannelScreenDefault, {
            guildId,
            channelId,
            subRouteId,
            isActive,
            isNavigationTTIVisible,
            showCreateThread,
            isNavigationScreen: true,
            frame: null,
            screenIndex: index,
          }),
        };
        return gesture(AppChannelTransition.AppChannelTransitionProvider, obj);
      },
    }),
  };
  const items9 = [ref3(require("Suspender").Freeze, obj9)];
  let tmp28Result = null;
  if (!tmp6) {
    tmp28Result = tmp28(tmp5(19586).ChannelScreenFrameTopBorder, {});
  }
  items9[1] = tmp28Result;
  obj8.children = items9;
  obj7.children = closure_15(_modDef1662.View, obj8);
  obj6.children = ref3(require("MainTabsNavigatorPanelContext").MainTabsChannelScreenStackContext.Provider, obj7);
  return ref3(require("LegacyBaseButton").GestureDetector, obj6);
});
let closure_33 = {
  code: "(function MainTabsChannelScreenStackTsx11(){let[translateX,isDragging,maxWidth,savingProjectList]=this.__closure;const currentTranslateX=translateX.get();const dragging=isDragging.get();const nextPanelState=currentTranslateX===maxWidth?'hidden':savingProjectList&&dragging?'dragging':'visible';const nearEnd=!dragging&&maxWidth>0&&currentTranslateX>=maxWidth*0.97;return nextPanelState+\":\"+(nearEnd?'1':'0');})",
};
let closure_34 = {
  code: "(function MainTabsChannelScreenStackTsx12(value,prev){let[scheduleOnRN,setPanelState,setIsRootZoomNearEnd]=this.__closure;if(value===prev)return;const sep=value.indexOf(':');const nextPanelState=value.slice(0,sep);const nearEnd=value.slice(sep+1)==='1';scheduleOnRN(setPanelState,nextPanelState);scheduleOnRN(setIsRootZoomNearEnd,nearEnd);})",
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/main_tabs_v2/native/panels/MainTabsChannelScreenStack.tsx");

export default noop.memo(function MainTabsChannelScreenStack(screens) {
  screens = screens.screens;
  _require = screens;
  const screenStackActive = screens.screenStackActive;
  importDefault = screenStackActive;
  const screenStackVisible = screens.screenStackVisible;
  dependencyMap = screenStackVisible;
  const navigationTTIStackVisible = screens.navigationTTIStackVisible;
  _slicedToArray = navigationTTIStackVisible;
  const translateX = screens.translateX;
  const isDragging = screens.isDragging;
  const maxWidth = screens.maxWidth;
  const highestFullyRenderedScreenIndex = screens.highestFullyRenderedScreenIndex;
  ({ shouldFreeze, focusChatPressableComponent } = screens);
  const firstScreenWidth = screens.firstScreenWidth;
  const firstScreenFrame = screens.firstScreenFrame;
  let flag = screens.useFirstScreenZoomTransition;
  if (flag === undefined) {
    flag = false;
  }
  let memo;
  let channelId;
  let first1;
  closure_16 = undefined;
  let onZoomExitChange;
  closure_18 = undefined;
  let sharedValue;
  value = screens[0];
  let type;
  if (value != null) {
    type = value.type;
  }
  let tmp7 = type === require("useChannelScreensFromNavigation").ChannelScreenType.BACKGROUND_SAVED;
  if (tmp7) {
    tmp7 = value.channelId === value.CONJURE_PROJECT;
  }
  let tmp3 = useColorThemeBackgroundDefault();
  const tmp9 = _slicedToArray;
  [tmp11, tmp12] = translateX.useState(() => {
    let str = "visible";
    if (translateX.get() === maxWidth) {
      str = "hidden";
    }
    return str;
  });
  const tmp10 = _slicedToArray(
    translateX.useState(() => {
      let str = "visible";
      if (translateX.get() === maxWidth) {
        str = "hidden";
      }
      return str;
    }),
    2,
  );
  [tmp14, tmp15] = translateX.useState(() => {
    value = isDragging.get();
    let tmp2 = !value;
    if (!value) {
      tmp2 = maxWidth > 0;
    }
    if (tmp2) {
      tmp2 = translateX.get() >= 0.97 * maxWidth;
    }
    return tmp2;
  });
  const tmp13 = _slicedToArray(
    translateX.useState(() => {
      value = isDragging.get();
      let tmp2 = !value;
      if (!value) {
        tmp2 = maxWidth > 0;
      }
      if (tmp2) {
        tmp2 = translateX.get() >= 0.97 * maxWidth;
      }
      return tmp2;
    }),
    2,
  );
  items = [closure_33, translateX, isDragging, maxWidth, tmp7];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  _slicedToArray = undefined;
  [tmp16, tmp17, tmp18, tmp19, tmp20] = items;
  class MainTabsChannelScreenStackTsx11 {
    constructor() {
      value = closure_0.get();
      value1 = closure_1.get();
      tmp3 = closure_2;
      str = "hidden";
      if (value !== closure_2) {
        tmp4 = closure_3;
        str2 = "visible";
        str3 = "visible";
        if (closure_3) {
          str3 = "visible";
          if (value1) {
            str3 = "dragging";
          }
        }
        str = str3;
      }
      str4 = "0";
      if (!value1) {
        num = 0;
        str4 = "0";
        if (tmp3 > 0) {
          num2 = 0.97;
          str4 = "0";
          if (value >= 0.97 * tmp3) {
            str4 = "1";
          }
        }
      }
      return "" + str + ":" + str4;
    }
  }
  const items1 = [tmp17, tmp18, tmp19, tmp20];
  MainTabsChannelScreenStackTsx11.__closure = items1;
  MainTabsChannelScreenStackTsx11.__workletHash = 15967941380236;
  MainTabsChannelScreenStackTsx11.__initData = tmp16;
  const items2 = [closure_34, require("../../../../../_runtime/metro/01715__.js").scheduleOnRN, tmp12, tmp15];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  [tmp21, tmp22, tmp23, tmp24] = items2;
  class MainTabsChannelScreenStackTsx12 {
    constructor(arg0, arg1) {
      if (screens !== arg1) {
        str = ":";
        index = screens.indexOf(":");
        num = 0;
        num2 = 1;
        substr = screens.slice(0, index);
        tmp4 = closure_0;
        tmp5 = closure_1;
        substr1 = screens.slice(index + 1);
        tmp6 = closure_0(closure_1, substr);
        tmp7 = closure_2;
        str2 = "1";
        tmp8 = closure_0(closure_2, "1" === substr1);
      }
      return;
    }
  }
  const items3 = [tmp22, tmp23, tmp24];
  MainTabsChannelScreenStackTsx12.__closure = items3;
  MainTabsChannelScreenStackTsx12.__workletHash = 7193382650245;
  MainTabsChannelScreenStackTsx12.__initData = tmp21;
  const animatedReaction = require("../../../../../_runtime/metro/01662__.js").useAnimatedReaction(
    MainTabsChannelScreenStackTsx11,
    MainTabsChannelScreenStackTsx12,
  );
  const items4 = [screens];
  memo = obj.useMemo(() => {
    const atResult = _undefined.at(-1);
    let type;
    if (atResult != null) {
      type = atResult.type;
    }
    channelId = null;
    if (type === useChannelScreensFromNavigation.ChannelScreenType.DEFAULT) {
      channelId = atResult.channelId;
    }
    return channelId;
  }, items4);
  channelId = null;
  if (shouldFreeze) {
    channelId = null;
    if (flag) {
      channelId = null;
      if (1 === screens.length) {
        let type1;
        if (value != null) {
          type1 = value.type;
        }
        channelId = null;
        if (type1 === tmp6(18857).ChannelScreenType.BACKGROUND_SAVED) {
          channelId = value.channelId;
        }
      }
    }
  }
  let tmp29 = null;
  if (!tmp14) {
    tmp29 = channelId;
  }
  channelId = tmp29;
  const tmp9Result = tmp9(translateX.useState(null), 2);
  first1 = tmp9Result[0];
  closure_16 = tmp9Result[1];
  onZoomExitChange = obj.useCallback((arg0, arg1) => {
    closure_0 = arg0;
    closure_1 = arg1;
    closure_16((arg0) => {
      if (closure_1) {
        let tmp3 = closure_0;
      } else {
        tmp3 = null;
        if (arg0 !== closure_0) {
          tmp3 = arg0;
        }
      }
      return tmp3;
    });
  }, []);
  const items5 = [screenStackVisible, memo, first1, tmp29];
  const effect = obj.useEffect(() => {
    let tmp2 = null;
    if (c2) {
      let tmp3 = first1;
      if (first1 == null) {
        tmp3 = memo;
      }
      if (tmp3 == null) {
        tmp3 = channelId;
      }
      tmp2 = tmp3;
    }
    setVisibleChannelScreen(tmp2);
  }, items5);
  const effect1 = obj.useEffect(() => () => focusChatPressableComponent(null), []);
  const items6 = [memo];
  const effect2 = obj.useEffect(() => {
    const MediaPlayerManager = isDragging.MediaPlayerManager;
    if (MediaPlayerManager != null) {
      const pauseAllMediaPlayers = MediaPlayerManager.pauseAllMediaPlayers;
      if (pauseAllMediaPlayers != null) {
        pauseAllMediaPlayers();
      }
    }
  }, items6);
  const tmp36 = useBackgroundConjureAppChannelIdsDefault();
  closure_18 = tmp36;
  const tmp6Result = require("../../../../../_runtime/metro/01662__.js");
  let obj2 = { value, shouldUpdate: null };
  let tmp37 = !tmp7;
  if (tmp7) {
    tmp37 = "visible" !== tmp11;
  }
  obj2.shouldUpdate = tmp37;
  const previousWhen = require("usePrevious").usePreviousWhen(obj2);
  if (tmp7) {
    let subRouteId;
    if (previousWhen != null) {
      subRouteId = previousWhen.subRouteId;
    }
    tmp7 = null != subRouteId;
  }
  if (tmp7) {
    tmp7 = previousWhen.guildId === value.guildId;
  }
  if (tmp7) {
    tmp7 = previousWhen.channelId === value.channelId;
  }
  if (shouldFreeze) {
    shouldFreeze = "hidden" === tmp11;
  }
  if (shouldFreeze) {
    let tmp40 = null == value;
    if (!tmp40) {
      tmp40 = value.type !== tmp6(18857).ChannelScreenType.DEFAULT;
    }
    shouldFreeze = tmp40;
  }
  if (shouldFreeze) {
    shouldFreeze = !screens.some((channelId) => closure_18.includes(channelId.channelId));
  }
  const tmp6Result4 = require("usePrevious");
  sharedValue = require("../../../../../_runtime/metro/01662__.js").useSharedValue(0);
  const items7 = [shouldFreeze, sharedValue];
  const effect3 = obj.useEffect(() => {
    const timeout = setTimeout(() => {
      const result = sharedValue.set(sharedValue.get() + 1);
    }, 10);
    return () => clearTimeout(closure_0);
  }, items7);
  const items8 = [
    screens.length,
    tmp36,
    focusChatPressableComponent,
    isDragging,
    translateX,
    firstScreenWidth,
    firstScreenFrame,
    maxWidth,
    sharedValue,
    screenStackActive,
    navigationTTIStackVisible,
    highestFullyRenderedScreenIndex,
    flag,
    onZoomExitChange,
  ];
  let channelId1;
  const callback1 = obj.useCallback((arg0, channelId, transitionState, cleanup) => {
    const NumberResult = Number(arg0);
    if (0 === NumberResult) {
      const obj = {
        guildId: null,
        channelId: null,
        subRouteId: null,
        showCreateThread: null,
        focusChatPressableComponent: null,
        index: null,
        transitionState: null,
        cleanup: null,
        isDragging: null,
        translateX: null,
        isActive: null,
        isNavigationTTIStackVisible: null,
        freeze: null,
        containerWidth: null,
        frame: null,
        parentFreezeValue: null,
        maxWidth: null,
        highestFullyRenderedScreenIndex: null,
        isScreenDefault: null,
        useZoomTransition: null,
      };
      ({
        guildId: obj.guildId,
        channelId: obj.channelId,
        subRouteId: obj.subRouteId,
        showCreateThread: showCreateThread2,
      } = channelId);
      if (showCreateThread2 == null) {
        showCreateThread2 = false;
      }
      obj.showCreateThread = showCreateThread2;
      obj.focusChatPressableComponent = focusChatPressableComponent;
      obj.index = NumberResult;
      obj.transitionState = transitionState;
      obj.cleanup = cleanup;
      obj.isDragging = isDragging;
      obj.translateX = translateX;
      let tmp15 = c1;
      if (c1) {
        tmp15 = NumberResult === _undefined.length - 1;
      }
      obj.isActive = tmp15;
      obj.isNavigationTTIStackVisible = isNavigationTTIStackVisible;
      let tmp19 = NumberResult < _undefined.length - 2;
      if (tmp19) {
        tmp19 = !closure_18.includes(channelId.channelId);
      }
      obj.freeze = tmp19;
      obj.containerWidth = firstScreenWidth;
      obj.frame = firstScreenFrame;
      obj.parentFreezeValue = sharedValue;
      obj.maxWidth = maxWidth;
      obj.highestFullyRenderedScreenIndex = highestFullyRenderedScreenIndex;
      obj.isScreenDefault = channelId.type === useChannelScreensFromNavigation.ChannelScreenType.DEFAULT;
      obj.useZoomTransition = flag;
      const obj2 = { screen: channelId, children: gesture(closure_27, obj, arg0) };
      return gesture(MainTabsBackgroundChat.BackgroundChatPortal, obj2, arg0);
    } else {
      const obj5 = {
        guildId: null,
        channelId: null,
        subRouteId: null,
        showCreateThread: null,
        index: null,
        transitionState: null,
        parentFreezeValue: null,
        cleanup: null,
        isActive: null,
        isNavigationTTIStackVisible: null,
        freeze: null,
        highestFullyRenderedScreenIndex: null,
        onZoomExitChange: null,
      };
      ({ guildId: obj3.guildId, channelId: obj3.channelId, subRouteId: obj3.subRouteId, showCreateThread } = channelId);
      if (showCreateThread == null) {
        showCreateThread = false;
      }
      obj5.showCreateThread = showCreateThread;
      obj5.index = NumberResult;
      obj5.transitionState = transitionState;
      obj5.parentFreezeValue = sharedValue;
      obj5.cleanup = cleanup;
      obj5.isActive = NumberResult === _undefined.length - 1;
      obj5.isNavigationTTIStackVisible = isNavigationTTIStackVisible;
      let tmp5 = NumberResult < _undefined.length - 2;
      if (tmp5) {
        tmp5 = !closure_18.includes(channelId.channelId);
      }
      obj5.freeze = tmp5;
      obj5.highestFullyRenderedScreenIndex = highestFullyRenderedScreenIndex;
      obj5.onZoomExitChange = onZoomExitChange;
      return gesture(closure_31, obj5, arg0);
    }
  }, items8);
  if (value != null) {
    channelId1 = value.channelId;
  }
  if (channelId1 == null) {
    channelId1 = null;
  }
  translateX.useRef(channelId1);
  translateX.useRef(null);
  let type2;
  if (value != null) {
    type2 = value.type;
  }
  const items9 = [type2];
  let channelId2;
  if (value != null) {
    channelId2 = value.channelId;
  }
  items9[1] = channelId2;
  const effect4 = obj.useEffect(() => {
    let type;
    if (first != null) {
      type = first.type;
    }
    let tmp3 = null != type;
    if (tmp3) {
      tmp3 = ref2.current !== first.type;
    }
    if (tmp3) {
      ref2.current = first.type;
      if (first.channelId === ref.current) {
        let isChatLockedOpen = first.type !== useChannelScreensFromNavigation.ChannelScreenType.DEFAULT;
        if (!isChatLockedOpen) {
          isChatLockedOpen = useChatLayout.getChatLayout().isChatLockedOpen;
          const tmp7Result = useChatLayout;
        }
        if (!isChatLockedOpen) {
          const obj = { type: "TRY_ACK", location: null, channelId: null };
          const obj3 = {
            section: constants3.CHANNEL,
            object: constants2.ACK_CHANNEL_SELECT_SAME_CHANNEL_DISPATCH,
            objectType: constants.ACK_AUTOMATIC,
          };
          obj.location = obj3;
          obj.channelId = first.channelId;
          DispatcherDefault.dispatch(obj);
        }
      } else {
        tmp6.current = first.channelId;
      }
    }
  }, items9);
  const tmp6Result5 = require("../../../../../_runtime/metro/01662__.js");
  require("ScreenIndexFrozen").freezeScreenIndex(shouldFreeze, 0);
  if (shouldFreeze) {
    let showCreateThread;
    if (value != null) {
      showCreateThread = value.showCreateThread;
    }
    return null;
  }
  let tmp50 = screens;
  if (tmp7) {
    tmp50 = screens;
    if ("visible" === tmp11) {
      const items10 = [previousWhen];
      tmp50 = items10;
    }
  }
  let obj3 = { freeze: shouldFreeze, children: null };
  const obj4 = {
    collapsable: false,
    style: maxWidth.absoluteFill,
    pointerEvents: "box-none",
    accessibilityElementsHidden: !screenStackActive,
    importantForAccessibility: "no-hide-descendants",
    children: null,
  };
  let obj5 = {
    gradient: tmp3,
    children: channelId(require("native").TransitionGroup, { items: tmp50, renderItem: callback1, getItemKey: getKey }),
  };
  obj4.children = channelId(require("native").ThemeContextProvider, obj5);
  obj3.children = channelId(highestFullyRenderedScreenIndex, obj4);
  return channelId(require("Suspender").Freeze, obj3);
});
