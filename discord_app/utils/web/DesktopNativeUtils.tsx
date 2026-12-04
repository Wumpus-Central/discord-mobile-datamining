// discord_app/utils/web/DesktopNativeUtils.tsx
import logger_Logger from "../../../discord_common/js/packages/logger/Logger.tsx";
import Storage3 from "../../../discord_common/js/packages/storage/Storage.tsx";
import discord_common_DiscordNative from "../../../discord_common/js/packages/discord-native-types/DiscordNative.tsx";
import Client from "../../flow/Client.tsx";
import DomainMigrationUtils from "../../../discord_common/js/shared/domain-migration/DomainMigrationUtils.tsx";
import GameDetectionDebugLevel from "../../modules/game_detection/GameDetectionDebugLevel.tsx";
import IPCEvents from "../../../discord_common/js/packages/discord-native-types/IPCEvents.tsx";
import FileExtensionUtils from "../../modules/media/FileExtensionUtils.tsx";
import _slicedToArray from "../../../_runtime/metro/00032__.js";
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";

require = fn;
function sanitizeFilename(arg0) {
  try {
    const _decodeURIComponent = decodeURIComponent;
    const str2 = decodeURIComponent(arg0);
    const str4 = decodeURIComponent(arg0).replace(re19, "$1");
    return decodeURIComponent(arg0)
      .replace(re19, "$1")
      .replace(/(.+)@([a-zA-Z0-9]+)$/, "$1.$2")
      .replace(re18, "_");
  } catch (err) {
    const str9 = str.replace(re20, "$1");
    return str
      .replace(re20, "$1")
      .replace(/(.+)%40([a-zA-Z0-9]+)$/, "$1.$2")
      .replace(re18, "_");
  }
}
function getFileData() {
  const self = this;
  const apply = closure_26.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_26 = async function _getFileData() {
  const _fetch = fetch;
  const _Request = Request;
  const request = new Request(closure_0, { method: "GET", mode: "cors" });
  await fetch(request);
  closure_129_0 = value;
  closure_130_1(closure_130_2[3])(200 === closure_129_0.status, "Data fetch unsuccessful");
  await closure_129_0.arrayBuffer();
  closure_129_1 = value;
  closure_130_1(closure_130_2[3])(null != closure_129_1, "Data is null");
  return closure_129_1;
};
function getImageData(arg0) {
  return getFileData(arg0);
}
let closure_28 = async function _transcodeImageToPng(arg0) {
  closure_0 = arg0;
  c6 = 0;
  c7 = 0;
  c5 = 0;
  return (async (arg0, value) => {
    if (c7 === 2) {
      c7 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp7 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        c7 = 2;
        if (0 === c6) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_3 = tmp3;
            closure_2 = tmp5;
            closure_130_0 = undefined;
            closure_130_1 = undefined;
            let context;
            closure_130_3 = undefined;
            const _Blob = Blob;
            items = [closure_0];
            const obj4 = { type };
            const blob = new Blob(items, obj4);
            c6 = 1;
            c7 = 1;
            const obj5 = { value: globalThis.createImageBitmap(blob), done: false };
            return obj5;
          }
        } else if (1 === tmp8) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj6 = { value, done: true };
            return obj6;
          } else {
            closure_130_0 = value;
            c5 = 1;
            const offscreenCanvas = new globalThis.OffscreenCanvas(closure_130_0.width, closure_130_0.height);
            closure_130_1 = offscreenCanvas;
            context = closure_130_1.getContext("2d");
            closure_131_1(closure_131_2[3])(null != context, "Failed to acquire 2d context for image transcode");
            context.drawImage(closure_130_0, 0, 0);
            c6 = 3;
            c7 = 1;
            const obj7 = { value: closure_130_1.convertToBlob({ type: "image/png" }), done: false };
            return obj7;
          }
        } else if (2 === tmp8) {
          c5 = 0;
          closure_130_0.close();
          throw closure_4;
        } else if (3 === tmp8) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 0;
            closure_130_0.close();
            c7 = 3;
            const obj8 = { value, done: true };
            return obj8;
          } else {
            closure_130_3 = value;
            c6 = 4;
            c7 = 1;
            const obj9 = { value: closure_130_3.arrayBuffer(), done: false };
            return obj9;
          }
        } else if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 0;
          closure_130_0.close();
          c7 = 3;
          const obj10 = { value, done: true };
          return obj10;
        } else {
          c5 = 0;
          closure_130_0.close();
          c7 = 3;
          const obj = { value, done: true };
          return obj;
        }
      } catch (tmp25) {
        closure_4 = tmp25;
        if (tmp4 === c5) {
          c7 = tmp2;
          throw tmp25;
        } else {
          c6 = tmp;
        }
      }
    }
  })();
};
function normalizeRunningGame(id, arg1) {
  let tmp = arg1;
  if (arg1 === undefined) {
    tmp = closure_13;
  }
  let str = id.id;
  if (str == null) {
    str = "";
  }
  const obj = {
    id: tmp[str],
    nativeProcessObserverId: null,
    name: null,
    origGameName: null,
    processName: null,
    hidden: null,
    elevated: null,
    sandboxed: null,
    lastFocused: null,
    exePath: null,
    exeName: null,
    cmdLine: null,
    distributor: null,
    sku: null,
    pid: null,
    pidPath: null,
    gameMetadata: null,
    windowHandle: null,
    fullscreenType: null,
    isLauncher: null,
    executableFingerprint: null,
  };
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
  ({
    lastFocused: obj.lastFocused,
    exePath: obj.exePath,
    exeName: obj.exeName,
    cmdLine: obj.cmdLine,
    distributor: obj.distributor,
    sku: obj.sku,
    pid: obj.pid,
    pidPath,
  } = id);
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
function backwardCompatSend(APP_ASYNC_INDEX_TSX_LOADED) {
  const substr = [...arguments].slice();
  if (obj.isDesktop()) {
    try {
      const sendIPC = obj2.sendIPC;
      items = [APP_ASYNC_INDEX_TSX_LOADED];
      HermesBuiltin.arraySpread(substr, 1);
      HermesBuiltin.apply(items, obj2);
    } catch (err) {}
  }
  obj = require("PlatformUtils");
}
const NativeFeatures = fn(1071).NativeFeatures;
const set = new Set(["jpg", "jpeg", "jfif", "png"]);
const set1 = new Set(["webp", "avif"]);
const set2 = new Set(["jpg", "jpeg", "jfif", "png", "webp", "gif", "tiff", "bmp", "avif"]);
let closure_10 = null;
let buildNumber = null;
let moduleVersions = null;
let closure_13 = {};
let closure_14 = {};
if (null != DiscordNative) {
  let app = DiscordNative.app;
  let parts = app.getVersion().split(".");
  closure_10 = parts.map((item) => parseInt(item));
  const app2 = DiscordNative.app;
  moduleVersions = app2.getModuleVersions();
  const app3 = DiscordNative.app;
  buildNumber = app3.getBuildNumber();
  let str = app.getVersion();
}
new Set([
  "discord_erlpack",
  "discord_game_utils",
  "discord_rpc",
  "discord_spellcheck",
  "discord_utils",
  "discord_voice",
]);
let c15 = false;
let discordIsElevated = null;
const lastImageSaveDirectory = "lastImageSaveDirectory";
const re18 = /[<>:"/\\|?*@]/g;
const re19 = /(\.[a-zA-Z0-9]+):[^.]*$/;
const re20 = /(\.[a-zA-Z0-9]+)%3A.+$/;
const re21 = /[^a-zA-Z0-9]/g;
const re22 = /\.[^.]*$/;
const SaveImageResult = { SAVED: "saved", CANCELED: "canceled", ERRORED: "errored" };
let obj2 = {
  requireModule(discord_voice) {
    if (closure_14.hasOwnProperty(discord_voice)) {
      if (null != closure_14[discord_voice]) {
        return closure_14[discord_voice];
      }
    }
    const nativeModules = DiscordNative.nativeModules;
    const requireModuleResult = nativeModules.requireModule(discord_voice);
    closure_14[discord_voice] = requireModuleResult;
    return requireModuleResult;
  },
  ensureModule(discord_voice) {
    if (require("PlatformUtils").isPlatformEmbedded) {
      const nativeModules = DiscordNative.nativeModules;
      let ensureModuleResult = nativeModules.ensureModule(discord_voice);
    } else {
      const _Error = Error;
      const error = new Error("not embedded");
      ensureModuleResult = Promise.reject(error);
    }
    return ensureModuleResult;
  },
};
Object.defineProperty(obj2, "hasUpdater", {
  get: () => false !== DiscordNative.nativeModules.hasUpdater,
  set: undefined,
});
obj2.getCrashReporterMetadata = function getCrashReporterMetadata() {
  const crashReporter = DiscordNative.crashReporter;
  return crashReporter.getMetadata();
};
obj2.getSetting = function getSetting(arg0, arg1) {
  closure_0 = arg0;
  closure_1 = arg1;
  return (async () => {
    settings = settings.settings;
    await settings.get(closure_0, closure_1);
    return value;
  })();
};
obj2.beforeUnload = function beforeUnload() {
  const self = this;
  try {
    const requireModuleResult = self.requireModule("discord_overlay2");
    let reset = requireModuleResult;
    if (requireModuleResult) {
      reset = requireModuleResult.reset;
    }
    if (reset) {
      requireModuleResult.reset();
    }
    let destroyHostProcess = requireModuleResult;
    if (requireModuleResult) {
      destroyHostProcess = requireModuleResult.disconnectAllProcesses;
    }
    if (destroyHostProcess) {
      destroyHostProcess = requireModuleResult.destroyHostProcess;
    }
    if (destroyHostProcess) {
      const result = requireModuleResult.disconnectAllProcesses();
      requireModuleResult.destroyHostProcess();
    }
    const powerMonitor = DiscordNative.powerMonitor;
    powerMonitor.removeAllListeners();
    const _window = window;
    const _window2 = window;
    let supportsFeatureResult = window.location.origin === window.GLOBAL_ENV.MIGRATION_SOURCE_ORIGIN;
    if (supportsFeatureResult) {
      const Storage = Storage3.Storage;
      supportsFeatureResult = true !== Storage.get(DomainMigrationUtils.DOMAIN_MIGRATION_SUCCESS_KEY);
    }
    if (supportsFeatureResult) {
      supportsFeatureResult = self.supportsFeature(NativeFeatures.USER_DATA_CACHE);
    }
    if (supportsFeatureResult) {
      const userDataCache = DiscordNative.userDataCache;
      const Storage2 = Storage3.Storage;
      userDataCache.cacheUserData(Storage2.stringify());
    }
  } catch (err) {}
};
obj2.inputEventRegister = function inputEventRegister(parsed, arr, arg2, arg3) {
  const discordUtils = this.getDiscordUtils();
  parsed = parseInt("" + parsed);
  discordUtils.inputEventRegister(
    parsed,
    arr.map((item) => {
      [tmp, tmp2, tmp3] = item;
      if (typeof tmp3 === "string") {
        items = [tmp, tmp2, tmp3];
        let items1 = items;
      } else {
        items1 = [tmp, tmp2];
      }
      return items1;
    }),
    arg2,
    arg3,
  );
};
obj2.inputEventUnregister = function inputEventUnregister(arg0) {
  const discordUtils = this.getDiscordUtils();
  discordUtils.inputEventUnregister(arg0);
};
obj2.setOnInputEventCallback = function setOnInputEventCallback(arg0) {
  if (require("PlatformUtils").isPlatformEmbedded) {
    const self = this;
    const discordUtils = this.getDiscordUtils();
    discordUtils.inputWatchAll(arg0);
  }
};
obj2.setFocused = function setFocused(arg0) {
  const discordUtils = this.getDiscordUtils();
  discordUtils.inputSetFocused(arg0);
};
obj2.isWaylandGlobalShortcutsAvailable = function isWaylandGlobalShortcutsAvailable() {
  let isPlatformEmbedded = require("PlatformUtils").isPlatformEmbedded;
  if (isPlatformEmbedded) {
    const self = this;
    const discordUtils = this.getDiscordUtils();
    const isWaylandGlobalShortcutsAvailable = discordUtils.isWaylandGlobalShortcutsAvailable;
    let flag;
    if (isWaylandGlobalShortcutsAvailable != null) {
      flag = isWaylandGlobalShortcutsAvailable();
    }
    if (flag == null) {
      flag = false;
    }
    isPlatformEmbedded = flag;
  }
  return isPlatformEmbedded;
};
obj2.setWaylandPortalShortcutsCallback = function setWaylandPortalShortcutsCallback(arg0) {
  if (require("PlatformUtils").isPlatformEmbedded) {
    const self = this;
    const discordUtils = this.getDiscordUtils();
    if (discordUtils.setWaylandPortalShortcutsCallback != null) {
      const result = setWaylandPortalShortcutsCallback(arg0);
    }
  }
};
obj2.reofferWaylandPortalShortcut = function reofferWaylandPortalShortcut(arg0) {
  if (require("PlatformUtils").isPlatformEmbedded) {
    const self = this;
    const discordUtils = this.getDiscordUtils();
    const reofferWaylandPortalShortcut = discordUtils.reofferWaylandPortalShortcut;
    if (reofferWaylandPortalShortcut != null) {
      const result = reofferWaylandPortalShortcut(arg0);
    }
  }
};
obj2.canOpenWaylandPortalShortcutSettings = function canOpenWaylandPortalShortcutSettings() {
  let isPlatformEmbedded = require("PlatformUtils").isPlatformEmbedded;
  if (isPlatformEmbedded) {
    const self = this;
    const discordUtils = this.getDiscordUtils();
    const canOpenWaylandPortalShortcutSettings = discordUtils.canOpenWaylandPortalShortcutSettings;
    let flag;
    if (canOpenWaylandPortalShortcutSettings != null) {
      flag = canOpenWaylandPortalShortcutSettings();
    }
    if (flag == null) {
      flag = false;
    }
    isPlatformEmbedded = flag;
  }
  return isPlatformEmbedded;
};
obj2.openWaylandPortalShortcutSettings = function openWaylandPortalShortcutSettings() {
  if (require("PlatformUtils").isPlatformEmbedded) {
    const self = this;
    const discordUtils = this.getDiscordUtils();
    const openWaylandPortalShortcutSettings = discordUtils.openWaylandPortalShortcutSettings;
    if (openWaylandPortalShortcutSettings != null) {
      const result = openWaylandPortalShortcutSettings();
    }
  }
};
obj2.setObservedGamesCallback = function setObservedGamesCallback(arr, arg1, arg2) {
  closure_0 = arg1;
  try {
    const self = this;
    closure_13 = {};
    c1 = 0;
    const discordUtils = this.getDiscordUtils();
    closure_2 = closure_13;
    let tmp6 = null != arg2;
    const mapped = arr.map((id) => {
      const sum = c1 + 1;
      c1 = sum;
      if (null != id.id) {
        closure_13[sum] = id.id;
      }
      const obj = {};
      const merged = Object.assign(id);
      obj.cmdline = id.cmdLine;
      obj.id = sum;
      return obj;
    });
    if (tmp6) {
      tmp6 = null != discordUtils.setProcessObserverUserId;
    }
    if (tmp6) {
      const result = discordUtils.setProcessObserverUserId(arg2);
    }
    const result1 = discordUtils.setObservedGamesCallback2(mapped, function normalizeCallback(arr) {
      return closure_0(arr.map((item) => normalizeRunningGame(item, closure_1_2)));
    });
    if (discordUtils.setGameDetectionCallback != null) {
      const result2 = setGameDetectionCallback(() => {});
    }
  } catch (err) {}
};
obj2.setProcessObserverCollectExecutableFingerprint = function setProcessObserverCollectExecutableFingerprint(arg0) {
  const discordUtils = this.getDiscordUtils();
  const setProcessObserverCollectExecutableFingerprint = discordUtils.setProcessObserverCollectExecutableFingerprint;
  if (setProcessObserverCollectExecutableFingerprint != null) {
    const result = setProcessObserverCollectExecutableFingerprint(arg0);
  }
};
obj2.setProcessObserverSteamSkuDetection = function setProcessObserverSteamSkuDetection(arg0) {
  const discordUtils = this.getDiscordUtils();
  const setProcessObserverSteamSkuDetection = discordUtils.setProcessObserverSteamSkuDetection;
  if (setProcessObserverSteamSkuDetection != null) {
    const result = setProcessObserverSteamSkuDetection(arg0);
  }
};
obj2.getExecutableFingerprintForProcess = function getExecutableFingerprintForProcess(arg0) {
  const self = this;
  closure_0 = arg0;
  return new Promise((fn) => {
    closure_0 = fn;
    const discordUtils = self.getDiscordUtils();
    let prop;
    if (discordUtils != null) {
      prop = discordUtils.getExecutableFingerprintForProcess;
    }
    if (null != prop) {
      prop(closure_0, (arg0) => {
        let tmp2 = null;
        if (null != arg0) {
          tmp2 = null;
          if ("" !== arg0) {
            tmp2 = arg0;
          }
        }
        return closure_0(tmp2);
      });
    } else {
      fn(null);
    }
  });
};
obj2.setGameDetectionErrorCallback = function setGameDetectionErrorCallback(arg0) {
  const discordUtils = this.getDiscordUtils();
  if (discordUtils.setGameDetectionErrorCallback != null) {
    const result = setGameDetectionErrorCallback(arg0);
  }
};
obj2.setRobloxSubgameDetectionConfig = function setRobloxSubgameDetectionConfig(arg0, arg1) {
  const discordUtils = this.getDiscordUtils();
  const setRobloxSubgameDetectionConfig = discordUtils.setRobloxSubgameDetectionConfig;
  if (setRobloxSubgameDetectionConfig != null) {
    const result = setRobloxSubgameDetectionConfig(arg0, arg1);
  }
};
obj2.checkForRobloxSubgameUpdate = function checkForRobloxSubgameUpdate() {
  const discordUtils = this.getDiscordUtils();
  const checkForRobloxSubgameUpdate = discordUtils.checkForRobloxSubgameUpdate;
  if (checkForRobloxSubgameUpdate != null) {
    const result = checkForRobloxSubgameUpdate();
  }
};
obj2.setCandidateGamesCallback = function setCandidateGamesCallback(arg0) {
  closure_0 = arg0;
  const discordUtils = this.getDiscordUtils();
  const result = discordUtils.setCandidateGamesCallback((arr) => {
    closure_0(arr.map((item) => closure_1_29(item)));
  });
};
obj2.clearCandidateGamesCallback = function clearCandidateGamesCallback() {
  const discordUtils = this.getDiscordUtils();
  const result = discordUtils.clearCandidateGamesCallback();
};
obj2.setGameCandidateOverrides = function setGameCandidateOverrides(arr) {
  const discordUtils = this.getDiscordUtils();
  const result = discordUtils.setGameCandidateOverrides(
    arr.map((item) => {
      const obj = {};
      const merged = Object.assign(item);
      ({ id: obj.gameId, name: obj.gameName } = item);
      return obj;
    }),
  );
};
obj2.setObserverDebugCallback = function setObserverDebugCallback(arg0, NONE, arg2) {
  closure_0 = arg0;
  const discordUtils = this.getDiscordUtils();
  const result = discordUtils.setObserverDebugCallback((arg0) => closure_0(arg0), NONE, arg2);
};
obj2.clearObserverDebugCallback = function clearObserverDebugCallback() {
  const discordUtils = this.getDiscordUtils();
  const result = discordUtils.setObserverDebugCallback(null, GameDetectionDebugLevel.GameDetectionDebugLevel.NONE, 0);
};
obj2.shouldDisplayNotifications = function shouldDisplayNotifications() {
  const discordUtils = this.getDiscordUtils();
  return discordUtils.shouldDisplayNotifications();
};
obj2.getVoiceEngine = function getVoiceEngine() {
  const requireModuleResult = this.requireModule("discord_voice");
  const require = requireModuleResult;
  if (!c15) {
    logger_Logger.setNativeLogFn((arg0, arg1, arg2) => {
      requireModuleResult.consoleLog(arg1, "[" + arg0 + "] " + arg2);
    });
  }
  c15 = true;
  return requireModuleResult;
};
obj2.getDiscordUtils = function getDiscordUtils() {
  const self = this;
  if (!c15) {
    try {
      const voiceEngine = self.getVoiceEngine();
    } catch (err) {}
  }
  return self.requireModule("discord_utils");
};
obj2.isSystemDarkMode = function isSystemDarkMode() {
  let isWindowsResult = require("PlatformUtils").isWindows();
  if (isWindowsResult) {
    const self = this;
    const discordUtils = this.getDiscordUtils();
    const isSystemDarkMode = discordUtils.isSystemDarkMode;
    let flag;
    if (isSystemDarkMode != null) {
      flag = isSystemDarkMode();
    }
    if (flag == null) {
      flag = true;
    }
    isWindowsResult = flag;
  }
  return isWindowsResult;
};
obj2.getDiscordIsElevated = function getDiscordIsElevated() {
  let tmp = null;
  if (obj.isWindows()) {
    const self = this;
    tmp = null;
    if (null != this.getDiscordUtils().getDiscordIsElevated) {
      let tmp2 = discordIsElevated;
      if (null === discordIsElevated) {
        const discordUtils = self.getDiscordUtils();
        discordIsElevated = discordUtils.getDiscordIsElevated();
        tmp2 = discordIsElevated;
      }
      tmp = tmp2;
    }
  }
  return tmp;
};
obj2.getGameUtils = function getGameUtils() {
  return this.requireModule("discord_game_utils");
};
obj2.getCloudSync = function getCloudSync() {
  return this.requireModule("discord_cloudsync");
};
obj2.getDispatch = function getDispatch() {
  return this.requireModule("discord_dispatch");
};
obj2.setBadge = function setBadge(arg0) {
  if ("darwin" === obj.getPlatformName()) {
    let str2 = "\u2022";
    if (-1 !== arg0) {
      str2 = "";
      if (arg0 > 0) {
        const _HermesInternal = HermesInternal;
        str2 = "" + arg0;
      }
    }
    const dock = DiscordNative.app.dock;
    dock.setBadge(str2);
  } else {
    if ("win32" === tmpResult.getPlatformName()) {
      const self = this;
      this.sendIPC(IPCEvents.IPCEvents.APP_BADGE_SET, arg0);
    } else {
      if ("linux" === tmpResult2.getPlatformName()) {
        const app = DiscordNative.app;
        let num = 0;
        if (arg0 >= 0) {
          num = arg0;
        }
        app.setBadgeCount(num);
      }
      tmpResult2 = require("PlatformUtils");
    }
    tmpResult = require("PlatformUtils");
  }
  obj = require("PlatformUtils");
};
obj2.setSystemTrayIcon = function setSystemTrayIcon(arg0) {
  if (require("PlatformUtils").isPlatformEmbedded) {
    const self = this;
    this.sendIPC(IPCEvents.IPCEvents.SYSTEM_TRAY_SET_ICON, arg0);
  }
};
obj2.setSystemTrayApplications = function setSystemTrayApplications(arg0) {
  if (require("PlatformUtils").isPlatformEmbedded) {
    const self = this;
    this.sendIPC(IPCEvents.IPCEvents.SYSTEM_TRAY_SET_APPLICATIONS, arg0);
  }
};
obj2.setSystemTrayStates = function setSystemTrayStates(arg0) {
  backwardCompatSend(IPCEvents.IPCEvents.SYSTEM_TRAY_SET_STATES, arg0);
};
obj2.setSystemTrayStrings = function setSystemTrayStrings(arg0) {
  backwardCompatSend(IPCEvents.IPCEvents.SYSTEM_TRAY_SET_STRINGS, arg0);
};
obj2.setThumbarButtons = function setThumbarButtons(arg0) {
  if (require("PlatformUtils").isPlatformEmbedded) {
    const thumbar = DiscordNative.thumbar;
    if (thumbar != null) {
      const setThumbarButtons = thumbar.setThumbarButtons;
      if (setThumbarButtons != null) {
        const self = this;
        setThumbarButtons(arg0, this.isSystemDarkMode());
      }
    }
  }
};
obj2.bounceDock = function bounceDock(arg0) {
  if (require("PlatformUtils").isPlatformEmbedded) {
    const app = DiscordNative.app;
    if (null != app.dock) {
      let dock = app.dock;
      closure_1 = dock.bounce(arg0);
      return asyncGeneratorStep(async () => {
        if (c3 === 2) {
          c3 = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp4 === 3) {
          if (arg0 === 1) {
            throw value;
          } else if (arg0 === 2) {
            obj2 = { value, done: true };
            return obj2;
          } else {
            return { value: "JSON", done: null };
          }
        } else {
          try {
            c3 = 2;
            if (0 === c2) {
              if (arg0 === 1) {
                c3 = 3;
                throw value;
              } else if (arg0 === 2) {
                c3 = 3;
                const obj3 = { value, done: true };
                return obj3;
              } else {
                value = tmp5;
                closure_0 = tmp2;
                closure_128_0 = undefined;
                c2 = 1;
                c3 = 1;
                const obj4 = { value, done: false };
                return obj4;
              }
            } else if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              const obj = { value, done: true };
              return obj;
            } else {
              closure_128_0 = value;
              const dock = closure_129_0.dock;
              dock.cancelBounce(closure_128_0);
              c3 = 3;
              return { value: "JSON", done: null };
            }
          } catch (tmp11) {
            c3 = tmp;
            throw tmp11;
          }
        }
      });
    }
  }
};
Object.defineProperty(obj2, "architecture", {
  get: () => {
    let str = "";
    if (require("PlatformUtils").isPlatformEmbedded) {
      str = DiscordNative.process.arch;
    }
    return str;
  },
  set: undefined,
});
Object.defineProperty(obj2, "releaseChannel", {
  get: () => {
    let str = "";
    if (require("PlatformUtils").isPlatformEmbedded) {
      const app = DiscordNative.app;
      str = app.getReleaseChannel();
    }
    return str;
  },
  set: undefined,
});
Object.defineProperty(obj2, "friendlyReleaseName", {
  get: function () {
    const releaseChannel = this.releaseChannel;
    if ("development" === releaseChannel) {
      return "Discord Development";
    } else if ("canary" === releaseChannel) {
      return "Discord Canary";
    } else if ("ptb" === releaseChannel) {
      return "Discord PTB";
    } else {
      return "Discord";
    }
  },
  set: undefined,
});
Object.defineProperty(obj2, "version", { get: () => closure_10, set: undefined });
Object.defineProperty(obj2, "buildNumber", { get: () => closure_11, set: undefined });
Object.defineProperty(obj2, "moduleVersions", { get: () => closure_12, set: undefined });
Object.defineProperty(obj2, "parsedOSRelease", {
  get: () => {
    if (require("PlatformUtils").isPlatformEmbedded) {
      const parts = DiscordNative.os.release.split(".");
      let mapped = parts.map((item) => parseInt(item, 10));
    } else {
      mapped = [];
    }
    return mapped;
  },
  set: undefined,
});
obj2.copy = function copy(arg0) {
  closure_0 = arg0;
  return (async () => {
    if (v3 === 2) {
      v3 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        v3 = 2;
        if (0 === c1) {
          if (arg0 === 1) {
            v3 = 3;
            throw value;
          } else if (arg0 === 2) {
            v3 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else if (v3(dependencyMap[5]).isPlatformEmbedded) {
            clipboard = clipboard.clipboard;
            c1 = 1;
            v3 = 1;
            const obj4 = { value: clipboard.copy(closure_0), done: false };
            return obj4;
          }
        } else if (arg0 === 1) {
          v3 = 3;
          throw value;
        } else if (arg0 === 2) {
          v3 = 3;
          const obj = { value, done: true };
          return obj;
        }
        v3 = 3;
        return { value: "JSON", done: null };
      } catch (tmp9) {
        v3 = tmp;
        throw tmp9;
      }
    }
  })();
};
obj2.copyImage = function copyImage(arg0, arg1) {
  closure_0 = arg0;
  closure_1 = arg1;
  return (async () => {
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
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
            const obj3 = { value, done: true };
            return obj3;
          } else {
            dependencyMap = tmp5;
            closure_129_0 = undefined;
            closure_129_1 = undefined;
            closure_129_2 = undefined;
            tmp2(38)(closure_0(1381).isPlatformEmbedded, "Copy image method called outside native app");
            tmp2(38)(typeof DiscordNative.clipboard.copyImage === "function", "Copy image not supported");
            c3 = 1;
            c4 = 1;
            const obj4 = { value: getImageData(closure_0), done: false };
            return obj4;
          }
        } else if (1 === tmp5) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            closure_129_0 = value;
            closure_129_1 = closure_0(6647).decideFileExtension(closure_130_0, closure_130_1);
            if (null != closure_129_1) {
              if (set2.has(closure_129_1)) {
                closure_0 = closure_130_1;
                if (closure_130_1 == null) {
                  const _HermesInternal2 = HermesInternal;
                  closure_0 = "image/" + closure_129_1;
                }
                c3 = 2;
                c4 = 1;
                const obj6 = {
                  value: (function transcodeImageToPng() {
                    const self = this;
                    const apply = closure_1_28.apply;
                    if (typeof apply === "unknown") {
                      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                    } else {
                      applyArgumentsResult = apply(self, arguments);
                    }
                    return applyArgumentsResult;
                  })(closure_129_0, closure_0),
                  done: false,
                };
                return obj6;
              }
            }
            if (null == closure_129_1) {
              let combined = closure_130_0;
              closure_129_2 = combined;
              const clipboard2 = DiscordNative.clipboard;
              const _Buffer2 = Buffer;
              clipboard2.copyImage(Buffer.from(closure_129_0), closure_129_2);
              c3 = 4;
              c4 = 1;
            }
            const _HermesInternal = HermesInternal;
            combined = "image." + closure_129_1;
            const obj11 = closure_0(6647);
          }
        } else if (2 === tmp5) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj7 = { value, done: true };
            return obj7;
          } else {
            closure_129_0 = value;
            const clipboard = DiscordNative.clipboard;
            const _Buffer = Buffer;
            c3 = 3;
            c4 = 1;
            const obj8 = { value: clipboard.copyImage(Buffer.from(closure_129_0), "image.png"), done: false };
            return obj8;
          }
        } else if (3 === tmp5) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj9 = { value, done: true };
            return obj9;
          } else {
            c4 = 3;
            const obj10 = { value: undefined, done: true };
            return obj10;
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          c4 = 3;
          return { value: "JSON", done: null };
        }
      } catch (tmp41) {
        c4 = tmp;
        throw tmp41;
      }
    }
  })();
};
obj2.copyImageBlob = function copyImageBlob(arg0, arg1) {
  closure_0 = arg0;
  closure_1 = arg1;
  return (async () => {
    if (c3 === 2) {
      c3 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        c3 = 2;
        if (0 === c2) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_1 = tmp5;
            closure_128_0 = undefined;
            c2 = 1;
            c3 = 1;
            const obj4 = { value: tmp2.arrayBuffer(), done: false };
            return obj4;
          }
        } else if (1 === tmp5) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            closure_128_0 = value;
            clipboard = clipboard.clipboard;
            const _Buffer = Buffer;
            c2 = 2;
            c3 = 1;
            const obj6 = { value: clipboard.copyImage(Buffer.from(closure_128_0), closure_129_1), done: false };
            return obj6;
          }
        } else if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          c3 = 3;
          return { value: "JSON", done: null };
        }
      } catch (tmp13) {
        c3 = tmp;
        throw tmp13;
      }
    }
  })();
};
obj2.canSaveImage = function canSaveImage(uri, contentType) {
  if (null != uri) {
    if (require("PlatformUtils").isPlatformEmbedded) {
      const decideFileExtensionResult = FileExtensionUtils.decideFileExtension(uri, contentType);
      let hasItem = null == decideFileExtensionResult;
      if (!hasItem) {
        hasItem = set2.has(decideFileExtensionResult);
      }
      return hasItem;
    }
  }
  return false;
};
obj2.saveImage = function saveImage(arg0, arg1, arg2) {
  closure_0 = arg0;
  closure_1 = arg1;
  closure_2 = arg2;
  return (async () => {
    if (c10 === 2) {
      c10 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp7 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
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
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_5 = tmp5;
            closure_133_0 = undefined;
            closure_133_1 = undefined;
            let directory;
            closure_133_3 = undefined;
            closure_133_4 = undefined;
            closure_133_5 = undefined;
            png(38)(unknown(1381).isPlatformEmbedded, "Save image method called outside native app");
            const tmp84 = png(38);
            let tmp54 = closure_0;
            const toURLSafeResult = png(1382).toURLSafe(closure_0);
            if (null == toURLSafeResult) {
              c10 = 3;
              const obj4 = { value: constants.ERRORED, done: true };
              return obj4;
            } else {
              const parts = toURLSafeResult.pathname.split("/");
              const arr = parts.pop();
              unknown = arr;
              if (arr == null) {
                unknown = "unknown";
              }
              closure_133_0 = unknown;
              const str = sanitizeFilename(unknown);
              closure_133_0 = str;
              const searchParams = toURLSafeResult.searchParams;
              let str2 = searchParams.get("format");
              if (null != str2) {
                str2 = str2.replace(closure_1_21, "").toLowerCase();
                if (str2.length > 0) {
                  const _HermesInternal2 = HermesInternal;
                  closure_133_0 = "" + str.replace(closure_1_22, "") + "." + str2;
                }
                const str3 = str2.replace(closure_1_21, "");
              } else if (!str.includes(".")) {
                const decideFileExtensionResult = unknown(6647).decideFileExtension(tmp54, closure_1);
                dependencyMap = decideFileExtensionResult;
                png = dependencyMap;
                if (dependencyMap == null) {
                  png = "png";
                }
                const _HermesInternal = HermesInternal;
                closure_133_0 = "" + str + "." + png;
                const obj9 = unknown(6647);
              }
              tmp54 = getImageData(tmp54);
              c9 = 1;
              c10 = 1;
            }
            const obj13 = png(1382);
          }
        } else if (1 === tmp8) {
          if (arg0 === 1) {
            c10 = 3;
            throw value;
          } else if (arg0 === 2) {
            c10 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            closure_133_3 = value;
            const _Buffer = Buffer;
            closure_133_4 = Buffer.from(closure_133_3);
            const Storage2 = unknown(510).Storage;
            closure_133_5 = Storage2.get(lastImageSaveDirectory);
            if (typeof closure_133_5 !== "string") {
              closure_133_5 = undefined;
            }
            if (typeof tmp3.fileManager.saveWithDialog2 === "function") {
              const fileManager = tmp3.fileManager;
              c3 = closure_133_5;
              if (closure_133_5 == null) {
                c3 = undefined;
              }
              c9 = 3;
              c10 = 1;
              const obj6 = { value: fileManager.saveWithDialog2(closure_133_4, closure_133_0, c3), done: false };
              return obj6;
            } else {
              c8 = 1;
              const fileManager2 = tmp3.fileManager;
              c4 = closure_133_5;
              if (closure_133_5 == null) {
                c4 = undefined;
              }
              c9 = 4;
              c10 = 1;
              const obj7 = { value: fileManager2.saveWithDialog(closure_133_4, closure_133_0, c4), done: false };
              return obj7;
            }
          }
        } else if (2 === tmp8) {
          c8 = 0;
          c10 = 3;
          const obj8 = { value: constants.ERRORED, done: true };
          return obj8;
        } else {
          if (3 === tmp8) {
            if (arg0 === 1) {
              c10 = 3;
              throw value;
            } else if (arg0 === 2) {
              c10 = 3;
              const obj10 = { value, done: true };
              return obj10;
            } else {
              closure_133_1 = value;
              if (null == value) {
                c10 = 3;
                const obj11 = { value: constants.ERRORED, done: true };
                return obj11;
              } else if (closure_133_1.canceledByUser) {
                c10 = 3;
                const obj12 = { value: constants.CANCELED, done: true };
                return obj12;
              } else {
                directory = closure_133_1.directory;
              }
            }
          } else if (arg0 === 1) {
            c10 = 3;
            throw value;
          } else if (arg0 === 2) {
            c8 = 0;
            c10 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            directory = value;
            c8 = 0;
          }
          if (null != directory) {
            if ("" !== directory) {
              const Storage = unknown(510).Storage;
              const result = Storage.set(lastImageSaveDirectory, directory);
              const SAVED = constants.SAVED;
            }
            c10 = 3;
          }
          const ERRORED = constants.ERRORED;
        }
      } catch (tmp56) {
        closure_7 = tmp56;
        if (tmp4 === c8) {
          c10 = tmp2;
          throw tmp56;
        } else {
          c9 = tmp;
        }
      }
    }
  })();
};
obj2.saveFile = function saveFile(arg0, arg1) {
  closure_0 = arg0;
  closure_1 = arg1;
  return (async () => {
    if (c5 === 2) {
      c5 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp5 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        c5 = 2;
        if (0 === c4) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_3 = tmp2;
            closure_130_0 = undefined;
            closure_130_1 = undefined;
            closure_130_2 = undefined;
            closure_130_3 = undefined;
            closure_1(tmp3[3])(unknown(tmp3[5]).isPlatformEmbedded, "Save file method called outside native app");
            const tmp29 = closure_1(tmp3[3]);
            const toURLSafeResult = closure_1(tmp3[12]).toURLSafe(closure_0);
            if (null == toURLSafeResult) {
              c5 = 3;
              return { value: null, done: true };
            } else {
              if (closure_1 == null) {
                const parts = toURLSafeResult.pathname.split("/");
                closure_1 = parts.pop();
              }
              unknown = closure_1;
              if (closure_1 == null) {
                unknown = "unknown";
              }
              closure_130_0 = unknown;
              if (null == closure_1) {
                closure_130_0 = sanitizeFilename(tmp19);
              }
              c4 = 1;
              c5 = 1;
              const obj4 = { value: getFileData(closure_0), done: false };
              return obj4;
            }
            const obj8 = closure_1(tmp3[12]);
          }
        } else if (1 === tmp6) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            closure_130_1 = value;
            const _Buffer = Buffer;
            closure_130_2 = Buffer.from(closure_130_1);
            fileManager = fileManager.fileManager;
            c4 = 2;
            c5 = 1;
            const obj6 = { value: fileManager.saveWithDialog(closure_130_2, closure_130_0, undefined), done: false };
            return obj6;
          }
        } else if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 3;
          const obj7 = { value, done: true };
          return obj7;
        } else {
          closure_130_3 = value;
          let tmp9 = null;
          if (null != closure_130_3) {
            tmp9 = closure_130_3;
          }
          c5 = 3;
          const obj = { value: tmp9, done: true };
          return obj;
        }
      } catch (tmp22) {
        c5 = tmp;
        throw tmp22;
      }
    }
  })();
};
obj2.downloadMLModelFile = function downloadMLModelFile(arg0, arg1, arg2) {
  closure_0 = arg0;
  closure_1 = arg1;
  closure_2 = arg2;
  return (async () => {
    v1(38)(v3(1381).isPlatformEmbedded, "Download ML model file method called outside native app");
    v1(38)(null != v1(1382).toURLSafe(closure_0), "Could not download ML model, fileSrc was not a valid path");
    fileManager = fileManager.fileManager;
    await fileManager.maybeDownloadMLModelFile(closure_0, closure_1, closure_2);
    return value;
  })();
};
obj2.stopMLModelDownloads = function stopMLModelDownloads() {
  const fileManager = DiscordNative.fileManager;
  fileManager.stopMLModelDownloads();
};
obj2.canCheckMLModelFilesExist = function canCheckMLModelFilesExist() {
  return typeof DiscordNative.fileManager.checkMLModelFilesExist === "function";
};
obj2.checkMLModelFilesExist = function checkMLModelFilesExist(arg0) {
  closure_0 = arg0;
  return (async () => {
    fileManager = fileManager.fileManager;
    await fileManager.checkMLModelFilesExist(closure_0);
    return value;
  })();
};
obj2.cleanupUnusedMLModelFiles = function cleanupUnusedMLModelFiles(arg0) {
  closure_0 = arg0;
  return (async () => {
    fileManager = fileManager.fileManager;
    await fileManager.cleanupUnusedMLModelFiles(closure_0);
    return value;
  })();
};
obj2.downloadClipsFile = function downloadClipsFile(arg0, arg1, arg2) {
  closure_0 = arg0;
  closure_1 = arg1;
  closure_2 = arg2;
  return (async () => {
    v1(38)(v3(1381).isPlatformEmbedded, "Download clips file method called outside native app");
    v1(38)(null != v1(1382).toURLSafe(closure_0), "Could not download clips file, fileSrc was not a valid path");
    fileManager = fileManager.fileManager;
    await fileManager.maybeDownloadClipsFile(closure_0, closure_1, closure_2);
    return value;
  })();
};
obj2.canCheckClipsFilesExist = function canCheckClipsFilesExist() {
  return typeof DiscordNative.fileManager.checkClipsFilesExist === "function";
};
obj2.checkClipsFilesExist = function checkClipsFilesExist(arg0) {
  closure_0 = arg0;
  return (async () => {
    fileManager = fileManager.fileManager;
    await fileManager.checkClipsFilesExist(closure_0);
    return value;
  })();
};
obj2.cleanupUnusedClipsFiles = function cleanupUnusedClipsFiles(arg0) {
  closure_0 = arg0;
  return (async () => {
    fileManager = fileManager.fileManager;
    await fileManager.cleanupUnusedClipsFiles(closure_0);
    return value;
  })();
};
obj2.getClipsDataDirSync = function getClipsDataDirSync() {
  const fileManager = DiscordNative.fileManager;
  return fileManager.getClipsDataDirSync();
};
obj2.getClipsSentryDirSync = function getClipsSentryDirSync() {
  if (null != DiscordNative.fileManager.getClipsSentryDirSync) {
    const fileManager = DiscordNative.fileManager;
    return fileManager.getClipsSentryDirSync();
  }
};
obj2.downloadOpenH264 = function downloadOpenH264(arg0, arg1, arg2, arg3) {
  closure_0 = arg0;
  closure_1 = arg1;
  closure_2 = arg2;
  closure_3 = arg3;
  return (async () => {
    v1(38)(v3(1381).isPlatformEmbedded, "Download OpenH264 file method called outside native app");
    v1(38)(null != v1(1382).toURLSafe(closure_0), "Could not download OpenH264, fileSrc was not a valid path");
    fileManager = fileManager.fileManager;
    await fileManager.maybeDownloadOpenH264(closure_0, closure_1, closure_2, closure_3);
    return value;
  })();
};
obj2.cleanupUnusedOpenH264Files = function cleanupUnusedOpenH264Files(items) {
  closure_0 = items;
  return (async () => {
    fileManager = fileManager.fileManager;
    await fileManager.cleanupUnusedOpenH264Files(closure_0);
    return value;
  })();
};
obj2.getOpenH264LibraryPath = function getOpenH264LibraryPath() {
  if (require("PlatformUtils").isPlatformEmbedded) {
    const fileManager = DiscordNative.fileManager;
    const getOpenH264LibraryPathSync = fileManager.getOpenH264LibraryPathSync;
    let openH264LibraryPathSync;
    if (getOpenH264LibraryPathSync != null) {
      openH264LibraryPathSync = getOpenH264LibraryPathSync();
    }
    return openH264LibraryPathSync;
  }
};
obj2.canCopyImage = function canCopyImage() {
  if (require("PlatformUtils").isPlatformEmbedded) {
    if (typeof DiscordNative.clipboard.copyImage !== "function") {
      return false;
    } else {
      if (null != tmp) {
        const decideFileExtensionResult = FileExtensionUtils.decideFileExtension(tmp, undefined);
        if (null != decideFileExtensionResult) {
          if (!set.has(decideFileExtensionResult)) {
            if (!set1.has(decideFileExtensionResult)) {
              return false;
            }
          }
        }
        const tmp2Result = FileExtensionUtils;
      }
      return true;
    }
  } else {
    return false;
  }
};
obj2.cut = function cut() {
  if (require("PlatformUtils").isPlatformEmbedded) {
    const clipboard = DiscordNative.clipboard;
    clipboard.cut();
  }
};
obj2.paste = function paste() {
  if (require("PlatformUtils").isPlatformEmbedded) {
    const clipboard = DiscordNative.clipboard;
    clipboard.paste();
  }
};
obj2.readClipboard = function readClipboard() {
  let str = "";
  if (require("PlatformUtils").isPlatformEmbedded) {
    const clipboard = DiscordNative.clipboard;
    str = clipboard.read();
  }
  return str;
};
obj2.clipboardHasMixedContent = function clipboardHasMixedContent() {
  let isPlatformEmbedded = require("PlatformUtils").isPlatformEmbedded;
  if (isPlatformEmbedded) {
    const clipboard = DiscordNative.clipboard;
    const hasMixedContent = clipboard.hasMixedContent;
    let flag;
    if (hasMixedContent != null) {
      flag = hasMixedContent();
    }
    if (flag == null) {
      flag = false;
    }
    isPlatformEmbedded = flag;
  }
  return isPlatformEmbedded;
};
obj2.on = function on(arg0, arg1) {
  const ipc = DiscordNative.ipc;
  ipc.on(arg0, arg1);
};
obj2.onIPC = function onIPC(arg0, arg1) {
  const ipc = DiscordNative.ipc;
  ipc.on(arg0, arg1);
};
obj2.invoke = function invoke(arg0) {
  const ipc = DiscordNative.ipc;
  items = [arg0, ...HermesBuiltin.copyRestArgs()];
  return ipc.invoke.apply(items);
};
obj2.invokeIPC = function invokeIPC(arg0) {
  const ipc = DiscordNative.ipc;
  items = [arg0, ...HermesBuiltin.copyRestArgs()];
  return ipc.invoke.apply(items);
};
obj2.send = function send(arg0) {
  const ipc = DiscordNative.ipc;
  items = [arg0, ...HermesBuiltin.copyRestArgs()];
  ipc.send.apply(items);
};
obj2.sendIPC = function sendIPC(APP_BADGE_SET) {
  const ipc = DiscordNative.ipc;
  items = [APP_BADGE_SET, ...HermesBuiltin.copyRestArgs()];
  ipc.send.apply(items);
};
obj2.isIPCReady = function isIPCReady() {
  if (require("PlatformUtils").isPlatformEmbedded) {
    try {
      let ipc;
      if (DiscordNative != null) {
        ipc = DiscordNative.ipc;
      }
      let tmp4 = null != ipc;
      if (tmp4) {
        tmp4 = typeof DiscordNative.ipc.send === "function";
      }
      return tmp4;
    } catch (err) {
      return false;
    }
  } else {
    return true;
  }
};
obj2.waitForIPCReady = function waitForIPCReady() {
  let _window = arg1;
  if (arg1 === undefined) {
    _window = window;
  }
  const self = this;
  return (async () => {
    if (c3 === 2) {
      c3 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        c3 = 2;
        if (0 === c2) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            c1 = 1;
            closure_0 = tmp2;
            closure_128_0 = undefined;
            const _Date2 = Date;
            const timestamp = Date.now();
            closure_128_0 = timestamp;
            const _Date3 = Date;
            if (Date.now() - timestamp < num) {
              if (closure_129_2.isIPCReady()) {
                c3 = 3;
                return { value: true, done: true };
              } else {
                const promise = new Promise((arg0) => closure_1_1.requestAnimationFrame(arg0));
                c2 = 1;
                c3 = 1;
                const obj4 = { value: promise, done: false };
                return obj4;
              }
            } else {
              c3 = 3;
            }
          }
        } else if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 !== 2) {
          const _Date = Date;
        }
        c3 = 3;
        const obj = { value, done: true };
        return obj;
      } catch (tmp19) {
        c3 = tmp;
        throw tmp19;
      }
    }
  })();
};
obj2.flashFrame = function flashFrame(arg0) {
  const _window = DiscordNative.window;
  _window.flashFrame(arg0);
};
obj2.webAuthnRegister = function webAuthnRegister(arg0) {
  closure_0 = arg0;
  return (async () => {
    const nativeModules = DiscordNative.nativeModules;
    await nativeModules.ensureModule("discord_webauthn");
    const webAuthn = DiscordNative.webAuthn;
    await webAuthn.webAuthnRegister(closure_128_0);
    return value;
  })();
};
obj2.webAuthnAuthenticate = function webAuthnAuthenticate(arg0) {
  closure_0 = arg0;
  return (async () => {
    const nativeModules = DiscordNative.nativeModules;
    await nativeModules.ensureModule("discord_webauthn");
    const webAuthn = DiscordNative.webAuthn;
    await webAuthn.webAuthnAuthenticate(closure_128_0);
    return value;
  })();
};
obj2.minimize = function minimize(arg0) {
  const _window = DiscordNative.window;
  _window.minimize(arg0);
};
obj2.restore = function restore(arg0) {
  const _window = DiscordNative.window;
  _window.restore(arg0);
};
obj2.maximize = function maximize(arg0) {
  const _window = DiscordNative.window;
  _window.maximize(arg0);
};
obj2.focus = function focus(arg0) {
  let flag = arg1;
  if (arg1 === undefined) {
    flag = false;
  }
  let isWindowsResult = flag;
  if (flag) {
    isWindowsResult = require("PlatformUtils").isWindows();
    const obj = require("PlatformUtils");
  }
  if (isWindowsResult) {
    const self = this;
    this.minimize(null);
  }
  const _window = DiscordNative.window;
  _window.focus(flag, arg0);
};
obj2.blur = function blur() {
  if (require("PlatformUtils").isPlatformEmbedded) {
    if (null != DiscordNative.window.blur) {
      const _window = DiscordNative.window;
      _window.blur();
    }
  }
  window.blur();
};
obj2.fullscreen = function fullscreen(arg0) {
  const _window = DiscordNative.window;
  _window.fullscreen(arg0);
};
obj2.close = function close(arg0) {
  const _window = DiscordNative.window;
  _window.close(arg0);
};
obj2.clearNavigationHistory = function clearNavigationHistory() {
  backwardCompatSend(IPCEvents.IPCEvents.NAVIGATION_HISTORY_CLEAR);
};
obj2.setAlwaysOnTop = function setAlwaysOnTop(arg0, arg1) {
  if (typeof DiscordNative.window.setAlwaysOnTop === "function") {
    const _window = tmp.window;
    _window.setAlwaysOnTop(arg0, arg1);
  }
};
obj2.isAlwaysOnTop = function isAlwaysOnTop(arg0) {
  closure_0 = arg0;
  return (async () => {
    if (c2 === 2) {
      c2 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        c2 = 2;
        if (0 === c1) {
          if (arg0 === 1) {
            c2 = 3;
            throw value;
          } else if (arg0 === 2) {
            c2 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_0 = tmp2;
            closure_128_0 = false;
            if (typeof DiscordNative.window.isAlwaysOnTop === "function") {
              const _window = DiscordNative.window;
              c1 = 1;
              c2 = 1;
              const obj4 = { value: _window.isAlwaysOnTop(closure_0), done: false };
              return obj4;
            } else {
              c2 = 3;
            }
          }
        } else if (arg0 === 1) {
          c2 = 3;
          throw value;
        } else if (arg0 !== 2) {
          closure_128_0 = value;
        }
        c2 = 3;
        const obj = { value, done: true };
        return obj;
      } catch (tmp10) {
        c2 = tmp;
        throw tmp10;
      }
    }
  })();
};
obj2.showInactive = function showInactive(arg0) {
  let showInactive;
  if (DiscordNative != null) {
    const _window = DiscordNative.window;
    if (_window != null) {
      showInactive = _window.showInactive;
    }
  }
  if (typeof showInactive === "function") {
    const _window2 = DiscordNative.window;
    _window2.showInactive(arg0);
  }
};
obj2.setMinimumSize = function setMinimumSize(arg0, arg1) {
  if (DiscordNative != null) {
    const _window = DiscordNative.window;
    if (_window != null) {
      const setMinimumSize = _window.setMinimumSize;
      if (setMinimumSize != null) {
        setMinimumSize(arg0, arg1);
      }
    }
  }
};
obj2.setTrafficLightPosition = function setTrafficLightPosition(arg0) {
  if (require("PlatformUtils").isPlatformEmbedded) {
    if ("darwin" === tmpResult.getPlatformName()) {
      try {
        const self = this;
        this.sendIPC(IPCEvents.IPCEvents.WINDOW_SET_TRAFFIC_LIGHT_POSITION, arg0);
      } catch (err) {}
    }
    tmpResult = require("PlatformUtils");
  }
};
obj2.setTrafficLightAppearance = function setTrafficLightAppearance(arg0, arg1) {
  if (require("PlatformUtils").isPlatformEmbedded) {
    if ("darwin" === tmpResult.getPlatformName()) {
      try {
        const self = this;
        this.sendIPC(IPCEvents.IPCEvents.WINDOW_SET_TRAFFIC_LIGHT_APPEARANCE, arg0, arg1);
      } catch (err) {}
    }
    tmpResult = require("PlatformUtils");
  }
};
obj2.purgeMemory = function purgeMemory() {
  if (require("PlatformUtils").isPlatformEmbedded) {
    const processUtils = DiscordNative.processUtils;
    processUtils.purgeMemory();
  }
};
obj2.updateCrashReporter = function updateCrashReporter(arg0) {
  const crashReporter = DiscordNative.crashReporter;
  crashReporter.updateCrashReporter(arg0);
};
obj2.triggerJSException = function triggerJSException(arg0) {
  const crashReporter = DiscordNative.crashReporter;
  crashReporter.triggerJSException(arg0);
};
obj2.flushDNSCache = function flushDNSCache() {
  if (require("PlatformUtils").isPlatformEmbedded) {
    const processUtils = DiscordNative.processUtils;
    processUtils.flushDNSCache();
  }
};
obj2.supportsFeature = function supportsFeature(arg0) {
  const features = DiscordNative.features;
  return features.supports(arg0);
};
obj2.getEnableHardwareAcceleration = function getEnableHardwareAcceleration() {
  const isPlatformEmbedded = require("PlatformUtils").isPlatformEmbedded;
  let enableHardwareAcceleration = !isPlatformEmbedded;
  if (isPlatformEmbedded) {
    const gpuSettings = DiscordNative.gpuSettings;
    enableHardwareAcceleration = gpuSettings.getEnableHardwareAcceleration();
  }
  return enableHardwareAcceleration;
};
obj2.setEnableHardwareAcceleration = function setEnableHardwareAcceleration(arg0) {
  const gpuSettings = DiscordNative.gpuSettings;
  const result = gpuSettings.setEnableHardwareAcceleration(arg0);
};
obj2.setOpenH264Enabled = function setOpenH264Enabled(arg0) {
  if (DiscordNative != null) {
    const settings = DiscordNative.settings;
    if (settings != null) {
      if (settings.set != null) {
        const result = set("openH264Enabled", arg0);
      }
    }
  }
};
obj2.setChromiumSwitches = function setChromiumSwitches(arg0) {
  const gpuSettings = DiscordNative.gpuSettings;
  gpuSettings.setChromiumSwitches(arg0);
};
obj2.updatePhoenix = function updatePhoenix() {
  let updatePhoenixResult;
  if (DiscordNative != null) {
    const app = DiscordNative.app;
    const updatePhoenix = app.updatePhoenix;
    if (updatePhoenix != null) {
      updatePhoenixResult = updatePhoenix();
    }
  }
  if (updatePhoenixResult == null) {
    updatePhoenixResult = Promise.resolve(undefined);
  }
  return updatePhoenixResult;
};
obj2.canSwitchDistribution = function canSwitchDistribution() {
  let prop;
  if (DiscordNative != null) {
    prop = DiscordNative.app.beginDistributionSwitch;
  }
  return typeof prop === "function";
};
obj2.beginDistributionSwitch = function beginDistributionSwitch(arg0) {
  let result;
  if (DiscordNative != null) {
    const app = DiscordNative.app;
    const beginDistributionSwitch = app.beginDistributionSwitch;
    if (beginDistributionSwitch != null) {
      result = beginDistributionSwitch(arg0);
    }
  }
  if (result == null) {
    result = Promise.resolve(undefined);
  }
  return result;
};
obj2.finishDistributionSwitch = function finishDistributionSwitch(arg0) {
  let result;
  if (DiscordNative != null) {
    const app = DiscordNative.app;
    const finishDistributionSwitch = app.finishDistributionSwitch;
    if (finishDistributionSwitch != null) {
      result = finishDistributionSwitch(arg0);
    }
  }
  if (result == null) {
    result = Promise.resolve();
  }
  return result;
};
obj2.isPhoenixInstalled = function isPhoenixInstalled() {
  let isPhoenixInstalledResult;
  if (DiscordNative != null) {
    const app = DiscordNative.app;
    const isPhoenixInstalled = app.isPhoenixInstalled;
    if (isPhoenixInstalled != null) {
      isPhoenixInstalledResult = isPhoenixInstalled();
    }
  }
  if (isPhoenixInstalledResult == null) {
    isPhoenixInstalledResult = Promise.resolve(undefined);
  }
  return isPhoenixInstalledResult;
};
obj2.selectLauncherDistribution = function selectLauncherDistribution(arg0) {
  let launcherDistribution;
  if (DiscordNative != null) {
    const app = DiscordNative.app;
    const selectLauncherDistribution = app.selectLauncherDistribution;
    if (selectLauncherDistribution != null) {
      launcherDistribution = selectLauncherDistribution(arg0);
    }
  }
  if (launcherDistribution == null) {
    launcherDistribution = Promise.resolve(undefined);
  }
  return launcherDistribution;
};
obj2.canInstallPhoenix = function canInstallPhoenix() {
  return (async () => {
    if (c0 === 2) {
      c0 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        c0 = 2;
        if (0 === c1) {
          if (arg0 === 1) {
            c0 = 3;
            throw value;
          } else if (arg0 === 2) {
            c0 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            app = undefined;
            if (app != null) {
              app = app.app;
            }
            let updatePhoenix;
            if (app != null) {
              updatePhoenix = app.updatePhoenix;
            }
            let tmp8 = null != updatePhoenix;
            if (tmp8) {
              tmp8 = null != app.canInstallPhoenix;
            }
            if (tmp8) {
              c1 = 1;
              c0 = 1;
              const obj4 = { value: app.canInstallPhoenix(), done: false };
              return obj4;
            } else {
              c0 = 3;
            }
          }
        } else if (arg0 === 1) {
          c0 = 3;
          throw value;
        }
        c0 = 3;
        const obj = { value, done: true };
        return obj;
      } catch (tmp10) {
        c0 = tmp;
        throw tmp10;
      }
    }
  })();
};
obj2.getOpenOnStart = function getOpenOnStart() {
  return (async (arg0) => {
    app = app.app;
    const getOpenOnStart = app.getOpenOnStart;
    if (getOpenOnStart != null) {
      const openOnStart = getOpenOnStart();
    }
    await openOnStart;
    if (1 === tmp4) {
      if (arg0 === 1) {
        c3 = 3;
        throw value;
      } else if (arg0 === 2) {
        c3 = 3;
        return { value, done: true };
      }
    } else if (arg0 === 1) {
      c3 = 3;
      throw value;
    } else if (arg0 === 2) {
      c3 = 3;
      return { value, done: true };
    } else if (value == null) {
      const settings = closure_129_6.settings;
      c2 = 1;
      c3 = 1;
      return { value: settings.get("OPEN_ON_STARTUP", true), done: false };
    }
    return value;
  })();
};
obj2.getGPUDriverVersions = function getGPUDriverVersions() {
  if (obj.isWindows()) {
    const self = this;
    if (null != this.getDiscordUtils().getGPUDriverVersions) {
      const discordUtils = self.getDiscordUtils();
      let gPUDriverVersions = discordUtils.getGPUDriverVersions();
    }
    return gPUDriverVersions;
  }
  gPUDriverVersions = Promise.resolve(Object.freeze({}));
};
obj2.setZoomFactor = function setZoomFactor(arg0) {
  let flag = require("PlatformUtils").isPlatformEmbedded;
  if (flag) {
    const _window = DiscordNative.window;
    _window.setZoomFactor(arg0);
    flag = true;
  }
  return flag;
};
obj2.setBackgroundThrottling = function setBackgroundThrottling(arg0) {
  if (null != DiscordNative.window.setBackgroundThrottling) {
    const _window = DiscordNative.window;
    const result = _window.setBackgroundThrottling(arg0);
  } else {
    const webContents = DiscordNative.window.webContents;
    const result1 = webContents.setBackgroundThrottling(arg0);
  }
};
obj2.setFocusable = function setFocusable(arg0, arg1) {
  if (typeof DiscordNative.window.setFocusable === "function") {
    const _window = tmp.window;
    _window.setFocusable(arg0, arg1);
  }
};
obj2.pauseFrameEvictor = function pauseFrameEvictor() {
  const app = DiscordNative.app;
  const pauseFrameEvictor = app.pauseFrameEvictor;
  if (pauseFrameEvictor != null) {
    pauseFrameEvictor();
  }
};
obj2.unpauseFrameEvictor = function unpauseFrameEvictor() {
  const app = DiscordNative.app;
  const unpauseFrameEvictor = app.unpauseFrameEvictor;
  if (unpauseFrameEvictor != null) {
    unpauseFrameEvictor();
  }
};
obj2.getPreferredSystemLanguages = function getPreferredSystemLanguages() {
  const app = DiscordNative.app;
  const getPreferredSystemLanguages = app.getPreferredSystemLanguages;
  let preferredSystemLanguages;
  if (getPreferredSystemLanguages != null) {
    preferredSystemLanguages = getPreferredSystemLanguages();
  }
  return preferredSystemLanguages;
};
obj2.getSystemUIDirection = function getSystemUIDirection() {
  const app = DiscordNative.app;
  const getSystemUIDirection = app.getSystemUIDirection;
  let systemUIDirection;
  if (getSystemUIDirection != null) {
    systemUIDirection = getSystemUIDirection();
  }
  return systemUIDirection;
};
obj2.getPidFromDesktopSource = function getPidFromDesktopSource(str) {
  if (obj.isDesktop()) {
    const self = this;
    if (null != this.getDiscordUtils().getPidFromWindowHandle) {
      let parts;
      if (str != null) {
        parts = str.split(":");
      }
      let first;
      if (parts != null) {
        first = parts[0];
      }
      if ("window" === first) {
        let str5;
        if (parts != null) {
          str5 = parts[1];
        }
        if (str5 == null) {
          str5 = "";
        }
        const discordUtils = self.getDiscordUtils();
        const pidFromWindowHandle = discordUtils.getPidFromWindowHandle(str5);
        let tmp6 = null;
        if (null != pidFromWindowHandle) {
          tmp6 = null;
          if (0 !== pidFromWindowHandle) {
            tmp6 = pidFromWindowHandle;
          }
        }
        return tmp6;
      } else {
        if (first.startsWith("screen")) {
          let tmp4 = 1;
        } else {
          tmp4 = null;
        }
        return tmp4;
      }
    }
  }
  return null;
};
obj2.getDesktopSourceFromPid = function getDesktopSourceFromPid(arg0) {
  if (obj.isWindows()) {
    const self = this;
    if (null != this.getDiscordUtils().getWindowHandleFromPid) {
      if (null != arg0) {
        const discordUtils = self.getDiscordUtils();
        const windowHandleFromPid = discordUtils.getWindowHandleFromPid(arg0);
        let joined = null;
        if (null != windowHandleFromPid) {
          joined = null;
          if (0 !== windowHandleFromPid.length) {
            items = ["window", windowHandleFromPid, "0"];
            joined = items.join(":");
          }
        }
        return joined;
      }
    }
  }
  return null;
};
obj2.generateSessionFromPid = function generateSessionFromPid(arg0) {
  const discordUtils = this.getDiscordUtils();
  return discordUtils.generateSessionFromPid(arg0);
};
obj2.getAudioPid = function getAudioPid(arg0) {
  const self = this;
  let audioPid = arg0;
  if (null != this.getDiscordUtils().getAudioPid) {
    audioPid = arg0;
    if (null != arg0) {
      const discordUtils = self.getDiscordUtils();
      audioPid = discordUtils.getAudioPid(arg0);
    }
  }
  return audioPid;
};
obj2.setForegroundProcess = function setForegroundProcess(arg0) {
  const setForegroundProcess = this.getDiscordUtils().setForegroundProcess;
  try {
    let setForegroundProcessResult = null != setForegroundProcess;
    if (setForegroundProcessResult) {
      setForegroundProcessResult = setForegroundProcess(arg0);
    }
    return setForegroundProcessResult;
  } catch (err) {
    return false;
  }
};
obj2.getDiscordMemoryUsage = function getDiscordMemoryUsage() {
  const getDiscordMemoryUsage = this.getDiscordUtils().getDiscordMemoryUsage;
  let discordMemoryUsage = null;
  if (null != getDiscordMemoryUsage) {
    discordMemoryUsage = getDiscordMemoryUsage();
  }
  return discordMemoryUsage;
};
obj2.getDiscordMemoryUsageElectronRenderer = function getDiscordMemoryUsageElectronRenderer() {
  const getDiscordMemoryUsageElectronRenderer = this.getDiscordUtils().getDiscordMemoryUsageElectronRenderer;
  let discordMemoryUsageElectronRenderer;
  if (getDiscordMemoryUsageElectronRenderer != null) {
    discordMemoryUsageElectronRenderer = getDiscordMemoryUsageElectronRenderer();
  }
  return discordMemoryUsageElectronRenderer;
};
obj2.getDiscordMemoryPrivateUsageElectronRenderer = function getDiscordMemoryPrivateUsageElectronRenderer() {
  const getDiscordMemoryPrivUsageElectronRenderer = this.getDiscordUtils().getDiscordMemoryPrivUsageElectronRenderer;
  let discordMemoryPrivUsageElectronRenderer;
  if (getDiscordMemoryPrivUsageElectronRenderer != null) {
    discordMemoryPrivUsageElectronRenderer = getDiscordMemoryPrivUsageElectronRenderer();
  }
  return discordMemoryPrivUsageElectronRenderer;
};
obj2.getDiscordMemoryUsageElectronProcessTypeDetails = function getDiscordMemoryUsageElectronProcessTypeDetails() {
  const getDiscordMemoryUsageElectronProcessTypeDetails =
    this.getDiscordUtils().getDiscordMemoryUsageElectronProcessTypeDetails;
  let discordMemoryUsageElectronProcessTypeDetails;
  if (getDiscordMemoryUsageElectronProcessTypeDetails != null) {
    discordMemoryUsageElectronProcessTypeDetails = getDiscordMemoryUsageElectronProcessTypeDetails();
  }
  return discordMemoryUsageElectronProcessTypeDetails;
};
obj2.enablePerfMemoryHooks = function enablePerfMemoryHooks(arg0) {
  const enablePerfMemoryHooks = this.getDiscordUtils().enablePerfMemoryHooks;
  let result;
  if (enablePerfMemoryHooks != null) {
    result = enablePerfMemoryHooks(arg0);
  }
  return result;
};
obj2.disablePerfMemoryHooks = function disablePerfMemoryHooks() {
  const disablePerfMemoryHooks = this.getDiscordUtils().disablePerfMemoryHooks;
  let result;
  if (disablePerfMemoryHooks != null) {
    result = disablePerfMemoryHooks();
  }
  return result;
};
obj2.getPerfAttributedMemory = function getPerfAttributedMemory() {
  const getPerfAttributedMemory = this.getDiscordUtils().getPerfAttributedMemory;
  let perfAttributedMemory;
  if (getPerfAttributedMemory != null) {
    perfAttributedMemory = getPerfAttributedMemory();
  }
  return perfAttributedMemory;
};
obj2.getPerfAttributedMemoryCallstacks = function getPerfAttributedMemoryCallstacks(arg0) {
  const getPerfAttributedMemoryCallstacks = this.getDiscordUtils().getPerfAttributedMemoryCallstacks;
  let perfAttributedMemoryCallstacks;
  if (getPerfAttributedMemoryCallstacks != null) {
    perfAttributedMemoryCallstacks = getPerfAttributedMemoryCallstacks(arg0);
  }
  return perfAttributedMemoryCallstacks;
};
obj2.getPerfAttributedMemoryStats = function getPerfAttributedMemoryStats() {
  const getPerfAttributedMemoryStats = this.getDiscordUtils().getPerfAttributedMemoryStats;
  let perfAttributedMemoryStats;
  if (getPerfAttributedMemoryStats != null) {
    perfAttributedMemoryStats = getPerfAttributedMemoryStats();
  }
  return perfAttributedMemoryStats;
};
obj2.startCPUProfiling = function startCPUProfiling(arg0) {
  const startCPUProfiling = this.getDiscordUtils().startCPUProfiling;
  let startCPUProfilingResult;
  if (startCPUProfiling != null) {
    startCPUProfilingResult = startCPUProfiling(arg0);
  }
  return startCPUProfilingResult;
};
obj2.stopCPUProfiling = function stopCPUProfiling() {
  const self = this;
  return (async () => {
    if (c2 === 2) {
      c2 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        c2 = 2;
        if (0 === c1) {
          if (arg0 === 1) {
            c2 = 3;
            throw value;
          } else if (arg0 === 2) {
            c2 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_0 = tmp4;
            closure_128_0 = undefined;
            const stopCPUProfiling = self.getDiscordUtils().stopCPUProfiling;
            let stopCPUProfilingResult;
            if (stopCPUProfiling != null) {
              stopCPUProfilingResult = stopCPUProfiling();
            }
            c1 = 1;
            c2 = 1;
            const obj4 = { value: stopCPUProfilingResult, done: false };
            return obj4;
          }
        } else if (arg0 === 1) {
          c2 = 3;
          throw value;
        } else if (arg0 === 2) {
          c2 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          closure_128_0 = value;
          if (null == closure_128_0) {
            const _Error = Error;
            const error = new Error("Failed to stop CPU profiling");
            Promise.reject(error);
          } else {
            const _JSON = JSON;
            const parsed = JSON.parse(closure_128_0);
          }
          c2 = 3;
        }
      } catch (tmp21) {
        c2 = tmp;
        throw tmp21;
      }
    }
  })();
};
obj2.gzipAndBase64Encode = function gzipAndBase64Encode(arg0) {
  const gzipAndBase64Encode = this.getDiscordUtils().gzipAndBase64Encode;
  let gzipAndBase64EncodeResult;
  if (gzipAndBase64Encode != null) {
    gzipAndBase64EncodeResult = gzipAndBase64Encode(arg0);
  }
  if (gzipAndBase64EncodeResult == null) {
    gzipAndBase64EncodeResult = Promise.resolve(null);
  }
  return gzipAndBase64EncodeResult;
};
obj2.showOpenDialog = function showOpenDialog(properties) {
  const fileManager = DiscordNative.fileManager;
  return fileManager.showOpenDialog({ properties });
};
obj2.flushStorageData = function flushStorageData() {
  if (require("PlatformUtils").isPlatformEmbedded) {
    let _Promise1 = new _Promise((fn, arg1) => {
      closure_0 = fn;
      closure_1 = arg1;
      if (null != DiscordNative.processUtils.flushStorageData) {
        const processUtils = DiscordNative.processUtils;
        processUtils.flushStorageData((arg0) => {
          if (null != arg0) {
            const _Error = Error;
            const error = new Error(arg0);
            let tmp2 = closure_1(error);
          } else {
            tmp2 = closure_0();
          }
          return tmp2;
        });
      } else {
        fn();
      }
    });
  } else {
    _Promise1 = _Promise.resolve();
  }
  return _Promise1;
};
obj2.flushCookies = function flushCookies() {
  if (require("PlatformUtils").isPlatformEmbedded) {
    let _Promise1 = new _Promise((fn, arg1) => {
      closure_0 = fn;
      closure_1 = arg1;
      if (null != DiscordNative.processUtils.flushCookies) {
        const processUtils = DiscordNative.processUtils;
        processUtils.flushCookies((arg0) => {
          if (null != arg0) {
            const _Error = Error;
            const error = new Error(arg0);
            let tmp2 = closure_1(error);
          } else {
            tmp2 = closure_0();
          }
          return tmp2;
        });
      } else {
        fn();
      }
    });
  } else {
    _Promise1 = _Promise.resolve();
  }
  return _Promise1;
};
obj2.setCrashInformation = function setCrashInformation(arg0, arg1) {
  let isPlatformEmbedded = require("PlatformUtils").isPlatformEmbedded;
  if (isPlatformEmbedded) {
    let setCrashInformation;
    if (DiscordNative != null) {
      const processUtils = DiscordNative.processUtils;
      if (processUtils != null) {
        setCrashInformation = processUtils.setCrashInformation;
      }
    }
    isPlatformEmbedded = null != setCrashInformation;
  }
  if (isPlatformEmbedded) {
    const processUtils2 = DiscordNative.processUtils;
    processUtils2.setCrashInformation(arg0, arg1);
  }
};
obj2.blockDisplaySleep = function blockDisplaySleep() {
  let blockDisplaySleepResult = null;
  if (require("PlatformUtils").isPlatformEmbedded) {
    blockDisplaySleepResult = null;
    if (null != DiscordNative.powerSaveBlocker) {
      const powerSaveBlocker = DiscordNative.powerSaveBlocker;
      blockDisplaySleepResult = powerSaveBlocker.blockDisplaySleep();
    }
  }
  return blockDisplaySleepResult;
};
obj2.unblockDisplaySleep = function unblockDisplaySleep(arg0) {
  let isPlatformEmbedded = require("PlatformUtils").isPlatformEmbedded;
  if (isPlatformEmbedded) {
    isPlatformEmbedded = null != DiscordNative.powerSaveBlocker;
  }
  if (isPlatformEmbedded) {
    const powerSaveBlocker = DiscordNative.powerSaveBlocker;
    powerSaveBlocker.unblockDisplaySleep(arg0);
  }
};
obj2.cleanupDisplaySleep = function cleanupDisplaySleep() {
  let isPlatformEmbedded = require("PlatformUtils").isPlatformEmbedded;
  if (isPlatformEmbedded) {
    isPlatformEmbedded = null != DiscordNative.powerSaveBlocker;
  }
  if (isPlatformEmbedded) {
    const powerSaveBlocker = DiscordNative.powerSaveBlocker;
    powerSaveBlocker.cleanupDisplaySleep();
  }
};
obj2.relaunch = function relaunch() {
  if (require("PlatformUtils").isPlatformEmbedded) {
    const app = DiscordNative.app;
    app.relaunch();
  }
};
obj2.makeChunkedRequest = function makeChunkedRequest(arg0, array, arg2) {
  _require = "" + require("HTTPUtils").getAPIBaseURL() + arg0;
  if (require("PlatformUtils").isPlatformEmbedded) {
    if (null == DiscordNative.http) {
      const _Error2 = Error;
      let error = new Error("HTTP module not available");
      return Promise.reject(error);
    } else {
      obj2 = { maxBps: 8000, chunkInterval: 50, contentType: "application/json" };
      const merged = Object.assign(arg2);
      ({ method: importDefault, token: dependencyMap, chunkInterval } = obj2);
      const contentType = obj2.contentType;
      let json = array;
      if ("application/json" === contentType) {
        const _JSON = JSON;
        json = JSON.stringify(array);
      }
      const result = obj2.maxBps * (chunkInterval / 1000);
      const _Math = Math;
      const rounded = Math.ceil(json.length / result);
      const _Array = Array;
      array = new Array(rounded);
      for (let num2 = 0; num2 < rounded; num2 = num2 + 1) {
        let result1 = num2 * result;
        array[num2] = json.substring(result1, result1 + result);
      }
      const promise = new Promise((arg0, arg1) => {
        closure_0 = arg0;
        closure_1 = arg1;
        if (null != DiscordNative.http) {
          const http = DiscordNative.http;
          const obj = { method, chunkInterval, contentType, token };
          const chunkedRequest = http.makeChunkedRequest(closure_0, array, obj, (arg0, status) => {
            if (null != arg0) {
              let tmp4 = closure_1(arg0);
            } else if (status.status >= 400) {
              const _Error = Error;
              const error = new Error(status.body);
              tmp4 = closure_1(error);
            } else {
              closure_0(status);
            }
            return tmp4;
          });
        }
      });
      return promise;
    }
  } else {
    let _Error = Error;
    const error1 = new Error("Not embedded!");
    return Promise.reject(error1);
  }
  let obj = require("HTTPUtils");
};
obj2.submitLiveCrashReport = function submitLiveCrashReport(arg0) {
  if (obj.isWindows()) {
    const self = this;
    if (null != this.getDiscordUtils().submitLiveCrashReport) {
      const crashReporterMetadata = self.getCrashReporterMetadata();
      const app = DiscordNative.app;
      let sentry;
      const releaseChannel = app.getReleaseChannel();
      if (crashReporterMetadata != null) {
        sentry = crashReporterMetadata.sentry;
      }
      const discordUtils = self.getDiscordUtils();
      obj2 = {};
      const merged = Object.assign(sentry);
      const merged1 = Object.assign(arg0);
      return discordUtils.submitLiveCrashReport(releaseChannel, obj2);
    }
  }
  return Promise.resolve();
};
obj2.crash = function crash(arg0) {
  const crash = this.getDiscordUtils().crash;
  let flag = null != crash;
  if (flag) {
    crash(arg0);
    flag = true;
  }
  return flag;
};
obj2.setApplicationBackgroundColor = function setApplicationBackgroundColor(arg0) {
  this.sendIPC(IPCEvents.IPCEvents.SETTINGS_UPDATE_BACKGROUND_COLOR, arg0);
};
obj2.initializeExitHook = function initializeExitHook() {
  const initializeExitHook = this.getDiscordUtils().initializeExitHook;
  if (null != initializeExitHook) {
    initializeExitHook();
  }
};
obj2.initializeWERHandler = function initializeWERHandler() {
  const initializeWERHandler = this.getDiscordUtils().initializeWERHandler;
  if (null != initializeWERHandler) {
    initializeWERHandler();
  }
};
obj2.pollQueueMetrics = function pollQueueMetrics(arg0) {
  const pollQueueMetrics = this.getDiscordUtils().pollQueueMetrics;
  if (null != pollQueueMetrics) {
    pollQueueMetrics(arg0);
  }
};
obj2.asyncify = function asyncify(arg0) {
  closure_0 = arg0;
  return new Promise((arg0) => {
    closure_0(arg0);
  });
};
obj2.IsGameDisplayModeUpdateSupported = function IsGameDisplayModeUpdateSupported() {
  return null != this.getDiscordUtils().gameDisplayModeUpdate;
};
obj2.GameDisplayModeUpdate = function GameDisplayModeUpdate(arg0) {
  const gameDisplayModeUpdate = this.getDiscordUtils().gameDisplayModeUpdate;
  let result = null != gameDisplayModeUpdate && null != arg0;
  if (result) {
    result = gameDisplayModeUpdate(arg0);
  }
  return result;
};
obj2.GameDisplayModeIsGameSupported = function GameDisplayModeIsGameSupported(arg0) {
  const gameDisplayModeIsSupported = this.getDiscordUtils().gameDisplayModeIsSupported;
  let result = null != gameDisplayModeIsSupported && null != arg0;
  if (result) {
    result = gameDisplayModeIsSupported(arg0);
  }
  return result;
};
obj2.GetWindowFullscreenTypeByPid = function GetWindowFullscreenTypeByPid(arg0, arg1, arg2) {
  const getWindowFullscreenTypeByPid = this.getDiscordUtils().getWindowFullscreenTypeByPid;
  let windowFullscreenTypeByPid = null;
  if (0 !== arg0) {
    windowFullscreenTypeByPid = null;
    if (null != getWindowFullscreenTypeByPid) {
      windowFullscreenTypeByPid = null;
      if (null != arg1) {
        windowFullscreenTypeByPid = getWindowFullscreenTypeByPid(arg0, arg1);
      }
    }
  }
  if (-1 === windowFullscreenTypeByPid) {
    windowFullscreenTypeByPid = null;
  }
  if (windowFullscreenTypeByPid == null) {
    windowFullscreenTypeByPid = arg2;
  }
  if (windowFullscreenTypeByPid == null) {
    windowFullscreenTypeByPid = Client.RunningProcessFullscreenType.UNKNOWN;
  }
  return windowFullscreenTypeByPid;
};
obj2.GetWindowFullscreenTypeExtraByPid = function GetWindowFullscreenTypeExtraByPid(arg0, arg1) {
  const getWindowFullscreenTypeExtraByPid = this.getDiscordUtils().getWindowFullscreenTypeExtraByPid;
  if (null != getWindowFullscreenTypeExtraByPid) {
    if (null != arg1) {
      let windowFullscreenTypeExtraByPid = getWindowFullscreenTypeExtraByPid(arg0, arg1);
    }
    return windowFullscreenTypeExtraByPid;
  }
  windowFullscreenTypeExtraByPid = { quns: Client.QueryUserNotificationState.QUNS_UNKNOWN };
};
obj2.SetGPUBoostEnabledByPid = function SetGPUBoostEnabledByPid(arg0, arg1) {
  const setGPUBoostEnabledByPid = this.getDiscordUtils().setGPUBoostEnabledByPid;
  let result = null != setGPUBoostEnabledByPid;
  if (result) {
    result = setGPUBoostEnabledByPid(arg0, arg1);
  }
  return result;
};
obj2.SetSystemServicePerformanceMonitorEnabled = function SetSystemServicePerformanceMonitorEnabled(arg0, arg1) {
  const setSystemServicePerformanceMonitorEnabled = this.getDiscordUtils().setSystemServicePerformanceMonitorEnabled;
  let result = null != setSystemServicePerformanceMonitorEnabled;
  if (result) {
    result = setSystemServicePerformanceMonitorEnabled(arg0, arg1);
  }
  return result;
};
obj2.GetSystemServicePerformanceMonitorSnapshot = function GetSystemServicePerformanceMonitorSnapshot(arg0) {
  closure_0 = arg0;
  const getSystemServicePerformanceMonitorSnapshot = this.getDiscordUtils().getSystemServicePerformanceMonitorSnapshot;
  if (null == getSystemServicePerformanceMonitorSnapshot) {
    const systemServiceNotAvailableError = new discord_common_DiscordNative.SystemServiceNotAvailableError();
    return Promise.reject(systemServiceNotAvailableError);
  } else {
    const promise = new Promise((arg0, arg1) => {
      closure_0 = arg1;
      const timeout = setTimeout(() => {
        const error = new Error("Timed out waiting for performance snapshot");
        return closure_0(error);
      }, 1000);
    });
    const promise3 = new Promise((arg0, arg1) => {
      closure_0 = arg0;
      closure_1 = arg1;
      getSystemServicePerformanceMonitorSnapshot(closure_0, (arg0) => {
        if ("null" !== arg0) {
          try {
            const _JSON = JSON;
            closure_0(JSON.parse(arg0));
          } catch (tmp11) {
            let tmp12Result = globalThis;
            const _Error2 = Error;
            if (tmp11 instanceof Error) {
              let message = tmp11.message;
            } else {
              const _String = String;
              message = String(tmp11);
            }
            const error = new Error("Invalid performance snapshot JSON: " + message);
            tmp12Result = closure_1(error);
          }
        } else {
          const _Error = Error;
          const error1 = new Error("Performance snapshot not available");
          closure_1(error1);
        }
      });
    });
    items = [promise3, promise];
    return Promise.race(items).finally(() => clearTimeout(closure_1));
  }
};
obj2.IsHardwareAcceleratedGPUSchedulingEnabled = function IsHardwareAcceleratedGPUSchedulingEnabled() {
  const isHardwareAcceleratedGPUSchedulingEnabled = this.getDiscordUtils().isHardwareAcceleratedGPUSchedulingEnabled;
  let result = null != isHardwareAcceleratedGPUSchedulingEnabled;
  if (result) {
    result = isHardwareAcceleratedGPUSchedulingEnabled();
  }
  return result;
};
obj2.AcquireGlobalLock = function AcquireGlobalLock(arg0) {
  const acquireGlobalLock = this.getDiscordUtils().acquireGlobalLock;
  if (null != acquireGlobalLock) {
    return acquireGlobalLock(arg0);
  }
};
obj2.SetServiceChannel = function SetServiceChannel(arg0) {
  const setServiceChannel = this.getDiscordUtils().setServiceChannel;
  if (null != setServiceChannel) {
    setServiceChannel(arg0);
  }
};
obj2.IsSystemServiceInstalled = function IsSystemServiceInstalled() {
  const isSystemServiceInstalled = this.getDiscordUtils().isSystemServiceInstalled;
  return null != isSystemServiceInstalled ? isSystemServiceInstalled() : undefined;
};
obj2.CanSystemServiceBeInstalled = function CanSystemServiceBeInstalled() {
  const canSystemServiceBeInstalled = this.getDiscordUtils().canSystemServiceBeInstalled;
  return null != canSystemServiceBeInstalled ? canSystemServiceBeInstalled() : undefined;
};
obj2.InstallSystemService = function InstallSystemService() {
  const installSystemService = this.getDiscordUtils().installSystemService;
  if (null != installSystemService) {
    let installSystemServiceResult = installSystemService();
  } else {
    const _Error = Error;
    const error = new Error("System service native not available");
    installSystemServiceResult = Promise.reject(error);
  }
  return installSystemServiceResult;
};
obj2.DoesSystemServiceHaveUpdate = function DoesSystemServiceHaveUpdate() {
  const doesSystemServiceHaveUpdate = this.getDiscordUtils().doesSystemServiceHaveUpdate;
  if (null != doesSystemServiceHaveUpdate) {
    let result = doesSystemServiceHaveUpdate();
  } else {
    const _Error = Error;
    const error = new Error("System service native not available");
    result = Promise.reject(error);
  }
  return result;
};
obj2.UpdateSystemService = function UpdateSystemService() {
  const updateSystemService = this.getDiscordUtils().updateSystemService;
  if (null != updateSystemService) {
    let updateSystemServiceResult = updateSystemService();
  } else {
    const _Error = Error;
    const error = new Error("System service native not available");
    updateSystemServiceResult = Promise.reject(error);
  }
  return updateSystemServiceResult;
};
obj2.UninstallSystemService = function UninstallSystemService() {
  const uninstallSystemService = this.getDiscordUtils().uninstallSystemService;
  if (null != uninstallSystemService) {
    let result = uninstallSystemService();
  } else {
    const _Error = Error;
    const error = new Error("System service native not available");
    result = Promise.reject(error);
  }
  return result;
};
obj2.InputEventServiceSetStatusCallback = function InputEventServiceSetStatusCallback(arg0) {
  const inputEventServiceSetStatusCallback = this.getDiscordUtils().inputEventServiceSetStatusCallback;
  if (null != inputEventServiceSetStatusCallback) {
    const result = inputEventServiceSetStatusCallback(arg0);
  }
};
obj2.InputEventServiceSetAllowed = function InputEventServiceSetAllowed(arg0) {
  const inputEventServiceSetAllowed = this.getDiscordUtils().inputEventServiceSetAllowed;
  if (null != inputEventServiceSetAllowed) {
    return inputEventServiceSetAllowed(arg0);
  }
};
obj2.ToolServiceSetStatusCallback = function ToolServiceSetStatusCallback(arg0) {
  const toolServiceSetStatusCallback = this.getDiscordUtils().toolServiceSetStatusCallback;
  if (null != toolServiceSetStatusCallback) {
    const result = toolServiceSetStatusCallback(arg0);
  }
};
obj2.ToolServiceSetAllowed = function ToolServiceSetAllowed(arg0) {
  const toolServiceSetAllowed = this.getDiscordUtils().toolServiceSetAllowed;
  if (null != toolServiceSetAllowed) {
    return toolServiceSetAllowed(arg0);
  }
};
obj2.isModuleVersionAtLeast = function isModuleVersionAtLeast(arg0, stable) {
  items = closure_10;
  if (closure_10 == null) {
    items = [0, 0, 0];
  }
  const items1 = [...items];
  const moduleVersions = this.moduleVersions;
  let num;
  if (moduleVersions != null) {
    num = moduleVersions[arg0];
  }
  if (num == null) {
    num = 0;
  }
  items1.push(num);
  stable = stable[this.releaseChannel];
  if (stable == null) {
    stable = stable.stable;
  }
  const entries = items1.entries();
  const obj = entries[Symbol.iterator]();
  while (obj !== undefined) {
    let tmp6 = _slicedToArray(tmp4, 2);
    [tmp7, tmp9] = tmp6;
    if (tmp9 > stable[tmp7]) {
      obj.return();
      let flag2 = true;
      return true;
    } else if (tmp10 < stable[tmp8]) {
      obj.return();
      let flag = false;
      return false;
    }
  }
  return true;
};
obj2.fetchRiotGamesLiveClientData = function fetchRiotGamesLiveClientData(arg0) {
  let obj = arg1;
  if (arg1 === undefined) {
    obj = {};
  }
  if (require("PlatformUtils").isPlatformEmbedded) {
    if (null == DiscordNative.riotGames) {
      const _Error2 = Error;
      const error = new Error("Riot Games module not available");
      let rejectResult = Promise.reject(error);
    } else {
      const riotGames = tmp6.riotGames;
      rejectResult = riotGames.fetchLiveClientData(arg0, obj);
    }
  } else {
    const _Error = Error;
    const error1 = new Error("Not embedded!");
    return Promise.reject(error1);
  }
};
obj2.readCs2GsiToken = function readCs2GsiToken(arg0) {
  if (obj.isWindows()) {
    const cs2Gsi = DiscordNative.cs2Gsi;
    let cs2GsiToken;
    if (cs2Gsi != null) {
      cs2GsiToken = cs2Gsi.readCs2GsiToken(arg0);
    }
    if (cs2GsiToken == null) {
      cs2GsiToken = Promise.resolve(null);
    }
    let resolved = cs2GsiToken;
  } else {
    resolved = Promise.resolve(null);
  }
  return resolved;
};
obj2.writeCs2GsiConfig = function writeCs2GsiConfig(arg0, arg1, arg2) {
  if (obj.isWindows()) {
    const cs2Gsi = DiscordNative.cs2Gsi;
    let writeCs2GsiConfigResult;
    if (cs2Gsi != null) {
      writeCs2GsiConfigResult = cs2Gsi.writeCs2GsiConfig(arg0, arg1, arg2);
    }
    if (writeCs2GsiConfigResult == null) {
      writeCs2GsiConfigResult = Promise.resolve(false);
    }
    let resolved = writeCs2GsiConfigResult;
  } else {
    resolved = Promise.resolve(false);
  }
  return resolved;
};
obj2.deleteCs2GsiConfig = function deleteCs2GsiConfig(arg0) {
  if (obj.isWindows()) {
    const cs2Gsi = DiscordNative.cs2Gsi;
    let deleteCs2GsiConfigResult;
    if (cs2Gsi != null) {
      deleteCs2GsiConfigResult = cs2Gsi.deleteCs2GsiConfig(arg0);
    }
    if (deleteCs2GsiConfigResult == null) {
      deleteCs2GsiConfigResult = Promise.resolve(false);
    }
    let resolved = deleteCs2GsiConfigResult;
  } else {
    resolved = Promise.resolve(false);
  }
  return resolved;
};
obj2.debugLogCs2GsiPayload = function debugLogCs2GsiPayload(arg0) {
  if (obj.isWindows()) {
    const cs2Gsi = DiscordNative.cs2Gsi;
    let result;
    if (cs2Gsi != null) {
      result = cs2Gsi.debugLogCs2GsiPayload(arg0);
    }
    if (result == null) {
      result = Promise.resolve();
    }
    let resolved = result;
  } else {
    resolved = Promise.resolve();
  }
  return resolved;
};
obj2.readDotaGsiToken = function readDotaGsiToken(arg0) {
  if (obj.isWindows()) {
    const dotaGsi = DiscordNative.dotaGsi;
    let dotaGsiToken;
    if (dotaGsi != null) {
      dotaGsiToken = dotaGsi.readDotaGsiToken(arg0);
    }
    if (dotaGsiToken == null) {
      dotaGsiToken = Promise.resolve(null);
    }
    let resolved = dotaGsiToken;
  } else {
    resolved = Promise.resolve(null);
  }
  return resolved;
};
obj2.writeDotaGsiConfig = function writeDotaGsiConfig(arg0, arg1, arg2) {
  if (obj.isWindows()) {
    const dotaGsi = DiscordNative.dotaGsi;
    let writeDotaGsiConfigResult;
    if (dotaGsi != null) {
      writeDotaGsiConfigResult = dotaGsi.writeDotaGsiConfig(arg0, arg1, arg2);
    }
    if (writeDotaGsiConfigResult == null) {
      writeDotaGsiConfigResult = Promise.resolve(false);
    }
    let resolved = writeDotaGsiConfigResult;
  } else {
    resolved = Promise.resolve(false);
  }
  return resolved;
};
obj2.deleteDotaGsiConfig = function deleteDotaGsiConfig(arg0) {
  if (obj.isWindows()) {
    const dotaGsi = DiscordNative.dotaGsi;
    let deleteDotaGsiConfigResult;
    if (dotaGsi != null) {
      deleteDotaGsiConfigResult = dotaGsi.deleteDotaGsiConfig(arg0);
    }
    if (deleteDotaGsiConfigResult == null) {
      deleteDotaGsiConfigResult = Promise.resolve(false);
    }
    let resolved = deleteDotaGsiConfigResult;
  } else {
    resolved = Promise.resolve(false);
  }
  return resolved;
};
obj2.debugLogDotaGsiPayload = function debugLogDotaGsiPayload(arg0) {
  if (obj.isWindows()) {
    const dotaGsi = DiscordNative.dotaGsi;
    let result;
    if (dotaGsi != null) {
      result = dotaGsi.debugLogDotaGsiPayload(arg0);
    }
    if (result == null) {
      result = Promise.resolve();
    }
    let resolved = result;
  } else {
    resolved = Promise.resolve();
  }
  return resolved;
};
obj2.readRocketLeagueStatsApiConfig = function readRocketLeagueStatsApiConfig() {
  const obj = { installed: false, config: {} };
  if (obj2.isWindows()) {
    const rocketLeagueStatsApi = DiscordNative.rocketLeagueStatsApi;
    let rocketLeagueStatsApiConfig;
    if (rocketLeagueStatsApi != null) {
      rocketLeagueStatsApiConfig = rocketLeagueStatsApi.readRocketLeagueStatsApiConfig();
    }
    if (rocketLeagueStatsApiConfig == null) {
      rocketLeagueStatsApiConfig = Promise.resolve(obj);
    }
    let resolved = rocketLeagueStatsApiConfig;
  } else {
    resolved = Promise.resolve(obj);
  }
  return resolved;
};
obj2.writeRocketLeagueStatsApiConfig = function writeRocketLeagueStatsApiConfig(arg0) {
  if (obj.isWindows()) {
    const rocketLeagueStatsApi = DiscordNative.rocketLeagueStatsApi;
    let result;
    if (rocketLeagueStatsApi != null) {
      result = rocketLeagueStatsApi.writeRocketLeagueStatsApiConfig(arg0);
    }
    if (result == null) {
      result = Promise.resolve(false);
    }
    let resolved = result;
  } else {
    resolved = Promise.resolve(false);
  }
  return resolved;
};
obj2.debugLogRocketLeagueStatsApiMessage = function debugLogRocketLeagueStatsApiMessage(arg0) {
  if (obj.isWindows()) {
    const rocketLeagueStatsApi = DiscordNative.rocketLeagueStatsApi;
    let result;
    if (rocketLeagueStatsApi != null) {
      result = rocketLeagueStatsApi.debugLogRocketLeagueStatsApiMessage(arg0);
    }
    if (result == null) {
      result = Promise.resolve();
    }
    let resolved = result;
  } else {
    resolved = Promise.resolve();
  }
  return resolved;
};
obj2.appViewed = function appViewed() {
  if (obj.isDesktop()) {
    const self = this;
    const _performance = performance;
    performance.mark("app_viewed");
    this.sendIPC(IPCEvents.IPCEvents.APP_VIEWED);
  }
  obj = require("PlatformUtils");
};
obj2.appFirstRenderAfterReadyPayload = function appFirstRenderAfterReadyPayload(arg0) {
  if (obj.isDesktop()) {
    const self = this;
    const _performance = performance;
    performance.mark("app_first_render_after_ready_payload");
    this.sendIPC(IPCEvents.IPCEvents.APP_FIRST_RENDER_AFTER_READY_PAYLOAD, arg0);
  }
  obj = require("PlatformUtils");
};
obj2.appLoaded = function appLoaded() {
  backwardCompatSend(IPCEvents.IPCEvents.APP_LOADED);
};
obj2.indexLoadedAsync = function indexLoadedAsync() {
  backwardCompatSend(IPCEvents.IPCEvents.APP_ASYNC_INDEX_TSX_LOADED);
};
obj2.GetSystemGpuStats = function GetSystemGpuStats(arg0) {
  closure_0 = arg0;
  const self = this;
  return (async () => {
    if (c3 === 2) {
      c3 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        c3 = 2;
        if (0 === c2) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_1 = tmp5;
            closure_128_0 = undefined;
            if (tmp2(c2[5]).isPlatformEmbedded) {
              c2 = 1;
              c3 = 1;
              const obj4 = { value: self.ensureModule("discord_media"), done: false };
              return obj4;
            } else {
              c3 = 3;
              const obj5 = { value: [], done: true };
              return obj5;
            }
          }
        } else if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          closure_128_0 = closure_129_1.requireModule("discord_media");
          let getGpuStats;
          if (closure_128_0 != null) {
            getGpuStats = closure_128_0.getGpuStats;
          }
          if (null == getGpuStats) {
            items = [];
          } else {
            const gpuStats = closure_128_0.getGpuStats(closure_129_0);
            gpuStats.catch(() => []);
          }
          c3 = 3;
        }
      } catch (tmp13) {
        c3 = tmp;
        throw tmp13;
      }
    }
  })();
};
const size = fn(2);
let result = size.fileFinishedImporting("utils/web/DesktopNativeUtils.tsx");

export default obj2;
export { SaveImageResult };
export { sanitizeFilename };
export { getFileData };
export { getImageData };
export const NativePermissionRequestType = {
  Camera: 0,
  [0]: "Camera",
  Microphone: 1,
  [1]: "Microphone",
  Photo: 2,
  [2]: "Photo",
  InputMonitoring: 3,
  [3]: "InputMonitoring",
  ScreenRecording: 4,
  [4]: "ScreenRecording",
};
