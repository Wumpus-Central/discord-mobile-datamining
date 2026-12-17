// discord_app/modules/screen/native/useWindowSizeClassifier.tsx
import useWindowDimensionsDefault from "../useWindowDimensions.native.tsx";
import useBaseAppContainerDimensions from "useBaseAppContainerDimensions.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const useBaseAppContainerDimensionsDefault = useBaseAppContainerDimensions;

const WindowSizeClassifier = {
  SMALL: 0,
  [0]: "SMALL",
  NORMAL: 1,
  [1]: "NORMAL",
  LARGE: 2,
  [2]: "LARGE",
  XLARGE: 3,
  [3]: "XLARGE",
};
const obj2 = { COMPACT: 0, [0]: "COMPACT", REGULAR: 1, [1]: "REGULAR" };
const result = size.fileFinishedImporting("modules/screen/native/useWindowSizeClassifier.tsx");

export default function useWindowSizeClassifier() {
  const width = useBaseAppContainerDimensionsDefault().width;
  if (width <= 360) {
    let XLARGE = obj.SMALL;
  } else if (width <= 600) {
    XLARGE = obj.NORMAL;
  } else if (width <= 840) {
    XLARGE = obj.LARGE;
  } else {
    XLARGE = obj.XLARGE;
  }
  return XLARGE;
}
export const WINDOW_SIZE_THRESHOLD_SMALL = 360;
export const WINDOW_SIZE_THRESHOLD_LARGE = 600;
export const WINDOW_SIZE_THRESHOLD_XLARGE = 840;
export const WINDOW_HEIGHT_THRESHOLD_COMPACT = 480;
export { WindowSizeClassifier };
export function getWindowSizeClassifier() {
  const obj = useBaseAppContainerDimensions;
  const width = obj.getBaseAppContainerDimensions().width;
  if (width <= 360) {
    let XLARGE = obj.SMALL;
  } else if (width <= 600) {
    XLARGE = obj.NORMAL;
  } else if (width <= 840) {
    XLARGE = obj.LARGE;
  } else {
    XLARGE = obj.XLARGE;
  }
  return XLARGE;
}
export const WindowHeightClassifier = obj2;
export function getWindowHeightClassifier() {
  if (obj.getWindowDimensions({ ignoreKeyboard: true }).height < 480) {
    let REGULAR = obj2.COMPACT;
  } else {
    REGULAR = obj2.REGULAR;
  }
  return REGULAR;
}
export function useWindowHeightClassifier() {
  if (useWindowDimensionsDefault({ ignoreKeyboard: true }).height < 480) {
    let REGULAR = obj2.COMPACT;
  } else {
    REGULAR = obj2.REGULAR;
  }
  return REGULAR;
}
