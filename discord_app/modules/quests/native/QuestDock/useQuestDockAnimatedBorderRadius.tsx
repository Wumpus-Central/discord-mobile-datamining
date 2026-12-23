// discord_app/modules/quests/native/QuestDock/useQuestDockAnimatedBorderRadius.tsx
import _mod1662 from "../../../../../_runtime/metro/01662__.js";
import QuestDockExternalCoordinationContext from "QuestDockExternalCoordinationContext.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const CLAMP = fn(1662).Extrapolation.CLAMP;
let closure_4 = {
  code: "(function useQuestDockAnimatedBorderRadiusTsx1(){let[interpolate,questDockOffset,minBorder,maxBorder,EXTRAPOLATION_CLAMP]=this.__closure;return interpolate(questDockOffset.get(),[0,50],[minBorder,maxBorder],EXTRAPOLATION_CLAMP);})",
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/quests/native/QuestDock/useQuestDockAnimatedBorderRadius.tsx");

export default function useQuestDockAnimatedBorderRadius(arg0) {
  let num = arg1;
  if (arg1 === undefined) {
    num = 0;
  }
  items = [
    closure_4,
    _mod1662.interpolate,
    noop.useContext(QuestDockExternalCoordinationContext.QuestDockExternalCoordinationContext).questDockOffset,
    num,
    arg0,
    CLAMP,
  ];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  [tmp, tmp2, tmp3, tmp4, tmp5, tmp6] = items;
  function useQuestDockAnimatedBorderRadiusTsx1() {
    items = [c2, c3];
    return _undefined(_undefined2.get(), [0, 50], items, c4);
  }
  const items1 = [tmp2, tmp3, tmp4, tmp5, tmp6];
  useQuestDockAnimatedBorderRadiusTsx1.__closure = items1;
  useQuestDockAnimatedBorderRadiusTsx1.__workletHash = 7393673894228;
  useQuestDockAnimatedBorderRadiusTsx1.__initData = tmp;
  return _mod1662.useDerivedValue(useQuestDockAnimatedBorderRadiusTsx1);
}
