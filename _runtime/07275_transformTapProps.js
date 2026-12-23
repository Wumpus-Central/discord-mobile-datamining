// _runtime/07275_transformTapProps.js
import _mod7276 from "metro/07276__.js";
import _mod7283 from "metro/07283__.js";
import transformLongPressProps from "07284_transformLongPressProps.js";
import transformPinchProps from "07285_transformPinchProps.js";
import transformRotationProps from "07286_transformRotationProps.js";
import transformHoverProps from "07287_transformHoverProps.js";
import _mod7288 from "metro/07288__.js";
import _mod7289 from "metro/07289__.js";
import transformOffsetProp from "07290_transformOffsetProp.js";

export const useTapGesture = _mod7276.useTapGesture;
export const useFlingGesture = _mod7283.useFlingGesture;
export const useLongPressGesture = transformLongPressProps.useLongPressGesture;
export const usePinchGesture = transformPinchProps.usePinchGesture;
export const useRotationGesture = transformRotationProps.useRotationGesture;
export const useHoverGesture = transformHoverProps.useHoverGesture;
export const useManualGesture = _mod7288.useManualGesture;
export const useNativeGesture = _mod7289.useNativeGesture;
export const usePanGesture = transformOffsetProp.usePanGesture;
