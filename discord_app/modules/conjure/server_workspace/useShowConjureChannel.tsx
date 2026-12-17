// discord_app/modules/conjure/server_workspace/useShowConjureChannel.tsx
import ConjureUtils from "../shared/ConjureUtils.tsx";
import PermissionStore from "../../../stores/PermissionStore.tsx";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";

const require = globalThis.__r;

require = fn;
const useGuildActionRows = "useGuildActionRows";
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/server_workspace/useShowConjureChannel.tsx");

export default function useShowConjureChannel(id) {
  _require = id;
  items = [ConjureProjectStore];
  const items1 = [id.id];
  stateFromStores = require("initialize").useStateFromStores(
    items,
    () => {
      const railProjects = ConjureProjectStore.getRailProjects();
      return railProjects.some((item) => {
        let result = closure_0(stateFromStores[3]).conjureServerProjectGuildId(item) === id.id;
        if (result) {
          result = closure_0(stateFromStores[4]).isFullConjureProjectRecord(item);
          const tmpResult = closure_0(stateFromStores[4]);
        }
        return result;
      });
    },
    items1,
  );
  let obj = require("initialize");
  const items2 = [PermissionStore, require("ApexExperiment").ApexExperimentStore];
  const items3 = [id, stateFromStores];
  return require("initialize").useStateFromStores(
    items2,
    () => {
      const obj = ConjureUtils;
      if (stateFromStores) {
        let canAccessConjureResult = obj.canAccessConjure(closure_0, useGuildActionRows);
      } else {
        canAccessConjureResult = obj.canStartConjureProject(closure_0, useGuildActionRows);
      }
      return canAccessConjureResult;
    },
    items3,
  );
}
