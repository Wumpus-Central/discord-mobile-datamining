// === Module 6926: LegacyBaseButton ===

// Module 6926 (LegacyBaseButton)
import _mod6931 from "module_6931" /* 6931 */;
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 6951 */;
import tapGestureHandlerProps from "tapGestureHandlerProps" /* 6952 */;
import managePanProps from "managePanProps" /* 6963 */;
import longPressGestureHandlerProps from "longPressGestureHandlerProps" /* 6964 */;
import _mod6965 from "module_6965" /* 6965 */;
import flingGestureHandlerProps from "flingGestureHandlerProps" /* 6967 */;
import nativeViewGestureHandlerProps from "nativeViewGestureHandlerProps" /* 6969 */;
import _mod7049 from "module_7049" /* 7049 */;
import _modDef7050 from "module_7050" /* 7050 */;
import LegacyScrollView from "LegacyScrollView" /* 7051 */;
import GestureHandlerRootViewDefault from "GestureHandlerRootView" /* 7052 */;
import _modDef7054 from "module_7054" /* 7054 */;
import GestureObjects from "GestureObjects" /* 7056 */;
import LegacyText from "LegacyText" /* 7066 */;
import TouchableHighlight from "TouchableHighlight" /* 7067 */;
import Directions from "Directions" /* 7073 */;
import pinchHandlerName from "pinchHandlerName" /* 7074 */;
import rotationHandlerName from "rotationHandlerName" /* 7075 */;
import HoverEffect from "HoverEffect" /* 7076 */;
import PointerType from "PointerType" /* 7077 */;
import initialize_mod from "module_6927" /* 6927 */;

const require = globalThis.__r;

let initialize = initialize_mod;
initialize = initialize.initialize();
for (const key10017 in require("BaseButton")) {
  arg5[key10017] = require("BaseButton")[key10017];
  continue;
}

export const LegacyBaseButton = _mod7049.LegacyBaseButton;
export const LegacyBorderlessButton = _mod7049.LegacyBorderlessButton;
export const LegacyRawButton = _mod7049.LegacyRawButton;
export const LegacyRectButton = _mod7049.LegacyRectButton;
export const LegacyDrawerLayoutAndroid = LegacyScrollView.LegacyDrawerLayoutAndroid;
export const LegacyFlatList = LegacyScrollView.LegacyFlatList;
export const LegacyRefreshControl = LegacyScrollView.LegacyRefreshControl;
export const LegacyScrollView = LegacyScrollView.LegacyScrollView;
export const LegacySwitch = LegacyScrollView.LegacySwitch;
export const LegacyTextInput = LegacyScrollView.LegacyTextInput;
export const GestureHandlerRootView = GestureHandlerRootViewDefault;
export const LegacyPressable = _modDef7054;
export const LegacyText = LegacyText.LegacyText;
export const TouchableHighlight = TouchableHighlight.TouchableHighlight;
export const TouchableNativeFeedback = TouchableHighlight.TouchableNativeFeedback;
export const TouchableOpacity = TouchableHighlight.TouchableOpacity;
export const TouchableWithoutFeedback = TouchableHighlight.TouchableWithoutFeedback;
export const Directions = Directions.Directions;
export const legacy_createNativeWrapper = _modDef7050;
export const FlingGestureHandler = flingGestureHandlerProps.FlingGestureHandler;
export const ForceTouchGestureHandler = _mod6965.ForceTouchGestureHandler;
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
export const State = _mod6931.State;