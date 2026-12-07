// === Module 12779: showNitroLockedToast ===

// Module 12779 (showNitroLockedToast)
import ToastUtils from "ToastUtils" /* 5898 */;
import CheckpointCustomizationUtils from "CheckpointCustomizationUtils" /* 6487 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/checkpoint/native/showNitroLockedToast.tsx");

export default function showNitroLockedToast(checkpointRouteBlockedTrait) {
  const nitroLockedMessage = CheckpointCustomizationUtils.getNitroLockedMessage(checkpointRouteBlockedTrait);
  if (null != nitroLockedMessage) {
    ToastUtils.presentError(nitroLockedMessage);
    const tmpResult = ToastUtils;
  }
};