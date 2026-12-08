// _runtime/07056_transformTapProps.js
import _mod7057 from "metro/07057__.js";
import _mod7064 from "metro/07064__.js";
import transformLongPressProps from "07065_transformLongPressProps.js";
import transformPinchProps from "07066_transformPinchProps.js";
import transformRotationProps from "07067_transformRotationProps.js";
import transformHoverProps from "07068_transformHoverProps.js";
import _mod7069 from "metro/07069__.js";
import _mod7070 from "metro/07070__.js";
import transformOffsetProp from "07071_transformOffsetProp.js";

export const useTapGesture = _mod7057.useTapGesture;
export const useFlingGesture = _mod7064.useFlingGesture;
export const useLongPressGesture = transformLongPressProps.useLongPressGesture;
export const usePinchGesture = transformPinchProps.usePinchGesture;
export const useRotationGesture = transformRotationProps.useRotationGesture;
export const useHoverGesture = transformHoverProps.useHoverGesture;
export const useManualGesture = _mod7069.useManualGesture;
export const useNativeGesture = _mod7070.useNativeGesture;
export const usePanGesture = transformOffsetProp.usePanGesture;
