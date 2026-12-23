// === Module 7187: LegacyBaseButton ===

// Module 7187 (LegacyBaseButton)
import _mod7192 from "module_7192" /* 7192 */;
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 7212 */;
import tapGestureHandlerProps from "tapGestureHandlerProps" /* 7213 */;
import managePanProps from "managePanProps" /* 7224 */;
import longPressGestureHandlerProps from "longPressGestureHandlerProps" /* 7225 */;
import _mod7226 from "module_7226" /* 7226 */;
import flingGestureHandlerProps from "flingGestureHandlerProps" /* 7228 */;
import nativeViewGestureHandlerProps from "nativeViewGestureHandlerProps" /* 7230 */;
import _mod7310 from "module_7310" /* 7310 */;
import _modDef7311 from "module_7311" /* 7311 */;
import LegacyScrollView from "LegacyScrollView" /* 7312 */;
import GestureHandlerRootViewDefault from "GestureHandlerRootView" /* 7313 */;
import _modDef7315 from "module_7315" /* 7315 */;
import GestureObjects from "GestureObjects" /* 7317 */;
import LegacyText from "LegacyText" /* 7327 */;
import TouchableHighlight from "TouchableHighlight" /* 7328 */;
import Directions from "Directions" /* 7334 */;
import pinchHandlerName from "pinchHandlerName" /* 7335 */;
import rotationHandlerName from "rotationHandlerName" /* 7336 */;
import HoverEffect from "HoverEffect" /* 7337 */;
import PointerType from "PointerType" /* 7338 */;
import initialize_mod from "module_7188" /* 7188 */;

const require = globalThis.__r;

let initialize = initialize_mod;
initialize = initialize.initialize();
for (const key10017 in require("BaseButton")) {
  arg5[key10017] = require("BaseButton")[key10017];
  continue;
}

export const LegacyBaseButton = _mod7310.LegacyBaseButton;
export const LegacyBorderlessButton = _mod7310.LegacyBorderlessButton;
export const LegacyRawButton = _mod7310.LegacyRawButton;
export const LegacyRectButton = _mod7310.LegacyRectButton;
export const LegacyDrawerLayoutAndroid = LegacyScrollView.LegacyDrawerLayoutAndroid;
export const LegacyFlatList = LegacyScrollView.LegacyFlatList;
export const LegacyRefreshControl = LegacyScrollView.LegacyRefreshControl;
export const LegacyScrollView = LegacyScrollView.LegacyScrollView;
export const LegacySwitch = LegacyScrollView.LegacySwitch;
export const LegacyTextInput = LegacyScrollView.LegacyTextInput;
export const GestureHandlerRootView = GestureHandlerRootViewDefault;
export const LegacyPressable = _modDef7315;
export const LegacyText = LegacyText.LegacyText;
export const TouchableHighlight = TouchableHighlight.TouchableHighlight;
export const TouchableNativeFeedback = TouchableHighlight.TouchableNativeFeedback;
export const TouchableOpacity = TouchableHighlight.TouchableOpacity;
export const TouchableWithoutFeedback = TouchableHighlight.TouchableWithoutFeedback;
export const Directions = Directions.Directions;
export const legacy_createNativeWrapper = _modDef7311;
export const FlingGestureHandler = flingGestureHandlerProps.FlingGestureHandler;
export const ForceTouchGestureHandler = _mod7226.ForceTouchGestureHandler;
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
export const State = _mod7192.State;