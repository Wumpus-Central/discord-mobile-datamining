// === Module 16250: text ===

// Module 16250 (text)
import _mod16251 from "module_16251" /* 16251 */;
import _mod16265 from "module_16265" /* 16265 */;


export default (arg0) => {
  const tmp = _mod16251(arg0, "string");
  let text = tmp;
  if (!_mod16265(tmp)) {
    text = `${tmp}`;
  }
  return text;
};