// discord_app/modules/conjure/share/useConjureDemoProgress.tsx
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../a11y/AccessibilityStore.tsx";

const require = globalThis.__r;

const require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/share/useConjureDemoProgress.tsx");

export default function useConjureDemoProgress(pending, arg1) {
  _require = pending;
  let flag = arg1;
  if (arg1 === undefined) {
    flag = false;
  }
  let num = attempt;
  if (attempt === undefined) {
    num = 0;
  }
  let str;
  items = [AccessibilityStore];
  const stateFromStores = require("initialize").useStateFromStores(items, () => useReducedMotion.useReducedMotion);
  let obj = require("initialize");
  let tmp = _require;
  [tmp5, tmp6] = str.useState(() => ({
    resetKey: num,
    pending,
    ready: flag,
    hadPending: pending,
    elapsedMs: 0,
    completedFromProgress: 12,
    completionDone: false,
  }));
  _slicedToArray = tmp6;
  if (tmp5.resetKey !== num) {
    const obj3 = {
      resetKey: num,
      pending,
      ready: flag,
      hadPending: pending,
      elapsedMs: 0,
      completedFromProgress: 12,
      completionDone: false,
    };
    tmp6(obj3);
    let tmp7 = obj3;
  } else if (tmp5.pending !== pending) {
    let tmp8 = pending;
    if (pending) {
      tmp8 = !tmp5.pending;
    }
    let tmp9 = flag;
    if (flag) {
      tmp9 = !tmp5.ready;
    }
    const obj4 = {
      resetKey: num,
      pending,
      ready: flag,
      hadPending: tmp5.hadPending || pending,
      elapsedMs: null,
      completedFromProgress: null,
      completionDone: null,
    };
    let num2 = 0;
    if (!tmp8) {
      num2 = tmp5.elapsedMs;
    }
    obj4.elapsedMs = num2;
    if (tmp9) {
      let elapsedMs = tmp5.elapsedMs;
      const _Math = Math;
      const _Math2 = Math;
      const diff = 1 - Math.exp(-elapsedMs / 1800);
      const _Math3 = Math;
      const _Math4 = Math;
      let completedFromProgress = Math.min(94, Math.round(12 + 46 * diff + 36 * (1 - Math.exp(-elapsedMs / 22000))));
    } else {
      completedFromProgress = tmp5.completedFromProgress;
    }
    obj4.completedFromProgress = completedFromProgress;
    let completionDone = !tmp8;
    if (!tmp8) {
      completionDone = tmp5.completionDone;
    }
    obj4.completionDone = completionDone;
    tmp6(obj4);
    tmp7 = obj4;
  } else {
    tmp7 = tmp5;
  }
  str = "loading";
  if (!pending) {
    let str2 = "idle";
    if (flag) {
      if (tmp7.hadPending) {
        if (!stateFromStores) {
          let str3 = "completing";
        }
        str2 = str3;
      }
      str3 = "done";
    }
    str = str2;
  }
  const items1 = [str, num];
  const effect = obj2.useEffect(() => {
    if ("loading" === str) {
      const _Date = Date;
      closure_0 = Date.now();
      const _setInterval = setInterval;
      const interval = setInterval(() => {
        elapsedMs = Math.max(0, Date.now() - elapsedMs);
        c3((resetKey) => {
          let tmp = resetKey;
          if (resetKey.resetKey === num) {
            tmp = resetKey;
            if (resetKey.pending) {
              const obj = {};
              const merged = Object.assign(resetKey);
              obj.elapsedMs = elapsedMs;
              tmp = obj;
            }
          }
          return tmp;
        });
      }, 100);
      return () => clearInterval(closure_1);
    }
  }, items1);
  const items2 = [str, num];
  const effect1 = obj2.useEffect(() => {
    if ("completing" === str) {
      const _setTimeout = setTimeout;
      const timeout = setTimeout(() => {
        closure_1_3((resetKey) => {
          let tmp = resetKey;
          if (resetKey.resetKey === closure_1_2) {
            const obj = {};
            const merged = Object.assign(resetKey);
            obj.completionDone = true;
            tmp = obj;
          }
          return tmp;
        });
      }, 440);
      return () => clearTimeout(closure_0);
    }
  }, items2);
  let num10 = 100;
  if ("completing" !== str) {
    num10 = 100;
    if ("done" !== str) {
      const elapsedMs2 = tmp7.elapsedMs;
      const _Math5 = Math;
      const _Math6 = Math;
      const diff1 = 1 - Math.exp(-elapsedMs2 / 1800);
      const _Math7 = Math;
      const _Math8 = Math;
      num10 = Math.min(94, Math.round(12 + 46 * diff1 + 36 * (1 - Math.exp(-elapsedMs2 / 22000))));
    }
  }
  const obj5 = {
    phase: str,
    progress: num10,
    completedFromProgress: tmp7.completedFromProgress,
    label: null,
    showSlowHint: null,
  };
  const intl = tmp(tmp2[4]).intl;
  obj5.label = intl.string(flag(num[5]).n5k0XM);
  let tmp17 = "loading" === str || tmp16;
  if (tmp17) {
    tmp17 = tmp7.elapsedMs >= 6000;
  }
  obj5.showSlowHint = tmp17;
  return obj5;
}
export const DEMO_COMPLETE_FILL_MS = 200;
export const DEMO_REVEAL_FADE_MS = 240;
export const DEMO_COMPLETE_TOTAL_MS = 440;
