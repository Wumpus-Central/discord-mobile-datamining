// === Module 13157: CheckpointUnavailableModal ===

// Module 13157 (CheckpointUnavailableModal)
import jsxProd from "jsxProd" /* 21 */;
import util from "util" /* 1114 */;
import _modDef3672 from "module_3672" /* 3672 */;
import useCheckpointStartedAnalyticsDefault from "useCheckpointStartedAnalytics" /* 12867 */;
import useCheckpointStepAnalytics from "useCheckpointStepAnalytics" /* 12869 */;
import useCheckpointForegroundTrackingDefault from "useCheckpointForegroundTracking" /* 12871 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 12883 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 13156 */;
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
  obj2.message = intl.string(_modDef3672.IaTl5H);
  return jsx(CheckpointMessageModalDefault, { message: null });
};