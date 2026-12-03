// _runtime/metro/01622__.js
import noop from "00019__.js";

const obj = {
  lastUnhandledLink: "t",
  setLastUnhandledLink() {},
};
const context = noop.createContext(obj);
context.displayName = "UnhandledLinkingContext";

export const UnhandledLinkingContext = context;
