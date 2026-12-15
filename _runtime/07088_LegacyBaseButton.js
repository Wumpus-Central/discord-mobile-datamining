// === Module 7088: LegacyBaseButton ===

// Module 7088 (LegacyBaseButton)
import _mod7093 from "module_7093" /* 7093 */;
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 7113 */;
import tapGestureHandlerProps from "tapGestureHandlerProps" /* 7114 */;
import managePanProps from "managePanProps" /* 7125 */;
import longPressGestureHandlerProps from "longPressGestureHandlerProps" /* 7126 */;
import _mod7127 from "module_7127" /* 7127 */;
import flingGestureHandlerProps from "flingGestureHandlerProps" /* 7129 */;
import nativeViewGestureHandlerProps from "nativeViewGestureHandlerProps" /* 7131 */;
import _mod7211 from "module_7211" /* 7211 */;
import _modDef7212 from "module_7212" /* 7212 */;
import LegacyScrollView from "LegacyScrollView" /* 7213 */;
import GestureHandlerRootViewDefault from "GestureHandlerRootView" /* 7214 */;
import _modDef7216 from "module_7216" /* 7216 */;
import GestureObjects from "GestureObjects" /* 7218 */;
import LegacyText from "LegacyText" /* 7228 */;
import TouchableHighlight from "TouchableHighlight" /* 7229 */;
import Directions from "Directions" /* 7235 */;
import pinchHandlerName from "pinchHandlerName" /* 7236 */;
import rotationHandlerName from "rotationHandlerName" /* 7237 */;
import HoverEffect from "HoverEffect" /* 7238 */;
import PointerType from "PointerType" /* 7239 */;
import initialize_mod from "module_7089" /* 7089 */;

const require = globalThis.__r;

let initialize = initialize_mod;
initialize = initialize.initialize();
for (const key10017 in require("BaseButton")) {
  arg5[key10017] = require("BaseButton")[key10017];
  continue;
}

export const LegacyBaseButton = _mod7211.LegacyBaseButton;
export const LegacyBorderlessButton = _mod7211.LegacyBorderlessButton;
export const LegacyRawButton = _mod7211.LegacyRawButton;
export const LegacyRectButton = _mod7211.LegacyRectButton;
export const LegacyDrawerLayoutAndroid = LegacyScrollView.LegacyDrawerLayoutAndroid;
export const LegacyFlatList = LegacyScrollView.LegacyFlatList;
export const LegacyRefreshControl = LegacyScrollView.LegacyRefreshControl;
export const LegacyScrollView = LegacyScrollView.LegacyScrollView;
export const LegacySwitch = LegacyScrollView.LegacySwitch;
export const LegacyTextInput = LegacyScrollView.LegacyTextInput;
export const GestureHandlerRootView = GestureHandlerRootViewDefault;
export const LegacyPressable = _modDef7216;
export const LegacyText = LegacyText.LegacyText;
export const TouchableHighlight = TouchableHighlight.TouchableHighlight;
export const TouchableNativeFeedback = TouchableHighlight.TouchableNativeFeedback;
export const TouchableOpacity = TouchableHighlight.TouchableOpacity;
export const TouchableWithoutFeedback = TouchableHighlight.TouchableWithoutFeedback;
export const Directions = Directions.Directions;
export const legacy_createNativeWrapper = _modDef7212;
export const FlingGestureHandler = flingGestureHandlerProps.FlingGestureHandler;
export const ForceTouchGestureHandler = _mod7127.ForceTouchGestureHandler;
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
export const State = _mod7093.State;