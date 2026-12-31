// discord_app/modules/conjure/publish/useConjurePublishUpdate.tsx
import ConjurePublishStatusStore from "ConjurePublishStatusStore.tsx";

const require = globalThis.__r;

const require = fn;
function hasConjurePublishUpdate(publish, conjurePublishChanges, changed, arg3) {
  let tmp = null != publish && !publish.adds;
  if (tmp) {
    tmp = "publishing" !== publish.state;
  }
  if (tmp) {
    const status = publish.status;
    let safetyHold;
    if (status != null) {
      safetyHold = status.safetyHold;
    }
    tmp = true !== safetyHold;
  }
  if (tmp) {
    const listed = conjurePublishChanges.listed;
    let tmp4 = !listed;
    if (listed) {
      let tmp6 = !changed;
      if (!changed) {
        const changes = conjurePublishChanges.changes;
        let someResult = conjurePublishChanges.summaryItems.length > 0;
        if (!someResult) {
          someResult = changes.some((group) => "cant_add" !== group.group);
        }
        tmp6 = !someResult;
      }
      tmp4 = tmp6;
    }
    let tmp8 = !tmp4;
    if (tmp4) {
      let tmp10 = !tmp9;
      if (!("action_needed" !== publish.state || !publish.isUpdate)) {
        let awaitingApproval = publish.awaitingApproval;
        if (!awaitingApproval) {
          let tmp11 = arg3;
          if (arg3) {
            tmp11 = !conjurePublishChanges.summaryLoading;
          }
          awaitingApproval = tmp11;
        }
        tmp10 = awaitingApproval;
      }
      tmp8 = tmp10;
    }
    tmp = tmp8;
  }
  return tmp;
}
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/publish/useConjurePublishUpdate.tsx");

export default function useConjurePublishUpdate(projectId, publish) {
  _require = projectId;
  const conjurePublishChanges = require("conjurePublishChanges").useConjurePublishChanges(projectId);
  const obj = require("conjurePublishChanges");
  const obj2 = require("useConjurePublishChannelNames");
  items = [ConjurePublishStatusStore];
  const items1 = [projectId];
  return hasConjurePublishUpdate(
    publish,
    conjurePublishChanges,
    obj2.useConjurePublishChannelEditState(projectId).changed,
    require("initialize").useStateFromStores(
      items,
      () => null != ConjurePublishStatusStore.getPublishStatus(closure_0),
      items1,
    ),
  );
}
export function hasReviewableChanges(conjurePublishChanges) {
  const changes = conjurePublishChanges.changes;
  let someResult = conjurePublishChanges.summaryItems.length > 0;
  if (!someResult) {
    someResult = changes.some((group) => "cant_add" !== group.group);
  }
  return someResult;
}
export { hasConjurePublishUpdate };
export function useConjurePublishHeaderVariant(id, button) {
  const publish = button.publish;
  _require = id;
  const conjurePublishChanges = require("conjurePublishChanges").useConjurePublishChanges(id);
  const obj = require("conjurePublishChanges");
  const obj2 = require("useConjurePublishChannelNames");
  items = [ConjurePublishStatusStore];
  const items1 = [id];
  let str = "primary";
  if (
    !hasConjurePublishUpdate(
      publish,
      conjurePublishChanges,
      obj2.useConjurePublishChannelEditState(id).changed,
      obj3.useStateFromStores(items, () => null != ConjurePublishStatusStore.getPublishStatus(closure_0), items1),
    )
  ) {
    let isUpdate;
    if (publish != null) {
      isUpdate = publish.isUpdate;
    }
    let str2 = "secondary";
    if (true !== isUpdate) {
      str2 = button.variant;
    }
    str = str2;
  }
  return str;
}
