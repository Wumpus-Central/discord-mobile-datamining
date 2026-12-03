// discord_app/modules/conjure/publish_eval/ConjurePublishEvalTypes.tsx
import size from "../../../../_runtime/metro/00002__.js";

let c0 = 120000;
let c1 = 604800000;
const result = size.fileFinishedImporting("modules/conjure/publish_eval/ConjurePublishEvalTypes.tsx");

export const CONJURE_PUBLISH_EVAL_GUILD_IDS = ["1564353503839784973", "1570573740985548912"];
export const CONJURE_PUBLISH_EVAL_FEEDBACK_MAX_LENGTH = 2000;
export const CONJURE_PUBLISH_EVAL_COOLDOWN_MS = 259200000;
export const CONJURE_PUBLISH_EVAL_SOAK_MS = 120000;
export const CONJURE_PUBLISH_EVAL_SETTLE_MS = 1500;
export const CONJURE_PUBLISH_EVAL_EXPIRY_MS = 604800000;
export const CONJURE_PUBLISH_EVAL_DIMENSIONS = ["quality", "metExpectations", "speed"];
export function conjurePublishEvalShowAfter(showAfter) {
  showAfter = showAfter.showAfter;
  if (showAfter == null) {
    showAfter = showAfter.createdAt + c0;
  }
  return showAfter;
}
export function conjurePublishEvalShowAt(stateFromStores, arg1) {
  let showAfter = stateFromStores.showAfter;
  if (showAfter == null) {
    showAfter = stateFromStores.createdAt + c0;
  }
  return Math.max(showAfter, arg1 + 1500);
}
export function isConjurePublishEvalExpired(pending, conjureTipClock) {
  return conjureTipClock - pending.createdAt >= c1;
}
