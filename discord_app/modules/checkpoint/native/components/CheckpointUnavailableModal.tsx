// === Module 12689: CheckpointUnavailableModal ===

// Module 12689 (CheckpointUnavailableModal)
import jsxProd from "jsxProd" /* 21 */;
import util from "util" /* 1112 */;
import _modDef3573 from "module_3573" /* 3573 */;
import useCheckpointStartedAnalyticsDefault from "useCheckpointStartedAnalytics" /* 12398 */;
import useCheckpointStepAnalytics from "useCheckpointStepAnalytics" /* 12400 */;
import useCheckpointForegroundTrackingDefault from "useCheckpointForegroundTracking" /* 12402 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 12414 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 12688 */;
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
  obj2.message = intl.string(_modDef3573.IaTl5H);
  return jsx(CheckpointMessageModalDefault, { message: null });
};