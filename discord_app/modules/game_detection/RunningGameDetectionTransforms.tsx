// === Module 6671: RunningGameDetectionTransforms ===

// Module 6671 (RunningGameDetectionTransforms)
import Client from "Client" /* 6556 */;
import _slicedToArray from "module_32" /* 32 */;

require = fn;
function findMatchingObservedApplication(name, observedApplicationIndex) {
  const byName = observedApplicationIndex.byName;
  let str2;
  if (name.name != null) {
    str2 = str.toLowerCase();
  }
  if (str2 == null) {
    str2 = "";
  }
  value = byName.get(str2);
  if (null != value) {
    return value;
  } else {
    if (null != name.exeName) {
      if ("" !== name.exeName) {
        let str7 = name.exeName;
      }
      const byExecutable = observedApplicationIndex.byExecutable;
      const value2 = byExecutable.get(str7.toLowerCase());
      if (null != value2) {
        return value2;
      } else {
        const byExecutable2 = observedApplicationIndex.byExecutable;
        const obj2 = byExecutable2[Symbol.iterator]();
        while (obj2 !== undefined) {
          let tmp7 = _slicedToArray(tmp4, 2);
          let str9 = tmp7[0];
          let str10 = name.exePath;
          let formatted = str10.toLowerCase();
          let arr3 = formatted;
          let formatted1 = str9.toLowerCase();
          let arr4 = formatted1;
          if (formatted.endsWith(formatted1)) {
            let diff = arr3.length - arr4.length;
            let tmp12 = diff;
            if (0 !== diff) {
            }
            obj2.return();
            return tmp7[1];
          }
          continue;
        }
        return null;
      }
    }
    const parts = name.exePath.split("/");
    const str6 = parts.pop();
    str7 = undefined;
    if (str6 != null) {
      const parts1 = str6.split("\\");
      str7 = parts1.pop();
    }
    if (str7 == null) {
      str7 = "";
    }
  }
}
const size = fn(2);
let result = size.fileFinishedImporting("modules/game_detection/RunningGameDetectionTransforms.tsx");

export function buildObservedApplicationIndex(arr) {
  let byName = new Map();
  const byExecutable = new Map();
  let item = arr.forEach((name) => {
    byName = name;
    let result = byName.set(name.name.toLowerCase(), name);
    let executables = name.executables;
    if (executables == null) {
      executables = [];
    }
    const item = executables.forEach((name) => {
      const result = byExecutable.set(name.name.toLowerCase(), closure_0);
    });
  });
  return { byName, byExecutable };
}
export { findMatchingObservedApplication };
export function buildObservableGames(arg0) {
  ({ nonGames, observedApplications, observedApplicationIndex: require } = arg0);
  items = [];
  set = new Set();
  const items1 = [...observedApplications];
  let item = items1.forEach((executables) => {
    let obj = {};
    const item = null != executables.executables ? executables.executables : [].forEach((arguments) => {
      let str = "null";
      if (null != arguments.arguments) {
        str = "null";
        if (arguments.arguments.length > 0) {
          str = arguments.arguments;
        }
      }
      if (null == obj[str]) {
        obj[str] = [];
      }
      obj[str].push(arguments.name);
      if (arguments.isLauncher) {
        set.add(arguments.name);
      }
    });
    if (Object.keys(obj).length > 0) {
      const _Object = Object;
      const keys = Object.keys(obj);
      const item1 = keys.forEach((item) => {
        obj = { name: executables.name, id: executables.id, executables: obj[item], cmdLine: null, thirdPartySkus: null };
        let tmp3 = null;
        if ("null" !== item) {
          tmp3 = item;
        }
        obj.cmdLine = tmp3;
        let thirdPartySkus = executables.thirdPartySkus;
        if (thirdPartySkus == null) {
          thirdPartySkus = [];
        }
        obj.thirdPartySkus = thirdPartySkus;
        return found.push(obj);
      });
    } else {
      let thirdPartySkus = executables.thirdPartySkus;
      if (thirdPartySkus == null) {
        thirdPartySkus = [];
      }
      if (thirdPartySkus.length > 0) {
        const obj3 = { name: null, id: null, executables: null, cmdLine: null, thirdPartySkus: null };
        ({ name: obj2.name, id: obj2.id } = executables);
        obj3.executables = [];
        obj3.thirdPartySkus = thirdPartySkus;
        obj.push(obj3);
      }
    }
  });
  let obj = { observableGames: null, executablesWithLaunchers: null };
  const found = items.filter((executables) => {
    let tmp = null != executables.executables;
    if (tmp) {
      tmp = executables.executables.length > 0;
    }
    if (!tmp) {
      let tmp2 = null != executables.thirdPartySkus;
      if (tmp2) {
        tmp2 = executables.thirdPartySkus.length > 0;
      }
      tmp = tmp2;
    }
    return tmp;
  });
  obj.observableGames = found;
  obj.executablesWithLaunchers = set;
  return obj;
}
export function assignNativeProcessObserverIds(arr) {
  const idToApplicationId = {};
  c1 = 0;
  return {
    entries: arr.map((id) => {
      const sum = c1 + 1;
      c1 = sum;
      if (null != id.id) {
        obj[sum] = id.id;
      }
      obj = {};
      const merged = Object.assign(id);
      obj.cmdline = id.cmdLine;
      obj.id = sum;
      return obj;
    }),
    idToApplicationId
  };
}
export function normalizeRunningGame(id, id2) {
  let str = id.id;
  if (str == null) {
    str = "";
  }
  const obj = { id: id2[str], nativeProcessObserverId: null, name: null, origGameName: null, processName: null, hidden: null, elevated: null, sandboxed: null, lastFocused: null, exePath: null, exeName: null, cmdLine: null, distributor: null, sku: null, pid: null, pidPath: null, gameMetadata: null, windowHandle: null, fullscreenType: null, isLauncher: null, executableFingerprint: null };
  let str2 = id.id;
  if (str2 == null) {
    str2 = "";
  }
  obj.nativeProcessObserverId = parseInt(str2, 10);
  let name = id.gameName;
  if (name == null) {
    name = id.name;
  }
  obj.name = name;
  ({ origGameName: obj.origGameName, name: name2 } = id);
  if (name2 == null) {
    name2 = "";
  }
  obj.processName = name2;
  ({ hidden: obj.hidden, elevated: obj.elevated, sandboxed } = id);
  if (sandboxed == null) {
    sandboxed = false;
  }
  obj.sandboxed = sandboxed;
  ({ lastFocused: obj.lastFocused, exePath: obj.exePath, exeName: obj.exeName, cmdLine: obj.cmdLine, distributor: obj.distributor, sku: obj.sku, pid: obj.pid, pidPath } = id);
  if (pidPath == null) {
    pidPath = [];
  }
  obj.pidPath = pidPath;
  ({ gameMetadata: obj.gameMetadata, windowHandle } = id);
  if (windowHandle == null) {
    windowHandle = null;
  }
  obj.windowHandle = windowHandle;
  let UNKNOWN = id.fullscreenType;
  if (UNKNOWN == null) {
    UNKNOWN = Client.RunningProcessFullscreenType.UNKNOWN;
  }
  obj.fullscreenType = UNKNOWN;
  let flag = id.isLauncher;
  if (flag == null) {
    flag = false;
  }
  obj.isLauncher = flag;
  obj.executableFingerprint = id.executableFingerprint;
  return obj;
}
export function filterNativeRunningGames(arg0, isNonGame) {
  const games = [];
  const nonGames = [];
  const observedApps = [];
  const launchers = {};
  const debugEntries = [];
  const iter = arg0[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp2 = nextResult;
    if (null != nextResult.id) {
      if (isNonGame.isNonGame(tmp2.id)) {
        let arr = nonGames.push(tmp2);
        let obj = { game: tmp2, outcome: { kind: "non_game" } };
        let arr2 = debugEntries.push(obj);
        continue;
      }
    }
    let obj2 = {};
    let merged = Object.assign(nextResult);
    let isLauncher = tmp2.isLauncher;
    if (!isLauncher) {
      let executablesWithLaunchers = isNonGame.executablesWithLaunchers;
      isLauncher = executablesWithLaunchers.has(tmp2.exeName);
    }
    obj2.isLauncher = isLauncher;
    obj2.windowHandle = isNonGame.resolveWindowHandle(tmp2.pid, tmp2.windowHandle);
    let tmp10 = obj2;
    let isLauncher2 = obj2.isLauncher;
    if (isLauncher2) {
      isLauncher2 = null != tmp10.id;
    }
    if (isLauncher2) {
      launchers[tmp10.id] = tmp10;
    }
    let tmp15 = findMatchingObservedApplication(tmp10, isNonGame.observedApplicationIndex);
    let tmp16 = tmp15;
    if (null == tmp15) {
      if (isNonGame.shouldBlock(tmp10)) {
        let blockReason = isNonGame.getBlockReason(tmp10);
        let tmp27 = blockReason;
        let obj3 = { game: tmp10, outcome: null };
        let matchedExe;
        if (blockReason != null) {
          matchedExe = blockReason.matchedExe;
        }
        if (matchedExe == null) {
          matchedExe = null;
        }
        let obj5 = { kind: "blocked", matchedExe, matchedPattern: null };
        let matchedPattern;
        if (tmp27 != null) {
          matchedPattern = tmp27.matchedPattern;
        }
        if (matchedPattern == null) {
          matchedPattern = null;
        }
        obj5.matchedPattern = matchedPattern;
        obj3.outcome = obj5;
        let arr3 = debugEntries.push(obj3);
      } else {
        let arr4 = games.push(tmp10);
        let obj6 = { game: tmp10, outcome: { kind: "passed" } };
        let arr11 = debugEntries.push(obj6);
      }
    } else {
      let arr12 = observedApps.push(tmp10);
      let obj7 = { game: tmp10, outcome: null };
      let obj8 = { kind: "observed_app", appName: null, streamerTool: null };
      ({ name: obj4.appName, streamerTool } = tmp16);
      if (streamerTool == null) {
        streamerTool = false;
      }
      obj8.streamerTool = streamerTool;
      obj7.outcome = obj8;
      let arr13 = debugEntries.push(obj7);
    }
  }
  return { games, nonGames, observedApps, launchers, debugEntries };
}