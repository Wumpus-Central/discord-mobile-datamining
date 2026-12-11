// === Module 19176: conjureDesignFeedbackStore ===

// Module 19176 (conjureDesignFeedbackStore)
import noop from "module_19" /* 19 */;

function emit() {
  items = [...set];
  const iter = items[Symbol.iterator]();
  if (iter !== undefined) {
    try {
      tmp2();
    } catch (err) {
    }
  }
}
function subscribeConjureDesignFeedback(arg0) {
  closure_0 = arg0;
  set.add(arg0);
  return () => {
    set.delete(closure_0);
  };
}
let closure_1 = Object.freeze({ active: false });
let closure_2 = Object.freeze({ active: true });
const map = new Map();
const set = new Set();
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/design_feedback/conjureDesignFeedbackStore.tsx");

export function getConjureDesignFeedback(arg0) {
  value = map.get(arg0);
  if (value == null) {
    value = closure_1;
  }
  return value;
}
export function enterConjureDesignFeedback(arg0) {
  if (!map.has(arg0)) {
    const result = map.set(arg0, closure_2);
    emit();
  }
}
export function exitConjureDesignFeedback(arg0) {
  if (map.delete(arg0)) {
    emit();
  }
}
export { subscribeConjureDesignFeedback };
export function useConjureDesignFeedback(arg0) {
  noop = arg0;
  items = [arg0];
  const callback = noop.useCallback(() => {
    if (null == closure_0) {
      value = closure_1;
    } else {
      value = map.get(tmp);
      if (value == null) {
        value = closure_1;
      }
    }
    return value;
  }, items);
  return noop.useSyncExternalStore(subscribeConjureDesignFeedback, callback, callback);
}