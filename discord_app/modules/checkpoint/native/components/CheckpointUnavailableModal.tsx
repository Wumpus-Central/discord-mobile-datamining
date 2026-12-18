// === Module 13187: CheckpointUnavailableModal ===

// Module 13187 (CheckpointUnavailableModal)
import jsxProd from "jsxProd" /* 21 */;
import util from "util" /* 1114 */;
import _modDef3680 from "module_3680" /* 3680 */;
import useCheckpointStartedAnalyticsDefault from "useCheckpointStartedAnalytics" /* 12897 */;
import useCheckpointStepAnalytics from "useCheckpointStepAnalytics" /* 12899 */;
import useCheckpointForegroundTrackingDefault from "useCheckpointForegroundTracking" /* 12901 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 12913 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 13186 */;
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
  obj2.message = intl.string(_modDef3680.IaTl5H);
  return jsx(CheckpointMessageModalDefault, { message: null });
};