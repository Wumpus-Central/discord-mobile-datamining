// _runtime/01544_ThemeProvider.js
import _mod1545 from "metro/01545__.js";
import noop from "metro/00019__.js";

require = fn;
const jsx = fn(21).jsx;

export function ThemeProvider(arg0) {
  ({ value, children } = arg0);
  return jsx(_mod1545.ThemeContext.Provider, { value, children });
}
