// === Module 15829: CheckpointToastUtils ===

// Module 15829 (CheckpointToastUtils)
import ToastUtils from "ToastUtils" /* 5898 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5899 */;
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