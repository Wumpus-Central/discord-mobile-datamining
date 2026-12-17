// _runtime/07195_transformTapProps.js
import _mod7196 from "metro/07196__.js";
import _mod7203 from "metro/07203__.js";
import transformLongPressProps from "07204_transformLongPressProps.js";
import transformPinchProps from "07205_transformPinchProps.js";
import transformRotationProps from "07206_transformRotationProps.js";
import transformHoverProps from "07207_transformHoverProps.js";
import _mod7208 from "metro/07208__.js";
import _mod7209 from "metro/07209__.js";
import transformOffsetProp from "07210_transformOffsetProp.js";

export const useTapGesture = _mod7196.useTapGesture;
export const useFlingGesture = _mod7203.useFlingGesture;
export const useLongPressGesture = transformLongPressProps.useLongPressGesture;
export const usePinchGesture = transformPinchProps.usePinchGesture;
export const useRotationGesture = transformRotationProps.useRotationGesture;
export const useHoverGesture = transformHoverProps.useHoverGesture;
export const useManualGesture = _mod7208.useManualGesture;
export const useNativeGesture = _mod7209.useNativeGesture;
export const usePanGesture = transformOffsetProp.usePanGesture;
