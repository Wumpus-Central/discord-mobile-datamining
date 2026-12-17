// === Module 7109: LegacyBaseButton ===

// Module 7109 (LegacyBaseButton)
import _mod7114 from "module_7114" /* 7114 */;
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 7134 */;
import tapGestureHandlerProps from "tapGestureHandlerProps" /* 7135 */;
import managePanProps from "managePanProps" /* 7146 */;
import longPressGestureHandlerProps from "longPressGestureHandlerProps" /* 7147 */;
import _mod7148 from "module_7148" /* 7148 */;
import flingGestureHandlerProps from "flingGestureHandlerProps" /* 7150 */;
import nativeViewGestureHandlerProps from "nativeViewGestureHandlerProps" /* 7152 */;
import _mod7232 from "module_7232" /* 7232 */;
import _modDef7233 from "module_7233" /* 7233 */;
import LegacyScrollView from "LegacyScrollView" /* 7234 */;
import GestureHandlerRootViewDefault from "GestureHandlerRootView" /* 7235 */;
import _modDef7237 from "module_7237" /* 7237 */;
import GestureObjects from "GestureObjects" /* 7239 */;
import LegacyText from "LegacyText" /* 7249 */;
import TouchableHighlight from "TouchableHighlight" /* 7250 */;
import Directions from "Directions" /* 7256 */;
import pinchHandlerName from "pinchHandlerName" /* 7257 */;
import rotationHandlerName from "rotationHandlerName" /* 7258 */;
import HoverEffect from "HoverEffect" /* 7259 */;
import PointerType from "PointerType" /* 7260 */;
import initialize_mod from "module_7110" /* 7110 */;

const require = globalThis.__r;

let initialize = initialize_mod;
initialize = initialize.initialize();
for (const key10017 in require("BaseButton")) {
  arg5[key10017] = require("BaseButton")[key10017];
  continue;
}

export const LegacyBaseButton = _mod7232.LegacyBaseButton;
export const LegacyBorderlessButton = _mod7232.LegacyBorderlessButton;
export const LegacyRawButton = _mod7232.LegacyRawButton;
export const LegacyRectButton = _mod7232.LegacyRectButton;
export const LegacyDrawerLayoutAndroid = LegacyScrollView.LegacyDrawerLayoutAndroid;
export const LegacyFlatList = LegacyScrollView.LegacyFlatList;
export const LegacyRefreshControl = LegacyScrollView.LegacyRefreshControl;
export const LegacyScrollView = LegacyScrollView.LegacyScrollView;
export const LegacySwitch = LegacyScrollView.LegacySwitch;
export const LegacyTextInput = LegacyScrollView.LegacyTextInput;
export const GestureHandlerRootView = GestureHandlerRootViewDefault;
export const LegacyPressable = _modDef7237;
export const LegacyText = LegacyText.LegacyText;
export const TouchableHighlight = TouchableHighlight.TouchableHighlight;
export const TouchableNativeFeedback = TouchableHighlight.TouchableNativeFeedback;
export const TouchableOpacity = TouchableHighlight.TouchableOpacity;
export const TouchableWithoutFeedback = TouchableHighlight.TouchableWithoutFeedback;
export const Directions = Directions.Directions;
export const legacy_createNativeWrapper = _modDef7233;
export const FlingGestureHandler = flingGestureHandlerProps.FlingGestureHandler;
export const ForceTouchGestureHandler = _mod7148.ForceTouchGestureHandler;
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
export const State = _mod7114.State;