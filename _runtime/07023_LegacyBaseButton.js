// === Module 7023: LegacyBaseButton ===

// Module 7023 (LegacyBaseButton)
import _mod7028 from "module_7028" /* 7028 */;
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 7048 */;
import tapGestureHandlerProps from "tapGestureHandlerProps" /* 7049 */;
import managePanProps from "managePanProps" /* 7060 */;
import longPressGestureHandlerProps from "longPressGestureHandlerProps" /* 7061 */;
import _mod7062 from "module_7062" /* 7062 */;
import flingGestureHandlerProps from "flingGestureHandlerProps" /* 7064 */;
import nativeViewGestureHandlerProps from "nativeViewGestureHandlerProps" /* 7066 */;
import _mod7146 from "module_7146" /* 7146 */;
import _modDef7147 from "module_7147" /* 7147 */;
import LegacyScrollView from "LegacyScrollView" /* 7148 */;
import GestureHandlerRootViewDefault from "GestureHandlerRootView" /* 7149 */;
import _modDef7151 from "module_7151" /* 7151 */;
import GestureObjects from "GestureObjects" /* 7153 */;
import LegacyText from "LegacyText" /* 7163 */;
import TouchableHighlight from "TouchableHighlight" /* 7164 */;
import Directions from "Directions" /* 7170 */;
import pinchHandlerName from "pinchHandlerName" /* 7171 */;
import rotationHandlerName from "rotationHandlerName" /* 7172 */;
import HoverEffect from "HoverEffect" /* 7173 */;
import PointerType from "PointerType" /* 7174 */;
import initialize_mod from "module_7024" /* 7024 */;

const require = globalThis.__r;

let initialize = initialize_mod;
initialize = initialize.initialize();
for (const key10017 in require("BaseButton")) {
  arg5[key10017] = require("BaseButton")[key10017];
  continue;
}

export const LegacyBaseButton = _mod7146.LegacyBaseButton;
export const LegacyBorderlessButton = _mod7146.LegacyBorderlessButton;
export const LegacyRawButton = _mod7146.LegacyRawButton;
export const LegacyRectButton = _mod7146.LegacyRectButton;
export const LegacyDrawerLayoutAndroid = LegacyScrollView.LegacyDrawerLayoutAndroid;
export const LegacyFlatList = LegacyScrollView.LegacyFlatList;
export const LegacyRefreshControl = LegacyScrollView.LegacyRefreshControl;
export const LegacyScrollView = LegacyScrollView.LegacyScrollView;
export const LegacySwitch = LegacyScrollView.LegacySwitch;
export const LegacyTextInput = LegacyScrollView.LegacyTextInput;
export const GestureHandlerRootView = GestureHandlerRootViewDefault;
export const LegacyPressable = _modDef7151;
export const LegacyText = LegacyText.LegacyText;
export const TouchableHighlight = TouchableHighlight.TouchableHighlight;
export const TouchableNativeFeedback = TouchableHighlight.TouchableNativeFeedback;
export const TouchableOpacity = TouchableHighlight.TouchableOpacity;
export const TouchableWithoutFeedback = TouchableHighlight.TouchableWithoutFeedback;
export const Directions = Directions.Directions;
export const legacy_createNativeWrapper = _modDef7147;
export const FlingGestureHandler = flingGestureHandlerProps.FlingGestureHandler;
export const ForceTouchGestureHandler = _mod7062.ForceTouchGestureHandler;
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
export const State = _mod7028.State;