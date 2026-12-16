// _runtime/07180_transformTapProps.js
import _mod7181 from "metro/07181__.js";
import _mod7188 from "metro/07188__.js";
import transformLongPressProps from "07189_transformLongPressProps.js";
import transformPinchProps from "07190_transformPinchProps.js";
import transformRotationProps from "07191_transformRotationProps.js";
import transformHoverProps from "07192_transformHoverProps.js";
import _mod7193 from "metro/07193__.js";
import _mod7194 from "metro/07194__.js";
import transformOffsetProp from "07195_transformOffsetProp.js";

export const useTapGesture = _mod7181.useTapGesture;
export const useFlingGesture = _mod7188.useFlingGesture;
export const useLongPressGesture = transformLongPressProps.useLongPressGesture;
export const usePinchGesture = transformPinchProps.usePinchGesture;
export const useRotationGesture = transformRotationProps.useRotationGesture;
export const useHoverGesture = transformHoverProps.useHoverGesture;
export const useManualGesture = _mod7193.useManualGesture;
export const useNativeGesture = _mod7194.useNativeGesture;
export const usePanGesture = transformOffsetProp.usePanGesture;
