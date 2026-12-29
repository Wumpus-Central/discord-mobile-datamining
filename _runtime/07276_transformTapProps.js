// _runtime/07276_transformTapProps.js
import _mod7277 from "metro/07277__.js";
import _mod7284 from "metro/07284__.js";
import transformLongPressProps from "07285_transformLongPressProps.js";
import transformPinchProps from "07286_transformPinchProps.js";
import transformRotationProps from "07287_transformRotationProps.js";
import transformHoverProps from "07288_transformHoverProps.js";
import _mod7289 from "metro/07289__.js";
import _mod7290 from "metro/07290__.js";
import transformOffsetProp from "07291_transformOffsetProp.js";

export const useTapGesture = _mod7277.useTapGesture;
export const useFlingGesture = _mod7284.useFlingGesture;
export const useLongPressGesture = transformLongPressProps.useLongPressGesture;
export const usePinchGesture = transformPinchProps.usePinchGesture;
export const useRotationGesture = transformRotationProps.useRotationGesture;
export const useHoverGesture = transformHoverProps.useHoverGesture;
export const useManualGesture = _mod7289.useManualGesture;
export const useNativeGesture = _mod7290.useNativeGesture;
export const usePanGesture = transformOffsetProp.usePanGesture;
