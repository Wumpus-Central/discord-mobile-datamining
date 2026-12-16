// discord_app/modules/conjure/managed_copy/useConjureCopyBarState.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4451 from "../intl/ConjureUntranslated.messages.js";
import noop from "../../../../_runtime/metro/00019__.js";
import ConjureManagedCopyStore from "ConjureManagedCopyStore.tsx";

const require = globalThis.__r;

require = fn;
let closure_5 = fn(7943).dismissConjureUpstreamUpdate;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/managed_copy/useConjureCopyBarState.tsx");

export default function useConjureCopyBarState(projectId) {
  _require = projectId;
  items = [stateFromStores1];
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
  let obj2 = require("useConjureManagedCopy");
  const items2 = [stateFromStores1];
  const items3 = [projectId];
  stateFromStores1 = require("initialize").useStateFromStores(
    items2,
    () => ConjureManagedCopyStore.getUpstreamUpdate(closure_0),
    items3,
  );
  const items4 = [projectId];
  const onDismiss = manualPublish.useCallback(() => {
    onDismiss(closure_0);
  }, items4);
  const items5 = [stateFromStores, onDismiss, lastSync, manualPublish, stateFromStores1];
  return manualPublish.useMemo(() => {
    if (null != stateFromStores) {
      const sourceName = stateFromStores.sourceName;
      if (stateFromStores.updatesPaused) {
        const obj2 = { tone: "neutral", title: null, subtitle: null, action: null, onDismiss: null };
        const intl16 = util.intl;
        obj2.title = intl16.string(_modDef4451.afXzZ1);
        if (null != sourceName) {
          const intl18 = util.intl;
          const obj3 = { name: sourceName };
          let formatToPlainStringResult = intl18.formatToPlainString(_modDef4451["+lAaTT"], obj3);
        } else {
          const intl17 = util.intl;
          formatToPlainStringResult = intl17.string(_modDef4451["O/blcf"]);
        }
        obj2.subtitle = formatToPlainStringResult;
        return obj2;
      } else {
        let status;
        if (lastSync != null) {
          status = lastSync.status;
        }
        if ("held" === status) {
          const obj4 = { tone: "warning", title: null, subtitle: null, action: null, onDismiss: null };
          const intl13 = util.intl;
          obj4.title = intl13.string(_modDef4451["VzGvA/"]);
          const obj5 = { label: null, prompt: null, emphasis: "secondary" };
          const intl14 = util.intl;
          obj5.label = intl14.string(_modDef4451.tIYcrF);
          const intl15 = util.intl;
          obj5.prompt = intl15.string(_modDef4451.setC1f);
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
            const obj6 = { tone: "critical", title: null, subtitle: null, action: null, onDismiss: null };
            const intl10 = util.intl;
            obj6.title = intl10.string(_modDef4451.H6hbWW);
            const obj7 = { label: null, prompt: null, emphasis: "secondary" };
            const intl11 = util.intl;
            obj7.label = intl11.string(_modDef4451.sQQL6V);
            const intl12 = util.intl;
            obj7.prompt = intl12.string(_modDef4451.WpSU8x);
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
              const _Date2 = Date;
              const date = new Date(lastUpdatedAtMs);
              let status3;
              if (lastSync != null) {
                status3 = lastSync.status;
              }
              let str4 = "neutral";
              if ("updated" === status3) {
                str4 = "positive";
              }
              const obj8 = { tone: str4, title: null, subtitle: null, action: null, onDismiss: null };
              const intl6 = util.intl;
              obj8.title = intl6.string(_modDef4451["5/M5Gm"]);
              const intl7 = util.intl;
              const obj9 = {
                time: date.toLocaleString(util.intl.currentLocale, {
                  month: "short",
                  day: "numeric",
                  hour: "numeric",
                  minute: "2-digit",
                }),
              };
              obj8.subtitle = intl7.formatToPlainString(_modDef4451.c2b5Fe, obj9);
              const obj10 = { label: null, prompt: null, emphasis: "secondary" };
              const intl8 = util.intl;
              obj10.label = intl8.string(_modDef4451.j3UtB9);
              const intl9 = util.intl;
              obj10.prompt = intl9.string(_modDef4451.gXV1cv);
              obj8.action = obj10;
              return obj8;
            } else {
              const obj11 = { tone: "neutral", title: null, subtitle: null, action: null, onDismiss: null };
              const intl19 = util.intl;
              obj11.title = intl19.string(_modDef4451["5/M5Gm"]);
              if (null != sourceName) {
                const intl5 = util.intl;
                const obj12 = { name: sourceName };
                let formatToPlainStringResult1 = intl5.formatToPlainString(_modDef4451["F/Sm+O"], obj12);
              } else {
                const intl4 = util.intl;
                formatToPlainStringResult1 = intl4.string(_modDef4451.uXeVun);
              }
              obj11.subtitle = formatToPlainStringResult1;
              return obj11;
            }
          }
        }
      }
    } else {
      let tmp22 = null;
      if (null != stateFromStores1) {
        const obj = { tone: "info", title: null, subtitle: null, action: null, onDismiss: null };
        const intl = util.intl;
        obj.title = intl.string(_modDef4451.UEv41P);
        let toLocaleStringResult1 = null;
        if (null != stateFromStores1.updatedAtMs) {
          const _Date = Date;
          const date1 = new Date(stateFromStores1.updatedAtMs);
          toLocaleStringResult1 = date1.toLocaleString(util.intl.currentLocale, {
            month: "short",
            day: "numeric",
            hour: "numeric",
            minute: "2-digit",
          });
        }
        obj.subtitle = toLocaleStringResult1;
        const obj13 = { label: null, prompt: null, emphasis: "primary" };
        const intl2 = util.intl;
        obj13.label = intl2.string(_modDef4451.aE9VFn);
        const intl3 = util.intl;
        obj13.prompt = intl3.string(_modDef4451.D1ITKf);
        obj.action = obj13;
        obj.onDismiss = onDismiss;
        tmp22 = obj;
      }
      return tmp22;
    }
  }, items5);
}
