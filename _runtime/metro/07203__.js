// === Module 7203: ? ===

// Module 7203
import _mod19 from "module_19" /* 19 */;
import _mod7155 from "module_7155" /* 7155 */;

_mod19.useCallback;

export () => {
  const recyclerViewContext = _mod7155.useRecyclerViewContext();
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