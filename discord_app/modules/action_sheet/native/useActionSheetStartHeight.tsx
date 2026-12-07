// === Module 11001: useActionSheetStartHeight ===

// Module 11001 (useActionSheetStartHeight)
import useWindowDimensionsDefault from "useWindowDimensions" /* 1499 */;
import ActionSheetConstants from "ActionSheetConstants" /* 7597 */;
import size from "module_2" /* 2 */;

let closure_2 = ActionSheetConstants.ACTION_SHEET_START_HEIGHT_RATIO;
const result = size.fileFinishedImporting("modules/action_sheet/native/useActionSheetStartHeight.tsx");

export default function useActionSheetHeight() {
  return useWindowDimensionsDefault().height * closure_2;
};