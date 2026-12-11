// === Module 12925: CheckpointUnavailableModal ===

// Module 12925 (CheckpointUnavailableModal)
import jsxProd from "jsxProd" /* 21 */;
import util from "util" /* 1113 */;
import _modDef3597 from "module_3597" /* 3597 */;
import useCheckpointStartedAnalyticsDefault from "useCheckpointStartedAnalytics" /* 12634 */;
import useCheckpointStepAnalytics from "useCheckpointStepAnalytics" /* 12636 */;
import useCheckpointForegroundTrackingDefault from "useCheckpointForegroundTracking" /* 12638 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 12650 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 12924 */;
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
  obj2.message = intl.string(_modDef3597.IaTl5H);
  return jsx(CheckpointMessageModalDefault, { message: null });
};