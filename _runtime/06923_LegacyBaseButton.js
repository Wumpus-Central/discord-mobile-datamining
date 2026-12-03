// _runtime/06923_LegacyBaseButton.js
import _mod6928 from "metro/06928__.js";
import baseGestureHandlerProps from "06948_baseGestureHandlerProps.js";
import tapGestureHandlerProps from "06949_tapGestureHandlerProps.js";
import managePanProps from "06960_managePanProps.js";
import longPressGestureHandlerProps from "06961_longPressGestureHandlerProps.js";
import _mod6962 from "metro/06962__.js";
import flingGestureHandlerProps from "06964_flingGestureHandlerProps.js";
import nativeViewGestureHandlerProps from "06966_nativeViewGestureHandlerProps.js";
import _mod7046 from "metro/07046__.js";
import _modDef7047 from "metro/07047__.js";
import LegacyScrollView from "07048_LegacyScrollView.js";
import GestureHandlerRootViewDefault from "07049_GestureHandlerRootView.js";
import _modDef7051 from "metro/07051__.js";
import GestureObjects from "07053_GestureObjects.js";
import LegacyText from "07063_LegacyText.js";
import TouchableHighlight from "07064_TouchableHighlight.js";
import Directions from "07070_Directions.js";
import pinchHandlerName from "07071_pinchHandlerName.js";
import rotationHandlerName from "07072_rotationHandlerName.js";
import HoverEffect from "07073_HoverEffect.js";
import PointerType from "07074_PointerType.js";
import initialize_mod from "metro/06924__.js";

const require = globalThis.__r;

let initialize = initialize_mod;
initialize = initialize.initialize();
for (const key10017 in require("BaseButton")) {
  arg5[key10017] = require("BaseButton")[key10017];
  continue;
}

export const LegacyBaseButton = _mod7046.LegacyBaseButton;
export const LegacyBorderlessButton = _mod7046.LegacyBorderlessButton;
export const LegacyRawButton = _mod7046.LegacyRawButton;
export const LegacyRectButton = _mod7046.LegacyRectButton;
export const LegacyDrawerLayoutAndroid = LegacyScrollView.LegacyDrawerLayoutAndroid;
export const LegacyFlatList = LegacyScrollView.LegacyFlatList;
export const LegacyRefreshControl = LegacyScrollView.LegacyRefreshControl;
export const LegacyScrollView = LegacyScrollView.LegacyScrollView;
export const LegacySwitch = LegacyScrollView.LegacySwitch;
export const LegacyTextInput = LegacyScrollView.LegacyTextInput;
export const GestureHandlerRootView = GestureHandlerRootViewDefault;
export const LegacyPressable = _modDef7051;
export const LegacyText = LegacyText.LegacyText;
export const TouchableHighlight = TouchableHighlight.TouchableHighlight;
export const TouchableNativeFeedback = TouchableHighlight.TouchableNativeFeedback;
export const TouchableOpacity = TouchableHighlight.TouchableOpacity;
export const TouchableWithoutFeedback = TouchableHighlight.TouchableWithoutFeedback;
export const Directions = Directions.Directions;
export const legacy_createNativeWrapper = _modDef7047;
export const FlingGestureHandler = flingGestureHandlerProps.FlingGestureHandler;
export const ForceTouchGestureHandler = _mod6962.ForceTouchGestureHandler;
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
export const State = _mod6928.State;
