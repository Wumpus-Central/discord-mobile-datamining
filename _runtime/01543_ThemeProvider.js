// _runtime/01543_ThemeProvider.js
import _mod1544 from "metro/01544__.js";
import noop from "metro/00019__.js";

require = fn;
const jsx = fn(21).jsx;

export function ThemeProvider(arg0) {
  ({ value, children } = arg0);
  return jsx(_mod1544.ThemeContext.Provider, { value, children });
}
