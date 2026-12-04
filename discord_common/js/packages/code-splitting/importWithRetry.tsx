// discord_common/js/packages/code-splitting/importWithRetry.tsx
import retryAsyncDefault from "../backoff/retryAsync.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const require = globalThis.__r;

let global = function awaitOnline() {
  return Promise.resolve();
};
const result = size.fileFinishedImporting("../discord_common/js/packages/code-splitting/importWithRetry.tsx");

export const awaitOnline = global;
export function setAwaitOnline(arg0) {
  global = arg0;
}
export function pausedPromise(arg0) {
  closure_0 = arg0;
  return new Promise((arg0) => setTimeout(arg0, closure_0));
}
export function importWithRetry(arg0) {
  ({ createPromise: require, webpackId: importDefault, name: dependencyMap } = arg0);
  return retryAsyncDefault(
    () => {
      const obj = { detail: { webpackId, name } };
      performance.mark("importWithRetry:start", obj);
      return require();
    },
    {
      maxAttempts: 51,
      delayMs(arg0) {
        return Math.min(5000, 500 * 2 ** (arg0 - 1));
      },
      isRetryable() {
        return !(webpackId in require.cache);
      },
      beforeRetry() {
        return global();
      },
    },
  );
}
