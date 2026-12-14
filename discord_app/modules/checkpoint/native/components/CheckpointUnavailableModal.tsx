// === Module 12959: CheckpointUnavailableModal ===

// Module 12959 (CheckpointUnavailableModal)
import jsxProd from "jsxProd" /* 21 */;
import util from "util" /* 1113 */;
import _modDef3599 from "module_3599" /* 3599 */;
import useCheckpointStartedAnalyticsDefault from "useCheckpointStartedAnalytics" /* 12668 */;
import useCheckpointStepAnalytics from "useCheckpointStepAnalytics" /* 12670 */;
import useCheckpointForegroundTrackingDefault from "useCheckpointForegroundTracking" /* 12672 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 12684 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 12958 */;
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
  obj2.message = intl.string(_modDef3599.IaTl5H);
  return jsx(CheckpointMessageModalDefault, { message: null });
};