// === Module 6970: LegacyBaseButton ===

// Module 6970 (LegacyBaseButton)
import _mod6975 from "module_6975" /* 6975 */;
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 6995 */;
import tapGestureHandlerProps from "tapGestureHandlerProps" /* 6996 */;
import managePanProps from "managePanProps" /* 7007 */;
import longPressGestureHandlerProps from "longPressGestureHandlerProps" /* 7008 */;
import _mod7009 from "module_7009" /* 7009 */;
import flingGestureHandlerProps from "flingGestureHandlerProps" /* 7011 */;
import nativeViewGestureHandlerProps from "nativeViewGestureHandlerProps" /* 7013 */;
import _mod7093 from "module_7093" /* 7093 */;
import _modDef7094 from "module_7094" /* 7094 */;
import LegacyScrollView from "LegacyScrollView" /* 7095 */;
import GestureHandlerRootViewDefault from "GestureHandlerRootView" /* 7096 */;
import _modDef7098 from "module_7098" /* 7098 */;
import GestureObjects from "GestureObjects" /* 7100 */;
import LegacyText from "LegacyText" /* 7110 */;
import TouchableHighlight from "TouchableHighlight" /* 7111 */;
import Directions from "Directions" /* 7117 */;
import pinchHandlerName from "pinchHandlerName" /* 7118 */;
import rotationHandlerName from "rotationHandlerName" /* 7119 */;
import HoverEffect from "HoverEffect" /* 7120 */;
import PointerType from "PointerType" /* 7121 */;
import initialize_mod from "module_6971" /* 6971 */;

const require = globalThis.__r;

let initialize = initialize_mod;
initialize = initialize.initialize();
for (const key10017 in require("BaseButton")) {
  arg5[key10017] = require("BaseButton")[key10017];
  continue;
}

export const LegacyBaseButton = _mod7093.LegacyBaseButton;
export const LegacyBorderlessButton = _mod7093.LegacyBorderlessButton;
export const LegacyRawButton = _mod7093.LegacyRawButton;
export const LegacyRectButton = _mod7093.LegacyRectButton;
export const LegacyDrawerLayoutAndroid = LegacyScrollView.LegacyDrawerLayoutAndroid;
export const LegacyFlatList = LegacyScrollView.LegacyFlatList;
export const LegacyRefreshControl = LegacyScrollView.LegacyRefreshControl;
export const LegacyScrollView = LegacyScrollView.LegacyScrollView;
export const LegacySwitch = LegacyScrollView.LegacySwitch;
export const LegacyTextInput = LegacyScrollView.LegacyTextInput;
export const GestureHandlerRootView = GestureHandlerRootViewDefault;
export const LegacyPressable = _modDef7098;
export const LegacyText = LegacyText.LegacyText;
export const TouchableHighlight = TouchableHighlight.TouchableHighlight;
export const TouchableNativeFeedback = TouchableHighlight.TouchableNativeFeedback;
export const TouchableOpacity = TouchableHighlight.TouchableOpacity;
export const TouchableWithoutFeedback = TouchableHighlight.TouchableWithoutFeedback;
export const Directions = Directions.Directions;
export const legacy_createNativeWrapper = _modDef7094;
export const FlingGestureHandler = flingGestureHandlerProps.FlingGestureHandler;
export const ForceTouchGestureHandler = _mod7009.ForceTouchGestureHandler;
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
export const State = _mod6975.State;