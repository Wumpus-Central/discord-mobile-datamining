// === Module 6984: LegacyBaseButton ===

// Module 6984 (LegacyBaseButton)
import _mod6989 from "module_6989" /* 6989 */;
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 7009 */;
import tapGestureHandlerProps from "tapGestureHandlerProps" /* 7010 */;
import managePanProps from "managePanProps" /* 7021 */;
import longPressGestureHandlerProps from "longPressGestureHandlerProps" /* 7022 */;
import _mod7023 from "module_7023" /* 7023 */;
import flingGestureHandlerProps from "flingGestureHandlerProps" /* 7025 */;
import nativeViewGestureHandlerProps from "nativeViewGestureHandlerProps" /* 7027 */;
import _mod7107 from "module_7107" /* 7107 */;
import _modDef7108 from "module_7108" /* 7108 */;
import LegacyScrollView from "LegacyScrollView" /* 7109 */;
import GestureHandlerRootViewDefault from "GestureHandlerRootView" /* 7110 */;
import _modDef7112 from "module_7112" /* 7112 */;
import GestureObjects from "GestureObjects" /* 7114 */;
import LegacyText from "LegacyText" /* 7124 */;
import TouchableHighlight from "TouchableHighlight" /* 7125 */;
import Directions from "Directions" /* 7131 */;
import pinchHandlerName from "pinchHandlerName" /* 7132 */;
import rotationHandlerName from "rotationHandlerName" /* 7133 */;
import HoverEffect from "HoverEffect" /* 7134 */;
import PointerType from "PointerType" /* 7135 */;
import initialize_mod from "module_6985" /* 6985 */;

const require = globalThis.__r;

let initialize = initialize_mod;
initialize = initialize.initialize();
for (const key10017 in require("BaseButton")) {
  arg5[key10017] = require("BaseButton")[key10017];
  continue;
}

export const LegacyBaseButton = _mod7107.LegacyBaseButton;
export const LegacyBorderlessButton = _mod7107.LegacyBorderlessButton;
export const LegacyRawButton = _mod7107.LegacyRawButton;
export const LegacyRectButton = _mod7107.LegacyRectButton;
export const LegacyDrawerLayoutAndroid = LegacyScrollView.LegacyDrawerLayoutAndroid;
export const LegacyFlatList = LegacyScrollView.LegacyFlatList;
export const LegacyRefreshControl = LegacyScrollView.LegacyRefreshControl;
export const LegacyScrollView = LegacyScrollView.LegacyScrollView;
export const LegacySwitch = LegacyScrollView.LegacySwitch;
export const LegacyTextInput = LegacyScrollView.LegacyTextInput;
export const GestureHandlerRootView = GestureHandlerRootViewDefault;
export const LegacyPressable = _modDef7112;
export const LegacyText = LegacyText.LegacyText;
export const TouchableHighlight = TouchableHighlight.TouchableHighlight;
export const TouchableNativeFeedback = TouchableHighlight.TouchableNativeFeedback;
export const TouchableOpacity = TouchableHighlight.TouchableOpacity;
export const TouchableWithoutFeedback = TouchableHighlight.TouchableWithoutFeedback;
export const Directions = Directions.Directions;
export const legacy_createNativeWrapper = _modDef7108;
export const FlingGestureHandler = flingGestureHandlerProps.FlingGestureHandler;
export const ForceTouchGestureHandler = _mod7023.ForceTouchGestureHandler;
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
export const State = _mod6989.State;