// discord_app/modules/main_tabs_v2/native/channel/useChannelSafeAreaHeightSharedValue.android.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import useSafeAreaInsetsDefault from "../../../safe_area/useSafeAreaInsets.native.tsx";
import useToken from "../../../../design/tokens/native/useToken.tsx";
import spring_spring from "../../../../design/animation/reanimated/spring/spring.tsx";
import VoicePanelDockLayout from "../../../voice_panel/native/dock/VoicePanelDockLayout.tsx";
import MainTabsNavigatorPanelContextDefault from "../panels/MainTabsNavigatorPanelContext.tsx";
import ConjureConnectedAppsDock from "../../../conjure/background_frames/native/ConjureConnectedAppsDock.tsx";
import useSafeAreaInsetsSharedValueDefault from "../../../safe_area/useSafeAreaInsetsSharedValue.native.tsx";
import useSafeAreaBottomKeyboardInfoControllerDefault from "useSafeAreaBottomKeyboardInfoController.tsx";
import useKeyboardActionSheetHeightDefault from "../../../action_sheet/native/useKeyboardActionSheetHeight.tsx";
import VoicePanelSheetMorph from "../../../voice_panel/native/dock/VoicePanelSheetMorph.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
let closure_4 = {
  code: "(function useChannelSafeAreaHeightSharedValueAndroidTsx1(){let[dockHeightValue,connectedAppsInsetValue,chatInputSpaceBottom,keyboardOpenOrOpening,keyboardWillOpenSharedValue,keyboardOpenedHeight,insets,keyboardTypeSharedValue,workletKeyboardTypesSystem,customKeyboardSheetHeightSV]=this.__closure;const dockSpace=dockHeightValue.get();const connectedAppsSpace=connectedAppsInsetValue.get();function resolveBottom(bottom){return Math.max(bottom,chatInputSpaceBottom,dockSpace)+connectedAppsSpace;}if(keyboardOpenOrOpening.get()||keyboardWillOpenSharedValue.get()){const systemKeyboardHeight=keyboardOpenedHeight.get();if(systemKeyboardHeight<=0){return resolveBottom(insets.get().bottom);}return systemKeyboardHeight;}if(keyboardTypeSharedValue.get()===workletKeyboardTypesSystem){return resolveBottom(insets.get().bottom);}return customKeyboardSheetHeightSV.get();})",
};
const size = fn(2);
let result = size.fileFinishedImporting(
  "modules/main_tabs_v2/native/channel/useChannelSafeAreaHeightSharedValue.android.tsx",
);

export default function useChannelSafeAreaHeightSharedValue() {
  const tmp = useSafeAreaInsetsSharedValueDefault();
  ({ keyboardOpenOrOpening, keyboardOpenedHeight } = useSafeAreaBottomKeyboardInfoControllerDefault());
  const tmp2 = useSafeAreaBottomKeyboardInfoControllerDefault();
  const keyboardTypeSharedValue = require("useKeyboardType").useKeyboardTypeSharedValue();
  let obj = require("useKeyboardType");
  const keyboardWillOpenSharedValue = require("useKeyboardType").useKeyboardWillOpenSharedValue();
  const minimum = useKeyboardActionSheetHeightDefault().minimum;
  const obj2 = require("useKeyboardType");
  const sharedValue = require("../../../../../_runtime/metro/01662__.js").useSharedValue(minimum);
  let result = sharedValue.set(minimum);
  const obj3 = require("../../../../../_runtime/metro/01662__.js");
  const token = require("useToken").useToken(nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_OFFSET_MINIMUM);
  const obj5 = require("useToken");
  const channelDockHeight = require("VoicePanelDockLayout").useChannelDockHeight();
  _require = channelDockHeight;
  const obj6 = require("VoicePanelDockLayout");
  const connectedConjureAppsChatInset = require("ConjureConnectedAppsDock").useConnectedConjureAppsChatInset();
  const obj7 = require("ConjureConnectedAppsDock");
  const sharedValue1 = require("../../../../../_runtime/metro/01662__.js").useSharedValue(channelDockHeight);
  const obj8 = require("../../../../../_runtime/metro/01662__.js");
  const sharedValue2 = require("../../../../../_runtime/metro/01662__.js").useSharedValue(
    connectedConjureAppsChatInset,
  );
  noop = sharedValue2;
  const obj9 = require("../../../../../_runtime/metro/01662__.js");
  const isChannelFullyOpen = require("useIsChannelFullyOpen").getIsChannelFullyOpen(
    noop.useContext(MainTabsNavigatorPanelContextDefault),
  );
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
  const items2 = [
    c4,
    sharedValue1,
    sharedValue2,
    token,
    keyboardOpenOrOpening,
    keyboardWillOpenSharedValue,
    keyboardOpenedHeight,
    tmp,
    keyboardTypeSharedValue,
    require("KeyboardTypes").KeyboardTypes.SYSTEM,
    sharedValue,
  ];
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
  return require("../../../../../_runtime/metro/01662__.js").useDerivedValue(
    useChannelSafeAreaHeightSharedValueAndroidTsx1,
  );
}
export function useChannelSafeAreaRestingHeight() {
  const token = useToken.useToken(nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_OFFSET_MINIMUM);
  const channelDockHeight = VoicePanelDockLayout.useChannelDockHeight();
  const connectedConjureAppsChatInset = ConjureConnectedAppsDock.useConnectedConjureAppsChatInset();
  return Math.max(useSafeAreaInsetsDefault().bottom, token, channelDockHeight) + connectedConjureAppsChatInset;
}
