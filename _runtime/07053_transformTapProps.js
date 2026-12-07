// _runtime/07053_transformTapProps.js
import _mod7054 from "metro/07054__.js";
import _mod7061 from "metro/07061__.js";
import transformLongPressProps from "07062_transformLongPressProps.js";
import transformPinchProps from "07063_transformPinchProps.js";
import transformRotationProps from "07064_transformRotationProps.js";
import transformHoverProps from "07065_transformHoverProps.js";
import _mod7066 from "metro/07066__.js";
import _mod7067 from "metro/07067__.js";
import transformOffsetProp from "07068_transformOffsetProp.js";

export const useTapGesture = _mod7054.useTapGesture;
export const useFlingGesture = _mod7061.useFlingGesture;
export const useLongPressGesture = transformLongPressProps.useLongPressGesture;
export const usePinchGesture = transformPinchProps.usePinchGesture;
export const useRotationGesture = transformRotationProps.useRotationGesture;
export const useHoverGesture = transformHoverProps.useHoverGesture;
export const useManualGesture = _mod7066.useManualGesture;
export const useNativeGesture = _mod7067.useNativeGesture;
export const usePanGesture = transformOffsetProp.usePanGesture;
