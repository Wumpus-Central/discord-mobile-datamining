// === Module 7206: ? ===

// Module 7206
import _mod19 from "module_19" /* 19 */;
import _mod7158 from "module_7158" /* 7158 */;

_mod19.useCallback;

export () => {
  const recyclerViewContext = _mod7158.useRecyclerViewContext();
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