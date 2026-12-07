// === Module 10793: useConjurePublishProgressLabel ===

// Module 10793 (useConjurePublishProgressLabel)
import _modDef4338 from "module_4338" /* 4338 */;
import _slicedToArray from "module_32" /* 32 */;
import noop from "module_19" /* 19 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7765 */;

const require = globalThis.__r;

const require = fn;
let obj = { preparing: _modDef4338.GQeas1, approval: _modDef4338["TkHHD+"], approved_by_grant: _modDef4338["9+kNt8"], setup: _modDef4338["F+AxgM"], build: _modDef4338.oQeMIy, deploy: _modDef4338.LqZvZ2, discord: _modDef4338.LFcGAT, activating: _modDef4338.ff1Fq1 };
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/publish/useConjurePublishProgressLabel.tsx");

export default function useConjurePublishProgressLabel(arg0) {
  _require = arg0;
  obj = require("initialize");
  items = [ConjurePublishStatusStore];
  const stateFromStores = obj.useStateFromStores(items, () => {
    let publishProgress = null;
    if (null != closure_0) {
      publishProgress = ConjurePublishStatusStore.getPublishProgress(tmp);
    }
    return publishProgress;
  });
  const tmp4 = _slicedToArray(noop.useState(() => Date.now()), 2);
  dependencyMap = tmp4[1];
  const items1 = [stateFromStores];
  const effect = noop.useEffect(() => {
    if (null != stateFromStores) {
      const _Date = Date;
      closure_2(Date.now());
      const _setInterval = setInterval;
      const interval = setInterval(() => closure_1_2(Date.now()), 1000);
      return () => clearInterval(closure_0);
    }
  }, items1);
  let formatToPlainStringResult = null;
  if (null != stateFromStores) {
    const intl = tmp(1113).intl;
    const obj2 = { action: null, detail: null };
    const intl2 = tmp(1113).intl;
    obj2.action = intl2.string(obj[stateFromStores.stage]);
    obj2.detail = tmp(10794).formatElapsed(tmp4[0] - stateFromStores.stageStartedAt);
    formatToPlainStringResult = intl.formatToPlainString(stateFromStores(4338)["ndkR+x"], obj2);
    const tmpResult = tmp(10794);
  }
  return formatToPlainStringResult;
};