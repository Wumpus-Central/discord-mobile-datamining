// === Module 6991: LegacyBaseButton ===

// Module 6991 (LegacyBaseButton)
import _mod6996 from "module_6996" /* 6996 */;
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 7016 */;
import tapGestureHandlerProps from "tapGestureHandlerProps" /* 7017 */;
import managePanProps from "managePanProps" /* 7028 */;
import longPressGestureHandlerProps from "longPressGestureHandlerProps" /* 7029 */;
import _mod7030 from "module_7030" /* 7030 */;
import flingGestureHandlerProps from "flingGestureHandlerProps" /* 7032 */;
import nativeViewGestureHandlerProps from "nativeViewGestureHandlerProps" /* 7034 */;
import _mod7114 from "module_7114" /* 7114 */;
import _modDef7115 from "module_7115" /* 7115 */;
import LegacyScrollView from "LegacyScrollView" /* 7116 */;
import GestureHandlerRootViewDefault from "GestureHandlerRootView" /* 7117 */;
import _modDef7119 from "module_7119" /* 7119 */;
import GestureObjects from "GestureObjects" /* 7121 */;
import LegacyText from "LegacyText" /* 7131 */;
import TouchableHighlight from "TouchableHighlight" /* 7132 */;
import Directions from "Directions" /* 7138 */;
import pinchHandlerName from "pinchHandlerName" /* 7139 */;
import rotationHandlerName from "rotationHandlerName" /* 7140 */;
import HoverEffect from "HoverEffect" /* 7141 */;
import PointerType from "PointerType" /* 7142 */;
import initialize_mod from "module_6992" /* 6992 */;

const require = globalThis.__r;

let initialize = initialize_mod;
initialize = initialize.initialize();
for (const key10017 in require("BaseButton")) {
  arg5[key10017] = require("BaseButton")[key10017];
  continue;
}

export const LegacyBaseButton = _mod7114.LegacyBaseButton;
export const LegacyBorderlessButton = _mod7114.LegacyBorderlessButton;
export const LegacyRawButton = _mod7114.LegacyRawButton;
export const LegacyRectButton = _mod7114.LegacyRectButton;
export const LegacyDrawerLayoutAndroid = LegacyScrollView.LegacyDrawerLayoutAndroid;
export const LegacyFlatList = LegacyScrollView.LegacyFlatList;
export const LegacyRefreshControl = LegacyScrollView.LegacyRefreshControl;
export const LegacyScrollView = LegacyScrollView.LegacyScrollView;
export const LegacySwitch = LegacyScrollView.LegacySwitch;
export const LegacyTextInput = LegacyScrollView.LegacyTextInput;
export const GestureHandlerRootView = GestureHandlerRootViewDefault;
export const LegacyPressable = _modDef7119;
export const LegacyText = LegacyText.LegacyText;
export const TouchableHighlight = TouchableHighlight.TouchableHighlight;
export const TouchableNativeFeedback = TouchableHighlight.TouchableNativeFeedback;
export const TouchableOpacity = TouchableHighlight.TouchableOpacity;
export const TouchableWithoutFeedback = TouchableHighlight.TouchableWithoutFeedback;
export const Directions = Directions.Directions;
export const legacy_createNativeWrapper = _modDef7115;
export const FlingGestureHandler = flingGestureHandlerProps.FlingGestureHandler;
export const ForceTouchGestureHandler = _mod7030.ForceTouchGestureHandler;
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
export const State = _mod6996.State;