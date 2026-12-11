// === Module 20758: ? ===

// Module 20758
import _mod20759 from "module_20759" /* 20759 */;
import capitalize from "capitalize" /* 20766 */;


export default _mod20759((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});