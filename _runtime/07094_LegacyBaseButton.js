// === Module 7094: LegacyBaseButton ===

// Module 7094 (LegacyBaseButton)
import _mod7099 from "module_7099" /* 7099 */;
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 7119 */;
import tapGestureHandlerProps from "tapGestureHandlerProps" /* 7120 */;
import managePanProps from "managePanProps" /* 7131 */;
import longPressGestureHandlerProps from "longPressGestureHandlerProps" /* 7132 */;
import _mod7133 from "module_7133" /* 7133 */;
import flingGestureHandlerProps from "flingGestureHandlerProps" /* 7135 */;
import nativeViewGestureHandlerProps from "nativeViewGestureHandlerProps" /* 7137 */;
import _mod7217 from "module_7217" /* 7217 */;
import _modDef7218 from "module_7218" /* 7218 */;
import LegacyScrollView from "LegacyScrollView" /* 7219 */;
import GestureHandlerRootViewDefault from "GestureHandlerRootView" /* 7220 */;
import _modDef7222 from "module_7222" /* 7222 */;
import GestureObjects from "GestureObjects" /* 7224 */;
import LegacyText from "LegacyText" /* 7234 */;
import TouchableHighlight from "TouchableHighlight" /* 7235 */;
import Directions from "Directions" /* 7241 */;
import pinchHandlerName from "pinchHandlerName" /* 7242 */;
import rotationHandlerName from "rotationHandlerName" /* 7243 */;
import HoverEffect from "HoverEffect" /* 7244 */;
import PointerType from "PointerType" /* 7245 */;
import initialize_mod from "module_7095" /* 7095 */;

const require = globalThis.__r;

let initialize = initialize_mod;
initialize = initialize.initialize();
for (const key10017 in require("BaseButton")) {
  arg5[key10017] = require("BaseButton")[key10017];
  continue;
}

export const LegacyBaseButton = _mod7217.LegacyBaseButton;
export const LegacyBorderlessButton = _mod7217.LegacyBorderlessButton;
export const LegacyRawButton = _mod7217.LegacyRawButton;
export const LegacyRectButton = _mod7217.LegacyRectButton;
export const LegacyDrawerLayoutAndroid = LegacyScrollView.LegacyDrawerLayoutAndroid;
export const LegacyFlatList = LegacyScrollView.LegacyFlatList;
export const LegacyRefreshControl = LegacyScrollView.LegacyRefreshControl;
export const LegacyScrollView = LegacyScrollView.LegacyScrollView;
export const LegacySwitch = LegacyScrollView.LegacySwitch;
export const LegacyTextInput = LegacyScrollView.LegacyTextInput;
export const GestureHandlerRootView = GestureHandlerRootViewDefault;
export const LegacyPressable = _modDef7222;
export const LegacyText = LegacyText.LegacyText;
export const TouchableHighlight = TouchableHighlight.TouchableHighlight;
export const TouchableNativeFeedback = TouchableHighlight.TouchableNativeFeedback;
export const TouchableOpacity = TouchableHighlight.TouchableOpacity;
export const TouchableWithoutFeedback = TouchableHighlight.TouchableWithoutFeedback;
export const Directions = Directions.Directions;
export const legacy_createNativeWrapper = _modDef7218;
export const FlingGestureHandler = flingGestureHandlerProps.FlingGestureHandler;
export const ForceTouchGestureHandler = _mod7133.ForceTouchGestureHandler;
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
export const State = _mod7099.State;