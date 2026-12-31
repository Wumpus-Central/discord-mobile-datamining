// === Module 16361: useConjureBotProfileFooter ===

// Module 16361 (useConjureBotProfileFooter)
import ConjureMobileExperiment from "ConjureMobileExperiment" /* 9925 */;
import useCanShowConjureContextualEntryPointDefault from "useCanShowConjureContextualEntryPoint" /* 11356 */;
import useConjureAppCreatorDefault from "useConjureAppCreator" /* 14486 */;
import size from "module_2" /* 2 */;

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
};