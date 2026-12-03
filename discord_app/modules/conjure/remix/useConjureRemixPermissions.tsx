// discord_app/modules/conjure/remix/useConjureRemixPermissions.tsx
import conjureBotPermissions from "../publish/conjureBotPermissions.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";

const require = globalThis.__r;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/remix/useConjureRemixPermissions.tsx");

export default function useConjureRemixPermissions(arg0) {
  _require = arg0;
  items = [ConjureProjectStore];
  const items1 = [arg0];
  stateFromStores = require("initialize").useStateFromStores(
    items,
    () =>
      null != ConjureProjectStore.getProject(closure_0) && null == ConjureProjectStore.getIntegrationStatus(closure_0),
    items1,
  );
  const tmp2 = stateFromStores1(noop.useState(null), 2);
  closure_2 = tmp2[1];
  const items2 = [arg0, stateFromStores];
  const effect = noop.useEffect(() => {
    closure_1 = async function _read() {
      closure_0 = tmp3;
      let v0 = 1;
      await closure_2_0(closure_2_1[5]).getProject(closure_0);
      if (1 === tmp7) {
        v0 = 0;
        if (closure_128_0) {
          v0(closure_0);
        }
        c3 = 3;
      } else if (arg0 === 1) {
        c3 = 3;
        throw value;
      } else if (arg0 !== 2) {
        v0 = 0;
      }
      v0 = 0;
      return value;
    };
    if (closure_1) {
      c0 = true;
      (function read() {
        const self = this;
        const apply = closure_1.apply;
        if (typeof apply === "unknown") {
          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
        } else {
          applyArgumentsResult = apply(self, arguments);
        }
        return applyArgumentsResult;
      })();
      return () => {
        c0 = false;
      };
    }
  }, items2);
  let obj = require("initialize");
  const items3 = [ConjureProjectStore];
  const items4 = [arg0];
  stateFromStores1 = require("initialize").useStateFromStores(
    items3,
    () => {
      const integrationStatus = ConjureProjectStore.getIntegrationStatus(closure_0);
      let prop;
      if (integrationStatus != null) {
        prop = integrationStatus.approvable_bot_permissions;
      }
      return prop;
    },
    items4,
  );
  const obj3 = { permissions: null, loading: null };
  const items5 = [stateFromStores1];
  obj3.permissions = noop.useMemo(() => {
    if (null == stateFromStores1) {
      items = [];
    } else {
      items = conjureBotPermissions.conjureBotPermissionNames(tmp);
    }
    return items;
  }, items5);
  if (stateFromStores) {
    stateFromStores = tmp2[0] !== arg0;
  }
  obj3.loading = stateFromStores;
  return obj3;
}
