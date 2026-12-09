// _runtime/01542_ThemeProvider.js
import _mod1543 from "metro/01543__.js";
import noop from "metro/00019__.js";

require = fn;
const jsx = fn(21).jsx;

export function ThemeProvider(arg0) {
  ({ value, children } = arg0);
  return jsx(_mod1543.ThemeContext.Provider, { value, children });
}
