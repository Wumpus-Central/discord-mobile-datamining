// discord_app/modules/conjure/bot_profile/useConjureBotProfileFooter.tsx
import ConjureMobileExperiment from "../experiments/ConjureMobileExperiment.tsx";
import useConjureAppCreatorDefault from "../app_hover_card/useConjureAppCreator.tsx";
import useCanShowConjureContextualEntryPointDefault from "../contextual_entry_points/useCanShowConjureContextualEntryPoint.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const ConjureBotProfileFooter = "ConjureBotProfileFooter";
const result = size.fileFinishedImporting("modules/conjure/bot_profile/useConjureBotProfileFooter.tsx");

export default function useConjureBotProfileFooter(conjureProjectId, arg1) {
  let isConjureMobileEnabled = useCanShowConjureContextualEntryPointDefault(arg1, ConjureBotProfileFooter);
  if (isConjureMobileEnabled) {
    isConjureMobileEnabled = obj.useIsConjureMobileEnabled(isConjureMobileEnabled, ConjureBotProfileFooter);
  }
  let tmp5 = null;
  obj = ConjureMobileExperiment;
  if (isConjureMobileEnabled) {
    tmp5 = conjureProjectId;
  }
  const tmpResultResult = useConjureAppCreatorDefault(tmp5, arg1, isConjureMobileEnabled);
  let tmp7 = null;
  if (isConjureMobileEnabled) {
    if (null != tmpResultResult.creator) {
      tmp7 = tmpResultResult;
    } else {
      tmp7 = null;
    }
  }
  return tmp7;
}
