// discord_app/modules/nuf/native/SteamContactSyncSettings.tsx
import LoggerDefault from "../../debug/Logger.tsx";
import ConnectedAccountsActionCreatorsDefault from "../../../actions/ConnectedAccountsActionCreators.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import AuthenticationStore from "../../../stores/AuthenticationStore.tsx";
import ConnectedAccountsStore from "../../../stores/ConnectedAccountsStore.tsx";

const require = fn;
let closure_9 = async function _saveSteamContactSyncSettings(arg0) {
  if (c10 === 2) {
    c10 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp6 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj3 = { value, done: true };
      return obj3;
    } else {
      return { value: "JSON", done: "+95" };
    }
  } else {
    try {
      c10 = 2;
      if (0 === c9) {
        if (arg0 === 1) {
          c10 = 3;
          throw value;
        } else if (arg0 === 2) {
          c10 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else {
          closure_6 = tmp3;
          let accounts = tmp7;
          closure_133_0 = _require;
          closure_133_1 = closure_1;
          closure_133_2 = closure_2;
          let id2;
          closure_133_5 = undefined;
          let visibility;
          let friendSync;
          closure_133_8 = undefined;
          closure_133_9 = undefined;
          function getConnection() {
            accounts = accounts.getAccounts();
            return accounts.find((type) => type.type === constants.STEAM && !type.revoked);
          }
          closure_133_4 = getConnection;
          id2 = id.getId();
          if (_require()) {
            closure_133_5 = getConnection();
            if (null == closure_133_5) {
              c9 = 1;
              c10 = 1;
              const obj5 = { value: ConnectedAccountsActionCreatorsDefault.fetch(), done: false };
              return obj5;
            }
          } else {
            c10 = 3;
            return { value: null, done: true };
          }
        }
      } else if (1 === tmp7) {
        if (arg0 === 1) {
          c10 = 3;
          throw value;
        } else if (arg0 === 2) {
          c10 = 3;
          const obj6 = { value, done: true };
          return obj6;
        } else if (closure_133_0()) {
          closure_133_5 = closure_133_4();
        } else {
          c10 = 3;
          return { value: null, done: true };
        }
      } else if (2 === tmp7) {
        c8 = 0;
        closure_133_10 = closure_7;
        let status = closure_133_10.status;
        if (status == null) {
          status = null;
        }
        const obj7 = { status };
        closure_134_7.info("Connection settings PATCH failed", obj7);
        throw closure_133_10;
      } else if (arg0 === 1) {
        c10 = 3;
        throw value;
      } else if (arg0 === 2) {
        c8 = 0;
        c10 = 3;
        const obj8 = { value, done: true };
        return obj8;
      } else {
        closure_133_8 = value;
        let status1;
        if (closure_133_8 != null) {
          status1 = closure_133_8.status;
        }
        let status2 = status1;
        if (status1 == null) {
          status2 = null;
        }
        const obj = { status: status2 };
        closure_134_7.info("Connection settings PATCH completed", obj);
        c8 = 0;
        if (null != id2) {
          const result = closure_134_0(closure_134_2[6]).setSteamContactSyncSettingsApplied(id2, closure_133_2);
          closure_133_9 = closure_133_4();
          let tmp17 = id2 === closure_134_4.getId();
          if (tmp17) {
            id = undefined;
            if (closure_133_9 != null) {
              id = closure_133_9.id;
            }
            tmp17 = id === closure_133_5.id;
          }
          if (tmp17) {
            tmp17 = closure_133_9.visibility === visibility;
          }
          if (tmp17) {
            tmp17 = closure_133_9.friendSync === friendSync;
          }
          if (tmp17) {
            const obj10 = {
              type: "USER_CONNECTION_UPDATE",
              platformType: closure_134_6.STEAM,
              id: closure_133_5.id,
              visibility: 1,
              friendSync: true,
            };
            closure_134_1(closure_134_2[7]).dispatch(obj10);
            const obj2 = closure_134_1(closure_134_2[7]);
          }
          const obj13 = closure_134_0(closure_134_2[6]);
        }
        if (closure_133_1 != null) {
          closure_133_1();
        }
        let tmp35 = closure_133_0();
        if (!tmp35) {
          tmp35 = null;
        }
        c10 = 3;
        const obj11 = { value: tmp35, done: true };
        return obj11;
      }
      if (closure_133_0()) {
        if (null == closure_133_5) {
          const _Error = Error;
          const error = new Error("The Steam connection is missing");
          throw error;
        } else {
          visibility = closure_133_5.visibility;
          friendSync = closure_133_5.friendSync;
          c8 = 1;
          c9 = 3;
          c10 = 1;
          const obj12 = {
            value: closure_134_1(closure_134_2[5]).update(closure_134_6.STEAM, closure_133_5.id, {
              visibility: true,
              friend_sync: true,
            }),
            done: false,
          };
          return obj12;
        }
      } else {
        c10 = 3;
        return { value: null, done: true };
      }
    } catch (tmp61) {
      closure_7 = tmp61;
      if (tmp4 === c8) {
        c10 = tmp2;
        throw tmp61;
      } else {
        c9 = tmp;
      }
    }
  }
};
const PlatformTypes = fn(1071).PlatformTypes;
let closure_7 = new LoggerDefault("SteamContactSync");
let closure_8 = Promise.resolve();
const size = fn(2);
let result = size.fileFinishedImporting("modules/nuf/native/SteamContactSyncSettings.tsx");

export function queueSteamContactSyncSave(arg0) {
  closure_0 = arg0;
  closure_2 = async function _run() {
    await value;
    await closure_128_0();
    return value;
  };
  closure_4 = async function _settle() {
    await value;
    if (1 === tmp6) {
      c2 = 0;
      c0 = 3;
    } else if (arg0 === 1) {
      c0 = 3;
      throw value;
    } else if (arg0 !== 2) {
      c2 = 0;
    }
    return value;
  };
  closure_1 = closure_8;
  const tmp = (function run() {
    const self = this;
    const apply = closure_2.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  })();
  closure_3 = tmp;
  closure_8 = (function settle() {
    const self = this;
    const apply = closure_4.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  })();
  return tmp;
}
export function saveSteamContactSyncSettings(arg0, arg1, c0) {
  const self = this;
  const apply = closure_9.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
