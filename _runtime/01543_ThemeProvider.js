// === Module 1543: ThemeProvider ===

// Module 1543 (ThemeProvider)
import _mod1544 from "module_1544" /* 1544 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;

export function ThemeProvider(arg0) {
  ({ value, children } = arg0);
  return jsx(_mod1544.ThemeContext.Provider, { value, children });
}