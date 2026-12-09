// discord_app/modules/conjure/publish/ConjureTurnedOffBotPermissionsStore.tsx
import initializeDefault from "../../../../discord_common/js/packages/flux/index.tsx";
import DispatcherDefault from "../../../Dispatcher.tsx";
import BigFlagUtilsAll from "../../../../discord_common/js/shared/utils/BigFlagUtils.tsx";
import conjureBotPermissions from "conjureBotPermissions.tsx";
import _objectWithoutProperties from "../../../../_runtime/metro/00109__objectWithoutProperties.js";

require = fn;
function _toPropertyKey(obj) {
  let StringResult = obj;
  if (typeof obj === "object") {
    StringResult = obj;
    if (obj) {
      const _Symbol = Symbol;
      if (undefined !== obj[Symbol.toPrimitive]) {
        const call = tmp3.call;
        if (typeof call === "unknown") {
          let callResult = tmp3("string");
        } else {
          callResult = call(obj, "string");
        }
        StringResult = callResult;
        if (typeof callResult === "object") {
          const _TypeError = TypeError;
          const typeError = new TypeError("@@toPrimitive must return a primitive value.");
          throw typeError;
        }
      } else {
        const _String = String;
        StringResult = String(obj);
      }
    }
  }
  let text = StringResult;
  if (typeof StringResult !== "symbol") {
    text = `${tmp}`;
  }
  return text;
}
let obj = { turnedOffByProjectId: {} };
let closure_7 = obj;
const PersistedStore = initializeDefault.PersistedStore;
class ConjureTurnedOffBotPermissionsStore extends PersistedStore {}
const prototype = ConjureTurnedOffBotPermissionsStore.prototype;
prototype["initialize"] = function initialize(turnedOffByProjectId) {
  turnedOffByProjectId = undefined;
  if (turnedOffByProjectId != null) {
    turnedOffByProjectId = turnedOffByProjectId.turnedOffByProjectId;
  }
  if (null != turnedOffByProjectId) {
    obj = { turnedOffByProjectId: turnedOffByProjectId.turnedOffByProjectId };
    let tmp2 = obj;
  } else {
    tmp2 = obj;
  }
  closure_7 = tmp2;
};
prototype["getState"] = function getState() {
  return closure_7;
};
prototype["getTurnedOffBotPermissions"] = function getTurnedOffBotPermissions(arg0) {
  let tmp = closure_7.turnedOffByProjectId[arg0];
  if (tmp == null) {
    tmp = null;
  }
  return tmp;
};
ConjureTurnedOffBotPermissionsStore.displayName = "ConjureTurnedOffBotPermissionsStore";
ConjureTurnedOffBotPermissionsStore.persistKey = "ConjureTurnedOffBotPermissions";
const conjureTurnedOffBotPermissionsStore = new ConjureTurnedOffBotPermissionsStore(DispatcherDefault, {
  CONJURE_BOT_PERMISSIONS_UPDATE: function handleBotPermissionsUpdate(clear) {
    ({ projectId, allow, deny } = clear);
    if (clear.clear) {
      let tmp13 = closure_7.turnedOffByProjectId[projectId];
      if (tmp13 == null) {
        tmp13 = null;
      }
      let flag2 = false;
      if (tmp13 !== null) {
        const turnedOffByProjectId = closure_7.turnedOffByProjectId;
        items = [projectId];
        obj = { turnedOffByProjectId: _objectWithoutProperties(turnedOffByProjectId, items.map(_toPropertyKey)) };
        closure_7 = obj;
        flag2 = true;
      }
      return flag2;
    } else {
      const deserializer = BigFlagUtilsAll;
      let str = closure_7.turnedOffByProjectId[projectId];
      if (str == null) {
        str = "0";
      }
      const deserializeResult = deserializer.deserialize(str);
      const tmpResult = BigFlagUtilsAll;
      const deserializer2 = BigFlagUtilsAll;
      if (deny == null) {
        deny = "0";
      }
      const tmpResult3 = BigFlagUtilsAll;
      const deserializer3 = BigFlagUtilsAll;
      if (allow == null) {
        allow = "0";
      }
      const str2 = tmpResult.remove(
        BigFlagUtilsAll.add(deserializeResult, deserializer2.deserialize(deny)),
        deserializer3.deserialize(allow),
      );
      const addResult = BigFlagUtilsAll.add(deserializeResult, deserializer2.deserialize(deny));
      let str1 = null;
      if (!tmpResult4.equals(str2, BigFlagUtilsAll.EMPTY_FLAG)) {
        str1 = str2.toString();
      }
      let tmp9 = closure_7.turnedOffByProjectId[projectId];
      if (tmp9 == null) {
        tmp9 = null;
      }
      let flag = false;
      if (tmp9 !== str1) {
        const turnedOffByProjectId2 = closure_7.turnedOffByProjectId;
        const items1 = [projectId];
        const tmp23 = _objectWithoutProperties(turnedOffByProjectId2, items1.map(_toPropertyKey));
        if (null == str1) {
          const obj2 = { turnedOffByProjectId: tmp23 };
          closure_7 = obj2;
          flag = true;
        } else {
          const _Object = Object;
          const items2 = [];
          const items3 = [projectId, str1];
          items2[HermesBuiltin.arraySpread(Object.entries(tmp23), 0)] = items3;
          const obj3 = { turnedOffByProjectId: null };
          const _Object2 = Object;
          obj3.turnedOffByProjectId = Object.fromEntries(items2.slice(-20));
          closure_7 = obj3;
          flag = true;
        }
      }
      return flag;
    }
  },
  CONJURE_PROJECT_INTEGRATION_STATUS_UPDATE: function handleIntegrationStatusUpdate(staleBotPermissions) {
    ({ projectId, integrationStatus } = staleBotPermissions);
    if (!staleBotPermissions.staleBotPermissions) {
      if (null != integrationStatus.pending_bot_permissions) {
        if (null == closure_7.turnedOffByProjectId[projectId]) {
          return false;
        } else {
          const result = conjureBotPermissions.conjurePendingBotPermissions(integrationStatus);
          let result1 = null;
          if (null != result) {
            result1 = conjureBotPermissions.conjureBotPermissionsWithin(result, tmp8);
            const tmp9Result = conjureBotPermissions;
          }
          let tmp4 = closure_7.turnedOffByProjectId[projectId];
          if (tmp4 == null) {
            tmp4 = null;
          }
          let flag = false;
          if (tmp4 !== result1) {
            const turnedOffByProjectId = closure_7.turnedOffByProjectId;
            items = [projectId];
            const tmp16 = _objectWithoutProperties(turnedOffByProjectId, items.map(_toPropertyKey));
            if (null == result1) {
              obj = { turnedOffByProjectId: tmp16 };
              closure_7 = obj;
              flag = true;
            } else {
              const _Object = Object;
              const items1 = [];
              const items2 = [projectId, result1];
              items1[HermesBuiltin.arraySpread(Object.entries(tmp16), 0)] = items2;
              const obj2 = { turnedOffByProjectId: null };
              const _Object2 = Object;
              obj2.turnedOffByProjectId = Object.fromEntries(items1.slice(-20));
              closure_7 = obj2;
              flag = true;
            }
          }
          return flag;
        }
      }
    }
    return false;
  },
  LOGOUT: function handleLogout() {
    let flag = 0 !== Object.keys(closure_7.turnedOffByProjectId).length;
    if (flag) {
      closure_7 = obj;
      flag = true;
    }
    return flag;
  },
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/publish/ConjureTurnedOffBotPermissionsStore.tsx");

export default conjureTurnedOffBotPermissionsStore;
export function recordConjureBotPermissionsChange(projectId, allow) {
  DispatcherDefault.dispatch({
    type: "CONJURE_BOT_PERMISSIONS_UPDATE",
    projectId,
    allow: allow.allow,
    deny: allow.deny,
  });
}
export function clearConjureTurnedOffBotPermissions(projectId) {
  DispatcherDefault.dispatch({ type: "CONJURE_BOT_PERMISSIONS_UPDATE", projectId, clear: true });
}
