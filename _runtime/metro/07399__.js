// === Module 7399: ? ===

// Module 7399
import _mod19 from "module_19" /* 19 */;
import _mod7351 from "module_7351" /* 7351 */;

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