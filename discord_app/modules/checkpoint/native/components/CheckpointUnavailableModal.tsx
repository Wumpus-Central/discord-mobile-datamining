// === Module 12882: CheckpointUnavailableModal ===

// Module 12882 (CheckpointUnavailableModal)
import jsxProd from "jsxProd" /* 21 */;
import util from "util" /* 1113 */;
import _modDef3563 from "module_3563" /* 3563 */;
import useCheckpointStartedAnalyticsDefault from "useCheckpointStartedAnalytics" /* 12591 */;
import useCheckpointStepAnalytics from "useCheckpointStepAnalytics" /* 12593 */;
import useCheckpointForegroundTrackingDefault from "useCheckpointForegroundTracking" /* 12595 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 12607 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 12881 */;
import size from "module_2" /* 2 */;

const jsx = jsxProd.jsx;
const result = size.fileFinishedImporting("modules/checkpoint/native/components/CheckpointUnavailableModal.tsx");

export default function CheckpointUnavailableModal(source) {
  useCheckpointStartedAnalyticsDefault(source.source);
  useCheckpointMusicDefault();
  const checkpointCloseAnalytics = useCheckpointStepAnalytics.useCheckpointCloseAnalytics();
  useCheckpointForegroundTrackingDefault();
  const obj2 = { message: null };
  const intl = util.intl;
  obj2.message = intl.string(_modDef3563.IaTl5H);
  return jsx(CheckpointMessageModalDefault, { message: null });
};