// === Module 12634: openCheckpoint ===

// Module 12634 (openCheckpoint)
import NativeImageManagerModuleDefault from "NativeImageManagerModule" /* 2024 */;
import asyncRequireImpl from "asyncRequireImpl" /* 2120 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5257 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 6130 */;
import CheckpointModalConstants from "CheckpointModalConstants" /* 12635 */;
import _modDef12636 from "module_12636" /* 12636 */;
import CheckpointActionCreators from "CheckpointActionCreators" /* 12637 */;
import useCheckpointGuildsBarEntrypoint from "useCheckpointGuildsBarEntrypoint" /* 12638 */;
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
    const obj4 = { uri: _modDef12636 };
    NativeImageManagerModuleDefault.preload(obj4);
    ActionSheetActionCreatorsDefault.hideAllActionSheets();
    const checkpointData = CheckpointActionCreators.fetchCheckpointData(obj);
    const tmpResult = CheckpointActionCreators;
    const result = useCheckpointGuildsBarEntrypoint.dismissCheckpointIntro(devtools);
    const tmpResult2 = useCheckpointGuildsBarEntrypoint;
    const obj6 = { source: devtools };
    ModalActionCreatorsDefault.pushLazy(asyncRequireImpl(12639, dependencyMap.paths), obj6, CHECKPOINT_MODAL_KEY);
    resolved = Promise.resolve(true);
  }
  return resolved;
}