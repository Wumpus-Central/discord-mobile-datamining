// === Module 16600: text ===

// Module 16600 (text)
import _mod16601 from "module_16601" /* 16601 */;
import _mod16615 from "module_16615" /* 16615 */;


export default (arg0) => {
  const tmp = _mod16601(arg0, "string");
  let text = tmp;
  if (!_mod16615(tmp)) {
    text = `${tmp}`;
  }
  return text;
};