// === Module 12140: useChannelSafeAreaHeightSharedValue ===

// Module 12140 (useChannelSafeAreaHeightSharedValue)
import nativeDefault from "native" /* 575 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1637 */;
import useToken from "useToken" /* 5917 */;
import spring_spring from "spring/spring" /* 5937 */;
import VoicePanelDockLayout from "VoicePanelDockLayout" /* 12141 */;
import MainTabsNavigatorPanelContextDefault from "MainTabsNavigatorPanelContext" /* 12150 */;
import ConjureConnectedAppsDock from "ConjureConnectedAppsDock" /* 12151 */;
import useSafeAreaInsetsSharedValueDefault from "useSafeAreaInsetsSharedValue" /* 12202 */;
import useSafeAreaBottomKeyboardInfoControllerDefault from "useSafeAreaBottomKeyboardInfoController" /* 12232 */;
import useKeyboardActionSheetHeightDefault from "useKeyboardActionSheetHeight" /* 12233 */;
import VoicePanelSheetMorph from "VoicePanelSheetMorph" /* 12235 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
let closure_4 = { code: "(function useChannelSafeAreaHeightSharedValueAndroidTsx1(){let[dockHeightValue,connectedAppsInsetValue,chatInputSpaceBottom,keyboardOpenOrOpening,keyboardWillOpenSharedValue,keyboardOpenedHeight,insets,keyboardTypeSharedValue,workletKeyboardTypesSystem,customKeyboardSheetHeightSV]=this.__closure;const dockSpace=dockHeightValue.get();const connectedAppsSpace=connectedAppsInsetValue.get();function resolveBottom(bottom){return Math.max(bottom,chatInputSpaceBottom,dockSpace)+connectedAppsSpace;}if(keyboardOpenOrOpening.get()||keyboardWillOpenSharedValue.get()){const systemKeyboardHeight=keyboardOpenedHeight.get();if(systemKeyboardHeight<=0){return resolveBottom(insets.get().bottom);}return systemKeyboardHeight;}if(keyboardTypeSharedValue.get()===workletKeyboardTypesSystem){return resolveBottom(insets.get().bottom);}return customKeyboardSheetHeightSV.get();})" };
const size = fn(2);
let result = size.fileFinishedImporting("modules/main_tabs_v2/native/channel/useChannelSafeAreaHeightSharedValue.android.tsx");

export default function useChannelSafeAreaHeightSharedValue() {
  const tmp = useSafeAreaInsetsSharedValueDefault();
  ({ keyboardOpenOrOpening, keyboardOpenedHeight } = useSafeAreaBottomKeyboardInfoControllerDefault());
  const tmp2 = useSafeAreaBottomKeyboardInfoControllerDefault();
  const keyboardTypeSharedValue = require("useKeyboardType").useKeyboardTypeSharedValue();
  let obj = require("useKeyboardType");
  const keyboardWillOpenSharedValue = require("useKeyboardType").useKeyboardWillOpenSharedValue();
  const minimum = useKeyboardActionSheetHeightDefault().minimum;
  const obj2 = require("useKeyboardType");
  const sharedValue = require("module_1662").useSharedValue(minimum);
  let result = sharedValue.set(minimum);
  const obj3 = require("module_1662");
  const token = require("useToken").useToken(nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_OFFSET_MINIMUM);
  const obj5 = require("useToken");
  const channelDockHeight = require("VoicePanelDockLayout").useChannelDockHeight();
  _require = channelDockHeight;
  const obj6 = require("VoicePanelDockLayout");
  const connectedConjureAppsChatInset = require("ConjureConnectedAppsDock").useConnectedConjureAppsChatInset();
  const obj7 = require("ConjureConnectedAppsDock");
  const sharedValue1 = require("module_1662").useSharedValue(channelDockHeight);
  const obj8 = require("module_1662");
  const sharedValue2 = require("module_1662").useSharedValue(connectedConjureAppsChatInset);
  noop = sharedValue2;
  const obj9 = require("module_1662");
  const isChannelFullyOpen = require("useIsChannelFullyOpen").getIsChannelFullyOpen(noop.useContext(MainTabsNavigatorPanelContextDefault));
  c4 = isChannelFullyOpen;
  items = [channelDockHeight, sharedValue1, isChannelFullyOpen];
  const effect = noop.useEffect(() => {
    if (c4) {
      let withSpringResult = spring_spring.withSpring(c0, VoicePanelSheetMorph.DOCK_SPACE_SPRING_CONFIG);
    } else {
      withSpringResult = c0;
    }
    const result = _undefined3.set(withSpringResult);
  }, items);
  const items1 = [connectedConjureAppsChatInset, sharedValue2, isChannelFullyOpen];
  const effect1 = noop.useEffect(() => {
    if (c4) {
      let withSpringResult = spring_spring.withSpring(c1, VoicePanelSheetMorph.DOCK_SPACE_SPRING_CONFIG);
    } else {
      withSpringResult = c1;
    }
    const result = _undefined4.set(withSpringResult);
  }, items1);
  const obj10 = require("useIsChannelFullyOpen");
  const items2 = [c4, sharedValue1, sharedValue2, token, keyboardOpenOrOpening, keyboardWillOpenSharedValue, keyboardOpenedHeight, tmp, keyboardTypeSharedValue, require("KeyboardTypes").KeyboardTypes.SYSTEM, sharedValue];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  noop = undefined;
  c4 = undefined;
  c5 = undefined;
  c6 = undefined;
  c7 = undefined;
  c8 = undefined;
  c9 = undefined;
  [tmp14, tmp15, tmp16, tmp17, tmp18, tmp19, tmp20, tmp21, tmp22, tmp23, tmp24] = items2;
  function useChannelSafeAreaHeightSharedValueAndroidTsx1() {
    value = _undefined.get();
    const value3 = _undefined2.get();
    if (!_undefined4.get()) {
      if (!_undefined5.get()) {
        if (_undefined8.get() === c8) {
          const _Math = Math;
          let sum = Math.max(_undefined7.get().bottom, c2, value) + value3;
        } else {
          sum = _undefined9.get();
        }
        return sum;
      }
    }
    let value4 = _undefined6.get();
    if (value4 <= 0) {
      const _Math2 = Math;
      value4 = Math.max(_undefined7.get().bottom, c2, value) + value3;
    }
    return value4;
  }
  const items3 = [tmp15, tmp16, tmp17, tmp18, tmp19, tmp20, tmp21, tmp22, tmp23, tmp24];
  useChannelSafeAreaHeightSharedValueAndroidTsx1.__closure = items3;
  useChannelSafeAreaHeightSharedValueAndroidTsx1.__workletHash = 16979102785717;
  useChannelSafeAreaHeightSharedValueAndroidTsx1.__initData = tmp14;
  return require("module_1662").useDerivedValue(useChannelSafeAreaHeightSharedValueAndroidTsx1);
};
export function useChannelSafeAreaRestingHeight() {
  const token = useToken.useToken(nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_OFFSET_MINIMUM);
  const channelDockHeight = VoicePanelDockLayout.useChannelDockHeight();
  const connectedConjureAppsChatInset = ConjureConnectedAppsDock.useConnectedConjureAppsChatInset();
  return Math.max(useSafeAreaInsetsDefault().bottom, token, channelDockHeight) + connectedConjureAppsChatInset;
}