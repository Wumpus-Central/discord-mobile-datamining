// === Module 7024: LegacyBaseButton ===

// Module 7024 (LegacyBaseButton)
import _mod7029 from "module_7029" /* 7029 */;
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 7049 */;
import tapGestureHandlerProps from "tapGestureHandlerProps" /* 7050 */;
import managePanProps from "managePanProps" /* 7061 */;
import longPressGestureHandlerProps from "longPressGestureHandlerProps" /* 7062 */;
import _mod7063 from "module_7063" /* 7063 */;
import flingGestureHandlerProps from "flingGestureHandlerProps" /* 7065 */;
import nativeViewGestureHandlerProps from "nativeViewGestureHandlerProps" /* 7067 */;
import _mod7147 from "module_7147" /* 7147 */;
import _modDef7148 from "module_7148" /* 7148 */;
import LegacyScrollView from "LegacyScrollView" /* 7149 */;
import GestureHandlerRootViewDefault from "GestureHandlerRootView" /* 7150 */;
import _modDef7152 from "module_7152" /* 7152 */;
import GestureObjects from "GestureObjects" /* 7154 */;
import LegacyText from "LegacyText" /* 7164 */;
import TouchableHighlight from "TouchableHighlight" /* 7165 */;
import Directions from "Directions" /* 7171 */;
import pinchHandlerName from "pinchHandlerName" /* 7172 */;
import rotationHandlerName from "rotationHandlerName" /* 7173 */;
import HoverEffect from "HoverEffect" /* 7174 */;
import PointerType from "PointerType" /* 7175 */;
import initialize_mod from "module_7025" /* 7025 */;

const require = globalThis.__r;

let initialize = initialize_mod;
initialize = initialize.initialize();
for (const key10017 in require("BaseButton")) {
  arg5[key10017] = require("BaseButton")[key10017];
  continue;
}

export const LegacyBaseButton = _mod7147.LegacyBaseButton;
export const LegacyBorderlessButton = _mod7147.LegacyBorderlessButton;
export const LegacyRawButton = _mod7147.LegacyRawButton;
export const LegacyRectButton = _mod7147.LegacyRectButton;
export const LegacyDrawerLayoutAndroid = LegacyScrollView.LegacyDrawerLayoutAndroid;
export const LegacyFlatList = LegacyScrollView.LegacyFlatList;
export const LegacyRefreshControl = LegacyScrollView.LegacyRefreshControl;
export const LegacyScrollView = LegacyScrollView.LegacyScrollView;
export const LegacySwitch = LegacyScrollView.LegacySwitch;
export const LegacyTextInput = LegacyScrollView.LegacyTextInput;
export const GestureHandlerRootView = GestureHandlerRootViewDefault;
export const LegacyPressable = _modDef7152;
export const LegacyText = LegacyText.LegacyText;
export const TouchableHighlight = TouchableHighlight.TouchableHighlight;
export const TouchableNativeFeedback = TouchableHighlight.TouchableNativeFeedback;
export const TouchableOpacity = TouchableHighlight.TouchableOpacity;
export const TouchableWithoutFeedback = TouchableHighlight.TouchableWithoutFeedback;
export const Directions = Directions.Directions;
export const legacy_createNativeWrapper = _modDef7148;
export const FlingGestureHandler = flingGestureHandlerProps.FlingGestureHandler;
export const ForceTouchGestureHandler = _mod7063.ForceTouchGestureHandler;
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
export const State = _mod7029.State;