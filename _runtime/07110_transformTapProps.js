// _runtime/07110_transformTapProps.js
import _mod7111 from "metro/07111__.js";
import _mod7118 from "metro/07118__.js";
import transformLongPressProps from "07119_transformLongPressProps.js";
import transformPinchProps from "07120_transformPinchProps.js";
import transformRotationProps from "07121_transformRotationProps.js";
import transformHoverProps from "07122_transformHoverProps.js";
import _mod7123 from "metro/07123__.js";
import _mod7124 from "metro/07124__.js";
import transformOffsetProp from "07125_transformOffsetProp.js";

export const useTapGesture = _mod7111.useTapGesture;
export const useFlingGesture = _mod7118.useFlingGesture;
export const useLongPressGesture = transformLongPressProps.useLongPressGesture;
export const usePinchGesture = transformPinchProps.usePinchGesture;
export const useRotationGesture = transformRotationProps.useRotationGesture;
export const useHoverGesture = transformHoverProps.useHoverGesture;
export const useManualGesture = _mod7123.useManualGesture;
export const useNativeGesture = _mod7124.useNativeGesture;
export const usePanGesture = transformOffsetProp.usePanGesture;
