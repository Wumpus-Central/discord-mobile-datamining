// discord_app/modules/conjure/agent_activity/useConjureRetryCountdown.tsx
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";

const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/agent_activity/useConjureRetryCountdown.tsx");

export default function useConjureRetryCountdown(retryAt) {
  retryAt = undefined;
  if (retryAt != null) {
    retryAt = retryAt.retryAt;
  }
  if (retryAt == null) {
    retryAt = null;
  }
  const tmp2 = _slicedToArray(
    noop.useState(() => performance.now()),
    2,
  );
  closure_1 = tmp2[1];
  items = [retryAt];
  const layoutEffect = noop.useLayoutEffect(() => {
    if (null != timeout) {
      timeout = null;
      function tick() {
        const nowResult = performance.now();
        tick(nowResult);
        const diff = retryAt - nowResult;
        if (diff > 0) {
          let num = 1000;
          const result = diff % 1000;
          if (0 !== result) {
            num = result;
          }
          const timeout = setTimeout(tick, num);
        }
      }
      const _performance = performance;
      let nowResult = performance.now();
      tick(nowResult);
      let diff = tmp - nowResult;
      if (diff > 0) {
        let num2 = 1000;
        let result = diff % 1000;
        if (0 !== result) {
          num2 = result;
        }
        timeout = setTimeout(tick, num2);
      }
      return () => {
        if (null != closure_0) {
          const _clearTimeout = clearTimeout;
          clearTimeout(closure_0);
        }
      };
    }
  }, items);
  let first;
  if (null != retryAt) {
    first = tmp2[0];
  }
  return first;
}
