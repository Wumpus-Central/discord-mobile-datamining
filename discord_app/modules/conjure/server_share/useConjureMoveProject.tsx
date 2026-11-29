// discord_app/modules/conjure/server_share/useConjureMoveProject.tsx
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";

const require = globalThis.__r;

const require = fn;
function setMoveInFlight(arg0, arg1) {
  let flag = arg2;
  if (arg2 === undefined) {
    flag = false;
  }
  if (null == arg1) {
    map.delete(arg0);
  } else {
    const result = map.set(arg0, arg1);
  }
  if (flag) {
    let num = map1.get(arg0);
    if (num == null) {
      num = 0;
    }
    const result1 = map1.set(arg0, num + 1);
  }
  items = [...set];
  for (const item10026 of items) {
    let item10026Result = item10026();
    continue;
  }
}
function subscribeToMoves(arg0) {
  closure_0 = arg0;
  set.add(arg0);
  return () => set.delete(closure_0);
}
const personal = "personal";
const map = new Map();
const map1 = new Map();
const map2 = new Map();
const set = new Set();
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/server_share/useConjureMoveProject.tsx");

export default function useConjureMoveProject(arg0) {
  _require = arg0;
  let tmp2 = conjureProjectServerCandidates;
  items = [first];
  const items1 = [arg0];
  let stateFromStores = require("initialize").useStateFromStores(
    items,
    () => ConjureProjectStore.getProject(closure_0),
    items1,
  );
  if (stateFromStores == null) {
    stateFromStores = null;
  }
  let obj = require("initialize");
  conjureProjectServerCandidates = require("useConjureProjectServerChange").useConjureProjectServerCandidates(arg0);
  const syncExternalStore = guilds.useSyncExternalStore(subscribeToMoves, () => {
    value = map.get(closure_0);
    if (value == null) {
      value = null;
    }
    return value;
  });
  const tmpResult = require("useConjureProjectServerChange");
  [tmp9, asyncGeneratorStep] = fromServer(guilds.useState(null), 2);
  const syncExternalStore1 = guilds.useSyncExternalStore(subscribeToMoves, () => {
    let num = map1.get(closure_0);
    if (num == null) {
      num = 0;
    }
    return num;
  });
  let install_scope;
  if (stateFromStores != null) {
    install_scope = stateFromStores.install_scope;
  }
  const items2 = [install_scope, conjureProjectServerCandidates];
  let tmp13 = syncExternalStore;
  const memo = guilds.useMemo(() => {
    let install_scope;
    if (stateFromStores != null) {
      install_scope = stateFromStores.install_scope;
    }
    return { fromServer: "guild" === install_scope, guilds: conjureProjectServerCandidates };
  }, items2);
  if (syncExternalStore == null) {
    tmp13 = tmp9;
  }
  if (tmp13 == null) {
    tmp13 = memo;
  }
  fromServer = tmp13.fromServer;
  guilds = tmp13.guilds;
  const tmp7Result = fromServer(guilds.useState(null), 2);
  first = tmp7Result[0];
  closure_7 = tmp7Result[1];
  const syncExternalStore2 = obj3.useSyncExternalStore(subscribeToMoves, () => {
    value = map2.get(closure_0);
    if (value == null) {
      value = null;
    }
    return value;
  });
  const tmp7Result2 = fromServer(guilds.useState(syncExternalStore2), 2);
  closure_8 = tmp7Result2[1];
  let tmp18 = null;
  if (syncExternalStore2 !== tmp7Result2[0]) {
    let message;
    if (syncExternalStore2 != null) {
      message = syncExternalStore2.message;
    }
    if (message == null) {
      message = null;
    }
    tmp18 = message;
  }
  let someResult = fromServer;
  if (first !== closure_7) {
    someResult = guilds.some((id) => id.id === first);
  }
  let tmp22 = null;
  if (someResult) {
    tmp22 = first;
  }
  first = tmp22;
  const items3 = [arg0];
  const callback = obj3.useCallback((arg0) => {
    closure_7(arg0);
    value = map2.get(closure_0);
    if (value == null) {
      value = null;
    }
    closure_8(value);
  }, items3);
  const items4 = [tmp22, fromServer, guilds, stateFromStores, arg0];
  let obj2 = {
    project: stateFromStores,
    fromServer,
    guilds,
    destination: tmp22,
    pickDestination: callback,
    hint: null,
    pending: null,
    error: null,
    movedElsewhere: null,
    submit: null,
  };
  if (fromServer) {
    if (null == tmp22) {
      obj2.hint = null;
      obj2.pending = null != syncExternalStore;
      obj2.error = tmp18;
      obj2.movedElsewhere =
        null == tmp9 && syncExternalStore1 !== fromServer(guilds.useState(syncExternalStore1), 1)[0];
      obj2.submit = tmp24;
      return obj2;
    }
  }
  if (!fromServer) {
    tmp26(stateFromStores(tmp2[5])["IO+at5"]);
  }
  tmp2 = stateFromStores(tmp2[5]);
  let prop = tmp2["+4A5Lz"];
  const tmp8 = fromServer(guilds.useState(null), 2);
}
export const CONJURE_MOVE_PERSONAL = "personal";
