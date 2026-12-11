// === Module 7018: LegacyBaseButton ===

// Module 7018 (LegacyBaseButton)
import _mod7023 from "module_7023" /* 7023 */;
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 7043 */;
import tapGestureHandlerProps from "tapGestureHandlerProps" /* 7044 */;
import managePanProps from "managePanProps" /* 7055 */;
import longPressGestureHandlerProps from "longPressGestureHandlerProps" /* 7056 */;
import _mod7057 from "module_7057" /* 7057 */;
import flingGestureHandlerProps from "flingGestureHandlerProps" /* 7059 */;
import nativeViewGestureHandlerProps from "nativeViewGestureHandlerProps" /* 7061 */;
import _mod7141 from "module_7141" /* 7141 */;
import _modDef7142 from "module_7142" /* 7142 */;
import LegacyScrollView from "LegacyScrollView" /* 7143 */;
import GestureHandlerRootViewDefault from "GestureHandlerRootView" /* 7144 */;
import _modDef7146 from "module_7146" /* 7146 */;
import GestureObjects from "GestureObjects" /* 7148 */;
import LegacyText from "LegacyText" /* 7158 */;
import TouchableHighlight from "TouchableHighlight" /* 7159 */;
import Directions from "Directions" /* 7165 */;
import pinchHandlerName from "pinchHandlerName" /* 7166 */;
import rotationHandlerName from "rotationHandlerName" /* 7167 */;
import HoverEffect from "HoverEffect" /* 7168 */;
import PointerType from "PointerType" /* 7169 */;
import initialize_mod from "module_7019" /* 7019 */;

const require = globalThis.__r;

let initialize = initialize_mod;
initialize = initialize.initialize();
for (const key10017 in require("BaseButton")) {
  arg5[key10017] = require("BaseButton")[key10017];
  continue;
}

export const LegacyBaseButton = _mod7141.LegacyBaseButton;
export const LegacyBorderlessButton = _mod7141.LegacyBorderlessButton;
export const LegacyRawButton = _mod7141.LegacyRawButton;
export const LegacyRectButton = _mod7141.LegacyRectButton;
export const LegacyDrawerLayoutAndroid = LegacyScrollView.LegacyDrawerLayoutAndroid;
export const LegacyFlatList = LegacyScrollView.LegacyFlatList;
export const LegacyRefreshControl = LegacyScrollView.LegacyRefreshControl;
export const LegacyScrollView = LegacyScrollView.LegacyScrollView;
export const LegacySwitch = LegacyScrollView.LegacySwitch;
export const LegacyTextInput = LegacyScrollView.LegacyTextInput;
export const GestureHandlerRootView = GestureHandlerRootViewDefault;
export const LegacyPressable = _modDef7146;
export const LegacyText = LegacyText.LegacyText;
export const TouchableHighlight = TouchableHighlight.TouchableHighlight;
export const TouchableNativeFeedback = TouchableHighlight.TouchableNativeFeedback;
export const TouchableOpacity = TouchableHighlight.TouchableOpacity;
export const TouchableWithoutFeedback = TouchableHighlight.TouchableWithoutFeedback;
export const Directions = Directions.Directions;
export const legacy_createNativeWrapper = _modDef7142;
export const FlingGestureHandler = flingGestureHandlerProps.FlingGestureHandler;
export const ForceTouchGestureHandler = _mod7057.ForceTouchGestureHandler;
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
export const State = _mod7023.State;