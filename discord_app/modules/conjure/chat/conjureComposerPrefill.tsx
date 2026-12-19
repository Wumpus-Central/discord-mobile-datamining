// === Module 11105: conjureComposerPrefill ===

// Module 11105 (conjureComposerPrefill)
import noop from "module_19" /* 19 */;

function subscribe(arg0) {
  closure_0 = arg0;
  set.add(arg0);
  return () => {
    set.delete(closure_0);
  };
}
let c1 = null;
const set = new Set();
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/chat/conjureComposerPrefill.tsx");

export function requestConjureComposerPrefill(projectId, intl) {
  c1 = { projectId, text: intl };
  for (const item10008 of set) {
    let item10008Result = item10008();
    continue;
  }
}
export function conjureComposerPrefilledDraft(current, arg1) {
  const trimEndResult = current.trimEnd();
  let combined = arg1;
  if ("" !== trimEndResult) {
    const _HermesInternal = HermesInternal;
    combined = "" + trimEndResult + "\n" + arg1;
  }
  return combined;
}
export function useConjureComposerPrefill(projectId, arg1, current) {
  noop = projectId;
  closure_1 = arg1;
  syncExternalStore = noop.useSyncExternalStore(syncExternalStore, () => closure_1);
  noop.useRef(current);
  const layoutEffect = noop.useLayoutEffect(() => {
    closure_4.current = current;
  });
  items = [syncExternalStore, projectId, arg1];
  const effect = noop.useEffect(() => {
    let tmp = closure_1;
    if (closure_1) {
      tmp = null != syncExternalStore;
    }
    if (tmp) {
      tmp = syncExternalStore === c1;
    }
    if (tmp) {
      tmp = syncExternalStore.projectId === closure_0;
    }
    if (tmp) {
      c1 = null;
      ref.current(syncExternalStore.text);
    }
  }, items);
}