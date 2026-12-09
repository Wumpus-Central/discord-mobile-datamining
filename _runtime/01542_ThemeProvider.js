// === Module 1542: ThemeProvider ===

// Module 1542 (ThemeProvider)
import _mod1543 from "module_1543" /* 1543 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;

export function ThemeProvider(arg0) {
  ({ value, children } = arg0);
  return jsx(_mod1543.ThemeContext.Provider, { value, children });
}