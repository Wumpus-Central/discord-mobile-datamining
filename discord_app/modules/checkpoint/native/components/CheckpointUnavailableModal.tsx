// === Module 13305: CheckpointUnavailableModal ===

// Module 13305 (CheckpointUnavailableModal)
import jsxProd from "jsxProd" /* 21 */;
import util from "util" /* 1114 */;
import _modDef3650 from "module_3650" /* 3650 */;
import useCheckpointStartedAnalyticsDefault from "useCheckpointStartedAnalytics" /* 13015 */;
import useCheckpointStepAnalytics from "useCheckpointStepAnalytics" /* 13017 */;
import useCheckpointForegroundTrackingDefault from "useCheckpointForegroundTracking" /* 13019 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 13031 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 13304 */;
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
  obj2.message = intl.string(_modDef3650.IaTl5H);
  return jsx(CheckpointMessageModalDefault, { message: null });
};