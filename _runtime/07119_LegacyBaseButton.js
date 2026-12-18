// === Module 7119: LegacyBaseButton ===

// Module 7119 (LegacyBaseButton)
import _mod7124 from "module_7124" /* 7124 */;
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 7144 */;
import tapGestureHandlerProps from "tapGestureHandlerProps" /* 7145 */;
import managePanProps from "managePanProps" /* 7156 */;
import longPressGestureHandlerProps from "longPressGestureHandlerProps" /* 7157 */;
import _mod7158 from "module_7158" /* 7158 */;
import flingGestureHandlerProps from "flingGestureHandlerProps" /* 7160 */;
import nativeViewGestureHandlerProps from "nativeViewGestureHandlerProps" /* 7162 */;
import _mod7242 from "module_7242" /* 7242 */;
import _modDef7243 from "module_7243" /* 7243 */;
import LegacyScrollView from "LegacyScrollView" /* 7244 */;
import GestureHandlerRootViewDefault from "GestureHandlerRootView" /* 7245 */;
import _modDef7247 from "module_7247" /* 7247 */;
import GestureObjects from "GestureObjects" /* 7249 */;
import LegacyText from "LegacyText" /* 7259 */;
import TouchableHighlight from "TouchableHighlight" /* 7260 */;
import Directions from "Directions" /* 7266 */;
import pinchHandlerName from "pinchHandlerName" /* 7267 */;
import rotationHandlerName from "rotationHandlerName" /* 7268 */;
import HoverEffect from "HoverEffect" /* 7269 */;
import PointerType from "PointerType" /* 7270 */;
import initialize_mod from "module_7120" /* 7120 */;

const require = globalThis.__r;

let initialize = initialize_mod;
initialize = initialize.initialize();
for (const key10017 in require("BaseButton")) {
  arg5[key10017] = require("BaseButton")[key10017];
  continue;
}

export const LegacyBaseButton = _mod7242.LegacyBaseButton;
export const LegacyBorderlessButton = _mod7242.LegacyBorderlessButton;
export const LegacyRawButton = _mod7242.LegacyRawButton;
export const LegacyRectButton = _mod7242.LegacyRectButton;
export const LegacyDrawerLayoutAndroid = LegacyScrollView.LegacyDrawerLayoutAndroid;
export const LegacyFlatList = LegacyScrollView.LegacyFlatList;
export const LegacyRefreshControl = LegacyScrollView.LegacyRefreshControl;
export const LegacyScrollView = LegacyScrollView.LegacyScrollView;
export const LegacySwitch = LegacyScrollView.LegacySwitch;
export const LegacyTextInput = LegacyScrollView.LegacyTextInput;
export const GestureHandlerRootView = GestureHandlerRootViewDefault;
export const LegacyPressable = _modDef7247;
export const LegacyText = LegacyText.LegacyText;
export const TouchableHighlight = TouchableHighlight.TouchableHighlight;
export const TouchableNativeFeedback = TouchableHighlight.TouchableNativeFeedback;
export const TouchableOpacity = TouchableHighlight.TouchableOpacity;
export const TouchableWithoutFeedback = TouchableHighlight.TouchableWithoutFeedback;
export const Directions = Directions.Directions;
export const legacy_createNativeWrapper = _modDef7243;
export const FlingGestureHandler = flingGestureHandlerProps.FlingGestureHandler;
export const ForceTouchGestureHandler = _mod7158.ForceTouchGestureHandler;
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
export const State = _mod7124.State;