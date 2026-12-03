// === Module 10636: conjurePublishEvalVisit ===

// Module 10636 (conjurePublishEvalVisit)
import noop from "module_19" /* 19 */;

function subscribe(arg0) {
  closure_0 = arg0;
  set.add(arg0);
  return () => set.delete(closure_0);
}
const map = new Map();
const set = new Set();
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/publish_eval/conjurePublishEvalVisit.tsx");

export function useConjurePublishEvalVisit(projectId, arg1) {
  noop = projectId;
  closure_1 = arg1;
  items = [projectId, arg1];
  const effect = noop.useEffect(() => {
    if (null != closure_0) {
      if (set) {
        const obj = { openedAt: null, shownEvalId: null };
        const _Date = Date;
        obj.openedAt = Date.now();
        const result = map.set(tmp, obj);
        let item = set.forEach((fn) => fn());
        return () => {
          set.delete(projectId);
          const item = closure_2_2.forEach((fn) => fn());
        };
      }
    }
  }, items);
  closure_129_0 = projectId;
  return noop.useSyncExternalStore(subscribe, () => {
    let tmp2 = null;
    if (null != closure_0) {
      value = map.get(tmp);
      if (value == null) {
        value = null;
      }
      tmp2 = value;
    }
    return tmp2;
  });
}
export function markConjurePublishEvalShown(arg0, publishTurnId) {
  value = map.get(arg0);
  if (tmp2) {
    const obj2 = {};
    const merged = Object.assign(value);
    obj2.shownEvalId = publishTurnId;
    const result = map.set(arg0, obj2);
    const item = set.forEach((fn) => fn());
  }
  tmp2 = null != value && value.shownEvalId !== publishTurnId;
}
export function useConjureChatVisitOpenedAt(projectId) {
  noop = projectId;
  const syncExternalStore = noop.useSyncExternalStore(subscribe, () => {
    let tmp2 = null;
    if (null != closure_0) {
      value = map.get(tmp);
      if (value == null) {
        value = null;
      }
      tmp2 = value;
    }
    return tmp2;
  });
  let openedAt;
  if (syncExternalStore != null) {
    openedAt = syncExternalStore.openedAt;
  }
  if (openedAt == null) {
    openedAt = null;
  }
  return openedAt;
}
export function useConjurePublishEvalShownThisVisit(projectId) {
  noop = projectId;
  const syncExternalStore = noop.useSyncExternalStore(subscribe, () => {
    let tmp2 = null;
    if (null != closure_0) {
      value = map.get(tmp);
      if (value == null) {
        value = null;
      }
      tmp2 = value;
    }
    return tmp2;
  });
  let shownEvalId;
  if (syncExternalStore != null) {
    shownEvalId = syncExternalStore.shownEvalId;
  }
  return null != shownEvalId;
}