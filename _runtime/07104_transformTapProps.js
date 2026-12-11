// _runtime/07104_transformTapProps.js
import _mod7105 from "metro/07105__.js";
import _mod7112 from "metro/07112__.js";
import transformLongPressProps from "07113_transformLongPressProps.js";
import transformPinchProps from "07114_transformPinchProps.js";
import transformRotationProps from "07115_transformRotationProps.js";
import transformHoverProps from "07116_transformHoverProps.js";
import _mod7117 from "metro/07117__.js";
import _mod7118 from "metro/07118__.js";
import transformOffsetProp from "07119_transformOffsetProp.js";

export const useTapGesture = _mod7105.useTapGesture;
export const useFlingGesture = _mod7112.useFlingGesture;
export const useLongPressGesture = transformLongPressProps.useLongPressGesture;
export const usePinchGesture = transformPinchProps.usePinchGesture;
export const useRotationGesture = transformRotationProps.useRotationGesture;
export const useHoverGesture = transformHoverProps.useHoverGesture;
export const useManualGesture = _mod7117.useManualGesture;
export const useNativeGesture = _mod7118.useNativeGesture;
export const usePanGesture = transformOffsetProp.usePanGesture;
