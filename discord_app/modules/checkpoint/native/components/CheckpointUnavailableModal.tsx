// === Module 12750: CheckpointUnavailableModal ===

// Module 12750 (CheckpointUnavailableModal)
import jsxProd from "jsxProd" /* 21 */;
import util from "util" /* 1113 */;
import _modDef3590 from "module_3590" /* 3590 */;
import useCheckpointStartedAnalyticsDefault from "useCheckpointStartedAnalytics" /* 12459 */;
import useCheckpointStepAnalytics from "useCheckpointStepAnalytics" /* 12461 */;
import useCheckpointForegroundTrackingDefault from "useCheckpointForegroundTracking" /* 12463 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 12475 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 12749 */;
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
  obj2.message = intl.string(_modDef3590.IaTl5H);
  return jsx(CheckpointMessageModalDefault, { message: null });
};