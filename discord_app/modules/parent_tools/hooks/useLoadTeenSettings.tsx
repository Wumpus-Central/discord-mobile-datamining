// === Module 16982: useLoadTeenSettings ===

// Module 16982 (useLoadTeenSettings)
import FamilyCenterActionCreatorsDefault from "FamilyCenterActionCreators" /* 8348 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

const require = fn;
const size = fn(2);
let result = size.fileFinishedImporting("modules/parent_tools/hooks/useLoadTeenSettings.tsx");

export default function useLoadTeenSettings(id2, arg1) {
  _require = id2;
  const hasLoadedSettingsForTeen = require("useSelectedTeenUser").useHasLoadedSettingsForTeen(id2);
  dependencyMap = noop.useEffectEvent(arg1);
  items = [id2, hasLoadedSettingsForTeen];
  const effect = noop.useEffect(() => {
    if (null != closure_0) {
      if (!hasLoadedSettingsForTeen) {
        const result = FamilyCenterActionCreatorsDefault.onTeenSettingsLoadFailure(closure_0, closure_2);
        const teenSettingsAndConsents = FamilyCenterActionCreatorsDefault.fetchTeenSettingsAndConsents(closure_0);
        return result;
      }
    }
  }, items);
  return hasLoadedSettingsForTeen;
};