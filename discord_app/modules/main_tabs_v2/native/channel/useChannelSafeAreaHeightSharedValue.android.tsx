// === Module 12135: useChannelSafeAreaHeightSharedValue ===

// Module 12135 (useChannelSafeAreaHeightSharedValue)
import nativeDefault from "native" /* 575 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1637 */;
import useToken from "useToken" /* 5916 */;
import spring_spring from "spring/spring" /* 5936 */;
import VoicePanelDockLayout from "VoicePanelDockLayout" /* 12136 */;
import MainTabsNavigatorPanelContextDefault from "MainTabsNavigatorPanelContext" /* 12143 */;
import useSafeAreaInsetsSharedValueDefault from "useSafeAreaInsetsSharedValue" /* 12144 */;
import useSafeAreaBottomKeyboardInfoControllerDefault from "useSafeAreaBottomKeyboardInfoController" /* 12146 */;
import useKeyboardActionSheetHeightDefault from "useKeyboardActionSheetHeight" /* 12147 */;
import VoicePanelSheetMorph from "VoicePanelSheetMorph" /* 12149 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
let closure_4 = { code: "(function useChannelSafeAreaHeightSharedValueAndroidTsx1(){let[dockHeightValue,chatInputSpaceBottom,keyboardOpenOrOpening,keyboardWillOpenSharedValue,keyboardOpenedHeight,insets,keyboardTypeSharedValue,workletKeyboardTypesSystem,customKeyboardSheetHeightSV]=this.__closure;const dockSpace=dockHeightValue.get();function resolveBottom(bottom){return Math.max(bottom,chatInputSpaceBottom,dockSpace);}if(keyboardOpenOrOpening.get()||keyboardWillOpenSharedValue.get()){const systemKeyboardHeight=keyboardOpenedHeight.get();if(systemKeyboardHeight<=0){return resolveBottom(insets.get().bottom);}return systemKeyboardHeight;}if(keyboardTypeSharedValue.get()===workletKeyboardTypesSystem){return resolveBottom(insets.get().bottom);}return customKeyboardSheetHeightSV.get();})" };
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
  const sharedValue1 = require("module_1662").useSharedValue(channelDockHeight);
  const obj7 = require("module_1662");
  const isChannelFullyOpen = require("useIsChannelFullyOpen").getIsChannelFullyOpen(noop.useContext(MainTabsNavigatorPanelContextDefault));
  items = [channelDockHeight, sharedValue1, isChannelFullyOpen];
  const effect = noop.useEffect(() => {
    if (c2) {
      let withSpringResult = spring_spring.withSpring(c0, VoicePanelSheetMorph.DOCK_SPACE_SPRING_CONFIG);
    } else {
      withSpringResult = c0;
    }
    const result = _undefined2.set(withSpringResult);
  }, items);
  const obj8 = require("useIsChannelFullyOpen");
  const items1 = [c4, sharedValue1, token, keyboardOpenOrOpening, keyboardWillOpenSharedValue, keyboardOpenedHeight, tmp, keyboardTypeSharedValue, require("KeyboardTypes").KeyboardTypes.SYSTEM, sharedValue];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  noop = undefined;
  c4 = undefined;
  c5 = undefined;
  c6 = undefined;
  c7 = undefined;
  c8 = undefined;
  [tmp11, tmp12, tmp13, tmp14, tmp15, tmp16, tmp17, tmp18, tmp19, tmp20] = items1;
  function useChannelSafeAreaHeightSharedValueAndroidTsx1() {
    value = _undefined.get();
    if (!_undefined3.get()) {
      if (!_undefined4.get()) {
        if (_undefined7.get() === c7) {
          const _Math = Math;
          let bound = Math.max(_undefined6.get().bottom, c1, value);
        } else {
          bound = _undefined8.get();
        }
        return bound;
      }
    }
    let value2 = _undefined5.get();
    if (value2 <= 0) {
      const _Math2 = Math;
      value2 = Math.max(_undefined6.get().bottom, c1, value);
    }
    return value2;
  }
  const items2 = [tmp12, tmp13, tmp14, tmp15, tmp16, tmp17, tmp18, tmp19, tmp20];
  useChannelSafeAreaHeightSharedValueAndroidTsx1.__closure = items2;
  useChannelSafeAreaHeightSharedValueAndroidTsx1.__workletHash = 10433930952968;
  useChannelSafeAreaHeightSharedValueAndroidTsx1.__initData = tmp11;
  return require("module_1662").useDerivedValue(useChannelSafeAreaHeightSharedValueAndroidTsx1);
};
export function useChannelSafeAreaRestingHeight() {
  const token = useToken.useToken(nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_OFFSET_MINIMUM);
  return Math.max(useSafeAreaInsetsDefault().bottom, token, VoicePanelDockLayout.useChannelDockHeight());
}