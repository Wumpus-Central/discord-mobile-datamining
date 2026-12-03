// _runtime/01540_ThemeProvider.js
import _mod1541 from "metro/01541__.js";
import noop from "metro/00019__.js";

require = fn;
const jsx = fn(21).jsx;

export function ThemeProvider(arg0) {
  ({ value, children } = arg0);
  return jsx(_mod1541.ThemeContext.Provider, { value, children });
}
