// === Module 12682: CheckpointUnavailableModal ===

// Module 12682 (CheckpointUnavailableModal)
import jsxProd from "jsxProd" /* 21 */;
import util from "util" /* 1112 */;
import _modDef3576 from "module_3576" /* 3576 */;
import useCheckpointStartedAnalyticsDefault from "useCheckpointStartedAnalytics" /* 12391 */;
import useCheckpointStepAnalytics from "useCheckpointStepAnalytics" /* 12393 */;
import useCheckpointForegroundTrackingDefault from "useCheckpointForegroundTracking" /* 12395 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 12407 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 12681 */;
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
  obj2.message = intl.string(_modDef3576.IaTl5H);
  return jsx(CheckpointMessageModalDefault, { message: null });
};