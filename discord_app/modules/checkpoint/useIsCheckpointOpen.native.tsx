// === Module 18169: useIsCheckpointOpen ===

// Module 18169 (useIsCheckpointOpen)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5220 */;
import CheckpointModalConstants from "CheckpointModalConstants" /* 12635 */;
import size from "module_2" /* 2 */;

const CHECKPOINT_MODAL_KEY = CheckpointModalConstants.CHECKPOINT_MODAL_KEY;
const result = size.fileFinishedImporting("modules/checkpoint/useIsCheckpointOpen.native.tsx");

export function useIsCheckpointOpen() {
  return NavigationRouteUtils.useIsModalOpen(CHECKPOINT_MODAL_KEY);
}