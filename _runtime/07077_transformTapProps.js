// _runtime/07077_transformTapProps.js
import _mod7078 from "metro/07078__.js";
import _mod7085 from "metro/07085__.js";
import transformLongPressProps from "07086_transformLongPressProps.js";
import transformPinchProps from "07087_transformPinchProps.js";
import transformRotationProps from "07088_transformRotationProps.js";
import transformHoverProps from "07089_transformHoverProps.js";
import _mod7090 from "metro/07090__.js";
import _mod7091 from "metro/07091__.js";
import transformOffsetProp from "07092_transformOffsetProp.js";

export const useTapGesture = _mod7078.useTapGesture;
export const useFlingGesture = _mod7085.useFlingGesture;
export const useLongPressGesture = transformLongPressProps.useLongPressGesture;
export const usePinchGesture = transformPinchProps.usePinchGesture;
export const useRotationGesture = transformRotationProps.useRotationGesture;
export const useHoverGesture = transformHoverProps.useHoverGesture;
export const useManualGesture = _mod7090.useManualGesture;
export const useNativeGesture = _mod7091.useNativeGesture;
export const usePanGesture = transformOffsetProp.usePanGesture;
