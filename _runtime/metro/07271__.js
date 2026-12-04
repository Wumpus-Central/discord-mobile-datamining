// === Module 7271: ? ===

// Module 7271
import _mod19 from "module_19" /* 19 */;
import _mod7223 from "module_7223" /* 7223 */;

_mod19.useCallback;

export () => {
  const recyclerViewContext = _mod7223.useRecyclerViewContext();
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