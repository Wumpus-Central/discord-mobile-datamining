// _runtime/07177_transformTapProps.js
import _mod7178 from "metro/07178__.js";
import _mod7185 from "metro/07185__.js";
import transformLongPressProps from "07186_transformLongPressProps.js";
import transformPinchProps from "07187_transformPinchProps.js";
import transformRotationProps from "07188_transformRotationProps.js";
import transformHoverProps from "07189_transformHoverProps.js";
import _mod7190 from "metro/07190__.js";
import _mod7191 from "metro/07191__.js";
import transformOffsetProp from "07192_transformOffsetProp.js";

export const useTapGesture = _mod7178.useTapGesture;
export const useFlingGesture = _mod7185.useFlingGesture;
export const useLongPressGesture = transformLongPressProps.useLongPressGesture;
export const usePinchGesture = transformPinchProps.usePinchGesture;
export const useRotationGesture = transformRotationProps.useRotationGesture;
export const useHoverGesture = transformHoverProps.useHoverGesture;
export const useManualGesture = _mod7190.useManualGesture;
export const useNativeGesture = _mod7191.useNativeGesture;
export const usePanGesture = transformOffsetProp.usePanGesture;
