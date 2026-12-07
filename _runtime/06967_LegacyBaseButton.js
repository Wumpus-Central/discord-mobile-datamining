// _runtime/06967_LegacyBaseButton.js
import _mod6972 from "metro/06972__.js";
import baseGestureHandlerProps from "06992_baseGestureHandlerProps.js";
import tapGestureHandlerProps from "06993_tapGestureHandlerProps.js";
import managePanProps from "07004_managePanProps.js";
import longPressGestureHandlerProps from "07005_longPressGestureHandlerProps.js";
import _mod7006 from "metro/07006__.js";
import flingGestureHandlerProps from "07008_flingGestureHandlerProps.js";
import nativeViewGestureHandlerProps from "07010_nativeViewGestureHandlerProps.js";
import _mod7090 from "metro/07090__.js";
import _modDef7091 from "metro/07091__.js";
import LegacyScrollView from "07092_LegacyScrollView.js";
import GestureHandlerRootViewDefault from "07093_GestureHandlerRootView.js";
import _modDef7095 from "metro/07095__.js";
import GestureObjects from "07097_GestureObjects.js";
import LegacyText from "07107_LegacyText.js";
import TouchableHighlight from "07108_TouchableHighlight.js";
import Directions from "07114_Directions.js";
import pinchHandlerName from "07115_pinchHandlerName.js";
import rotationHandlerName from "07116_rotationHandlerName.js";
import HoverEffect from "07117_HoverEffect.js";
import PointerType from "07118_PointerType.js";
import initialize_mod from "metro/06968__.js";

const require = globalThis.__r;

let initialize = initialize_mod;
initialize = initialize.initialize();
for (const key10017 in require("BaseButton")) {
  arg5[key10017] = require("BaseButton")[key10017];
  continue;
}

export const LegacyBaseButton = _mod7090.LegacyBaseButton;
export const LegacyBorderlessButton = _mod7090.LegacyBorderlessButton;
export const LegacyRawButton = _mod7090.LegacyRawButton;
export const LegacyRectButton = _mod7090.LegacyRectButton;
export const LegacyDrawerLayoutAndroid = LegacyScrollView.LegacyDrawerLayoutAndroid;
export const LegacyFlatList = LegacyScrollView.LegacyFlatList;
export const LegacyRefreshControl = LegacyScrollView.LegacyRefreshControl;
export const LegacyScrollView = LegacyScrollView.LegacyScrollView;
export const LegacySwitch = LegacyScrollView.LegacySwitch;
export const LegacyTextInput = LegacyScrollView.LegacyTextInput;
export const GestureHandlerRootView = GestureHandlerRootViewDefault;
export const LegacyPressable = _modDef7095;
export const LegacyText = LegacyText.LegacyText;
export const TouchableHighlight = TouchableHighlight.TouchableHighlight;
export const TouchableNativeFeedback = TouchableHighlight.TouchableNativeFeedback;
export const TouchableOpacity = TouchableHighlight.TouchableOpacity;
export const TouchableWithoutFeedback = TouchableHighlight.TouchableWithoutFeedback;
export const Directions = Directions.Directions;
export const legacy_createNativeWrapper = _modDef7091;
export const FlingGestureHandler = flingGestureHandlerProps.FlingGestureHandler;
export const ForceTouchGestureHandler = _mod7006.ForceTouchGestureHandler;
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
export const State = _mod6972.State;
