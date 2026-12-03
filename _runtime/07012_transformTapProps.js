// _runtime/07012_transformTapProps.js
import _mod7013 from "metro/07013__.js";
import _mod7020 from "metro/07020__.js";
import transformLongPressProps from "07021_transformLongPressProps.js";
import transformPinchProps from "07022_transformPinchProps.js";
import transformRotationProps from "07023_transformRotationProps.js";
import transformHoverProps from "07024_transformHoverProps.js";
import _mod7025 from "metro/07025__.js";
import _mod7026 from "metro/07026__.js";
import transformOffsetProp from "07027_transformOffsetProp.js";

export const useTapGesture = _mod7013.useTapGesture;
export const useFlingGesture = _mod7020.useFlingGesture;
export const useLongPressGesture = transformLongPressProps.useLongPressGesture;
export const usePinchGesture = transformPinchProps.usePinchGesture;
export const useRotationGesture = transformRotationProps.useRotationGesture;
export const useHoverGesture = transformHoverProps.useHoverGesture;
export const useManualGesture = _mod7025.useManualGesture;
export const useNativeGesture = _mod7026.useNativeGesture;
export const usePanGesture = transformOffsetProp.usePanGesture;
