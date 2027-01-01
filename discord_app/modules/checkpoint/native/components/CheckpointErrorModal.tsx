// === Module 13632: CheckpointErrorModal ===

// Module 13632 (CheckpointErrorModal)
import jsxProd from "jsxProd" /* 21 */;
import util from "util" /* 1114 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 13364 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 13633 */;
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