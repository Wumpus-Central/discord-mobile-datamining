// discord_app/modules/conjure/managed_copy/useConjureCopyBarState.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4499 from "../intl/ConjureUntranslated.messages.js";
import noop from "../../../../_runtime/metro/00019__.js";
import ConjureManagedCopyStore from "ConjureManagedCopyStore.tsx";

const require = globalThis.__r;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/managed_copy/useConjureCopyBarState.tsx");

export default function useConjureCopyBarState(projectId) {
  _require = projectId;
  items = [ConjureManagedCopyStore];
  const items1 = [projectId];
  const stateFromStores = require("initialize").useStateFromStores(
    items,
    () => ConjureManagedCopyStore.getCopy(closure_0),
    items1,
  );
  let obj = require("initialize");
  const conjureCopyLastSync = require("useConjureManagedCopy").useConjureCopyLastSync(projectId);
  lastSync = conjureCopyLastSync.lastSync;
  const manualPublish = conjureCopyLastSync.manualPublish;
  const items2 = [stateFromStores, lastSync, manualPublish];
  return manualPublish.useMemo(() => {
    if (null == stateFromStores) {
      return null;
    } else {
      const sourceName = stateFromStores.sourceName;
      if (stateFromStores.updatesPaused) {
        const obj2 = { tone: "neutral", title: null, subtitle: null, action: null };
        const intl11 = util.intl;
        obj2.title = intl11.string(_modDef4499.afXzZ1);
        if (null != sourceName) {
          const intl13 = util.intl;
          const obj3 = { name: sourceName };
          let formatToPlainStringResult = intl13.formatToPlainString(_modDef4499["+lAaTT"], obj3);
        } else {
          const intl12 = util.intl;
          formatToPlainStringResult = intl12.string(_modDef4499["O/blcf"]);
        }
        obj2.subtitle = formatToPlainStringResult;
        return obj2;
      } else {
        let status;
        if (lastSync != null) {
          status = lastSync.status;
        }
        if ("held" === status) {
          const obj4 = { tone: "warning", title: null, subtitle: null, action: null };
          const intl8 = util.intl;
          obj4.title = intl8.string(_modDef4499["VzGvA/"]);
          const obj5 = { label: null, prompt: null };
          const intl9 = util.intl;
          obj5.label = intl9.string(_modDef4499.tIYcrF);
          const intl10 = util.intl;
          obj5.prompt = intl10.string(_modDef4499.setC1f);
          obj4.action = obj5;
          return obj4;
        } else if (manualPublish) {
          return null;
        } else {
          let status1;
          if (lastSync != null) {
            status1 = lastSync.status;
          }
          if ("failed" === status1) {
            const obj6 = { tone: "critical", title: null, subtitle: null, action: null };
            const intl5 = util.intl;
            obj6.title = intl5.string(_modDef4499.H6hbWW);
            const obj7 = { label: null, prompt: null };
            const intl6 = util.intl;
            obj7.label = intl6.string(_modDef4499.sQQL6V);
            const intl7 = util.intl;
            obj7.prompt = intl7.string(_modDef4499.WpSU8x);
            obj6.action = obj7;
            return obj6;
          } else {
            let lastUpdatedAtMs;
            if (lastSync != null) {
              lastUpdatedAtMs = lastSync.lastUpdatedAtMs;
            }
            if (lastUpdatedAtMs == null) {
              let status2;
              if (lastSync != null) {
                status2 = lastSync.status;
              }
              let atMs = null;
              if ("updated" === status2) {
                atMs = lastSync.atMs;
              }
              lastUpdatedAtMs = atMs;
            }
            if (null != lastUpdatedAtMs) {
              const _Date = Date;
              const date = new Date(lastUpdatedAtMs);
              let status3;
              if (lastSync != null) {
                status3 = lastSync.status;
              }
              let str4 = "neutral";
              if ("updated" === status3) {
                str4 = "positive";
              }
              const obj8 = { tone: str4, title: null, subtitle: null, action: null };
              const intl3 = util.intl;
              obj8.title = intl3.string(_modDef4499["5/M5Gm"]);
              const intl4 = util.intl;
              const obj9 = {
                time: date.toLocaleString(util.intl.currentLocale, {
                  month: "short",
                  day: "numeric",
                  hour: "numeric",
                  minute: "2-digit",
                }),
              };
              obj8.subtitle = intl4.formatToPlainString(_modDef4499.c2b5Fe, obj9);
              return obj8;
            } else {
              const obj10 = { tone: "neutral", title: null, subtitle: null, action: null };
              const intl14 = util.intl;
              obj10.title = intl14.string(_modDef4499["5/M5Gm"]);
              if (null != sourceName) {
                const intl2 = util.intl;
                const obj = { name: sourceName };
                let formatToPlainStringResult1 = intl2.formatToPlainString(_modDef4499["F/Sm+O"], obj);
              } else {
                const intl = util.intl;
                formatToPlainStringResult1 = intl.string(_modDef4499.uXeVun);
              }
              obj10.subtitle = formatToPlainStringResult1;
              return obj10;
            }
          }
        }
      }
    }
  }, items2);
}
