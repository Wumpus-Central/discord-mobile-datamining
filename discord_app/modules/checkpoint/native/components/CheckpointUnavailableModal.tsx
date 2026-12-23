// === Module 13422: CheckpointUnavailableModal ===

// Module 13422 (CheckpointUnavailableModal)
import jsxProd from "jsxProd" /* 21 */;
import util from "util" /* 1114 */;
import _modDef3713 from "module_3713" /* 3713 */;
import useCheckpointStartedAnalyticsDefault from "useCheckpointStartedAnalytics" /* 13132 */;
import useCheckpointStepAnalytics from "useCheckpointStepAnalytics" /* 13134 */;
import useCheckpointForegroundTrackingDefault from "useCheckpointForegroundTracking" /* 13136 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 13148 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 13421 */;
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
  obj2.message = intl.string(_modDef3713.IaTl5H);
  return jsx(CheckpointMessageModalDefault, { message: null });
};