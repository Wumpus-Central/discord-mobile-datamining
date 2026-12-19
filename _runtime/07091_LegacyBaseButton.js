// === Module 7091: LegacyBaseButton ===

// Module 7091 (LegacyBaseButton)
import _mod7096 from "module_7096" /* 7096 */;
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 7116 */;
import tapGestureHandlerProps from "tapGestureHandlerProps" /* 7117 */;
import managePanProps from "managePanProps" /* 7128 */;
import longPressGestureHandlerProps from "longPressGestureHandlerProps" /* 7129 */;
import _mod7130 from "module_7130" /* 7130 */;
import flingGestureHandlerProps from "flingGestureHandlerProps" /* 7132 */;
import nativeViewGestureHandlerProps from "nativeViewGestureHandlerProps" /* 7134 */;
import _mod7214 from "module_7214" /* 7214 */;
import _modDef7215 from "module_7215" /* 7215 */;
import LegacyScrollView from "LegacyScrollView" /* 7216 */;
import GestureHandlerRootViewDefault from "GestureHandlerRootView" /* 7217 */;
import _modDef7219 from "module_7219" /* 7219 */;
import GestureObjects from "GestureObjects" /* 7221 */;
import LegacyText from "LegacyText" /* 7231 */;
import TouchableHighlight from "TouchableHighlight" /* 7232 */;
import Directions from "Directions" /* 7238 */;
import pinchHandlerName from "pinchHandlerName" /* 7239 */;
import rotationHandlerName from "rotationHandlerName" /* 7240 */;
import HoverEffect from "HoverEffect" /* 7241 */;
import PointerType from "PointerType" /* 7242 */;
import initialize_mod from "module_7092" /* 7092 */;

const require = globalThis.__r;

let initialize = initialize_mod;
initialize = initialize.initialize();
for (const key10017 in require("BaseButton")) {
  arg5[key10017] = require("BaseButton")[key10017];
  continue;
}

export const LegacyBaseButton = _mod7214.LegacyBaseButton;
export const LegacyBorderlessButton = _mod7214.LegacyBorderlessButton;
export const LegacyRawButton = _mod7214.LegacyRawButton;
export const LegacyRectButton = _mod7214.LegacyRectButton;
export const LegacyDrawerLayoutAndroid = LegacyScrollView.LegacyDrawerLayoutAndroid;
export const LegacyFlatList = LegacyScrollView.LegacyFlatList;
export const LegacyRefreshControl = LegacyScrollView.LegacyRefreshControl;
export const LegacyScrollView = LegacyScrollView.LegacyScrollView;
export const LegacySwitch = LegacyScrollView.LegacySwitch;
export const LegacyTextInput = LegacyScrollView.LegacyTextInput;
export const GestureHandlerRootView = GestureHandlerRootViewDefault;
export const LegacyPressable = _modDef7219;
export const LegacyText = LegacyText.LegacyText;
export const TouchableHighlight = TouchableHighlight.TouchableHighlight;
export const TouchableNativeFeedback = TouchableHighlight.TouchableNativeFeedback;
export const TouchableOpacity = TouchableHighlight.TouchableOpacity;
export const TouchableWithoutFeedback = TouchableHighlight.TouchableWithoutFeedback;
export const Directions = Directions.Directions;
export const legacy_createNativeWrapper = _modDef7215;
export const FlingGestureHandler = flingGestureHandlerProps.FlingGestureHandler;
export const ForceTouchGestureHandler = _mod7130.ForceTouchGestureHandler;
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
export const State = _mod7096.State;