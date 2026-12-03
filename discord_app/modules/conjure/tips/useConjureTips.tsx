// === Module 18854: useConjureTips ===

// Module 18854 (useConjureTips)
import conjureTipDismissals from "conjureTipDismissals" /* 18857 */;
import conjureTipImpressions from "conjureTipImpressions" /* 18859 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
let items = [fn(18855).CONJURE_TIP_IDEAS_INTRO_IDLE_MS, fn(18855).CONJURE_TIP_IDEAS_INTRO_UNPUBLISHED_IDLE_MS, fn(18858).CONJURE_TIP_LIVE_BEHIND_IDLE_MS];
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/tips/useConjureTips.tsx");

export default function useConjureTips(arg0, arg1, arg2, arg3, arg4) {
  _require = arg1;
  const tmp = require("useConjureTipContext")(arg1, arg2, arg3, arg4, items);
  importDefault = tmp;
  const conjureTipDismissalsVersion = require("conjureTipDismissals").useConjureTipDismissalsVersion();
  let obj = require("conjureTipDismissals");
  const retireIdeasIntroTip = require("conjureIdeasIntroTip").useRetireIdeasIntroTip(arg1, arg2);
  let obj2 = require("conjureIdeasIntroTip");
  const conjureTips = require("conjureTipSelection").selectConjureTips(arg0, tmp, tmp.isDismissed);
  items = [, ];
  ({ callout: arr[0], hint: arr[1] } = conjureTips);
  found = items.filter((item) => null != item);
  const effect = noop.useEffect(() => {
    const timestamp = Date.now();
    const iter = found[Symbol.iterator]();
    while (iter !== undefined) {
      let tip = iter.next().tip;
      let tmp3 = tip;
      if (0 !== context.messagesSinceShown(tip.id)) {
        let obj = conjureTipImpressions;
        let result = obj.recordConjureTipImpression(closure_0, tmp3.id, timestamp);
      }
      continue;
    }
  });
  return found.map((tip) => {
    const obj = {};
    const merged = Object.assign(tip);
    const obj2 = { context, dismiss: null };
    let fn;
    if (null != tip.tip.dismissal) {
      fn = () => conjureTipDismissals.dismissConjureTip(tip.tip, tip);
    }
    obj2.dismiss = fn;
    obj.options = obj2;
    return obj;
  });
};