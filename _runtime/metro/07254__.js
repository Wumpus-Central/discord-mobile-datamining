// _runtime/metro/07254__.js
import _mod7255 from "07255__.js";
import _slicedToArray from "07236__.js";

require = fn;
const noop = fn(19);
({ useState: c3, useCallback: closure_4 } = noop);

export function useLayoutState(arg0) {
  const tmp = _slicedToArray(React3(arg0), 2);
  closure_0 = tmp[1];
  const recyclerViewContext = _mod7255.useRecyclerViewContext();
  items = [tmp[0]];
  const items1 = [recyclerViewContext];
  items[1] = React4((arg0, arg1) => {
    closure_0 = arg0;
    closure_0((arg0) => {
      let tmpResult = closure_0;
      if (typeof closure_0 === "function") {
        tmpResult = tmp(arg0);
      }
      return tmpResult;
    });
    if (!arg1) {
      if (recyclerViewContext != null) {
        recyclerViewContext.layout();
      }
    }
  }, items1);
  return items;
}
