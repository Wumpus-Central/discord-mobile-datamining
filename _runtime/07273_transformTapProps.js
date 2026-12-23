// _runtime/07273_transformTapProps.js
import _mod7274 from "metro/07274__.js";
import _mod7281 from "metro/07281__.js";
import transformLongPressProps from "07282_transformLongPressProps.js";
import transformPinchProps from "07283_transformPinchProps.js";
import transformRotationProps from "07284_transformRotationProps.js";
import transformHoverProps from "07285_transformHoverProps.js";
import _mod7286 from "metro/07286__.js";
import _mod7287 from "metro/07287__.js";
import transformOffsetProp from "07288_transformOffsetProp.js";

export const useTapGesture = _mod7274.useTapGesture;
export const useFlingGesture = _mod7281.useFlingGesture;
export const useLongPressGesture = transformLongPressProps.useLongPressGesture;
export const usePinchGesture = transformPinchProps.usePinchGesture;
export const useRotationGesture = transformRotationProps.useRotationGesture;
export const useHoverGesture = transformHoverProps.useHoverGesture;
export const useManualGesture = _mod7286.useManualGesture;
export const useNativeGesture = _mod7287.useNativeGesture;
export const usePanGesture = transformOffsetProp.usePanGesture;
