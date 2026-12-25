// discord_app/modules/conjure/managed_copy/useConjureCopyBarState.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4499 from "../intl/ConjureUntranslated.messages.js";
import conjureManagedCopyConnection from "conjureManagedCopyConnection.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import ConjureManagedCopyStore from "ConjureManagedCopyStore.tsx";

const require = globalThis.__r;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/managed_copy/useConjureCopyBarState.tsx");

export default function useConjureCopyBarState(projectId) {
  _require = projectId;
  items = [manualPublish];
  const items1 = [projectId];
  const stateFromStores = require("initialize").useStateFromStores(
    items,
    () => ConjureManagedCopyStore.getCopy(closure_0),
    items1,
  );
  let obj = require("initialize");
  const conjureCopyLastSync = require("useConjureManagedCopy").useConjureCopyLastSync(projectId);
  lastSync = conjureCopyLastSync.lastSync;
  const checking = conjureCopyLastSync.checking;
  const manualCheckedAtMs = conjureCopyLastSync.manualCheckedAtMs;
  manualPublish = conjureCopyLastSync.manualPublish;
  const tmp3 = checking(
    manualCheckedAtMs.useState(() => Date.now()),
    2,
  );
  const first = tmp3[0];
  closure_7 = tmp3[1];
  let status;
  if (lastSync != null) {
    status = lastSync.status;
  }
  closure_8 = tmp6;
  const items2 = [manualCheckedAtMs];
  const effect = obj3.useEffect(() => {
    if (null != manualCheckedAtMs) {
      const _setInterval = setInterval;
      const interval = setInterval(() => closure_1_7(Date.now()), 30000);
      return () => clearInterval(closure_0);
    }
  }, items2);
  const items3 = [projectId];
  const onCheckNow = obj3.useCallback(() => {
    conjureManagedCopyConnection.checkConjureCopySync(closure_0);
  }, items3);
  const items4 = [
    stateFromStores,
    lastSync,
    "updating" === status,
    checking,
    manualPublish,
    manualCheckedAtMs,
    first,
    onCheckNow,
  ];
  return manualCheckedAtMs.useMemo(() => {
    if (null == stateFromStores) {
      return null;
    } else {
      const sourceName = stateFromStores.sourceName;
      if (stateFromStores.updatesPaused) {
        const obj2 = { tone: "neutral", title: null, subtitle: null, action: null, checking: false, onCheckNow: null };
        const intl12 = util.intl;
        obj2.title = intl12.string(_modDef4499.afXzZ1);
        if (null != sourceName) {
          const intl14 = util.intl;
          const obj3 = { name: sourceName };
          let formatToPlainStringResult = intl14.formatToPlainString(_modDef4499["+lAaTT"], obj3);
        } else {
          const intl13 = util.intl;
          formatToPlainStringResult = intl13.string(_modDef4499["O/blcf"]);
        }
        obj2.subtitle = formatToPlainStringResult;
      } else {
        if (!closure_8) {
          if (!checking) {
            let status;
            if (lastSync != null) {
              status = lastSync.status;
            }
            if ("held" === status) {
              const obj4 = {
                tone: "warning",
                title: null,
                subtitle: null,
                action: null,
                checking: false,
                onCheckNow: null,
              };
              const intl7 = util.intl;
              obj4.title = intl7.string(_modDef4499["VzGvA/"]);
              const obj5 = { label: null, prompt: null };
              const intl8 = util.intl;
              obj5.label = intl8.string(_modDef4499.tIYcrF);
              const intl9 = util.intl;
              obj5.prompt = intl9.string(_modDef4499.setC1f);
              obj4.action = obj5;
              let tmp48 = obj4;
            } else {
              tmp48 = null;
              if (!manualPublish) {
                let status1;
                if (lastSync != null) {
                  status1 = lastSync.status;
                }
                if ("failed" === status1) {
                  const obj6 = {
                    tone: "critical",
                    title: null,
                    subtitle: null,
                    action: null,
                    checking: false,
                    onCheckNow: null,
                  };
                  const intl4 = util.intl;
                  obj6.title = intl4.string(_modDef4499.H6hbWW);
                  const obj7 = { label: null, prompt: null };
                  const intl5 = util.intl;
                  obj7.label = intl5.string(_modDef4499.sQQL6V);
                  const intl6 = util.intl;
                  obj7.prompt = intl6.string(_modDef4499.WpSU8x);
                  obj6.action = obj7;
                  let obj8 = obj6;
                } else {
                  obj8 = {
                    tone: "neutral",
                    title: null,
                    subtitle: null,
                    action: null,
                    checking: false,
                    onCheckNow: null,
                  };
                  const intl15 = util.intl;
                  obj8.title = intl15.string(_modDef4499["5/M5Gm"]);
                  if (null == manualCheckedAtMs) {
                    obj8.subtitle = null;
                    obj8.onCheckNow = onCheckNow;
                  } else {
                    const _Math = Math;
                    const _Math2 = Math;
                    const _Math3 = Math;
                    const rounded = Math.floor(
                      Math.max(0, Math.max(first, manualCheckedAtMs) - manualCheckedAtMs) / 60000,
                    );
                    if (rounded < 1) {
                      const intl3 = util.intl;
                      let stringResult = intl3.string(_modDef4499["6VNsHS"]);
                    } else if (rounded >= 60) {
                      const _Math4 = Math;
                      const rounded1 = Math.floor(rounded / 60);
                      const intl = util.intl;
                      const obj = { hours: rounded1 };
                      stringResult = intl.formatToPlainString(_modDef4499.KctnEC, obj);
                    }
                    const intl2 = util.intl;
                    const obj9 = { minutes: rounded };
                    stringResult = intl2.formatToPlainString(_modDef4499.N3QD6W, obj9);
                  }
                }
              }
            }
            return tmp48;
          }
        }
        const obj10 = { tone: "neutral", title: null, subtitle: null, action: null, checking: true, onCheckNow: null };
        const intl10 = util.intl;
        obj10.title = intl10.string(_modDef4499["5/M5Gm"]);
        const intl11 = util.intl;
        const tmp57 = _modDef4499;
        obj10.subtitle = intl11.string(closure_8 ? tmp57.FbHw7C : tmp57.pNteZ7);
        obj10.onCheckNow = onCheckNow;
      }
    }
  }, items4);
}
