// === Module 12683: showNitroLockedToast ===

// Module 12683 (showNitroLockedToast)
import ToastUtils from "ToastUtils" /* 5924 */;
import CheckpointCustomizationUtils from "CheckpointCustomizationUtils" /* 6513 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/checkpoint/native/showNitroLockedToast.tsx");

export default function showNitroLockedToast(checkpointRouteBlockedTrait) {
  const nitroLockedMessage = CheckpointCustomizationUtils.getNitroLockedMessage(checkpointRouteBlockedTrait);
  if (null != nitroLockedMessage) {
    ToastUtils.presentError(nitroLockedMessage);
    const tmpResult = ToastUtils;
  }
};