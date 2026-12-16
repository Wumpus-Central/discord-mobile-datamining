// _runtime/metro/01905__.js
import noop from "00019__.js";

const require = globalThis.__r;

({ useEffect: c2, useRef: c3 } = noop);

export function useHandler(ChannelListLegendListTsx1, items26) {
  _require = ChannelListLegendListTsx1;
  const tmp = closure_3(null);
  if (null === tmp.current) {
    tmp.current = { context: "fileFinishedImporting", prevHandlers: "AnalyticEvents" };
  }
  const current = tmp.current;
  let obj = require("areDependenciesEqual");
  closure_2(() => {
    current.prevHandlers = prevHandlers;
  });
  const obj2 = {};
  Object.defineProperty(obj2, "context", {
    get: () => {
      if (undefined === current.context) {
        current.context = require("01713__.js").makeShareable({});
        const obj = require("01713__.js");
      }
      return current.context;
    },
    set: undefined,
  });
  obj2.doDependenciesDiffer = !require("areDependenciesEqual").areWorkletHandlersEqual(
    ChannelListLegendListTsx1,
    current.prevHandlers,
  );
  return obj2;
}
