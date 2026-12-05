// _runtime/06966_LegacyBaseButton.js
import _mod6971 from "metro/06971__.js";
import baseGestureHandlerProps from "06991_baseGestureHandlerProps.js";
import tapGestureHandlerProps from "06992_tapGestureHandlerProps.js";
import managePanProps from "07003_managePanProps.js";
import longPressGestureHandlerProps from "07004_longPressGestureHandlerProps.js";
import _mod7005 from "metro/07005__.js";
import flingGestureHandlerProps from "07007_flingGestureHandlerProps.js";
import nativeViewGestureHandlerProps from "07009_nativeViewGestureHandlerProps.js";
import _mod7089 from "metro/07089__.js";
import _modDef7090 from "metro/07090__.js";
import LegacyScrollView from "07091_LegacyScrollView.js";
import GestureHandlerRootViewDefault from "07092_GestureHandlerRootView.js";
import _modDef7094 from "metro/07094__.js";
import GestureObjects from "07096_GestureObjects.js";
import LegacyText from "07106_LegacyText.js";
import TouchableHighlight from "07107_TouchableHighlight.js";
import Directions from "07113_Directions.js";
import pinchHandlerName from "07114_pinchHandlerName.js";
import rotationHandlerName from "07115_rotationHandlerName.js";
import HoverEffect from "07116_HoverEffect.js";
import PointerType from "07117_PointerType.js";
import initialize_mod from "metro/06967__.js";

const require = globalThis.__r;

let initialize = initialize_mod;
initialize = initialize.initialize();
for (const key10017 in require("BaseButton")) {
  arg5[key10017] = require("BaseButton")[key10017];
  continue;
}

export const LegacyBaseButton = _mod7089.LegacyBaseButton;
export const LegacyBorderlessButton = _mod7089.LegacyBorderlessButton;
export const LegacyRawButton = _mod7089.LegacyRawButton;
export const LegacyRectButton = _mod7089.LegacyRectButton;
export const LegacyDrawerLayoutAndroid = LegacyScrollView.LegacyDrawerLayoutAndroid;
export const LegacyFlatList = LegacyScrollView.LegacyFlatList;
export const LegacyRefreshControl = LegacyScrollView.LegacyRefreshControl;
export const LegacyScrollView = LegacyScrollView.LegacyScrollView;
export const LegacySwitch = LegacyScrollView.LegacySwitch;
export const LegacyTextInput = LegacyScrollView.LegacyTextInput;
export const GestureHandlerRootView = GestureHandlerRootViewDefault;
export const LegacyPressable = _modDef7094;
export const LegacyText = LegacyText.LegacyText;
export const TouchableHighlight = TouchableHighlight.TouchableHighlight;
export const TouchableNativeFeedback = TouchableHighlight.TouchableNativeFeedback;
export const TouchableOpacity = TouchableHighlight.TouchableOpacity;
export const TouchableWithoutFeedback = TouchableHighlight.TouchableWithoutFeedback;
export const Directions = Directions.Directions;
export const legacy_createNativeWrapper = _modDef7090;
export const FlingGestureHandler = flingGestureHandlerProps.FlingGestureHandler;
export const ForceTouchGestureHandler = _mod7005.ForceTouchGestureHandler;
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
export const State = _mod6971.State;
