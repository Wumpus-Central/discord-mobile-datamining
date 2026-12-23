// discord_app/modules/main_tabs_v2/native/panels/MainTabsChannelScreenStack.tsx
import DispatcherDefault from "../../../../Dispatcher.tsx";
import _mod1662 from "../../../../../_runtime/metro/01662__.js";
import _mod1715 from "../../../../../_runtime/metro/01715__.js";
import native from "../../../../../discord_common/js/packages/design/native.tsx";
import useColorThemeBackgroundDefault from "../../../client_themes/native/useColorThemeBackground.tsx";
import useChatLayout from "../../../chat/native/useChatLayout.tsx";
import useBaseAppContainerDimensionsDefault from "../../../screen/native/useBaseAppContainerDimensions.tsx";
import Suspender from "../../../../../_runtime/05876_Suspender.js";
import useThemeDefault from "../../../../hooks/useTheme.tsx";
import MainTabsNavigatorPanelContextDefault from "MainTabsNavigatorPanelContext.tsx";
import ChatViewWidthContextDefault from "../../../chat/native/ChatViewWidthContext.tsx";
import useChannelScreensFromNavigation from "useChannelScreensFromNavigation.tsx";
import MainTabsBackgroundChat from "MainTabsBackgroundChat.tsx";
import useMainTabsPanelsGestureDefault from "useMainTabsPanelsGesture.tsx";
import HideCoveredChannelsExperimentDefault from "../HideCoveredChannelsExperiment.tsx";
import useMainTabsChannelScreenStyles from "useMainTabsChannelScreenStyles.tsx";
import ChannelScreenFrameContainerDefault from "ChannelScreenFrameContainer.tsx";
import StandaloneChannelScreenDefault from "../channel/StandaloneChannelScreen.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;
const _modDef1662 = _mod1662;
const useChatLayoutDefault = useChatLayout;

const useBackgroundConjureAppChannelIdsDefault = tmp(20057);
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
const setVisibleChannelScreen = fn(19423).setVisibleChannelScreen;
const ONYX_BORDER_WIDTH = fn(9283).ONYX_BORDER_WIDTH;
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
let closure_26 = noop.memo(function FirstChannelScreen(index) {
  ({
    guildId: require,
    channelId: importDefault,
    subRouteId: dependencyMap,
    showCreateThread: _slicedToArray,
    frame,
  } = index);
  index = index.index;
  ({ isDragging, translateX, containerWidth } = index);
  const isActive = index.isActive;
  ({ maxWidth, transitionState } = index);
  const cleanup = index.cleanup;
  const highestFullyRenderedScreenIndex = index.highestFullyRenderedScreenIndex;
  ({ freeze, isNavigationTTIStackVisible, focusChatPressableComponent, parentFreezeValue } = index);
  const tmp3 = useThemeDefault();
  const width = useBaseAppContainerDimensionsDefault().width;
  const tmp4 = closure_16();
  let tmp5 = useIsCompletelyCovered(index, highestFullyRenderedScreenIndex, translateX);
  items = [cleanup, transitionState];
  const mainTabsChannelScreenStyles = useMainTabsChannelScreenStyles.useMainTabsChannelScreenStyles(
    isDragging,
    translateX,
    maxWidth,
    tmp5,
    parentFreezeValue,
  );
  const effect = frame.useEffect(() => {
    if (transitionState === native.TransitionStates.YEETED) {
      cleanup();
    }
  }, items);
  const items1 = [mainTabsChannelScreenStyles, ,];
  let tmp10 = null;
  if (null != containerWidth) {
    const obj2 = { width: containerWidth };
    tmp10 = obj2;
  }
  items1[1] = tmp10;
  let onyxContainerStyles;
  if (tmp3 === ThemeTypes.ONYX) {
    if (!useChatLayoutDefault().isChatBesideChannelList) {
      onyxContainerStyles = tmp4.onyxContainerStyles;
    }
  }
  const obj3 = { style: items1, children: null };
  items1[2] = onyxContainerStyles;
  const obj4 = { freeze, children: null };
  const obj5 = {
    collapsable: false,
    translateX,
    roundCorners: null == frame,
    pointerEvents: null,
    accessibilityElementsHidden: null,
    importantForAccessibility: null,
    children: null,
  };
  let str = "box-only";
  if (isActive) {
    str = "auto";
  }
  obj5.pointerEvents = str;
  obj5.accessibilityElementsHidden = !isActive;
  obj5.importantForAccessibility = "no-hide-descendants";
  obj5.children = closure_14(ChannelScreenNavigationTTIVisibility, {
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
      const obj = {
        value: tmp5,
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
      return gesture(ChatViewWidthContextDefault.Provider, obj);
    },
  });
  obj4.children = closure_14(ChannelScreenFrameContainerDefault, obj5);
  const items2 = [closure_14(Suspender.Freeze, obj4), focusChatPressableComponent];
  obj3.children = items2;
  return closure_15(_modDef1662.View, obj3);
});
let closure_27 = {
  code: "(function MainTabsChannelScreenStackTsx7(){let[translateX,maxWidth]=this.__closure;return translateX.get()<maxWidth;})",
};
let closure_28 = {
  code: "(function MainTabsChannelScreenStackTsx8(isCoveringMainChat,prev){let[index,mainTabsDisallowGesture]=this.__closure;if(isCoveringMainChat===prev)return;if(index!==1)return;mainTabsDisallowGesture.set(isCoveringMainChat);})",
};
let closure_29 = noop.memo(function ChannelScreen(cleanup) {
  ({
    guildId: c0,
    channelId: c1,
    subRouteId: dependencyMap,
    showCreateThread: _slicedToArray,
    transitionState,
  } = cleanup);
  cleanup = cleanup.cleanup;
  const isActive = cleanup.isActive;
  ({ parentFreezeValue, index } = cleanup);
  const highestFullyRenderedScreenIndex = cleanup.highestFullyRenderedScreenIndex;
  let obj5;
  ({ isNavigationTTIStackVisible, freeze } = cleanup);
  const tmp3 = useThemeDefault();
  const tmp4 = closure_16();
  const navigation = require("Link").useNavigation();
  transitionState.useRef(false);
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
  const obj3 = { canDrag: null, onVisibilityChange: null, onDragStart: null, startShown: false };
  const obj = require("Link");
  obj3.canDrag = transitionState !== require("native").TransitionStates.YEETED;
  obj3.onVisibilityChange = callback;
  obj3.onDragStart = require("ChatInputUtils").dismissKeyboard;
  const tmp8Result = useMainTabsPanelsGestureDefault(obj3);
  ({ isDragging, translateX, maxWidth } = tmp8Result);
  ({ gesture, panelGestureContext, movePanel } = tmp8Result);
  const tmp10 = useIsCompletelyCovered(index, highestFullyRenderedScreenIndex, translateX);
  const items1 = [closure_27, translateX, maxWidth];
  _require = undefined;
  importDefault = undefined;
  [tmp11, tmp12, tmp13] = items1;
  class MainTabsChannelScreenStackTsx7 {
    constructor() {
      return closure_0.get() < closure_1;
    }
  }
  const items2 = [tmp12, tmp13];
  MainTabsChannelScreenStackTsx7.__closure = items2;
  MainTabsChannelScreenStackTsx7.__workletHash = 3557207088057;
  MainTabsChannelScreenStackTsx7.__initData = tmp11;
  const items3 = [closure_28, index, transitionState.useContext(MainTabsNavigatorPanelContextDefault).disallowGesture];
  _require = undefined;
  importDefault = undefined;
  [tmp14, tmp15, tmp16] = items3;
  class MainTabsChannelScreenStackTsx8 {
    constructor(arg0, arg1) {
      tmp = cleanup !== arg1;
      if (tmp) {
        tmp2 = closure_0;
        num = 1;
        tmp = 1 === closure_0;
      }
      if (tmp) {
        tmp3 = closure_1;
        result = closure_1.set(cleanup);
      }
      return;
    }
  }
  const items4 = [tmp15, tmp16];
  MainTabsChannelScreenStackTsx8.__closure = items4;
  MainTabsChannelScreenStackTsx8.__workletHash = 16536080514711;
  MainTabsChannelScreenStackTsx8.__initData = tmp14;
  const animatedReaction = require("../../../../../_runtime/metro/01662__.js").useAnimatedReaction(
    MainTabsChannelScreenStackTsx7,
    MainTabsChannelScreenStackTsx8,
  );
  obj5 = { cleanup, movePanel };
  transitionState.useRef(obj5);
  const effect = transitionState.useEffect(() => {
    closure_11.current = obj5;
  });
  const items5 = [transitionState];
  const effect1 = transitionState.useEffect(() => {
    const current = ref2.current;
    const movePanel = current.movePanel;
    if (transitionState !== native.TransitionStates.MOUNTED) {
      if (transitionState !== native.TransitionStates.ENTERED) {
        if (ref.current) {
          current.cleanup();
        } else {
          tmp5.current = true;
          movePanel(false, false, 0, true);
        }
      }
    }
    movePanel(true, false, 0, false);
  }, items5);
  const obj4 = require("../../../../../_runtime/metro/01662__.js");
  const mainTabsChannelScreenStyles = require("useMainTabsChannelScreenStyles").useMainTabsChannelScreenStyles(
    isDragging,
    translateX,
    maxWidth,
    tmp10,
    parentFreezeValue,
  );
  const obj6 = { gesture, children: null };
  const obj7 = { value: panelGestureContext, children: null };
  const items6 = [mainTabsChannelScreenStyles];
  let onyxContainerStyles;
  if (tmp3 === ThemeTypes.ONYX) {
    if (!useChatLayoutDefault().isChatBesideChannelList) {
      onyxContainerStyles = tmp4.onyxContainerStyles;
    }
  }
  const obj8 = {
    style: items6,
    accessibilityElementsHidden: !isActive,
    importantForAccessibility: "no-hide-descendants",
    children: null,
  };
  items6[1] = onyxContainerStyles;
  const obj9 = {
    freeze,
    children: closure_14(ChannelScreenNavigationTTIVisibility, {
      translateX,
      maxWidth,
      highestFullyRenderedScreenIndex,
      index,
      isStackVisible: isNavigationTTIStackVisible,
      children(isNavigationTTIVisible) {
        return gesture(StandaloneChannelScreenDefault, {
          guildId,
          channelId,
          subRouteId,
          isActive,
          isNavigationTTIVisible,
          showCreateThread,
          isNavigationScreen: true,
          frame: null,
          screenIndex: index,
        });
      },
    }),
  };
  const items7 = [
    closure_14(require("Suspender").Freeze, obj9),
    closure_14(require("ChannelScreenFrameContainer").ChannelScreenFrameTopBorder, {}),
  ];
  obj8.children = items7;
  obj7.children = closure_15(_modDef1662.View, obj8);
  obj6.children = closure_14(require("MainTabsNavigatorPanelContext").MainTabsChannelScreenStackContext.Provider, obj7);
  return closure_14(require("LegacyBaseButton").GestureDetector, obj6);
});
let closure_31 = {
  code: "(function MainTabsChannelScreenStackTsx9(){let[translateX,maxWidth,savingProjectList,isDragging]=this.__closure;if(translateX.get()===maxWidth)return'hidden';return savingProjectList&&isDragging.get()?'dragging':'visible';})",
};
let closure_32 = {
  code: "(function MainTabsChannelScreenStackTsx10(value,prev){let[scheduleOnRN,setPanelState]=this.__closure;if(value===prev)return;scheduleOnRN(setPanelState,value);})",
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
  let memo;
  closure_13 = undefined;
  let sharedValue;
  value = screens[0];
  let type;
  if (value != null) {
    type = value.type;
  }
  let tmp7 = type === require("useChannelScreensFromNavigation").ChannelScreenType.BACKGROUND_SAVED;
  if (tmp7) {
    tmp7 = value.channelId === memo.CONJURE_PROJECT;
  }
  let tmp3 = useColorThemeBackgroundDefault();
  [tmp10, tmp11] = translateX.useState(() => {
    let str = "visible";
    if (translateX.get() === maxWidth) {
      str = "hidden";
    }
    return str;
  });
  const tmp9 = _slicedToArray(
    translateX.useState(() => {
      let str = "visible";
      if (translateX.get() === maxWidth) {
        str = "hidden";
      }
      return str;
    }),
    2,
  );
  items = [closure_31, translateX, maxWidth, tmp7, isDragging];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  _slicedToArray = undefined;
  [tmp12, tmp13, tmp14, tmp15, tmp16] = items;
  class MainTabsChannelScreenStackTsx9 {
    constructor() {
      str = "hidden";
      if (closure_0.get() !== closure_1) {
        tmp = closure_2;
        str2 = "visible";
        str3 = "visible";
        if (closure_2) {
          tmp2 = closure_3;
          str3 = "visible";
          if (closure_3.get()) {
            str3 = "dragging";
          }
        }
        str = str3;
      }
      return str;
    }
  }
  const items1 = [tmp13, tmp14, tmp15, tmp16];
  MainTabsChannelScreenStackTsx9.__closure = items1;
  MainTabsChannelScreenStackTsx9.__workletHash = 584252512390;
  MainTabsChannelScreenStackTsx9.__initData = tmp12;
  const items2 = [closure_32, require("../../../../../_runtime/metro/01715__.js").scheduleOnRN, tmp11];
  _require = undefined;
  importDefault = undefined;
  [tmp17, tmp18, tmp19] = items2;
  class MainTabsChannelScreenStackTsx10 {
    constructor(arg0, arg1) {
      if (screens !== arg1) {
        tmp = closure_0;
        tmp2 = closure_1;
        tmp3 = closure_0(closure_1, screens);
      }
      return;
    }
  }
  const items3 = [tmp18, tmp19];
  MainTabsChannelScreenStackTsx10.__closure = items3;
  MainTabsChannelScreenStackTsx10.__workletHash = 12465090429960;
  MainTabsChannelScreenStackTsx10.__initData = tmp17;
  const animatedReaction = require("../../../../../_runtime/metro/01662__.js").useAnimatedReaction(
    MainTabsChannelScreenStackTsx9,
    MainTabsChannelScreenStackTsx10,
  );
  const items4 = [screens];
  memo = obj.useMemo(() => {
    const atResult = _undefined.at(-1);
    let type;
    if (atResult != null) {
      type = atResult.type;
    }
    let channelId = null;
    if (type === useChannelScreensFromNavigation.ChannelScreenType.DEFAULT) {
      channelId = atResult.channelId;
    }
    return channelId;
  }, items4);
  const items5 = [screenStackVisible, memo];
  const effect = obj.useEffect(() => {
    let tmp2 = null;
    if (c2) {
      tmp2 = memo;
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
  const tmp25 = useBackgroundConjureAppChannelIdsDefault();
  closure_13 = tmp25;
  const tmp6Result = require("../../../../../_runtime/metro/01662__.js");
  let obj2 = { value, shouldUpdate: null };
  let tmp26 = !tmp7;
  if (tmp7) {
    tmp26 = "visible" !== tmp10;
  }
  obj2.shouldUpdate = tmp26;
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
    shouldFreeze = "hidden" === tmp10;
  }
  if (shouldFreeze) {
    let tmp29 = null == value;
    if (!tmp29) {
      tmp29 = value.type !== tmp6(18729).ChannelScreenType.DEFAULT;
    }
    shouldFreeze = tmp29;
  }
  if (shouldFreeze) {
    shouldFreeze = !screens.some((channelId) => closure_13.includes(channelId.channelId));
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
    tmp25,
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
  ];
  let channelId;
  const callback = obj.useCallback((arg0, channelId, transitionState, cleanup) => {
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
      let tmp14 = c1;
      if (c1) {
        tmp14 = NumberResult === _undefined.length - 1;
      }
      obj.isActive = tmp14;
      obj.isNavigationTTIStackVisible = isNavigationTTIStackVisible;
      let tmp18 = NumberResult < _undefined.length - 2;
      if (tmp18) {
        tmp18 = !closure_13.includes(channelId.channelId);
      }
      obj.freeze = tmp18;
      obj.containerWidth = firstScreenWidth;
      obj.frame = firstScreenFrame;
      obj.parentFreezeValue = sharedValue;
      obj.maxWidth = maxWidth;
      obj.highestFullyRenderedScreenIndex = highestFullyRenderedScreenIndex;
      const obj2 = { screen: channelId, children: gesture(closure_26, obj, arg0) };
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
        tmp5 = !closure_13.includes(channelId.channelId);
      }
      obj5.freeze = tmp5;
      obj5.highestFullyRenderedScreenIndex = highestFullyRenderedScreenIndex;
      return gesture(closure_29, obj5, arg0);
    }
  }, items8);
  if (value != null) {
    channelId = value.channelId;
  }
  if (channelId == null) {
    channelId = null;
  }
  translateX.useRef(channelId);
  translateX.useRef(null);
  let type1;
  if (value != null) {
    type1 = value.type;
  }
  const items9 = [type1];
  let channelId1;
  if (value != null) {
    channelId1 = value.channelId;
  }
  items9[1] = channelId1;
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
  let tmp39 = screens;
  if (tmp7) {
    tmp39 = screens;
    if ("visible" === tmp10) {
      const items10 = [previousWhen];
      tmp39 = items10;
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
    children: sharedValue(require("native").TransitionGroup, {
      items: tmp39,
      renderItem: callback,
      getItemKey: getKey,
    }),
  };
  obj4.children = sharedValue(require("native").ThemeContextProvider, obj5);
  obj3.children = sharedValue(highestFullyRenderedScreenIndex, obj4);
  return sharedValue(require("Suspender").Freeze, obj3);
});
