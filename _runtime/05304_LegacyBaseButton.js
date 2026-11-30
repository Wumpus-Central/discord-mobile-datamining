// === Module 5304: LegacyBaseButton ===

// Module 5304 (LegacyBaseButton)
import _mod5309 from "module_5309" /* 5309 */;
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 5329 */;
import tapGestureHandlerProps from "tapGestureHandlerProps" /* 5330 */;
import managePanProps from "managePanProps" /* 5341 */;
import longPressGestureHandlerProps from "longPressGestureHandlerProps" /* 5342 */;
import _mod5343 from "module_5343" /* 5343 */;
import flingGestureHandlerProps from "flingGestureHandlerProps" /* 5345 */;
import nativeViewGestureHandlerProps from "nativeViewGestureHandlerProps" /* 5347 */;
import _mod5427 from "module_5427" /* 5427 */;
import _modDef5428 from "module_5428" /* 5428 */;
import LegacyScrollView from "LegacyScrollView" /* 5429 */;
import GestureHandlerRootViewDefault from "GestureHandlerRootView" /* 5430 */;
import _modDef5432 from "module_5432" /* 5432 */;
import GestureObjects from "GestureObjects" /* 5434 */;
import LegacyText from "LegacyText" /* 5444 */;
import TouchableHighlight from "TouchableHighlight" /* 5445 */;
import Directions from "Directions" /* 5451 */;
import pinchHandlerName from "pinchHandlerName" /* 5452 */;
import rotationHandlerName from "rotationHandlerName" /* 5453 */;
import HoverEffect from "HoverEffect" /* 5454 */;
import PointerType from "PointerType" /* 5455 */;
import initialize_mod from "module_5305" /* 5305 */;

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