// === Module 20327: ConjureProjectRemovalManager ===

// Module 20327 (ConjureProjectRemovalManager)
import DispatcherDefault from "Dispatcher" /* 572 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7587 */;

function handleProjectUpdate(removed) {
  if (removed.removed) {
    const obj2 = { type: "CONJURE_PROJECT_DELETE_SUCCESS", projectId: tmp };
    DispatcherDefault.dispatch(obj2);
  }
}
const prototype = function ConjureProjectRemovalManager() {
  const applyArgumentsResult = HermesBuiltin.applyArguments(new.target, new.target);
  applyArgumentsResult.actions = { CONJURE_PROJECT_UPDATE: handleProjectUpdate };
  return applyArgumentsResult;
}.prototype;
class prototype extends tmp2 {
}
const prototype1 = new prototype();
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/projects/ConjureProjectRemovalManager.tsx");

export default prototype1;