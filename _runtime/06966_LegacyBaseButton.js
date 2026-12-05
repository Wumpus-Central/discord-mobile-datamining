// === Module 6966: LegacyBaseButton ===

// Module 6966 (LegacyBaseButton)
import _mod6971 from "module_6971" /* 6971 */;
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 6991 */;
import tapGestureHandlerProps from "tapGestureHandlerProps" /* 6992 */;
import managePanProps from "managePanProps" /* 7003 */;
import longPressGestureHandlerProps from "longPressGestureHandlerProps" /* 7004 */;
import _mod7005 from "module_7005" /* 7005 */;
import flingGestureHandlerProps from "flingGestureHandlerProps" /* 7007 */;
import nativeViewGestureHandlerProps from "nativeViewGestureHandlerProps" /* 7009 */;
import _mod7089 from "module_7089" /* 7089 */;
import _modDef7090 from "module_7090" /* 7090 */;
import LegacyScrollView from "LegacyScrollView" /* 7091 */;
import GestureHandlerRootViewDefault from "GestureHandlerRootView" /* 7092 */;
import _modDef7094 from "module_7094" /* 7094 */;
import GestureObjects from "GestureObjects" /* 7096 */;
import LegacyText from "LegacyText" /* 7106 */;
import TouchableHighlight from "TouchableHighlight" /* 7107 */;
import Directions from "Directions" /* 7113 */;
import pinchHandlerName from "pinchHandlerName" /* 7114 */;
import rotationHandlerName from "rotationHandlerName" /* 7115 */;
import HoverEffect from "HoverEffect" /* 7116 */;
import PointerType from "PointerType" /* 7117 */;
import initialize_mod from "module_6967" /* 6967 */;

const require = globalThis.__r;

let initialize = initialize_mod;
initialize = initialize.initialize();
for (const key10017 in require("BaseButton")) {
  arg5[key10017] = require("BaseButton")[key10017];
  continue;
}

export const LegacyBaseButton = _mod7089.LegacyBaseButton;
export const LegacyBorderlessButton = _mod7089.LegacyBorderlessButton;
export const LegacyRawButton = _mod7089.LegacyRawButton;
export const LegacyRectButton = _mod7089.LegacyRectButton;
export const LegacyDrawerLayoutAndroid = LegacyScrollView.LegacyDrawerLayoutAndroid;
export const LegacyFlatList = LegacyScrollView.LegacyFlatList;
export const LegacyRefreshControl = LegacyScrollView.LegacyRefreshControl;
export const LegacyScrollView = LegacyScrollView.LegacyScrollView;
export const LegacySwitch = LegacyScrollView.LegacySwitch;
export const LegacyTextInput = LegacyScrollView.LegacyTextInput;
export const GestureHandlerRootView = GestureHandlerRootViewDefault;
export const LegacyPressable = _modDef7094;
export const LegacyText = LegacyText.LegacyText;
export const TouchableHighlight = TouchableHighlight.TouchableHighlight;
export const TouchableNativeFeedback = TouchableHighlight.TouchableNativeFeedback;
export const TouchableOpacity = TouchableHighlight.TouchableOpacity;
export const TouchableWithoutFeedback = TouchableHighlight.TouchableWithoutFeedback;
export const Directions = Directions.Directions;
export const legacy_createNativeWrapper = _modDef7090;
export const FlingGestureHandler = flingGestureHandlerProps.FlingGestureHandler;
export const ForceTouchGestureHandler = _mod7005.ForceTouchGestureHandler;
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
export const State = _mod6971.State;