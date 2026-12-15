// _runtime/07174_transformTapProps.js
import _mod7175 from "metro/07175__.js";
import _mod7182 from "metro/07182__.js";
import transformLongPressProps from "07183_transformLongPressProps.js";
import transformPinchProps from "07184_transformPinchProps.js";
import transformRotationProps from "07185_transformRotationProps.js";
import transformHoverProps from "07186_transformHoverProps.js";
import _mod7187 from "metro/07187__.js";
import _mod7188 from "metro/07188__.js";
import transformOffsetProp from "07189_transformOffsetProp.js";

export const useTapGesture = _mod7175.useTapGesture;
export const useFlingGesture = _mod7182.useFlingGesture;
export const useLongPressGesture = transformLongPressProps.useLongPressGesture;
export const usePinchGesture = transformPinchProps.usePinchGesture;
export const useRotationGesture = transformRotationProps.useRotationGesture;
export const useHoverGesture = transformHoverProps.useHoverGesture;
export const useManualGesture = _mod7187.useManualGesture;
export const useNativeGesture = _mod7188.useNativeGesture;
export const usePanGesture = transformOffsetProp.usePanGesture;
