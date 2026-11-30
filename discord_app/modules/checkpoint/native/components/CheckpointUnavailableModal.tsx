// === Module 12942: CheckpointUnavailableModal ===

// Module 12942 (CheckpointUnavailableModal)
import jsxProd from "jsxProd" /* 21 */;
import util from "util" /* 1112 */;
import _modDef3496 from "module_3496" /* 3496 */;
import useCheckpointStartedAnalyticsDefault from "useCheckpointStartedAnalytics" /* 12656 */;
import useCheckpointStepAnalytics from "useCheckpointStepAnalytics" /* 12658 */;
import useCheckpointForegroundTrackingDefault from "useCheckpointForegroundTracking" /* 12660 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 12671 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 12941 */;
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
  obj2.message = intl.string(_modDef3496.IaTl5H);
  return jsx(CheckpointMessageModalDefault, { message: null });
};