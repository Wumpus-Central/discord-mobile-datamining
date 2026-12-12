// discord_app/modules/media_uploads/native/showUploadPreviewActionSheet.tsx
import asyncRequireImpl from "../../../../_runtime/02125_asyncRequireImpl.js";
import ActionSheetActionCreatorsDefault from "../../action_sheet/native/ActionSheetActionCreators.tsx";
import _objectWithoutProperties from "../../../../_runtime/metro/00109__objectWithoutProperties.js";

require = fn;
let closure_3 = ["type"];
let closure_4 = ["type"];
const size = fn(2);
const result = size.fileFinishedImporting("modules/media_uploads/native/showUploadPreviewActionSheet.tsx");

export default function showUploadPreviewActionSheet(type) {
  if ("channel" === type.type) {
    const type2 = type.type;
    const tmp10 = _objectWithoutProperties(type, closure_3);
    ActionSheetActionCreatorsDefault.openLazy(
      asyncRequireImpl(11483, dependencyMap.paths),
      "UploadPreviewActionSheet",
      tmp10,
    );
  } else {
    type = type.type;
    const tmp3 = _objectWithoutProperties(type, closure_4);
    ActionSheetActionCreatorsDefault.openLazy(
      asyncRequireImpl(11486, dependencyMap.paths),
      "UploadPreviewActionSheet",
      tmp3,
    );
  }
}
