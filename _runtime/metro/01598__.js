// _runtime/metro/01598__.js
import _slicedToArray from "00032__.js";
import noop from "00019__.js";

const require = globalThis.__r;

const require = arg1;

export function usePreventRemove(hasUnsavedChanges, callback2) {
  _require = hasUnsavedChanges;
  importDefault = callback2;
  const first = navigation(
    key.useState(() => hasUnsavedChanges(first[2]).nanoid()),
    1,
  )[0];
  navigation = require("01547__.js").useNavigation();
  let obj = require("01547__.js");
  key = require("01544__.js").useRoute().key;
  const obj2 = require("01544__.js");
  const preventRemoveContext = require("01599__.js").usePreventRemoveContext();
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
  const tmp6 = require("01526__.js")((preventDefault) => {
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
