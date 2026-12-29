// === Module 7190: LegacyBaseButton ===

// Module 7190 (LegacyBaseButton)
import _mod7195 from "module_7195" /* 7195 */;
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 7215 */;
import tapGestureHandlerProps from "tapGestureHandlerProps" /* 7216 */;
import managePanProps from "managePanProps" /* 7227 */;
import longPressGestureHandlerProps from "longPressGestureHandlerProps" /* 7228 */;
import _mod7229 from "module_7229" /* 7229 */;
import flingGestureHandlerProps from "flingGestureHandlerProps" /* 7231 */;
import nativeViewGestureHandlerProps from "nativeViewGestureHandlerProps" /* 7233 */;
import _mod7313 from "module_7313" /* 7313 */;
import _modDef7314 from "module_7314" /* 7314 */;
import LegacyScrollView from "LegacyScrollView" /* 7315 */;
import GestureHandlerRootViewDefault from "GestureHandlerRootView" /* 7316 */;
import _modDef7318 from "module_7318" /* 7318 */;
import GestureObjects from "GestureObjects" /* 7320 */;
import LegacyText from "LegacyText" /* 7330 */;
import TouchableHighlight from "TouchableHighlight" /* 7331 */;
import Directions from "Directions" /* 7337 */;
import pinchHandlerName from "pinchHandlerName" /* 7338 */;
import rotationHandlerName from "rotationHandlerName" /* 7339 */;
import HoverEffect from "HoverEffect" /* 7340 */;
import PointerType from "PointerType" /* 7341 */;
import initialize_mod from "module_7191" /* 7191 */;

const require = globalThis.__r;

let initialize = initialize_mod;
initialize = initialize.initialize();
for (const key10017 in require("BaseButton")) {
  arg5[key10017] = require("BaseButton")[key10017];
  continue;
}

export const LegacyBaseButton = _mod7313.LegacyBaseButton;
export const LegacyBorderlessButton = _mod7313.LegacyBorderlessButton;
export const LegacyRawButton = _mod7313.LegacyRawButton;
export const LegacyRectButton = _mod7313.LegacyRectButton;
export const LegacyDrawerLayoutAndroid = LegacyScrollView.LegacyDrawerLayoutAndroid;
export const LegacyFlatList = LegacyScrollView.LegacyFlatList;
export const LegacyRefreshControl = LegacyScrollView.LegacyRefreshControl;
export const LegacyScrollView = LegacyScrollView.LegacyScrollView;
export const LegacySwitch = LegacyScrollView.LegacySwitch;
export const LegacyTextInput = LegacyScrollView.LegacyTextInput;
export const GestureHandlerRootView = GestureHandlerRootViewDefault;
export const LegacyPressable = _modDef7318;
export const LegacyText = LegacyText.LegacyText;
export const TouchableHighlight = TouchableHighlight.TouchableHighlight;
export const TouchableNativeFeedback = TouchableHighlight.TouchableNativeFeedback;
export const TouchableOpacity = TouchableHighlight.TouchableOpacity;
export const TouchableWithoutFeedback = TouchableHighlight.TouchableWithoutFeedback;
export const Directions = Directions.Directions;
export const legacy_createNativeWrapper = _modDef7314;
export const FlingGestureHandler = flingGestureHandlerProps.FlingGestureHandler;
export const ForceTouchGestureHandler = _mod7229.ForceTouchGestureHandler;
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
export const State = _mod7195.State;