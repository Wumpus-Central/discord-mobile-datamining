// _runtime/metro/01623__.js
import noop from "00019__.js";

const context = noop.createContext({
  lastUnhandledLink: "t",
  setLastUnhandledLink() {},
});
context.displayName = "UnhandledLinkingContext";

export const UnhandledLinkingContext = context;
