// === Module 13092: CheckpointUnavailableModal ===

// Module 13092 (CheckpointUnavailableModal)
import jsxProd from "jsxProd" /* 21 */;
import util from "util" /* 1114 */;
import _modDef3669 from "module_3669" /* 3669 */;
import useCheckpointStartedAnalyticsDefault from "useCheckpointStartedAnalytics" /* 12801 */;
import useCheckpointStepAnalytics from "useCheckpointStepAnalytics" /* 12803 */;
import useCheckpointForegroundTrackingDefault from "useCheckpointForegroundTracking" /* 12805 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 12817 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 13091 */;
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
  obj2.message = intl.string(_modDef3669.IaTl5H);
  return jsx(CheckpointMessageModalDefault, { message: null });
};