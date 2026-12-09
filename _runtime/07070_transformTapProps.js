// _runtime/07070_transformTapProps.js
import _mod7071 from "metro/07071__.js";
import _mod7078 from "metro/07078__.js";
import transformLongPressProps from "07079_transformLongPressProps.js";
import transformPinchProps from "07080_transformPinchProps.js";
import transformRotationProps from "07081_transformRotationProps.js";
import transformHoverProps from "07082_transformHoverProps.js";
import _mod7083 from "metro/07083__.js";
import _mod7084 from "metro/07084__.js";
import transformOffsetProp from "07085_transformOffsetProp.js";

export const useTapGesture = _mod7071.useTapGesture;
export const useFlingGesture = _mod7078.useFlingGesture;
export const useLongPressGesture = transformLongPressProps.useLongPressGesture;
export const usePinchGesture = transformPinchProps.usePinchGesture;
export const useRotationGesture = transformRotationProps.useRotationGesture;
export const useHoverGesture = transformHoverProps.useHoverGesture;
export const useManualGesture = _mod7083.useManualGesture;
export const useNativeGesture = _mod7084.useNativeGesture;
export const usePanGesture = transformOffsetProp.usePanGesture;
