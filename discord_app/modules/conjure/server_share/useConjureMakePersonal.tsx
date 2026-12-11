// discord_app/modules/conjure/server_share/useConjureMakePersonal.tsx
import ConjureActionCreators from "../projects/ConjureActionCreators.tsx";
import conjureChangeRows from "conjureChangeRows.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";
import ConjurePublishStatusStore from "../publish/ConjurePublishStatusStore.tsx";

const require = globalThis.__r;

require = fn;
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/server_share/useConjureMakePersonal.tsx");

export default function useConjureMakePersonal(id) {
  _require = id;
  const tmp = stateFromStores(noop.useState(false), 2);
  closure_1 = tmp[1];
  const tmp2 = stateFromStores(noop.useState(null), 2);
  dependencyMap = tmp2[1];
  items = [id.id];
  const effect = noop.useEffect(() => ConjureActionCreators.refreshConjureInstallState(user.id), items);
  const conjureRemoveTarget = require("conjureRemoveApp").useConjureRemoveTarget(id.id);
  let obj2 = require("conjureRemoveApp");
  let tmp4 = _require;
  const items1 = [target, hasPreviewBuild];
  const items2 = [, ,];
  ({ id: arr3[0], preview_supported_surfaces: arr3[1], supported_surfaces: arr3[2] } = id);
  stateFromStores = require("initialize").useStateFromStores(
    items1,
    () => {
      const publishStatus = ConjurePublishStatusStore.getPublishStatus(user.id);
      let publishState;
      if (publishStatus != null) {
        publishState = publishStatus.publishState;
      }
      let tmp4 = "nothing_built" !== publishState;
      if (tmp4) {
        tmp4 = "live_auto_synced" !== publishState;
      }
      if (tmp4) {
        let tmp5 = null != publishState;
        if (!tmp5) {
          const integrationStatus = ConjureProjectStore.getIntegrationStatus(user.id);
          let preview_ready;
          if (integrationStatus != null) {
            preview_ready = integrationStatus.preview_ready;
          }
          let tmp9 = true === preview_ready;
          if (!tmp9) {
            const prop = user.preview_supported_surfaces;
            let num;
            if (prop != null) {
              num = prop.length;
            }
            if (num == null) {
              num = 0;
            }
            tmp9 = num > 0;
          }
          if (!tmp9) {
            const supported_surfaces = user.supported_surfaces;
            let num3;
            if (supported_surfaces != null) {
              num3 = supported_surfaces.length;
            }
            if (num3 == null) {
              num3 = 0;
            }
            tmp9 = num3 > 0;
          }
          tmp5 = tmp9;
        }
        tmp4 = tmp5;
      }
      return tmp4;
    },
    items2,
  );
  const obj3 = require("initialize");
  [tmp9, noop] = stateFromStores(noop.useState(null), 2);
  target = conjureRemoveTarget;
  if (null != tmp9) {
    target = tmp9.target;
  }
  hasPreviewBuild = stateFromStores;
  if (null != tmp9) {
    hasPreviewBuild = tmp9.hasPreviewBuild;
  }
  let appName;
  if (target != null) {
    appName = target.appName;
  }
  if (appName == null) {
    appName = id.name;
  }
  const items3 = [id, target, hasPreviewBuild];
  const memo = noop.useMemo(
    () => conjureChangeRows.conjureMakePersonalRows(closure_0, target, hasPreviewBuild),
    items3,
  );
  const items4 = [appName, stateFromStores, conjureRemoveTarget, id];
  let obj4 = { appName, rows: memo, destructive: null, keptChannels: null, pending: null, error: null, submit: null };
  let tmp13 = null != target;
  const callback = noop.useCallback(
    conjureRemoveTarget(function* () {
      if (c4 === 2) {
        c4 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp6 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          c4 = 2;
          if (0 === c3) {
            if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              user = tmp7;
              closure_128_0 = undefined;
              tmp3(true);
              dependencyMap(null);
              const obj5 = { target: conjureRemoveTarget, hasPreviewBuild: stateFromStores };
              noop(obj5);
              const result = user(10828).startConjureMoveSettling(user.id);
              dependencyMap = 1;
              const obj8 = user(10828);
              c3 = 2;
              c4 = 1;
              const obj6 = { value: user(7813).makeConjureProjectPersonal(user.id), done: false };
              return obj6;
            }
          } else if (1 === tmp7) {
            dependencyMap = 0;
            const result1 = user(10828).cancelConjureMoveSettling(closure_129_0.id);
            const intl2 = user(1113).intl;
            closure_129_2(intl2.string(tmp3(4381)["d+wTRF"]));
            closure_129_5(null);
            closure_129_1(false);
            c4 = 3;
            return { value: null, done: true };
          } else if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            dependencyMap = 0;
            c4 = 3;
            const obj7 = { value, done: true };
            return obj7;
          } else {
            dependencyMap = 0;
            closure_129_1(false);
            tmp3(10824)(closure_129_0, "removed");
            integrationStatus = integrationStatus.getIntegrationStatus(closure_129_0.id);
            let prop;
            if (integrationStatus != null) {
              prop = integrationStatus.owner_authorization_revoked;
            }
            closure_128_0 = true === prop;
            const intl = user(1113).intl;
            let obj = tmp3(4381);
            if (closure_128_0) {
              let TWYUzf = obj.tOu7uv;
            } else {
              TWYUzf = obj.TWYUzf;
            }
            obj = { app: closure_129_8 };
            intl.formatToPlainString(TWYUzf, obj);
            c4 = 3;
          }
        } catch (tmp35) {
          if (tmp4 === dependencyMap) {
            c4 = tmp2;
            throw tmp35;
          } else {
            c3 = tmp;
          }
        }
      }
    }),
    items4,
  );
  if (!tmp13) {
    tmp13 = hasPreviewBuild;
  }
  obj4.destructive = tmp13;
  let result = null;
  if (null != target) {
    result = tmp4(12527).conjureRemoveAppKeptChannels(target);
    const tmp4Result = tmp4(12527);
  }
  obj4.keptChannels = result;
  obj4.pending = tmp[0];
  obj4.error = tmp2[0];
  obj4.submit = callback;
  return obj4;
}
