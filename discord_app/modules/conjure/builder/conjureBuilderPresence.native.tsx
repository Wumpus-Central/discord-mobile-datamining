// === Module 19627: conjureBuilderPresence ===

// Module 19627 (conjureBuilderPresence)
import RootNavigationRef from "RootNavigationRef" /* 5544 */;
import AppStateStore from "AppStateStore" /* 2127 */;

const require = globalThis.__r;

require = fn;
const AppStates = fn(1071).AppStates;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/builder/conjureBuilderPresence.native.tsx");

export function getConjureBuilderPresence() {
  let str = "active";
  if (AppStateStore.getState() === AppStates.BACKGROUND) {
    str = "away";
  }
  return str;
}
export function subscribeConjureBuilderPresence(arg0) {
  _require = arg0;
  function handleChange() {
    closure_0();
  }
  AppStateStore.addChangeListener(handleChange);
  let rootNavigationRef = require("RootNavigationRef").getRootNavigationRef();
  if (rootNavigationRef != null) {
    rootNavigationRef.addListener("state", handleChange);
  }
  return () => {
    AppStateStore.removeChangeListener(handleChange);
    const rootNavigationRef = RootNavigationRef.getRootNavigationRef();
    if (rootNavigationRef != null) {
      rootNavigationRef.removeListener("state", handleChange);
    }
  };
}