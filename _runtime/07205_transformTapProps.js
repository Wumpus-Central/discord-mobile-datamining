// _runtime/07205_transformTapProps.js
import _mod7206 from "metro/07206__.js";
import _mod7213 from "metro/07213__.js";
import transformLongPressProps from "07214_transformLongPressProps.js";
import transformPinchProps from "07215_transformPinchProps.js";
import transformRotationProps from "07216_transformRotationProps.js";
import transformHoverProps from "07217_transformHoverProps.js";
import _mod7218 from "metro/07218__.js";
import _mod7219 from "metro/07219__.js";
import transformOffsetProp from "07220_transformOffsetProp.js";

export const useTapGesture = _mod7206.useTapGesture;
export const useFlingGesture = _mod7213.useFlingGesture;
export const useLongPressGesture = transformLongPressProps.useLongPressGesture;
export const usePinchGesture = transformPinchProps.usePinchGesture;
export const useRotationGesture = transformRotationProps.useRotationGesture;
export const useHoverGesture = transformHoverProps.useHoverGesture;
export const useManualGesture = _mod7218.useManualGesture;
export const useNativeGesture = _mod7219.useNativeGesture;
export const usePanGesture = transformOffsetProp.usePanGesture;
