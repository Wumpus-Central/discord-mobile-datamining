// === Module 6967: LegacyBaseButton ===

// Module 6967 (LegacyBaseButton)
import _mod6972 from "module_6972" /* 6972 */;
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 6992 */;
import tapGestureHandlerProps from "tapGestureHandlerProps" /* 6993 */;
import managePanProps from "managePanProps" /* 7004 */;
import longPressGestureHandlerProps from "longPressGestureHandlerProps" /* 7005 */;
import _mod7006 from "module_7006" /* 7006 */;
import flingGestureHandlerProps from "flingGestureHandlerProps" /* 7008 */;
import nativeViewGestureHandlerProps from "nativeViewGestureHandlerProps" /* 7010 */;
import _mod7090 from "module_7090" /* 7090 */;
import _modDef7091 from "module_7091" /* 7091 */;
import LegacyScrollView from "LegacyScrollView" /* 7092 */;
import GestureHandlerRootViewDefault from "GestureHandlerRootView" /* 7093 */;
import _modDef7095 from "module_7095" /* 7095 */;
import GestureObjects from "GestureObjects" /* 7097 */;
import LegacyText from "LegacyText" /* 7107 */;
import TouchableHighlight from "TouchableHighlight" /* 7108 */;
import Directions from "Directions" /* 7114 */;
import pinchHandlerName from "pinchHandlerName" /* 7115 */;
import rotationHandlerName from "rotationHandlerName" /* 7116 */;
import HoverEffect from "HoverEffect" /* 7117 */;
import PointerType from "PointerType" /* 7118 */;
import initialize_mod from "module_6968" /* 6968 */;

const require = globalThis.__r;

let initialize = initialize_mod;
initialize = initialize.initialize();
for (const key10017 in require("BaseButton")) {
  arg5[key10017] = require("BaseButton")[key10017];
  continue;
}

export const LegacyBaseButton = _mod7090.LegacyBaseButton;
export const LegacyBorderlessButton = _mod7090.LegacyBorderlessButton;
export const LegacyRawButton = _mod7090.LegacyRawButton;
export const LegacyRectButton = _mod7090.LegacyRectButton;
export const LegacyDrawerLayoutAndroid = LegacyScrollView.LegacyDrawerLayoutAndroid;
export const LegacyFlatList = LegacyScrollView.LegacyFlatList;
export const LegacyRefreshControl = LegacyScrollView.LegacyRefreshControl;
export const LegacyScrollView = LegacyScrollView.LegacyScrollView;
export const LegacySwitch = LegacyScrollView.LegacySwitch;
export const LegacyTextInput = LegacyScrollView.LegacyTextInput;
export const GestureHandlerRootView = GestureHandlerRootViewDefault;
export const LegacyPressable = _modDef7095;
export const LegacyText = LegacyText.LegacyText;
export const TouchableHighlight = TouchableHighlight.TouchableHighlight;
export const TouchableNativeFeedback = TouchableHighlight.TouchableNativeFeedback;
export const TouchableOpacity = TouchableHighlight.TouchableOpacity;
export const TouchableWithoutFeedback = TouchableHighlight.TouchableWithoutFeedback;
export const Directions = Directions.Directions;
export const legacy_createNativeWrapper = _modDef7091;
export const FlingGestureHandler = flingGestureHandlerProps.FlingGestureHandler;
export const ForceTouchGestureHandler = _mod7006.ForceTouchGestureHandler;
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
export const State = _mod6972.State;