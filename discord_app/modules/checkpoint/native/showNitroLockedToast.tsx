// === Module 13091: showNitroLockedToast ===

// Module 13091 (showNitroLockedToast)
import ToastUtils from "ToastUtils" /* 6036 */;
import CheckpointCustomizationUtils from "CheckpointCustomizationUtils" /* 6626 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/checkpoint/native/showNitroLockedToast.tsx");

export default function showNitroLockedToast(checkpointRouteBlockedTrait) {
  const nitroLockedMessage = CheckpointCustomizationUtils.getNitroLockedMessage(checkpointRouteBlockedTrait);
  if (null != nitroLockedMessage) {
    ToastUtils.presentError(nitroLockedMessage);
    const tmpResult = ToastUtils;
  }
};