// === Module 7273: ? ===

// Module 7273
import _mod19 from "module_19" /* 19 */;
import _mod7225 from "module_7225" /* 7225 */;

_mod19.useCallback;

export () => {
  const recyclerViewContext = _mod7225.useRecyclerViewContext();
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