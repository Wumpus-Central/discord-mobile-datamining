// discord_app/modules/conjure/managed_copy/useConjureManagedCopy.tsx
import ConjureManagedCopyStore from "ConjureManagedCopyStore.tsx";

const require = globalThis.__r;

const require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/managed_copy/useConjureManagedCopy.tsx");

export default function useConjureManagedCopy(arg0) {
  _require = arg0;
  items = [ConjureManagedCopyStore];
  const items1 = [arg0];
  return require("initialize").useStateFromStores(
    items,
    () => {
      let copy = null;
      if (null != closure_0) {
        copy = ConjureManagedCopyStore.getCopy(tmp);
      }
      return copy;
    },
    items1,
  );
}
export function useIsConjureManagedCopy(id) {
  _require = id;
  items = [ConjureManagedCopyStore];
  const items1 = [id];
  return (
    null !=
    require("initialize").useStateFromStores(
      items,
      () => {
        let copy = null;
        if (null != closure_0) {
          copy = ConjureManagedCopyStore.getCopy(tmp);
        }
        return copy;
      },
      items1,
    )
  );
}
export function useConjureCopyLastSync(projectId) {
  _require = projectId;
  items = [ConjureManagedCopyStore];
  const items1 = [projectId];
  const stateFromStores = require("initialize").useStateFromStores(
    items,
    () => ConjureManagedCopyStore.getLastSync(closure_0),
    items1,
  );
  const obj2 = { lastSync: stateFromStores, checking: null, manualCheckedAtMs: null, manualPublish: null };
  const obj = require("initialize");
  const items2 = [ConjureManagedCopyStore];
  const items3 = [projectId];
  obj2.checking = require("initialize").useStateFromStores(
    items2,
    () => ConjureManagedCopyStore.isCheckingSync(closure_0),
    items3,
  );
  const obj3 = require("initialize");
  const items4 = [ConjureManagedCopyStore];
  const items5 = [projectId];
  obj2.manualCheckedAtMs = require("initialize").useStateFromStores(
    items4,
    () => ConjureManagedCopyStore.getManualCheckedAtMs(closure_0),
    items5,
  );
  let status;
  if (stateFromStores != null) {
    status = stateFromStores.status;
  }
  let tmp3 = "failed" === status;
  if (tmp3) {
    tmp3 =
      "Publish this app from the builder. This destination requires owner approval for each publish." ===
      stateFromStores.message;
  }
  obj2.manualPublish = tmp3;
  return obj2;
}
export function useConjureDownstreamUpdates(projectId) {
  _require = projectId;
  items = [ConjureManagedCopyStore];
  const items1 = [projectId];
  return require("initialize").useStateFromStores(
    items,
    () => ConjureManagedCopyStore.getDownstreamUpdates(closure_0),
    items1,
  );
}
