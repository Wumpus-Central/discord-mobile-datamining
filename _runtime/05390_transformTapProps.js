// _runtime/05390_transformTapProps.js
import _mod5391 from "metro/05391__.js";
import _mod5398 from "metro/05398__.js";
import transformLongPressProps from "05399_transformLongPressProps.js";
import transformPinchProps from "05400_transformPinchProps.js";
import transformRotationProps from "05401_transformRotationProps.js";
import transformHoverProps from "05402_transformHoverProps.js";
import _mod5403 from "metro/05403__.js";
import _mod5404 from "metro/05404__.js";
import transformOffsetProp from "05405_transformOffsetProp.js";

export const useTapGesture = _mod5391.useTapGesture;
export const useFlingGesture = _mod5398.useFlingGesture;
export const useLongPressGesture = transformLongPressProps.useLongPressGesture;
export const usePinchGesture = transformPinchProps.usePinchGesture;
export const useRotationGesture = transformRotationProps.useRotationGesture;
export const useHoverGesture = transformHoverProps.useHoverGesture;
export const useManualGesture = _mod5403.useManualGesture;
export const useNativeGesture = _mod5404.useNativeGesture;
export const usePanGesture = transformOffsetProp.usePanGesture;
