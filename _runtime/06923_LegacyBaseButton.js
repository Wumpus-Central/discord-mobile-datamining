// === Module 6923: LegacyBaseButton ===

// Module 6923 (LegacyBaseButton)
import _mod6928 from "module_6928" /* 6928 */;
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 6948 */;
import tapGestureHandlerProps from "tapGestureHandlerProps" /* 6949 */;
import managePanProps from "managePanProps" /* 6960 */;
import longPressGestureHandlerProps from "longPressGestureHandlerProps" /* 6961 */;
import _mod6962 from "module_6962" /* 6962 */;
import flingGestureHandlerProps from "flingGestureHandlerProps" /* 6964 */;
import nativeViewGestureHandlerProps from "nativeViewGestureHandlerProps" /* 6966 */;
import _mod7046 from "module_7046" /* 7046 */;
import _modDef7047 from "module_7047" /* 7047 */;
import LegacyScrollView from "LegacyScrollView" /* 7048 */;
import GestureHandlerRootViewDefault from "GestureHandlerRootView" /* 7049 */;
import _modDef7051 from "module_7051" /* 7051 */;
import GestureObjects from "GestureObjects" /* 7053 */;
import LegacyText from "LegacyText" /* 7063 */;
import TouchableHighlight from "TouchableHighlight" /* 7064 */;
import Directions from "Directions" /* 7070 */;
import pinchHandlerName from "pinchHandlerName" /* 7071 */;
import rotationHandlerName from "rotationHandlerName" /* 7072 */;
import HoverEffect from "HoverEffect" /* 7073 */;
import PointerType from "PointerType" /* 7074 */;
import initialize_mod from "module_6924" /* 6924 */;

const require = globalThis.__r;

let initialize = initialize_mod;
initialize = initialize.initialize();
for (const key10017 in require("BaseButton")) {
  arg5[key10017] = require("BaseButton")[key10017];
  continue;
}

export const LegacyBaseButton = _mod7046.LegacyBaseButton;
export const LegacyBorderlessButton = _mod7046.LegacyBorderlessButton;
export const LegacyRawButton = _mod7046.LegacyRawButton;
export const LegacyRectButton = _mod7046.LegacyRectButton;
export const LegacyDrawerLayoutAndroid = LegacyScrollView.LegacyDrawerLayoutAndroid;
export const LegacyFlatList = LegacyScrollView.LegacyFlatList;
export const LegacyRefreshControl = LegacyScrollView.LegacyRefreshControl;
export const LegacyScrollView = LegacyScrollView.LegacyScrollView;
export const LegacySwitch = LegacyScrollView.LegacySwitch;
export const LegacyTextInput = LegacyScrollView.LegacyTextInput;
export const GestureHandlerRootView = GestureHandlerRootViewDefault;
export const LegacyPressable = _modDef7051;
export const LegacyText = LegacyText.LegacyText;
export const TouchableHighlight = TouchableHighlight.TouchableHighlight;
export const TouchableNativeFeedback = TouchableHighlight.TouchableNativeFeedback;
export const TouchableOpacity = TouchableHighlight.TouchableOpacity;
export const TouchableWithoutFeedback = TouchableHighlight.TouchableWithoutFeedback;
export const Directions = Directions.Directions;
export const legacy_createNativeWrapper = _modDef7047;
export const FlingGestureHandler = flingGestureHandlerProps.FlingGestureHandler;
export const ForceTouchGestureHandler = _mod6962.ForceTouchGestureHandler;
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
export const State = _mod6928.State;