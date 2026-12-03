// discord_app/modules/conjure/publish_eval/ConjurePublishEvalStore.tsx
import initializeDefault from "../../../../discord_common/js/packages/flux/index.tsx";
import DispatcherDefault from "../../../Dispatcher.tsx";
import ConjurePublishEvalTypes from "ConjurePublishEvalTypes.tsx";

require = fn;
function handleAnswered(publishTurnId) {
  const pending = closure_3.pending;
  let flag = null != pending;
  if (flag) {
    flag = pending.projectId === tmp;
  }
  if (flag) {
    flag = pending.publishTurnId === publishTurnId.publishTurnId;
  }
  if (flag) {
    closure_3 = { pending: null };
    flag = true;
  }
  return flag;
}
function handleProjectGone(projectId) {
  const pending = closure_3.pending;
  projectId = undefined;
  if (pending != null) {
    projectId = pending.projectId;
  }
  let flag = projectId === projectId.projectId;
  if (flag) {
    closure_3 = { pending: null };
    flag = true;
  }
  return flag;
}
let obj = { pending: null };
let closure_3 = obj;
const PersistedStore = initializeDefault.PersistedStore;
class ConjurePublishEvalStore extends PersistedStore {}
const prototype = ConjurePublishEvalStore.prototype;
prototype["initialize"] = function initialize(pending) {
  pending = undefined;
  if (pending != null) {
    pending = pending.pending;
  }
  if (pending == null) {
    pending = null;
  }
  if (null != pending) {
    obj = ConjurePublishEvalTypes;
    const _Date = Date;
    if (!obj.isConjurePublishEvalExpired(pending, Date.now())) {
      let obj2 = { pending };
    }
    closure_3 = obj2;
  }
  obj2 = obj;
};
prototype["getState"] = function getState() {
  return closure_3;
};
prototype["getPending"] = function getPending() {
  return closure_3.pending;
};
ConjurePublishEvalStore.displayName = "ConjurePublishEvalStore";
ConjurePublishEvalStore.persistKey = "ConjurePublishEval";
const conjurePublishEvalStore = new ConjurePublishEvalStore(DispatcherDefault, {
  CONJURE_PUBLISH_EVAL_PENDING: function handlePending(pending) {
    closure_3 = { pending: pending.pending };
    return true;
  },
  CONJURE_PUBLISH_EVAL_SUBMITTED: handleAnswered,
  CONJURE_PUBLISH_EVAL_DISMISSED: handleAnswered,
  CONJURE_PROJECT_DELETE_SUCCESS: handleProjectGone,
  CONJURE_PUBLISH_EVAL_PROJECT_GONE: handleProjectGone,
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/publish_eval/ConjurePublishEvalStore.tsx");

export default conjurePublishEvalStore;
