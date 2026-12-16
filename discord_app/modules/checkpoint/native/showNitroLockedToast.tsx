// === Module 13023: showNitroLockedToast ===

// Module 13023 (showNitroLockedToast)
import ToastUtils from "ToastUtils" /* 6021 */;
import CheckpointCustomizationUtils from "CheckpointCustomizationUtils" /* 6611 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/checkpoint/native/showNitroLockedToast.tsx");

export default function showNitroLockedToast(checkpointRouteBlockedTrait) {
  const nitroLockedMessage = CheckpointCustomizationUtils.getNitroLockedMessage(checkpointRouteBlockedTrait);
  if (null != nitroLockedMessage) {
    ToastUtils.presentError(nitroLockedMessage);
    const tmpResult = ToastUtils;
  }
};