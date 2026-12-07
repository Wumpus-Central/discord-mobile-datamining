// === Module 12846: CheckpointUnavailableModal ===

// Module 12846 (CheckpointUnavailableModal)
import jsxProd from "jsxProd" /* 21 */;
import util from "util" /* 1113 */;
import _modDef3558 from "module_3558" /* 3558 */;
import useCheckpointStartedAnalyticsDefault from "useCheckpointStartedAnalytics" /* 12555 */;
import useCheckpointStepAnalytics from "useCheckpointStepAnalytics" /* 12557 */;
import useCheckpointForegroundTrackingDefault from "useCheckpointForegroundTracking" /* 12559 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 12571 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 12845 */;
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
  obj2.message = intl.string(_modDef3558.IaTl5H);
  return jsx(CheckpointMessageModalDefault, { message: null });
};