// _runtime/metro/07399__.js
import _mod19 from "00019__.js";
import _mod7351 from "07351__.js";

_mod19.useCallback;

export () => {
  const recyclerViewContext = _mod7351.useRecyclerViewContext();
  const obj2 = { getMappingKey: null };
  items = [recyclerViewContext];
  obj2.getMappingKey = useCallback((arg0, arg1) => {
    let tmp = arg0;
    if (recyclerViewContext) {
      tmp = arg1;
    }
    return tmp;
  }, items);
  return obj2;
}