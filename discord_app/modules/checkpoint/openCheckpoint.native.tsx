// === Module 12716: openCheckpoint ===

// Module 12716 (openCheckpoint)
import NativeImageManagerModuleDefault from "NativeImageManagerModule" /* 2029 */;
import asyncRequireImpl from "asyncRequireImpl" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5735 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5873 */;
import CheckpointModalConstants from "CheckpointModalConstants" /* 12717 */;
import _modDef12718 from "module_12718" /* 12718 */;
import CheckpointActionCreators from "CheckpointActionCreators" /* 12719 */;
import useCheckpointGuildsBarEntrypoint from "useCheckpointGuildsBarEntrypoint" /* 12720 */;
import size from "module_2" /* 2 */;

const CHECKPOINT_MODAL_KEY = CheckpointModalConstants.CHECKPOINT_MODAL_KEY;
let result = size.fileFinishedImporting("modules/checkpoint/openCheckpoint.native.tsx");

export function openCheckpoint(devtools) {
  let obj = FAKE_DATA;
  if (FAKE_DATA === undefined) {
    obj = {};
  }
  if (obj2.isModalOpen(CHECKPOINT_MODAL_KEY)) {
    let resolved = Promise.resolve(false);
  } else {
    const obj4 = { uri: _modDef12718 };
    NativeImageManagerModuleDefault.preload(obj4);
    ActionSheetActionCreatorsDefault.hideAllActionSheets();
    const checkpointData = CheckpointActionCreators.fetchCheckpointData(obj);
    const tmpResult = CheckpointActionCreators;
    const result = useCheckpointGuildsBarEntrypoint.dismissCheckpointIntro(devtools);
    const tmpResult2 = useCheckpointGuildsBarEntrypoint;
    const obj6 = { source: devtools };
    ModalActionCreatorsDefault.pushLazy(asyncRequireImpl(12721, dependencyMap.paths), obj6, CHECKPOINT_MODAL_KEY);
    resolved = Promise.resolve(true);
  }
  return resolved;
}