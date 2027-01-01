// discord_app/modules/conjure/presence/useConjurePreviewPresenceSync.tsx
import conjurePreviewPresenceConnection from "conjurePreviewPresenceConnection.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import ConjureConnectionStore from "../connection/ConjureConnectionStore.tsx";
import ConjurePreviewPresenceStore from "ConjurePreviewPresenceStore.tsx";

const require = globalThis.__r;

require = fn;
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/presence/useConjurePreviewPresenceSync.tsx");

export default function useConjurePreviewPresenceSync(id, previewAppId) {
  _require = id;
  dependencyMap = previewAppId;
  items = [stateFromStores1];
  const items1 = [id];
  const stateFromStores = require("initialize").useStateFromStores(
    items,
    () => {
      let str = "closed";
      if (null != closure_0) {
        str = ConjureConnectionStore.getConnState(tmp);
      }
      return str;
    },
    items1,
  );
  let obj = require("initialize");
  const items2 = [ref];
  const items3 = [previewAppId];
  stateFromStores1 = require("initialize").useStateFromStores(
    items2,
    () => ConjurePreviewPresenceStore.getLocalActivity(closure_1),
    items3,
  );
  let obj2 = require("initialize");
  const items4 = [stateFromStores, stateFromStores1, id];
  const effect = stateFromStores.useEffect(() => {
    if (null != projectId) {
      if ("open" === stateFromStores) {
        if (null == stateFromStores1) {
          const current = ref.current;
          projectId = undefined;
          if (current != null) {
            projectId = current.projectId;
          }
          if (projectId === projectId) {
            const result = conjurePreviewPresenceConnection.sendConjurePreviewActivity(projectId, null);
            ref.current = null;
          }
        } else {
          if (obj.sendConjurePreviewActivity(projectId, stateFromStores1)) {
            const obj2 = { projectId, activity: stateFromStores1 };
            ref.current = obj2;
          }
          obj = conjurePreviewPresenceConnection;
        }
      }
    }
    ref.current = null;
  }, items4);
  const items5 = [id];
  const effect1 = stateFromStores.useEffect(
    () => () => {
      const current = ref.current;
      if (null != current) {
        const result = closure_0(dependencyMap[4]).sendConjurePreviewActivity(current.projectId, null);
        tmp.current = null;
        const obj = closure_0(dependencyMap[4]);
      }
    },
    items5,
  );
}
