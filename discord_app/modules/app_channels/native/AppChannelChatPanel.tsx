// discord_app/modules/app_channels/native/AppChannelChatPanel.tsx
import DispatcherDefault from "../../../Dispatcher.tsx";
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import KeyboardUIStore from "../../keyboard/native/KeyboardUIStore.native.tsx";
import KeyboardTypes from "../../keyboard/native/KeyboardTypes.tsx";
import useSafeAreaInsetsDefault from "../../safe_area/useSafeAreaInsets.native.tsx";
import _modDef1662 from "../../../../_runtime/metro/01662__.js";
import useChatLayoutDefault from "../../chat/native/useChatLayout.tsx";
import ChatInputUtils from "../../../utils/native/ChatInputUtils.tsx";
import useThemeDefault from "../../../hooks/useTheme.tsx";
import MessageManagerDefault from "../../messages/MessageManager.tsx";
import useChatWidthDefault from "../../chat/native/useChatWidth.tsx";
import useMainTabsPanelsGestureDefault from "../../main_tabs_v2/native/panels/useMainTabsPanelsGesture.tsx";
import useAppChannelBackPressHandlerDefault from "useAppChannelBackPressHandler.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
get_ActivityIndicator = fn(17);
({ View: hasOwnProperty, StyleSheet } = get_ActivityIndicator);
const AppChannelChatPanelStore = fn(9311);
({ registerAppChannelChatPanelController: closure_6, setAppChannelChatPanelOpenState: metroImportDefault } =
  AppChannelChatPanelStore);
const Constants = fn(1071);
({
  AnalyticsObjectTypes: closure_8,
  AnalyticsObjects: closure_9,
  AnalyticsSections: closure_10,
  ME: closure_11,
  ThemeTypes: closure_12,
} = Constants);
const MainTabsV2Constants = fn(9286);
({ MIN_HEADER_HEIGHT: map1, ONYX_BORDER_WIDTH } = MainTabsV2Constants);
const jsxProd = fn(21);
({ jsx: closure_15, jsxs: closure_16 } = jsxProd);
const createStyles = fn(5398);
let obj2 = {
  container: { flex: 1 },
  appContent: { flex: 1 },
  chatPanel: null,
  onyxBorder: null,
  onyxRightOverflow: null,
  headerWrapper: null,
  headerActions: null,
  chatBody: null,
};
let obj3 = {};
const merged = Object.assign(StyleSheet.absoluteFillObject);
obj3.backgroundColor = nativeDefault.colors.BACKGROUND_BASE_LOWER;
obj2.chatPanel = obj3;
obj2.onyxBorder = { borderLeftWidth: ONYX_BORDER_WIDTH, borderColor: nativeDefault.colors.BORDER_SUBTLE };
obj2.onyxRightOverflow = { right: -ONYX_BORDER_WIDTH };
let obj4 = { borderLeftWidth: ONYX_BORDER_WIDTH, borderColor: nativeDefault.colors.BORDER_SUBTLE };
obj2.headerWrapper = {
  zIndex: 1,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER,
  flexDirection: "row",
  alignItems: "center",
  flexShrink: 0,
  borderBottomWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
};
let obj5 = {
  zIndex: 1,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER,
  flexDirection: "row",
  alignItems: "center",
  flexShrink: 0,
  borderBottomWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
};
obj2.headerActions = { marginRight: nativeDefault.space.PX_16 };
let obj6 = { marginRight: nativeDefault.space.PX_16 };
obj2.chatBody = { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER };
let closure_17 = createStyles.createStyles(obj2);
let closure_18 = {
  code: "(function AppChannelChatPanelTsx1(){let[maxWidth,translateX]=this.__closure;return maxWidth-translateX.get();})",
};
let closure_19 = {
  code: "(function AppChannelChatPanelTsx2(){let[shownPixels]=this.__closure;return shownPixels.get()>0;})",
};
let closure_20 = {
  code: "(function AppChannelChatPanelTsx3(isVisible,wasVisible){let[mainDisallowGesture,stackDisallowGesture,panelDisallowGesture]=this.__closure;var _stackDisallowGesture;if(isVisible===wasVisible)return;mainDisallowGesture.set(isVisible);(_stackDisallowGesture=stackDisallowGesture)===null||_stackDisallowGesture===void 0||_stackDisallowGesture.set(isVisible);if(!isVisible){panelDisallowGesture.set(false);}})",
};
let closure_21 = {
  code: "(function AppChannelChatPanelTsx4(){let[isChatLockedOpen,mainTranslateX,stackTranslateX]=this.__closure;return!isChatLockedOpen&&mainTranslateX.get()>0||stackTranslateX!=null&&stackTranslateX.get()>0;})",
};
let closure_22 = {
  code: "(function AppChannelChatPanelTsx5(isInactive,wasInactive){let[panelDisallowGesture]=this.__closure;if(isInactive===wasInactive)return;panelDisallowGesture.set(isInactive);})",
};
let closure_23 = {
  code: "(function AppChannelChatPanelTsx6(){let[theme,workletThemeTypesOnyx,isChatBesideChannelList,translateX,ONYX_BORDER_WIDTH]=this.__closure;if(theme!==workletThemeTypesOnyx||isChatBesideChannelList)return translateX.get();return translateX.get()-ONYX_BORDER_WIDTH;})",
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/app_channels/native/AppChannelChatPanel.tsx");

export default function AppChannelChatPanel(channel) {
  channel = channel.channel;
  _require = channel;
  let isActive = channel.isActive;
  importDefault = isActive;
  const canOpenChat = channel.canOpenChat;
  dependencyMap = canOpenChat;
  const bottomBarZone = channel.bottomBarZone;
  c3 = bottomBarZone;
  gesture = undefined;
  movePanel = undefined;
  let derivedStateFromSharedValue;
  let gesture2;
  let disallowGesture;
  let gesture1;
  let disallowGesture1;
  let disallowGesture2;
  let callback4;
  let callback5;
  closure_25 = undefined;
  ({ screenIndex, children } = channel);
  let tmp = derivedStateFromSharedValue();
  noop = tmp;
  let tmp4 = useThemeDefault();
  closure_5 = tmp4;
  const top = useSafeAreaInsetsDefault().top;
  const gradientTop = require("ClientThemesOverrides").useGradientTop();
  let obj = require("ClientThemesOverrides");
  ({ isChatBesideChannelList, isChatLockedOpen } = useChatLayoutDefault());
  const tmp8 = useChatWidthDefault(screenIndex);
  closure_8 = tmp8;
  items = [tmp4, tmp8];
  const tmp7 = useChatLayoutDefault();
  const memo = noop.useMemo(() => {
    if (closure_5 === constants4.ONYX) {
      let sum = closure_8 + ONYX_BORDER_WIDTH;
    } else {
      sum = closure_8;
    }
    return sum;
  }, items);
  const ref = noop.useRef(null);
  const sharedValue = require("../../../../_runtime/metro/01662__.js").useSharedValue(bottomBarZone);
  const items1 = [bottomBarZone, sharedValue];
  const effect = noop.useEffect(() => {
    const result = sharedValue.set(c3);
  }, items1);
  const tmp13 = c3(noop.useState(false), 2);
  let current = tmp13[0];
  closure_11 = tmp13[1];
  constants4 = noop.useRef(false);
  noop.useRef(false);
  const items2 = [current];
  const layoutEffect = noop.useLayoutEffect(() => {
    closure_12.current = current;
  }, items2);
  const callback = noop.useCallback(() => {
    if (!ref.current) {
      tmp.current = true;
      closure_11(true);
    }
  }, []);
  const items3 = [, ,];
  ({ guild_id: arr4[0], id: arr4[1] } = channel);
  items3[2] = callback;
  const items4 = [callback];
  const callback1 = noop.useCallback(() => {
    ChatInputUtils.dismissKeyboard();
    if (null != obj2.getBestActiveInput()) {
      const obj3 = { type: KeyboardTypes.KeyboardTypes.SYSTEM };
      KeyboardUIStore.setKeyboardType(obj3);
      const tmpResult = KeyboardUIStore;
    }
    callback();
    if (!ref2.current) {
      let guild_id = null;
      if (_undefined.guild_id !== closure_2_11) {
        guild_id = _undefined.guild_id;
      }
      const obj4 = { guildId: guild_id, channelId: _undefined.id };
      const messages = MessageManagerDefault.fetchMessages(obj4);
    }
    obj2 = ChatInputUtils;
  }, items3);
  const items5 = [channel.id];
  const callback2 = noop.useCallback((arg0) => {
    if (arg0) {
      callback();
    } else {
      ChatInputUtils.dismissKeyboard();
      if (null != obj2.getBestActiveInput()) {
        const obj3 = { type: KeyboardTypes.KeyboardTypes.SYSTEM };
        KeyboardUIStore.setKeyboardType(obj3);
        const tmpResult = KeyboardUIStore;
      }
      obj2 = ChatInputUtils;
    }
  }, items4);
  const callback3 = noop.useCallback((rect) => {
    metroImportDefault(_undefined.id, rect);
    if (rect) {
      const obj3 = { type: "TRY_ACK", location: null, channelId: null };
      const obj4 = {
        section: constants3.CHANNEL,
        object: constants2.ACK_CHANNEL_SELECT_SAME_CHANNEL_DISPATCH,
        objectType: constants.ACK_AUTOMATIC,
      };
      obj3.location = obj4;
      obj3.channelId = _undefined.id;
      DispatcherDefault.dispatch(obj3);
    } else {
      ChatInputUtils.dismissKeyboard();
      if (null != obj2.getBestActiveInput()) {
        const obj6 = { type: KeyboardTypes.KeyboardTypes.SYSTEM };
        KeyboardUIStore.setKeyboardType(obj6);
        const tmp3Result = KeyboardUIStore;
      }
      closure_11(false);
      obj2 = ChatInputUtils;
    }
  }, items5);
  let tmp21 = isActive;
  let obj3 = require("../../../../_runtime/metro/01662__.js");
  if (isActive) {
    tmp21 = canOpenChat;
  }
  const tmp20Result = useMainTabsPanelsGestureDefault({
    canDrag: tmp21,
    onDragStart: callback1,
    onPreMovement: callback2,
    onVisibilityChange: callback3,
    startShown: false,
    cancelOnSwipeRightFromStart: true,
    closedTrailingEdgeOnly: true,
    closedFullSwipeZoneY: sharedValue,
    openWidth: memo,
  });
  gesture = tmp20Result.gesture;
  ({ translateX, movePanel } = tmp20Result);
  ({ maxWidth, panelGestureContext, isDragging } = tmp20Result);
  const items6 = [gesture2, maxWidth, translateX];
  _require = undefined;
  importDefault = undefined;
  [tmp23, tmp24, tmp25] = items6;
  class AppChannelChatPanelTsx1 {
    constructor() {
      return closure_0 - closure_1.get();
    }
  }
  const items7 = [tmp24, tmp25];
  AppChannelChatPanelTsx1.__closure = items7;
  AppChannelChatPanelTsx1.__workletHash = 7155861442218;
  AppChannelChatPanelTsx1.__initData = tmp23;
  const derivedValue = require("../../../../_runtime/metro/01662__.js").useDerivedValue(AppChannelChatPanelTsx1);
  const tmp5Result = require("../../../../_runtime/metro/01662__.js");
  derivedStateFromSharedValue = require("useStateFromSharedValue").useDerivedStateFromSharedValue(
    derivedValue,
    (arg0) => arg0 > 0,
  );
  const items8 = [derivedStateFromSharedValue];
  const layoutEffect1 = obj2.useLayoutEffect(() => {
    closure_13.current = derivedStateFromSharedValue;
  }, items8);
  const context = obj2.useContext(tmp2(12304));
  gesture2 = context.gesture;
  disallowGesture = context.disallowGesture;
  const context1 = obj2.useContext(tmp5(12304).MainTabsChannelScreenStackContext);
  gesture1 = undefined;
  if (context1 != null) {
    gesture1 = context1.gesture;
  }
  disallowGesture1 = undefined;
  if (context1 != null) {
    disallowGesture1 = context1.disallowGesture;
  }
  let translateX1;
  if (context1 != null) {
    translateX1 = context1.translateX;
  }
  disallowGesture2 = panelGestureContext.disallowGesture;
  const items9 = [gesture, gesture2, gesture1];
  const memo1 = obj2.useMemo(() => {
    if (null == gesture1) {
      let result = gesture.simultaneousWithExternalGesture(gesture2);
    } else {
      result = gesture.simultaneousWithExternalGesture(gesture2, tmp);
    }
    return result;
  }, items9);
  const tmp5Result7 = require("useStateFromSharedValue");
  const items10 = [disallowGesture, derivedValue];
  _require = undefined;
  [tmp35, tmp36] = items10;
  class AppChannelChatPanelTsx2 {
    constructor() {
      return closure_0.get() > 0;
    }
  }
  const items11 = [tmp36];
  AppChannelChatPanelTsx2.__closure = items11;
  AppChannelChatPanelTsx2.__workletHash = 5592977887302;
  AppChannelChatPanelTsx2.__initData = tmp35;
  const items12 = [gesture1, disallowGesture, disallowGesture1, disallowGesture2];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  [tmp37, tmp38, tmp39, tmp40] = items12;
  class AppChannelChatPanelTsx3 {
    constructor(arg0, arg1) {
      if (channel !== arg1) {
        tmp = closure_0;
        result = closure_0.set(channel);
        obj = closure_1;
        tmp3 = null;
        if (closure_1 != null) {
          result1 = obj.set(channel);
        }
        if (!channel) {
          tmp5 = closure_2;
          flag = false;
          result2 = closure_2.set(false);
        }
      }
      return;
    }
  }
  const items13 = [tmp38, tmp39, tmp40];
  AppChannelChatPanelTsx3.__closure = items13;
  AppChannelChatPanelTsx3.__workletHash = 8815458654532;
  AppChannelChatPanelTsx3.__initData = tmp37;
  const animatedReaction = require("../../../../_runtime/metro/01662__.js").useAnimatedReaction(
    AppChannelChatPanelTsx2,
    AppChannelChatPanelTsx3,
  );
  const tmp5Result8 = require("../../../../_runtime/metro/01662__.js");
  const items14 = [disallowGesture1, isChatLockedOpen, context.translateX, translateX1];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  [tmp42, tmp43, tmp44, tmp45] = items14;
  class AppChannelChatPanelTsx4 {
    constructor() {
      tmp = !closure_0;
      if (!closure_0) {
        tmp2 = closure_1;
        num = 0;
        tmp = closure_1.get() > 0;
      }
      if (!tmp) {
        obj = closure_2;
        tmp3 = null;
        tmp4 = null != closure_2;
        if (tmp4) {
          num2 = 0;
          tmp4 = obj.get() > 0;
        }
        tmp = tmp4;
      }
      return tmp;
    }
  }
  const items15 = [tmp43, tmp44, tmp45];
  AppChannelChatPanelTsx4.__closure = items15;
  AppChannelChatPanelTsx4.__workletHash = 7283707335361;
  AppChannelChatPanelTsx4.__initData = tmp42;
  const items16 = [disallowGesture2, disallowGesture2];
  _require = undefined;
  [tmp46, tmp47] = items16;
  class AppChannelChatPanelTsx5 {
    constructor(arg0, arg1) {
      if (channel !== arg1) {
        tmp = closure_0;
        result = closure_0.set(channel);
      }
      return;
    }
  }
  const items17 = [tmp47];
  AppChannelChatPanelTsx5.__closure = items17;
  AppChannelChatPanelTsx5.__workletHash = 1877507336110;
  AppChannelChatPanelTsx5.__initData = tmp46;
  const animatedReaction1 = require("../../../../_runtime/metro/01662__.js").useAnimatedReaction(
    AppChannelChatPanelTsx4,
    AppChannelChatPanelTsx5,
  );
  const tmp5Result9 = require("../../../../_runtime/metro/01662__.js");
  const unmountEffect = require("useMountEffect").useUnmountEffect(() => {
    const result = disallowGesture2.set(false);
    const result1 = disallowGesture.set(false);
    if (disallowGesture1 != null) {
      const result2 = disallowGesture1.set(false);
    }
  });
  const items18 = [canOpenChat, callback, movePanel];
  callback4 = obj2.useCallback(() => {
    if (c2) {
      ChatInputUtils.dismissKeyboard();
      callback();
      movePanel(true, false, 0, true);
    }
  }, items18);
  const items19 = [movePanel];
  callback5 = obj2.useCallback(() => {
    ChatInputUtils.dismissKeyboard();
    if (null != obj2.getBestActiveInput()) {
      const obj3 = { type: KeyboardTypes.KeyboardTypes.SYSTEM };
      KeyboardUIStore.setKeyboardType(obj3);
      const tmpResult = KeyboardUIStore;
    }
    movePanel(false, false, 0, true);
    obj2 = ChatInputUtils;
  }, items19);
  closure_25 = obj2.useRef({ open: callback4, close: callback5 });
  const items20 = [callback4, callback5];
  const layoutEffect2 = obj2.useLayoutEffect(() => {
    closure_25.current = { open: callback4, close: callback5 };
  }, items20);
  const items21 = [canOpenChat, isActive, channel.id];
  const effect1 = obj2.useEffect(() => {
    if (c2) {
      if (c1) {
        const obj = {
          open() {
            current = ref.current;
            return current.open();
          },
          close() {
            current = ref.current;
            return current.close();
          },
        };
        return timestampProducer(_undefined.id, obj);
      }
    }
  }, items21);
  noop.useRef(isActive);
  const items22 = [canOpenChat, isActive, derivedStateFromSharedValue, callback5];
  const effect2 = obj2.useEffect(() => {
    current = ref3.current;
    ref3.current = current;
    let tmp = !c2;
    if (c2) {
      if (current) {
        current = !current;
      }
      tmp = current;
    }
    if (tmp) {
      tmp = derivedStateFromSharedValue;
    }
    if (tmp) {
      callback5();
    }
  }, items22);
  useAppChannelBackPressHandlerDefault({
    channel,
    isActive,
    isChatOpen: derivedStateFromSharedValue,
    onCloseChat: callback5,
  });
  const tmp5Result10 = require("useMountEffect");
  const items23 = [callback4, tmp4, constants4.ONYX, isChatBesideChannelList, translateX, callback];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  c3 = undefined;
  noop = undefined;
  [tmp57, tmp58, tmp59, tmp60, tmp61, tmp62] = items23;
  class AppChannelChatPanelTsx6 {
    constructor() {
      if (closure_0 === closure_1) {
        tmp = closure_2;
        if (!closure_2) {
          tmp2 = closure_3;
          tmp3 = closure_4;
          diff = closure_3.get() - closure_4;
        }
        return diff;
      }
      diff = closure_3.get();
      return;
    }
  }
  const items24 = [tmp58, tmp59, tmp60, tmp61, tmp62];
  AppChannelChatPanelTsx6.__closure = items24;
  AppChannelChatPanelTsx6.__workletHash = 3793543141880;
  AppChannelChatPanelTsx6.__initData = tmp57;
  const derivedValue1 = require("../../../../_runtime/metro/01662__.js").useDerivedValue(AppChannelChatPanelTsx6);
  const tmp5Result11 = require("../../../../_runtime/metro/01662__.js");
  const items25 = [tmp.headerWrapper, gradientTop, top];
  const mainTabsChannelScreenStyles = require("useMainTabsChannelScreenStyles").useMainTabsChannelScreenStyles(
    isDragging,
    derivedValue1,
    maxWidth,
  );
  const memo2 = obj2.useMemo(() => {
    items = [_undefined4.headerWrapper, gradientTop, { paddingTop: top, minHeight: top + state }];
    return items;
  }, items25);
  let obj4 = { gesture: memo1, children: null };
  let obj5 = { style: tmp.container, children: null };
  let obj6 = {
    style: tmp.appContent,
    accessibilityElementsHidden: derivedStateFromSharedValue,
    importantForAccessibility: null,
    children: null,
  };
  let str;
  if (derivedStateFromSharedValue) {
    str = "no-hide-descendants";
  }
  obj6.importantForAccessibility = str;
  const items26 = [
    children,
    gesture(require("MainTabsContentScrim").MainTabsContentScrim, { translateX: derivedValue1, maxWidth }),
  ];
  obj6.children = items26;
  const items27 = [movePanel(closure_5, obj6)];
  const items28 = [mainTabsChannelScreenStyles, tmp.chatPanel, ,];
  let onyxBorder;
  if (tmp4 === constants4.ONYX) {
    onyxBorder = tmp.onyxBorder;
  }
  items28[2] = onyxBorder;
  let onyxRightOverflow;
  if (!isChatBesideChannelList) {
    if (tmp4 === tmp56.ONYX) {
      onyxRightOverflow = tmp.onyxRightOverflow;
    }
  }
  const obj7 = {
    style: items28,
    pointerEvents: null,
    accessibilityElementsHidden: null,
    importantForAccessibility: null,
    onAccessibilityEscape: null,
    children: null,
  };
  items28[3] = onyxRightOverflow;
  let str2 = "none";
  if (derivedStateFromSharedValue) {
    str2 = "auto";
  }
  obj7.pointerEvents = str2;
  obj7.accessibilityElementsHidden = !derivedStateFromSharedValue;
  obj7.importantForAccessibility = "no-hide-descendants";
  let tmp73;
  if (derivedStateFromSharedValue) {
    tmp73 = callback5;
  }
  obj7.onAccessibilityEscape = tmp73;
  let tmp67Result = null;
  if (current) {
    const obj8 = { style: memo2, children: null };
    const obj9 = { onPress: callback5 };
    const items29 = [tmp66(tmp5(9287).PressableNavigatorBackIcon, obj9), ,];
    const obj10 = { channelId: channel.id, isNavigationScreen: true, screenIndex: "channel-secondary-view-chat" };
    items29[1] = tmp66(tmp2(15320), obj10);
    const obj11 = {
      containerStyle: tmp.headerActions,
      channelId: channel.id,
      isNavigationScreen: true,
      screenIndex: "channel-secondary-view-chat",
    };
    items29[2] = tmp66(tmp2(9304), obj11);
    obj8.children = items29;
    const items30 = [tmp67(tmp68, obj8)];
    const obj12 = { style: tmp.chatBody, children: null };
    const obj13 = {
      guildId: null,
      channelId: null,
      isActive: null,
      chatInputRef: null,
      screenIndex: "channel-secondary-view-chat",
    };
    ({ guild_id: obj20.guildId, id: obj20.channelId } = channel);
    if (isActive) {
      isActive = derivedStateFromSharedValue;
    }
    const obj14 = { children: null };
    obj13.isActive = isActive;
    obj13.chatInputRef = ref;
    obj12.children = tmp66(tmp2(12261), obj13);
    items30[1] = tmp66(tmp68, obj12);
    obj14.children = items30;
    tmp67Result = tmp67(tmp5(7827).LayerScope, obj14);
    const tmp2Result = tmp2(12261);
  }
  obj7.children = tmp67Result;
  items27[1] = gesture(_modDef1662.View, obj7);
  obj5.children = items27;
  obj4.children = movePanel(closure_5, obj5);
  return gesture(require("LegacyBaseButton").GestureDetector, obj4);
}
