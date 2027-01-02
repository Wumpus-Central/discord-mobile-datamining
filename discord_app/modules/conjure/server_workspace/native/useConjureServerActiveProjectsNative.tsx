// discord_app/modules/conjure/server_workspace/native/useConjureServerActiveProjectsNative.tsx
import useConjureServerActiveProjectsCoreDefault from "../useConjureServerActiveProjectsCore.tsx";
import ConjureProjectStore from "../../projects/ConjureProjectStore.tsx";

const require = globalThis.__r;

const require = fn;
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/conjure/server_workspace/native/useConjureServerActiveProjectsNative.tsx",
);

export default function useConjureServerActiveProjectsNative(arg0, arg1) {
  _require = arg0;
  importDefault = arg1;
  items = [ConjureProjectStore];
  const items1 = [arg1, arg0];
  const stateFromStores = require("initialize").useStateFromStores(
    items,
    () => {
      let selectedProjectId = null;
      if (closure_1) {
        selectedProjectId = ConjureProjectStore.getSelectedProjectId(closure_0);
      }
      return selectedProjectId;
    },
    items1,
  );
  const obj = require("initialize");
  return {
    projects: useConjureServerActiveProjectsCoreDefault(arg0, arg1, stateFromStores),
    openProjectId: stateFromStores,
  };
}
