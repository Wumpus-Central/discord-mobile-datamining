// _runtime/07009_transformTapProps.js
import _mod7010 from "metro/07010__.js";
import _mod7017 from "metro/07017__.js";
import transformLongPressProps from "07018_transformLongPressProps.js";
import transformPinchProps from "07019_transformPinchProps.js";
import transformRotationProps from "07020_transformRotationProps.js";
import transformHoverProps from "07021_transformHoverProps.js";
import _mod7022 from "metro/07022__.js";
import _mod7023 from "metro/07023__.js";
import transformOffsetProp from "07024_transformOffsetProp.js";

export const useTapGesture = _mod7010.useTapGesture;
export const useFlingGesture = _mod7017.useFlingGesture;
export const useLongPressGesture = transformLongPressProps.useLongPressGesture;
export const usePinchGesture = transformPinchProps.usePinchGesture;
export const useRotationGesture = transformRotationProps.useRotationGesture;
export const useHoverGesture = transformHoverProps.useHoverGesture;
export const useManualGesture = _mod7022.useManualGesture;
export const useNativeGesture = _mod7023.useNativeGesture;
export const usePanGesture = transformOffsetProp.usePanGesture;
