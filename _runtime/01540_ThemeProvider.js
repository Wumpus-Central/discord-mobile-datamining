// === Module 1540: ThemeProvider ===

// Module 1540 (ThemeProvider)
import _mod1541 from "module_1541" /* 1541 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;

export function ThemeProvider(arg0) {
  ({ value, children } = arg0);
  return jsx(_mod1541.ThemeContext.Provider, { value, children });
}