// discord_app/modules/conjure/publish/useConjurePublishRemix.tsx
import useConjureSharingModeDefault from "../share/useConjureSharingMode.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";

const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/publish/useConjurePublishRemix.tsx");

export default function useConjurePublishRemix(arg0) {
  const tmp = useConjureSharingModeDefault(arg0);
  [value, obj.setValue] = noop.useState(null);
  const mode = tmp.mode;
  let canChange = tmp.canChange;
  const changeMode = tmp.changeMode;
  items = [value, mode, canChange, changeMode];
  const obj = {
    options: tmp.options,
    value: null,
    setValue: null,
    canChange: null,
    loading: null,
    loadFailed: null,
    reload: null,
    save: null,
  };
  const callback = noop.useCallback(() => {
    if (null != first) {
      if (first !== mode) {
        if (canChange) {
          let resolved = changeMode(first);
        }
        return resolved;
      }
    }
    resolved = Promise.resolve(true);
  }, items);
  if (value == null) {
    value = mode;
  }
  obj.value = value;
  if (canChange) {
    canChange = !tmp.changing;
  }
  obj.canChange = canChange;
  obj.loading = null != tmp.project && null == mode && !tmp.loadFailed;
  obj.loadFailed = tmp.loadFailed && null == mode;
  obj.reload = tmp.reload;
  obj.save = callback;
  return obj;
}
