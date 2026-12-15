// === Module 13031: CheckpointUnavailableModal ===

// Module 13031 (CheckpointUnavailableModal)
import jsxProd from "jsxProd" /* 21 */;
import util from "util" /* 1113 */;
import _modDef3661 from "module_3661" /* 3661 */;
import useCheckpointStartedAnalyticsDefault from "useCheckpointStartedAnalytics" /* 12740 */;
import useCheckpointStepAnalytics from "useCheckpointStepAnalytics" /* 12742 */;
import useCheckpointForegroundTrackingDefault from "useCheckpointForegroundTracking" /* 12744 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 12756 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 13030 */;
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
  obj2.message = intl.string(_modDef3661.IaTl5H);
  return jsx(CheckpointMessageModalDefault, { message: null });
};