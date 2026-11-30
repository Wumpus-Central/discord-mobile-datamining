// _runtime/05304_LegacyBaseButton.js
import _mod5309 from "metro/05309__.js";
import baseGestureHandlerProps from "05329_baseGestureHandlerProps.js";
import tapGestureHandlerProps from "05330_tapGestureHandlerProps.js";
import managePanProps from "05341_managePanProps.js";
import longPressGestureHandlerProps from "05342_longPressGestureHandlerProps.js";
import _mod5343 from "metro/05343__.js";
import flingGestureHandlerProps from "05345_flingGestureHandlerProps.js";
import nativeViewGestureHandlerProps from "05347_nativeViewGestureHandlerProps.js";
import _mod5427 from "metro/05427__.js";
import _modDef5428 from "metro/05428__.js";
import LegacyScrollView from "05429_LegacyScrollView.js";
import GestureHandlerRootViewDefault from "05430_GestureHandlerRootView.js";
import _modDef5432 from "metro/05432__.js";
import GestureObjects from "05434_GestureObjects.js";
import LegacyText from "05444_LegacyText.js";
import TouchableHighlight from "05445_TouchableHighlight.js";
import Directions from "05451_Directions.js";
import pinchHandlerName from "05452_pinchHandlerName.js";
import rotationHandlerName from "05453_rotationHandlerName.js";
import HoverEffect from "05454_HoverEffect.js";
import PointerType from "05455_PointerType.js";
import initialize_mod from "metro/05305__.js";

const require = globalThis.__r;

let initialize = initialize_mod;
initialize = initialize.initialize();
for (const key10017 in require("BaseButton")) {
  arg5[key10017] = require("BaseButton")[key10017];
  continue;
}

export const LegacyBaseButton = _mod5427.LegacyBaseButton;
export const LegacyBorderlessButton = _mod5427.LegacyBorderlessButton;
export const LegacyRawButton = _mod5427.LegacyRawButton;
export const LegacyRectButton = _mod5427.LegacyRectButton;
export const LegacyDrawerLayoutAndroid = LegacyScrollView.LegacyDrawerLayoutAndroid;
export const LegacyFlatList = LegacyScrollView.LegacyFlatList;
export const LegacyRefreshControl = LegacyScrollView.LegacyRefreshControl;
export const LegacyScrollView = LegacyScrollView.LegacyScrollView;
export const LegacySwitch = LegacyScrollView.LegacySwitch;
export const LegacyTextInput = LegacyScrollView.LegacyTextInput;
export const GestureHandlerRootView = GestureHandlerRootViewDefault;
export const LegacyPressable = _modDef5432;
export const LegacyText = LegacyText.LegacyText;
export const TouchableHighlight = TouchableHighlight.TouchableHighlight;
export const TouchableNativeFeedback = TouchableHighlight.TouchableNativeFeedback;
export const TouchableOpacity = TouchableHighlight.TouchableOpacity;
export const TouchableWithoutFeedback = TouchableHighlight.TouchableWithoutFeedback;
export const Directions = Directions.Directions;
export const legacy_createNativeWrapper = _modDef5428;
export const FlingGestureHandler = flingGestureHandlerProps.FlingGestureHandler;
export const ForceTouchGestureHandler = _mod5343.ForceTouchGestureHandler;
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
export const State = _mod5309.State;
