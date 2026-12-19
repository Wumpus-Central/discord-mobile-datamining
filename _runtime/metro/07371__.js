// === Module 7371: ? ===

// Module 7371
import _mod19 from "module_19" /* 19 */;
import _mod7323 from "module_7323" /* 7323 */;

_mod19.useCallback;

export () => {
  const recyclerViewContext = _mod7323.useRecyclerViewContext();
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