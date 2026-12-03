// === Module 1598: ? ===

// Module 1598
import _slicedToArray from "module_32" /* 32 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

const require = arg1;

export function usePreventRemove(hasUnsavedChanges, callback2) {
  _require = hasUnsavedChanges;
  importDefault = callback2;
  const first = navigation(key.useState(() => hasUnsavedChanges(first[2]).nanoid()), 1)[0];
  navigation = require("module_1547").useNavigation();
  let obj = require("module_1547");
  key = require("module_1544").useRoute().key;
  const obj2 = require("module_1544");
  const preventRemoveContext = require("module_1599").usePreventRemoveContext();
  const setPreventRemove = preventRemoveContext.setPreventRemove;
  const notifyPreventRemove = preventRemoveContext.notifyPreventRemove;
  items = [setPreventRemove, first, key, hasUnsavedChanges];
  const insertionEffect = key.useInsertionEffect(() => {
    setPreventRemove(first, key, closure_0);
    return () => {
      setPreventRemove(first, key, false);
    };
  }, items);
  const items1 = [first, key, hasUnsavedChanges, notifyPreventRemove];
  const effect = key.useEffect(() => {
    notifyPreventRemove();
    return () => {
      notifyPreventRemove();
    };
  }, items1);
  const tmp6 = require("module_1526")((preventDefault) => {
    if (closure_0) {
      preventDefault.preventDefault();
      const obj = { data: preventDefault.data };
      callback2(obj);
    }
  });
  closure_7 = tmp6;
  const items2 = [navigation, tmp6];
  const effect1 = key.useEffect(() => {
    let addListenerResult;
    if (navigation != null) {
      addListenerResult = navigation.addListener("beforeRemove", closure_7);
    }
    return addListenerResult;
  }, items2);
}