// discord_app/modules/conjure/preview/conjureAgentNeedsPreview.tsx
import conjurePreviewControlLease from "conjurePreviewControlLease.tsx";
import ConjureChatStore from "../chat/ConjureChatStore.tsx";

const require = globalThis.__r;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/preview/conjureAgentNeedsPreview.tsx");

export function conjureAgentNeedsPreview(projectId) {
  let isThinkingResult = ConjureChatStore.isThinking(projectId);
  if (!isThinkingResult) {
    isThinkingResult = conjurePreviewControlLease.isConjureControlActive(projectId);
  }
  return isThinkingResult;
}
export function useConjureAgentNeedsPreview(projectId1) {
  _require = projectId1;
  items = [ConjureChatStore];
  const items1 = [projectId1];
  let stateFromStores = require("initialize").useStateFromStores(
    items,
    () => ConjureChatStore.isThinking(closure_0),
    items1,
  );
  const obj = require("initialize");
  if (!stateFromStores) {
    stateFromStores = obj2.useConjureControlActive(projectId1);
  }
  return stateFromStores;
}
