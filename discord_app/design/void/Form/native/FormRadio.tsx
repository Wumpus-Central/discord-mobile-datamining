// === Module 7811: Form/FormRadio ===

// Module 7811 (Form/FormRadio)
import FastImageDefault from "FastImage" /* 6121 */;
import noop from "module_19" /* 19 */;

const jsx = fn(21).jsx;
const createStyles = fn(5398);
let closure_3 = createStyles.createStyles({ radio: { width: 22, height: 22 } });
const size = fn(2);
const result = size.fileFinishedImporting("design/void/Form/native/FormRadio.tsx");

export default function FormRadio(selected) {
  const obj = { style: closure_3().radio, source: null };
  const tmp = closure_3();
  obj.source = importDefault(selected.selected ? 7812 : 7813);
  return jsx(FastImageDefault, { style: closure_3().radio, source: null });
};