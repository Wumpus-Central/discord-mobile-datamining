// === Module 7408: RunAfterInteractionsUtils ===

// Module 7408 (RunAfterInteractionsUtils)
import Timers from "Timers" /* 5087 */;
import size from "module_2" /* 2 */;

function runAfterInteractions(preloadTimestampParser) {
  let num = MINUTE;
  if (MINUTE === undefined) {
    num = 2000;
  }
  const immediate = setImmediate(() => {
    delayedCall.cancel();
    try {
      preloadTimestampParser();
    } catch (tmp4) {
      preloadTimestampParser = tmp4;
      const _setTimeout = setTimeout;
      const timerId = setTimeout(() => {
        throw closure_0;
      }, 0);
    }
  });
  const delayedCall = new Timers.DelayedCall(num, () => {
    clearImmediate(closure_1);
    preloadTimestampParser();
  });
  delayedCall.delay();
  return {
    cancel() {
      delayedCall.cancel();
      clearImmediate(closure_1);
    }
  };
}
const result = size.fileFinishedImporting("utils/native/RunAfterInteractionsUtils.tsx");

export default { runAfterInteractions };
export { runAfterInteractions };