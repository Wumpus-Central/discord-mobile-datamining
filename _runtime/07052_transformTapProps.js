// _runtime/07052_transformTapProps.js
import _mod7053 from "metro/07053__.js";
import _mod7060 from "metro/07060__.js";
import transformLongPressProps from "07061_transformLongPressProps.js";
import transformPinchProps from "07062_transformPinchProps.js";
import transformRotationProps from "07063_transformRotationProps.js";
import transformHoverProps from "07064_transformHoverProps.js";
import _mod7065 from "metro/07065__.js";
import _mod7066 from "metro/07066__.js";
import transformOffsetProp from "07067_transformOffsetProp.js";

export const useTapGesture = _mod7053.useTapGesture;
export const useFlingGesture = _mod7060.useFlingGesture;
export const useLongPressGesture = transformLongPressProps.useLongPressGesture;
export const usePinchGesture = transformPinchProps.usePinchGesture;
export const useRotationGesture = transformRotationProps.useRotationGesture;
export const useHoverGesture = transformHoverProps.useHoverGesture;
export const useManualGesture = _mod7065.useManualGesture;
export const useNativeGesture = _mod7066.useNativeGesture;
export const usePanGesture = transformOffsetProp.usePanGesture;
