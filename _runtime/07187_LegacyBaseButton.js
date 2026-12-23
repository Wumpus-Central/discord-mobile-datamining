// _runtime/07187_LegacyBaseButton.js
import _mod7192 from "metro/07192__.js";
import baseGestureHandlerProps from "07212_baseGestureHandlerProps.js";
import tapGestureHandlerProps from "07213_tapGestureHandlerProps.js";
import managePanProps from "07224_managePanProps.js";
import longPressGestureHandlerProps from "07225_longPressGestureHandlerProps.js";
import _mod7226 from "metro/07226__.js";
import flingGestureHandlerProps from "07228_flingGestureHandlerProps.js";
import nativeViewGestureHandlerProps from "07230_nativeViewGestureHandlerProps.js";
import _mod7310 from "metro/07310__.js";
import _modDef7311 from "metro/07311__.js";
import LegacyScrollView from "07312_LegacyScrollView.js";
import GestureHandlerRootViewDefault from "07313_GestureHandlerRootView.js";
import _modDef7315 from "metro/07315__.js";
import GestureObjects from "07317_GestureObjects.js";
import LegacyText from "07327_LegacyText.js";
import TouchableHighlight from "07328_TouchableHighlight.js";
import Directions from "07334_Directions.js";
import pinchHandlerName from "07335_pinchHandlerName.js";
import rotationHandlerName from "07336_rotationHandlerName.js";
import HoverEffect from "07337_HoverEffect.js";
import PointerType from "07338_PointerType.js";
import initialize_mod from "metro/07188__.js";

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
