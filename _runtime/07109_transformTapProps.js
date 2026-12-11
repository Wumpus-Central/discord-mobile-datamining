// _runtime/07109_transformTapProps.js
import _mod7110 from "metro/07110__.js";
import _mod7117 from "metro/07117__.js";
import transformLongPressProps from "07118_transformLongPressProps.js";
import transformPinchProps from "07119_transformPinchProps.js";
import transformRotationProps from "07120_transformRotationProps.js";
import transformHoverProps from "07121_transformHoverProps.js";
import _mod7122 from "metro/07122__.js";
import _mod7123 from "metro/07123__.js";
import transformOffsetProp from "07124_transformOffsetProp.js";

export const useTapGesture = _mod7110.useTapGesture;
export const useFlingGesture = _mod7117.useFlingGesture;
export const useLongPressGesture = transformLongPressProps.useLongPressGesture;
export const usePinchGesture = transformPinchProps.usePinchGesture;
export const useRotationGesture = transformRotationProps.useRotationGesture;
export const useHoverGesture = transformHoverProps.useHoverGesture;
export const useManualGesture = _mod7122.useManualGesture;
export const useNativeGesture = _mod7123.useNativeGesture;
export const usePanGesture = transformOffsetProp.usePanGesture;
