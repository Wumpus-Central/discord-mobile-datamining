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
  return require("initialize").useStateFromStores(
    items,
    () => {
      const findOpenTurnResult = conjureChatTurns.findOpenTurn(ConjureChatStore.getMessages(closure_0));
      let tmp5 = null;
      if (null != findOpenTurnResult) {
        let currentStepLineResult = ConjureTimelineTree.currentStepLine(findOpenTurnResult.steps);
        if (currentStepLineResult == null) {
          const obj3 = {
            activity: ConjureChatStore.getThinkingActivity(closure_0),
            compacting: ConjureChatStore.isCompacting(closure_0),
            saving: ConjureChatStore.isSaving(closure_0),
          };
          currentStepLineResult = ConjureStatusLabels.thinkingLine(obj3);
          const tmpResult2 = ConjureStatusLabels;
        }
        tmp5 = currentStepLineResult;
        const tmpResult = ConjureTimelineTree;
      }
      return tmp5;
    },
    items1,
  );
}
