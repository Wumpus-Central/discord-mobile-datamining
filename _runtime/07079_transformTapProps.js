// _runtime/07079_transformTapProps.js
import _mod7080 from "metro/07080__.js";
import _mod7087 from "metro/07087__.js";
import transformLongPressProps from "07088_transformLongPressProps.js";
import transformPinchProps from "07089_transformPinchProps.js";
import transformRotationProps from "07090_transformRotationProps.js";
import transformHoverProps from "07091_transformHoverProps.js";
import _mod7092 from "metro/07092__.js";
import _mod7093 from "metro/07093__.js";
import transformOffsetProp from "07094_transformOffsetProp.js";

export const useTapGesture = _mod7080.useTapGesture;
export const useFlingGesture = _mod7087.useFlingGesture;
export const useLongPressGesture = transformLongPressProps.useLongPressGesture;
export const usePinchGesture = transformPinchProps.usePinchGesture;
export const useRotationGesture = transformRotationProps.useRotationGesture;
export const useHoverGesture = transformHoverProps.useHoverGesture;
export const useManualGesture = _mod7092.useManualGesture;
export const useNativeGesture = _mod7093.useNativeGesture;
export const usePanGesture = transformOffsetProp.usePanGesture;
