// === Module 6993: LegacyBaseButton ===

// Module 6993 (LegacyBaseButton)
import _mod6998 from "module_6998" /* 6998 */;
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 7018 */;
import tapGestureHandlerProps from "tapGestureHandlerProps" /* 7019 */;
import managePanProps from "managePanProps" /* 7030 */;
import longPressGestureHandlerProps from "longPressGestureHandlerProps" /* 7031 */;
import _mod7032 from "module_7032" /* 7032 */;
import flingGestureHandlerProps from "flingGestureHandlerProps" /* 7034 */;
import nativeViewGestureHandlerProps from "nativeViewGestureHandlerProps" /* 7036 */;
import _mod7116 from "module_7116" /* 7116 */;
import _modDef7117 from "module_7117" /* 7117 */;
import LegacyScrollView from "LegacyScrollView" /* 7118 */;
import GestureHandlerRootViewDefault from "GestureHandlerRootView" /* 7119 */;
import _modDef7121 from "module_7121" /* 7121 */;
import GestureObjects from "GestureObjects" /* 7123 */;
import LegacyText from "LegacyText" /* 7133 */;
import TouchableHighlight from "TouchableHighlight" /* 7134 */;
import Directions from "Directions" /* 7140 */;
import pinchHandlerName from "pinchHandlerName" /* 7141 */;
import rotationHandlerName from "rotationHandlerName" /* 7142 */;
import HoverEffect from "HoverEffect" /* 7143 */;
import PointerType from "PointerType" /* 7144 */;
import initialize_mod from "module_6994" /* 6994 */;

const require = globalThis.__r;

let initialize = initialize_mod;
initialize = initialize.initialize();
for (const key10017 in require("BaseButton")) {
  arg5[key10017] = require("BaseButton")[key10017];
  continue;
}

export const LegacyBaseButton = _mod7116.LegacyBaseButton;
export const LegacyBorderlessButton = _mod7116.LegacyBorderlessButton;
export const LegacyRawButton = _mod7116.LegacyRawButton;
export const LegacyRectButton = _mod7116.LegacyRectButton;
export const LegacyDrawerLayoutAndroid = LegacyScrollView.LegacyDrawerLayoutAndroid;
export const LegacyFlatList = LegacyScrollView.LegacyFlatList;
export const LegacyRefreshControl = LegacyScrollView.LegacyRefreshControl;
export const LegacyScrollView = LegacyScrollView.LegacyScrollView;
export const LegacySwitch = LegacyScrollView.LegacySwitch;
export const LegacyTextInput = LegacyScrollView.LegacyTextInput;
export const GestureHandlerRootView = GestureHandlerRootViewDefault;
export const LegacyPressable = _modDef7121;
export const LegacyText = LegacyText.LegacyText;
export const TouchableHighlight = TouchableHighlight.TouchableHighlight;
export const TouchableNativeFeedback = TouchableHighlight.TouchableNativeFeedback;
export const TouchableOpacity = TouchableHighlight.TouchableOpacity;
export const TouchableWithoutFeedback = TouchableHighlight.TouchableWithoutFeedback;
export const Directions = Directions.Directions;
export const legacy_createNativeWrapper = _modDef7117;
export const FlingGestureHandler = flingGestureHandlerProps.FlingGestureHandler;
export const ForceTouchGestureHandler = _mod7032.ForceTouchGestureHandler;
export const MouseButton = baseGestureHandlerProps.MouseButton;
export const Gesture = GestureObjects.GestureObjects;
export const LongPressGestureHandler = longPressGestureHandlerProps.LongPressGestureHandler;
export const NativeViewGestureHandler = nativeViewGestureHandlerProps.NativeViewGestureHandler;
export const PanGestureHandler = managePanProps.PanGestureHandler;
export const PinchGestureHandler = pinchHandlerName.PinchGestureHandler;
export const RotationGestureHandler = rotationHandlerName.RotationGestureHandler;
export const TapGestureHandler = tapGestureHandlerProps.TapGestureHandler;
export const HoverEffect = HoverEffect.HoverEffect;
export const PointerType = PointerType.PointerType;
export const State = _mod6998.State;