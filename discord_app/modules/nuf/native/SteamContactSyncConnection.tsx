// discord_app/modules/nuf/native/SteamContactSyncConnection.tsx
import Storage7 from "../../../../discord_common/js/packages/storage/Storage.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import AuthenticationStore from "../../../stores/AuthenticationStore.tsx";

const require = globalThis.__r;

require = fn;
function isCurrent(arg0) {
  const timestamp = Date.now();
  let tmp2 = arg0 <= timestamp + 300000;
  if (tmp2) {
    tmp2 = arg0 > timestamp - 1800000;
  }
  return tmp2;
}
function readIssuedConnections() {
  const Storage = Storage7.Storage;
  value = Storage.get(steamContactSyncConnections);
  if (Array.isArray(value)) {
    const found = value.filter((state) => {
      let tmp = null != state && typeof state.state === "string";
      if (tmp) {
        tmp = state.state.length > 0;
      }
      if (tmp) {
        tmp = typeof state.userId === "string";
      }
      if (tmp) {
        tmp = state.userId.length > 0;
      }
      if (tmp) {
        tmp = typeof state.issuedAt === "number";
      }
      if (tmp) {
        const issuedAt = state.issuedAt;
        const _Date = Date;
        const timestamp = Date.now();
        let tmp4 = issuedAt <= timestamp + 300000;
        if (tmp4) {
          tmp4 = issuedAt > timestamp - 1800000;
        }
        tmp = tmp4;
      }
      return tmp;
    });
  } else {
    items = [];
  }
  map[Symbol.iterator]();
}
let closure_12 = async function _takeSteamContactSyncConnection() {
  closure_5 = tmp2;
  closure_4 = tmp3;
  closure_132_0 = closure_1;
  if (closure_0 !== constants.STEAM) {
    return null;
  }
  const Storage = require("Storage").Storage;
  await Storage.getAfterRefresh(steamContactSyncConnections);
  closure_132_1 = closure_133_11();
  value = closure_133_8.get(closure_132_0);
  closure_2 = value;
  if (value == null) {
    closure_2 = closure_132_1.find((state) => state.state === closure_1_0);
  }
  closure_132_2 = closure_2;
  if (null == closure_132_2) {
    return null;
  }
  closure_132_3 = closure_133_8.get(closure_132_0);
  let tmp14 = null;
  if (closure_132_2.userId === closure_133_4.getId()) {
    let onComplete;
    if (closure_132_3 != null) {
      onComplete = closure_132_3.onComplete;
    }
    c3 = onComplete;
    if (onComplete == null) {
      c3 = null;
    }
    tmp14 = c3;
  }
  closure_132_4 = tmp14;
  if (null != closure_132_3) {
    closure_132_3.onComplete = null;
  }
  return { userId: closure_132_2.userId, onComplete: closure_132_4 };
};
const PlatformTypes = fn(1071).PlatformTypes;
const steamContactSyncConnections = "steamContactSyncConnections";
const steamContactSyncDisconnectedConnections = "steamContactSyncDisconnectedConnections";
const map = new Map();
let closure_9 = 0;
const size = fn(2);
let result = size.fileFinishedImporting("modules/nuf/native/SteamContactSyncConnection.tsx");

export function getLinkedSteamContactSyncConnectionIds(found, result) {
  closure_0 = result;
  found = found.filter((type) => {
    let tmp = type.type === PlatformTypes.STEAM && !type.revoked;
    if (tmp) {
      tmp = !closure_0;
    }
    return tmp;
  });
  return new Set(found.map((id) => id.id));
}
export function hasConfirmedSteamContactSyncConnection(accounts, browserConnectionIds) {
  return accounts.some((type) => {
    let tmp = type.type === PlatformTypes.STEAM && !type.revoked;
    if (tmp) {
      tmp = !browserConnectionIds.has(type.id);
    }
    return tmp;
  });
}
export function setSteamContactSyncSettingsApplied(id2, arg1) {
  closure_0 = id2;
  closure_1 = arg1;
  if (null != arg1) {
    const Storage = Storage7.Storage;
    const result = Storage.set(
      steamContactSyncConnections,
      readIssuedConnections().map((userId) => {
        let tmp = userId;
        if (userId.userId === closure_0) {
          tmp = userId;
          if (userId.state === closure_1) {
            const obj = {};
            const merged = Object.assign(userId);
            obj.settingsApplied = true;
            tmp = obj;
          }
        }
        return tmp;
      }),
    );
    const arr = readIssuedConnections();
  }
}
export function hasAppliedSteamContactSyncSettings(state) {
  closure_0 = state;
  return readIssuedConnections().some((userId) => {
    let tmp = userId.userId === AuthenticationStore.getId();
    if (tmp) {
      tmp = userId.state === closure_0;
    }
    if (tmp) {
      tmp = true === userId.settingsApplied;
    }
    return tmp;
  });
}
export function registerSteamContactSyncConnection(state, onComplete) {
  _require = state;
  const id = AuthenticationStore.getId();
  if (null == id) {
    return () => {};
  } else {
    const obj = { state, userId: id, issuedAt: null };
    const _Date = Date;
    obj.issuedAt = Date.now();
    const obj2 = {};
    const merged = Object.assign(obj);
    obj2.onComplete = onComplete;
    const result = map.set(state, obj2);
    const Storage = require("Storage").Storage;
    items = [];
    items[
      HermesBuiltin.arraySpread(
        readIssuedConnections().filter((state) => state.state !== closure_0),
        0,
      )
    ] = obj;
    const result1 = Storage.set(steamContactSyncConnections, items);
    return () => {
      if (map.get(closure_0) === obj2) {
        tmp.onComplete = null;
      }
    };
  }
}
export function takeSteamContactSyncConnection() {
  const self = this;
  const apply = closure_12.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function getSteamContactSyncLinkEpoch() {
  return closure_9;
}
export function hasDisconnectedSteamContactSyncConnection(userId) {
  closure_0 = userId;
  if (null == userId) {
    return tmp;
  } else {
    let Storage = require;
    const Storage2 = Storage7.Storage;
    value = Storage2.get(steamContactSyncDisconnectedConnections);
    const _Array = Array;
    if (Array.isArray(value)) {
      let found = value.filter((userId) => {
        let tmp = null != userId && typeof userId.userId === "string";
        if (tmp) {
          tmp = userId.userId.length > 0;
        }
        if (tmp) {
          tmp = typeof userId.issuedAt === "number";
        }
        if (tmp) {
          const issuedAt = userId.issuedAt;
          const _Date = Date;
          const timestamp = Date.now();
          let tmp4 = issuedAt <= timestamp + 300000;
          if (tmp4) {
            tmp4 = issuedAt > timestamp - 1800000;
          }
          tmp = tmp4;
        }
        return tmp;
      });
    } else {
      found = [];
    }
    let tmp5 = null == value;
    if (!tmp5) {
      const _Array2 = Array;
      tmp5 = Array.isArray(value) && found.length === value.length;
      const tmp6 = Array.isArray(value) && found.length === value.length;
    }
    if (tmp5) {
      found.some((userId) => userId.userId === closure_0);
    } else if (0 !== found.length) {
      const Storage3 = Storage(510).Storage;
      const result = Storage3.set(steamContactSyncDisconnectedConnections, found);
    }
    Storage = Storage(510).Storage;
    Storage.remove(steamContactSyncDisconnectedConnections);
  }
}
export function setSteamContactSyncConnectionLinked(userId, linked) {
  closure_0 = userId;
  const Storage = Storage7.Storage;
  value = Storage.get(steamContactSyncDisconnectedConnections);
  if (Array.isArray(value)) {
    let found = value.filter((userId) => {
      let tmp = null != userId && typeof userId.userId === "string";
      if (tmp) {
        tmp = userId.userId.length > 0;
      }
      if (tmp) {
        tmp = typeof userId.issuedAt === "number";
      }
      if (tmp) {
        const issuedAt = userId.issuedAt;
        const _Date = Date;
        const timestamp = Date.now();
        let tmp4 = issuedAt <= timestamp + 300000;
        if (tmp4) {
          tmp4 = issuedAt > timestamp - 1800000;
        }
        tmp = tmp4;
      }
      return tmp;
    });
  } else {
    found = [];
  }
  let tmp4 = null == value;
  if (!tmp4) {
    const _Array = Array;
    tmp4 = Array.isArray(value) && found.length === value.length;
    const tmp5 = Array.isArray(value) && found.length === value.length;
  }
  if (!tmp4) {
    if (0 === found.length) {
      const Storage3 = Storage7.Storage;
      Storage3.remove(steamContactSyncDisconnectedConnections);
    } else {
      const Storage2 = Storage7.Storage;
      const result = Storage2.set(steamContactSyncDisconnectedConnections, found);
    }
  }
  const found1 = found.filter((userId) => userId.userId !== closure_0);
  if (linked) {
    closure_9 = closure_9 + 1;
  } else {
    let obj = { userId, issuedAt: null };
    let _Date = Date;
    obj.issuedAt = Date.now();
    found1.push(obj);
  }
  if (0 === found1.length) {
    const Storage5 = Storage7.Storage;
    Storage5.remove(steamContactSyncDisconnectedConnections);
  } else {
    const Storage4 = Storage7.Storage;
    const result1 = Storage4.set(steamContactSyncDisconnectedConnections, found1);
  }
  const Storage6 = Storage7.Storage;
  const result2 = Storage6.set(
    steamContactSyncConnections,
    readIssuedConnections().map((userId) => {
      let tmp = userId;
      if (userId.userId === closure_0) {
        const obj = {};
        const merged = Object.assign(userId);
        obj.linked = linked;
        tmp = obj;
      }
      return tmp;
    }),
  );
  const arr4 = readIssuedConnections();
}
export function hasLinkedSteamContactSyncConnection(userId) {
  closure_0 = userId;
  let someResult = null != userId;
  if (someResult) {
    someResult = readIssuedConnections().some((userId) => {
      let tmp = userId.userId === closure_0;
      if (tmp) {
        tmp = true === userId.linked;
      }
      return tmp;
    });
    const obj = readIssuedConnections();
  }
  return someResult;
}
