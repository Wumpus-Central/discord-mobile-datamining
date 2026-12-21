// === Module 11795: showUploadPreviewActionSheet ===

// Module 11795 (showUploadPreviewActionSheet)
import asyncRequireImpl from "asyncRequireImpl" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import _objectWithoutProperties from "_objectWithoutProperties" /* 109 */;

require = fn;
let closure_3 = ["type"];
let closure_4 = ["type"];
const size = fn(2);
const result = size.fileFinishedImporting("modules/media_uploads/native/showUploadPreviewActionSheet.tsx");

export default function showUploadPreviewActionSheet(type) {
  if ("channel" === type.type) {
    const type2 = type.type;
    const tmp10 = _objectWithoutProperties(type, closure_3);
    ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(11796, dependencyMap.paths), "UploadPreviewActionSheet", tmp10);
  } else {
    type = type.type;
    const tmp3 = _objectWithoutProperties(type, closure_4);
    ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(11799, dependencyMap.paths), "UploadPreviewActionSheet", tmp3);
  }
};