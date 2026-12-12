// === Module 19505: useConjureActivityLine ===

// Module 19505 (useConjureActivityLine)
import conjureChatTurns from "conjureChatTurns" /* 7808 */;
import ConjureTimelineTree from "ConjureTimelineTree" /* 19269 */;
import ConjureStatusLabels from "ConjureStatusLabels" /* 19288 */;
import ConjureChatStore from "ConjureChatStore" /* 7807 */;

const require = globalThis.__r;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/home/useConjureActivityLine.tsx");

export default function useConjureActivityLine(arg0) {
  _require = arg0;
  items = [ConjureChatStore];
  const items1 = [arg0];
  return require("initialize").useStateFromStores(items, () => {
    const findOpenTurnResult = conjureChatTurns.findOpenTurn(ConjureChatStore.getMessages(closure_0));
    let tmp5 = null;
    if (null != findOpenTurnResult) {
      let currentStepLineResult = ConjureTimelineTree.currentStepLine(findOpenTurnResult.steps);
      if (currentStepLineResult == null) {
        const obj3 = { activity: ConjureChatStore.getThinkingActivity(closure_0), compacting: ConjureChatStore.isCompacting(closure_0), saving: ConjureChatStore.isSaving(closure_0) };
        currentStepLineResult = ConjureStatusLabels.thinkingLine(obj3);
        const tmpResult2 = ConjureStatusLabels;
      }
      tmp5 = currentStepLineResult;
      const tmpResult = ConjureTimelineTree;
    }
    return tmp5;
  }, items1);
};