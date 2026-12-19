// === Module 13259: CheckpointUnavailableModal ===

// Module 13259 (CheckpointUnavailableModal)
import jsxProd from "jsxProd" /* 21 */;
import util from "util" /* 1114 */;
import _modDef3650 from "module_3650" /* 3650 */;
import useCheckpointStartedAnalyticsDefault from "useCheckpointStartedAnalytics" /* 12969 */;
import useCheckpointStepAnalytics from "useCheckpointStepAnalytics" /* 12971 */;
import useCheckpointForegroundTrackingDefault from "useCheckpointForegroundTracking" /* 12973 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 12985 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 13258 */;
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
  obj2.message = intl.string(_modDef3650.IaTl5H);
  return jsx(CheckpointMessageModalDefault, { message: null });
};