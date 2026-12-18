// discord_app/modules/conjure/home/useConjureActivityLine.tsx
import conjureChatTurns from "../chat/conjureChatTurns.tsx";
import ConjureTimelineTree from "../agent_activity/ConjureTimelineTree.tsx";
import ConjureStatusLabels from "../agent_activity/ConjureStatusLabels.tsx";
import ConjureChatStore from "../chat/ConjureChatStore.tsx";

const require = globalThis.__r;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/home/useConjureActivityLine.tsx");

export default function useConjureActivityLine(arg0) {
  _require = arg0;
  items = [ConjureChatStore];
  const items1 = [arg0];
  const stateFromStores = require("initialize").useStateFromStores(
    items,
    () => ConjureChatStore.getModelRetry(closure_0),
    items1,
  );
  const tmp2 = stateFromStores(19515)(stateFromStores);
  dependencyMap = tmp2;
  const obj = require("initialize");
  const items2 = [ConjureChatStore];
  const items3 = [arg0, stateFromStores, tmp2];
  return require("initialize").useStateFromStores(
    items2,
    () => {
      const findOpenTurnResult = conjureChatTurns.findOpenTurn(ConjureChatStore.getMessages(closure_0));
      let tmp5 = null;
      if (null != findOpenTurnResult) {
        let currentStepLineResult = ConjureTimelineTree.currentStepLine(findOpenTurnResult.steps);
        if (currentStepLineResult == null) {
          const obj3 = {
            activity: ConjureChatStore.getThinkingActivity(closure_0),
            compacting: ConjureChatStore.isCompacting(closure_0),
            retry: stateFromStores,
            saving: ConjureChatStore.isSaving(closure_0),
          };
          currentStepLineResult = ConjureStatusLabels.thinkingLine(obj3, closure_2);
          const tmpResult2 = ConjureStatusLabels;
        }
        tmp5 = currentStepLineResult;
        const tmpResult = ConjureTimelineTree;
      }
      return tmp5;
    },
    items3,
  );
}
