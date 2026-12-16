// _runtime/07094_LegacyBaseButton.js
import _mod7099 from "metro/07099__.js";
import baseGestureHandlerProps from "07119_baseGestureHandlerProps.js";
import tapGestureHandlerProps from "07120_tapGestureHandlerProps.js";
import managePanProps from "07131_managePanProps.js";
import longPressGestureHandlerProps from "07132_longPressGestureHandlerProps.js";
import _mod7133 from "metro/07133__.js";
import flingGestureHandlerProps from "07135_flingGestureHandlerProps.js";
import nativeViewGestureHandlerProps from "07137_nativeViewGestureHandlerProps.js";
import _mod7217 from "metro/07217__.js";
import _modDef7218 from "metro/07218__.js";
import LegacyScrollView from "07219_LegacyScrollView.js";
import GestureHandlerRootViewDefault from "07220_GestureHandlerRootView.js";
import _modDef7222 from "metro/07222__.js";
import GestureObjects from "07224_GestureObjects.js";
import LegacyText from "07234_LegacyText.js";
import TouchableHighlight from "07235_TouchableHighlight.js";
import Directions from "07241_Directions.js";
import pinchHandlerName from "07242_pinchHandlerName.js";
import rotationHandlerName from "07243_rotationHandlerName.js";
import HoverEffect from "07244_HoverEffect.js";
import PointerType from "07245_PointerType.js";
import initialize_mod from "metro/07095__.js";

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
