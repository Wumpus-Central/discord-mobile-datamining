// === Module 16535: text ===

// Module 16535 (text)
import _mod16536 from "module_16536" /* 16536 */;
import _mod16550 from "module_16550" /* 16550 */;


export default (arg0) => {
  const tmp = _mod16536(arg0, "string");
  let text = tmp;
  if (!_mod16550(tmp)) {
    text = `${tmp}`;
  }
  return text;
};