// === Module 13424: CheckpointUnavailableModal ===

// Module 13424 (CheckpointUnavailableModal)
import jsxProd from "jsxProd" /* 21 */;
import util from "util" /* 1114 */;
import _modDef3715 from "module_3715" /* 3715 */;
import useCheckpointStartedAnalyticsDefault from "useCheckpointStartedAnalytics" /* 13134 */;
import useCheckpointStepAnalytics from "useCheckpointStepAnalytics" /* 13136 */;
import useCheckpointForegroundTrackingDefault from "useCheckpointForegroundTracking" /* 13138 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 13150 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 13423 */;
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
  obj2.message = intl.string(_modDef3715.IaTl5H);
  return jsx(CheckpointMessageModalDefault, { message: null });
};