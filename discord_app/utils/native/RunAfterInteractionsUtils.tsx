// discord_app/utils/native/RunAfterInteractionsUtils.tsx
import Timers from "../../../discord_common/js/packages/timers/Timers.tsx";
import size from "../../../_runtime/metro/00002__.js";

function runAfterInteractions(callback2) {
  let num = MINUTE;
  if (MINUTE === undefined) {
    num = 2000;
  }
  const immediate = setImmediate(() => {
    delayedCall.cancel();
    try {
      callback2();
    } catch (tmp4) {
      callback2 = tmp4;
      const _setTimeout = setTimeout;
      const timerId = setTimeout(() => {
        throw closure_0;
      }, 0);
    }
  });
  const delayedCall = new Timers.DelayedCall(num, () => {
    clearImmediate(closure_1);
    callback2();
  });
  delayedCall.delay();
  return {
    cancel() {
      delayedCall.cancel();
      clearImmediate(closure_1);
    },
  };
}
const result = size.fileFinishedImporting("utils/native/RunAfterInteractionsUtils.tsx");

export default { runAfterInteractions };
export { runAfterInteractions };
