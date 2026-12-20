// === Module 19426: useConjurePublishRemix ===

// Module 19426 (useConjurePublishRemix)
import useConjureSharingModeDefault from "useConjureSharingMode" /* 10953 */;
import _slicedToArray from "module_32" /* 32 */;
import noop from "module_19" /* 19 */;

const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/publish/useConjurePublishRemix.tsx");

export default function useConjurePublishRemix(arg0) {
  const tmp = useConjureSharingModeDefault(arg0, { loadShareLinks: false });
  const tmp2 = _slicedToArray(noop.useState(null), 2);
  value = tmp2[0];
  const access = tmp.access;
  let canChange = tmp.canChange;
  const changeMode = tmp.changeMode;
  items = [value, access, canChange, changeMode];
  const callback = noop.useCallback(() => {
    if (null != first) {
      if (first !== access) {
        if (canChange) {
          let resolved = changeMode(first);
        }
        return resolved;
      }
    }
    resolved = Promise.resolve(true);
  }, items);
  if (value == null) {
    value = access;
  }
  const obj = { value, setValue: tmp2[1], canChange: null, save: null };
  if (canChange) {
    canChange = !tmp.changing;
  }
  obj.canChange = canChange;
  obj.save = callback;
  return obj;
};