// discord_app/modules/quests/native/usePlayableEngagement.tsx
import DispatcherDefault from "../../../Dispatcher.tsx";
import _mod1715 from "../../../../_runtime/metro/01715__.js";
import LegacyBaseButton from "../../../../_runtime/07189_LegacyBaseButton.js";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
let closure_4 = {
  code: "(function usePlayableEngagementTsx1(_event,manager){let[scheduleOnRN,onTouch]=this.__closure;manager.fail();scheduleOnRN(onTouch);})",
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/quests/native/usePlayableEngagement.tsx");

export default function usePlayableEngagement(frameId, arg1) {
  closure_1 = arg1;
  items = [frameId];
  const callback = noop.useCallback(() => {
    DispatcherDefault.dispatch({ type: "PLAYABLE_ENGAGED", frameId });
  }, items);
  let items1 = [arg1, callback];
  return noop.useMemo(() => {
    const Gesture = LegacyBaseButton.Gesture;
    const ManualResult = Gesture.Manual();
    items = [closure_4, _mod1715.scheduleOnRN, callback];
    c0 = undefined;
    c1 = undefined;
    [tmp, tmp2, tmp3] = items;
    function usePlayableEngagementTsx1(arg0, fail) {
      fail.fail();
      _undefined(c1);
    }
    const items1 = [tmp2, tmp3];
    usePlayableEngagementTsx1.__closure = items1;
    usePlayableEngagementTsx1.__workletHash = 17004400685734;
    usePlayableEngagementTsx1.__initData = tmp;
    return Gesture.Manual().enabled(closure_1).onTouchesDown(usePlayableEngagementTsx1);
  }, items1);
}
