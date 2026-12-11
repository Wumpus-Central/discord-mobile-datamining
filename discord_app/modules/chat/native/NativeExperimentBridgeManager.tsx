// === Module 20970: NativeExperimentBridgeManager ===

// Module 20970 (NativeExperimentBridgeManager)
import initialize from "initialize" /* 504 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1258 */;
import HTTPUtils from "HTTPUtils" /* 1287 */;
import PlatformUtils from "PlatformUtils" /* 1381 */;
import IOSAnchoredChatScrollerExperiment from "IOSAnchoredChatScrollerExperiment" /* 9831 */;
import YYTextReplacementExperiment from "YYTextReplacementExperiment" /* 11633 */;
import NotificationLoadMessagesExperimentDefault from "NotificationLoadMessagesExperiment" /* 20971 */;
import asyncGeneratorStep from "asyncGeneratorStep" /* 5 */;
import ApexExperimentStore from "ApexExperimentStore" /* 1248 */;
import LocaleStore from "LocaleStore" /* 2196 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7619 */;

require = fn;
function syncYYTextReplacementExperiment() {
  if (obj.isIOS()) {
    if (c9) {
      const NSUserDefaultsBridge = NativeModules.NSUserDefaultsBridge;
      result = YYTextReplacementExperiment.shouldEnableYYTextReplacement({ location: "NativeExperimentBridgeManager" });
      let prop;
      if (NSUserDefaultsBridge != null) {
        prop = NSUserDefaultsBridge.setShouldEnableYYTextReplacement;
      }
      let tmp8 = null != prop;
      if (tmp8) {
        tmp8 = result !== result;
      }
      if (tmp8) {
        const result1 = NSUserDefaultsBridge.setShouldEnableYYTextReplacement(result);
      }
      const tmpResult = YYTextReplacementExperiment;
    }
  }
  obj = PlatformUtils;
}
let closure_11 = async function _initializeExperiments() {
  if (c2 === 2) {
    c2 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp3 === 3) {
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
          c1 = 1;
          c2 = 1;
          const obj4 = { value: initialize.Store.initialized, done: false };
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
        closure_128_9 = true;
        closure_128_10();
        c2 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      }
    } catch (tmp10) {
      c2 = tmp;
      throw tmp10;
    }
  }
};
function updateIOSExperiments() {
  if (obj.isIOS()) {
    if (c9) {
      const NSUserDefaultsBridge = NativeModules.NSUserDefaultsBridge;
      result = YYTextReplacementExperiment.shouldEnableYYTextReplacement({ location: "NativeExperimentBridgeManager" });
      let prop;
      if (NSUserDefaultsBridge != null) {
        prop = NSUserDefaultsBridge.setShouldEnableYYTextReplacement;
      }
      let tmp8 = null != prop;
      if (tmp8) {
        tmp8 = result !== result;
      }
      if (tmp8) {
        const result1 = NSUserDefaultsBridge.setShouldEnableYYTextReplacement(result);
      }
      const tmpResult = YYTextReplacementExperiment;
    }
  }
  const NSUserDefaultsBridge2 = NativeModules.NSUserDefaultsBridge;
  if (NSUserDefaultsBridge2 != null) {
    const setShouldUseAnchoredChatScroller = NSUserDefaultsBridge2.setShouldUseAnchoredChatScroller;
    if (setShouldUseAnchoredChatScroller != null) {
      const result2 = setShouldUseAnchoredChatScroller(IOSAnchoredChatScrollerExperiment.shouldUseIOSAnchoredChatScroller({ location: "NativeExperimentBridgeManager" }));
      const tmpResult2 = IOSAnchoredChatScrollerExperiment;
    }
  }
  const RNVVideo = NativeModules.RNVVideo;
  if (RNVVideo != null) {
    const result3 = RNVVideo.setOptimizeConfigureAudio(true);
  }
  const RNVVideo2 = NativeModules.RNVVideo;
  if (RNVVideo2 != null) {
    const result4 = RNVVideo2.setUseBackgroundProgressQueue(true);
  }
  obj = PlatformUtils;
}
function updateAndroidExperiments() {
  const obj = { "X-Super-Properties": AnalyticsUtilsDefault.getSuperPropertiesBase64(), "X-Fingerprint": AuthenticationStore.getFingerprint(), "X-Installation-ID": AuthenticationStore.getInstallationForTracking(), "X-Discord-Locale": LocaleStore.locale };
  const config = NotificationLoadMessagesExperimentDefault.getConfig({ location: "NativeExperimentBridgeManager" });
  const NativeCacheModule = NativeModules.NativeCacheModule;
  if (NativeCacheModule != null) {
    const _JSON = JSON;
    const obj5 = { headers: obj, userId: AuthenticationStore.getId(), enabled: tmp3, apiBaseUrl: HTTPUtils.getAPIBaseURL(), urlQueryParams: null, cooldownMs: null, debounceMs: null };
    const _HermesInternal = HermesInternal;
    obj5.urlQueryParams = "?limit=" + tmp4;
    obj5.cooldownMs = tmp5;
    obj5.debounceMs = tmp6;
    result = NativeCacheModule.setItem("notificationNetworkRequest", JSON.stringify(obj5));
  }
}
const NativeModules = fn(17).NativeModules;
let MediaPlaybackExperiment = fn(8950);
MediaPlaybackExperiment = MediaPlaybackExperiment.initializeMediaPlaybackExperiment();
let c9 = false;
!(function initializeExperiments() {
  const self = this;
  const apply = closure_11.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
})();
const prototype = function NativeExperimentBridgeManager() {
  const applyArgumentsResult = HermesBuiltin.applyArguments(new.target, new.target);
  if (obj.isIOS()) {
    let tmp5 = updateIOSExperiments;
  } else {
    tmp5 = PlatformUtils.isAndroid() ? updateAndroidExperiments : (() => {

    });
    const tmp3Result = PlatformUtils;
  }
  applyArgumentsResult.handleUpdate = tmp5;
  items = [ApexExperimentStore, syncYYTextReplacementExperiment];
  const items1 = [items];
  obj = PlatformUtils;
  applyArgumentsResult.stores = new Map(items1);
  applyArgumentsResult.actions = { APP_STATE_UPDATE: syncYYTextReplacementExperiment, POST_CONNECTION_OPEN: applyArgumentsResult.handleUpdate };
  return applyArgumentsResult;
}.prototype;
class prototype extends tmp4 {
}
const prototype1 = new prototype();
const size = fn(2);
let result1 = size.fileFinishedImporting("modules/chat/native/NativeExperimentBridgeManager.tsx");

export default prototype1;