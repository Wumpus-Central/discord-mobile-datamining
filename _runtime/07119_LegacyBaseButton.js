// _runtime/07119_LegacyBaseButton.js
import _mod7124 from "metro/07124__.js";
import baseGestureHandlerProps from "07144_baseGestureHandlerProps.js";
import tapGestureHandlerProps from "07145_tapGestureHandlerProps.js";
import managePanProps from "07156_managePanProps.js";
import longPressGestureHandlerProps from "07157_longPressGestureHandlerProps.js";
import _mod7158 from "metro/07158__.js";
import flingGestureHandlerProps from "07160_flingGestureHandlerProps.js";
import nativeViewGestureHandlerProps from "07162_nativeViewGestureHandlerProps.js";
import _mod7242 from "metro/07242__.js";
import _modDef7243 from "metro/07243__.js";
import LegacyScrollView from "07244_LegacyScrollView.js";
import GestureHandlerRootViewDefault from "07245_GestureHandlerRootView.js";
import _modDef7247 from "metro/07247__.js";
import GestureObjects from "07249_GestureObjects.js";
import LegacyText from "07259_LegacyText.js";
import TouchableHighlight from "07260_TouchableHighlight.js";
import Directions from "07266_Directions.js";
import pinchHandlerName from "07267_pinchHandlerName.js";
import rotationHandlerName from "07268_rotationHandlerName.js";
import HoverEffect from "07269_HoverEffect.js";
import PointerType from "07270_PointerType.js";
import initialize_mod from "metro/07120__.js";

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
