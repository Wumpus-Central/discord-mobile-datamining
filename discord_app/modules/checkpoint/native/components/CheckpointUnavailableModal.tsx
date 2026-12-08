// === Module 12856: CheckpointUnavailableModal ===

// Module 12856 (CheckpointUnavailableModal)
import jsxProd from "jsxProd" /* 21 */;
import util from "util" /* 1113 */;
import _modDef3560 from "module_3560" /* 3560 */;
import useCheckpointStartedAnalyticsDefault from "useCheckpointStartedAnalytics" /* 12565 */;
import useCheckpointStepAnalytics from "useCheckpointStepAnalytics" /* 12567 */;
import useCheckpointForegroundTrackingDefault from "useCheckpointForegroundTracking" /* 12569 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 12581 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 12855 */;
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
  obj2.message = intl.string(_modDef3560.IaTl5H);
  return jsx(CheckpointMessageModalDefault, { message: null });
};