// === Module 16559: CheckpointToastUtils ===

// Module 16559 (CheckpointToastUtils)
import ToastUtils from "ToastUtils" /* 6116 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6117 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/checkpoint/testing/CheckpointToastUtils.native.tsx");

export function showCheckpointTestingToast(string, failure) {
  if ("success" === failure) {
    const obj3 = { text: string };
    ToastActionCreatorsDefault.open("CHECKPOINT_QA", obj3);
  } else {
    ToastUtils.presentError(string);
  }
}