// === Module 6932: ? ===

// Module 6932
import HeaderHeightContext from "HeaderHeightContext" /* 6931 */;
import noop from "module_19" /* 19 */;

require = arg1;

export function useHeaderHeight() {
  const context = noop.useContext(HeaderHeightContext.HeaderHeightContext);
  if (undefined === context) {
    const _Error = Error;
    const error = new Error("Couldn't find the header height. Are you inside a screen in a navigator with a header?");
    throw error;
  } else {
    return context;
  }
}