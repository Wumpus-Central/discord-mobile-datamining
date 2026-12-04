// discord_app/modules/conjure/remix/useConjureRemixPermissions.tsx
import conjureBotPermissions from "../publish/conjureBotPermissions.tsx";
import conjureRemixApprovablePermissions from "conjureRemixApprovablePermissions.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import ApplicationStore from "../../applications/ApplicationStore.tsx";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";

const require = globalThis.__r;
const conjureRemixApprovablePermissionsDefault = conjureRemixApprovablePermissions;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/remix/useConjureRemixPermissions.tsx");

export default function useConjureRemixPermissions(arg0) {
  _require = arg0;
  items = [ConjureProjectStore];
  const items1 = [arg0];
  const stateFromStores = require("initialize").useStateFromStores(
    items,
    () => conjureRemixApprovablePermissions.conjureRemixPublicApplicationId(closure_0),
    items1,
  );
  let tmp2 = stateFromStores2(noop.useState(null), 2);
  first = tmp2[0];
  closure_3 = tmp2[1];
  const items2 = [stateFromStores];
  const effect = noop.useEffect(() => {
    closure_1 = async function _fetch(arg0) {
      closure_2 = tmp3;
      closure_129_0 = closure_0;
      let v0 = 1;
      items = [closure_0];
      await closure_2_1(closure_2_2[7]).fetchApplications(items, false);
      if (1 === tmp7) {
        v0 = 0;
        if (closure_130_0) {
          v0(closure_129_0);
        }
        c5 = 3;
      } else if (arg0 === 1) {
        c5 = 3;
        throw value;
      } else if (arg0 !== 2) {
        v0 = 0;
      }
      v0 = 0;
      return value;
    };
    if (null != closure_1) {
      c0 = true;
      (function fetch(arg0) {
        const self = this;
        const apply = closure_1.apply;
        if (typeof apply === "unknown") {
          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
        } else {
          applyArgumentsResult = apply(self, arguments);
        }
        return applyArgumentsResult;
      })(tmp);
      return () => {
        c0 = false;
      };
    }
  }, items2);
  let obj = require("initialize");
  const items3 = [stateFromStores3];
  const items4 = [stateFromStores, first];
  let stateFromStores1 = require("initialize").useStateFromStores(
    items3,
    () => {
      let tmp2 = null != stateFromStores;
      if (tmp2) {
        tmp2 = stateFromStores !== first;
      }
      if (tmp2) {
        tmp2 = !ApplicationStore.isHydrated(stateFromStores);
      }
      if (tmp2) {
        tmp2 = !ApplicationStore.didFetchingApplicationFail(stateFromStores);
      }
      return tmp2;
    },
    items4,
  );
  const obj2 = require("initialize");
  const items5 = [ConjureProjectStore];
  const items6 = [arg0, stateFromStores];
  stateFromStores2 = require("initialize").useStateFromStores(
    items5,
    () => {
      let tmp = null == stateFromStores;
      if (tmp) {
        tmp = null != ConjureProjectStore.getProject(closure_0);
      }
      if (tmp) {
        tmp = null == ConjureProjectStore.getIntegrationStatus(closure_0);
      }
      return tmp;
    },
    items6,
  );
  const tmp7 = stateFromStores2(noop.useState(null), 2);
  noop = tmp7[1];
  const items7 = [arg0, stateFromStores2];
  const effect1 = noop.useEffect(() => {
    closure_1 = async function _read() {
      closure_0 = tmp3;
      await closure_2_0(closure_2_2[8]).getProject(closure_0);
      if (1 === tmp7) {
        c2 = 0;
        if (closure_128_0) {
          closure_1_5(closure_0);
        }
        c3 = 3;
      } else if (arg0 === 1) {
        c3 = 3;
        throw value;
      } else if (arg0 !== 2) {
        c2 = 0;
      }
      return value;
    };
    if (stateFromStores2) {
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
  }, items7);
  const obj3 = require("initialize");
  const items8 = [ConjureProjectStore, stateFromStores3];
  const items9 = [arg0];
  stateFromStores3 = require("initialize").useStateFromStores(
    items8,
    () => conjureRemixApprovablePermissionsDefault(closure_0),
    items9,
  );
  const obj5 = { permissions: null, loading: null };
  const items10 = [stateFromStores3];
  obj5.permissions = noop.useMemo(() => {
    if (null == stateFromStores3) {
      items = [];
    } else {
      items = conjureBotPermissions.conjureBotPermissionNames(tmp);
    }
    return items;
  }, items10);
  if (!stateFromStores1) {
    if (stateFromStores2) {
      stateFromStores2 = tmp7[0] !== arg0;
    }
    stateFromStores1 = stateFromStores2;
  }
  obj5.loading = stateFromStores1;
  return obj5;
}
