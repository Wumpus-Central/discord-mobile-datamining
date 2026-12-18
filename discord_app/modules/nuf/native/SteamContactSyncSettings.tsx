// discord_app/modules/nuf/native/SteamContactSyncSettings.tsx
import ConnectedAccountsActionCreatorsDefault from "../../../actions/ConnectedAccountsActionCreators.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import AuthenticationStore from "../../../stores/AuthenticationStore.tsx";
import ConnectedAccountsStore from "../../../stores/ConnectedAccountsStore.tsx";

const require = fn;
let closure_8 = async function _saveSteamContactSyncSettings(arg0) {
  if (c6 === 2) {
    c6 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp4 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj2 = { value, done: true };
      return obj2;
    } else {
      return { value: "JSON", done: null };
    }
  } else {
    try {
      c6 = 2;
      if (0 === c5) {
        if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_4 = tmp5;
          closure_3 = tmp2;
          closure_131_0 = _require;
          closure_131_1 = closure_1;
          closure_131_2 = closure_2;
          let id2;
          closure_131_5 = undefined;
          let visibility;
          let friendSync;
          closure_131_8 = undefined;
          function getConnection() {
            accounts = accounts.getAccounts();
            return accounts.find((type) => type.type === constants.STEAM && !type.revoked);
          }
          closure_131_4 = getConnection;
          id2 = id.getId();
          if (_require()) {
            closure_131_5 = getConnection();
            if (null == closure_131_5) {
              c5 = 1;
              c6 = 1;
              const obj4 = { value: ConnectedAccountsActionCreatorsDefault.fetch(), done: false };
              return obj4;
            }
          } else {
            c6 = 3;
            return { value: null, done: true };
          }
        }
      } else if (1 === tmp5) {
        if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 3;
          const obj5 = { value, done: true };
          return obj5;
        } else if (closure_131_0()) {
          closure_131_5 = closure_131_4();
        } else {
          c6 = 3;
          return { value: null, done: true };
        }
      } else if (arg0 === 1) {
        c6 = 3;
        throw value;
      } else if (arg0 === 2) {
        c6 = 3;
        const obj6 = { value, done: true };
        return obj6;
      } else {
        if (null != id2) {
          const result = closure_132_0(closure_132_2[5]).setSteamContactSyncSettingsApplied(id2, closure_131_2);
          closure_131_8 = closure_131_4();
          let tmp10 = id2 === closure_132_4.getId();
          if (tmp10) {
            id = undefined;
            if (closure_131_8 != null) {
              id = closure_131_8.id;
            }
            tmp10 = id === closure_131_5.id;
          }
          if (tmp10) {
            tmp10 = closure_131_8.visibility === visibility;
          }
          if (tmp10) {
            tmp10 = closure_131_8.friendSync === friendSync;
          }
          if (tmp10) {
            const obj8 = {
              type: "USER_CONNECTION_UPDATE",
              platformType: closure_132_6.STEAM,
              id: closure_131_5.id,
              visibility: 1,
              friendSync: true,
            };
            closure_132_1(closure_132_2[6]).dispatch(obj8);
            const obj = closure_132_1(closure_132_2[6]);
          }
          const obj11 = closure_132_0(closure_132_2[5]);
        }
        if (closure_131_1 != null) {
          tmp25();
        }
        let tmp29 = closure_131_0();
        if (!tmp29) {
          tmp29 = null;
        }
        c6 = 3;
        const obj9 = { value: tmp29, done: true };
        return obj9;
      }
      if (closure_131_0()) {
        if (null == closure_131_5) {
          const _Error = Error;
          const error = new Error("The Steam connection is missing");
          throw error;
        } else {
          visibility = closure_131_5.visibility;
          friendSync = closure_131_5.friendSync;
          c5 = 2;
          c6 = 1;
          const obj10 = {
            value: closure_132_1(closure_132_2[4]).update(closure_132_6.STEAM, closure_131_5.id, {
              visibility: true,
              friend_sync: true,
            }),
            done: false,
          };
          return obj10;
        }
      } else {
        c6 = 3;
        return { value: null, done: true };
      }
    } catch (tmp48) {
      c6 = tmp;
      throw tmp48;
    }
  }
};
const PlatformTypes = fn(1071).PlatformTypes;
let closure_7 = Promise.resolve();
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
  closure_1 = closure_7;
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
  closure_7 = (function settle() {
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
  const apply = closure_8.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
