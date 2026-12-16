// === Module 13088: CheckpointErrorModal ===

// Module 13088 (CheckpointErrorModal)
import jsxProd from "jsxProd" /* 21 */;
import util from "util" /* 1114 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 12815 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 13089 */;
import size from "module_2" /* 2 */;

const jsx = jsxProd.jsx;
const result = size.fileFinishedImporting("modules/checkpoint/native/components/CheckpointErrorModal.tsx");

export default function CheckpointErrorModal() {
  useCheckpointMusicDefault();
  const obj = { message: null };
  const intl = util.intl;
  obj.message = intl.string(util.t.fEptJP);
  return jsx(CheckpointMessageModalDefault, { message: null });
};