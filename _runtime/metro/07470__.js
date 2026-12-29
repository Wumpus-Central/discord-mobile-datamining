// === Module 7470: ? ===

// Module 7470
import _mod19 from "module_19" /* 19 */;
import _mod7422 from "module_7422" /* 7422 */;

_mod19.useCallback;

export () => {
  const recyclerViewContext = _mod7422.useRecyclerViewContext();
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