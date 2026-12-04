// === Module 20484: PollsInteractionManager ===

// Module 20484 (PollsInteractionManager)
import PollsInteractionStore from "PollsInteractionStore" /* 11649 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7589 */;
import size from "module_2" /* 2 */;

const clearAllPollState = PollsInteractionStore.clearAllPollState;
const prototype = function PollsInteractionManager() {
  const applyArgumentsResult = HermesBuiltin.applyArguments(new.target, new.target);
  applyArgumentsResult.actions = {
    LOGOUT() {
      return clearAllPollState();
    }
  };
  return applyArgumentsResult;
}.prototype;
class prototype extends tmp2 {
}
const prototype1 = new prototype();
const result = size.fileFinishedImporting("modules/polls/PollsInteractionManager.tsx");

export default prototype1;