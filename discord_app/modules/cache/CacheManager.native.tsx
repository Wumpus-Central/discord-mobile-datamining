// === Module 20680: CacheManager ===

// Module 20680 (CacheManager)
import LoggerDefault from "Logger" /* 3 */;
import DurationsDefault from "Durations" /* 1088 */;
import ConstantsIOS from "ConstantsIOS" /* 1091 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import KvCacheVersionDefault from "KvCacheVersion" /* 10009 */;
import CacheActionCreators from "CacheActionCreators" /* 18202 */;
import GatewayConnectionStore from "GatewayConnectionStore" /* 5978 */;
import CacheStore from "CacheStore" /* 9951 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7783 */;

require = fn;
let closure_5 = new LoggerDefault("CacheStore");
let closure_6 = 15 * DurationsDefault.Millis.MINUTE;
class CacheManager extends tmp3 {
  constructor() {
    applyArgumentsResult = HermesBuiltin.applyArguments(new.target, new.target);
    closure_0 = applyArgumentsResult;
    applyArgumentsResult.actions = {
      POST_CONNECTION_OPEN: applyArgumentsResult.handleConnectionOpen,
      CONNECTION_CLOSED: applyArgumentsResult.handleConnectionClose,
      APP_STATE_UPDATE(arg0) {
            return applyArgumentsResult.handleAppStateUpdate(arg0);
          },
      WINDOW_FOCUS(arg0) {
            return applyArgumentsResult.handleWindowFocus(arg0);
          }
    };
    return applyArgumentsResult;
  }
}
const prototype = CacheManager.prototype;
prototype["handleConnectionOpen"] = function handleConnectionOpen() {
  const result = KvCacheVersionDefault.doesDatabaseVersionMatchJsConstants();
  result.then((result) => {
    if (!result) {
      CacheActionCreators.writeCaches();
    }
  });
};
prototype["handleConnectionClose"] = function handleConnectionClose() {
  return false;
};
prototype["handleAppStateUpdate"] = function handleAppStateUpdate(state) {
  const AppStates = ConstantsIOS.AppStates;
  let isConnectedResult = (PlatformUtils.isAndroid() ? AppStates.BACKGROUND : AppStates.INACTIVE) === state.state;
  if (isConnectedResult) {
    isConnectedResult = GatewayConnectionStore.isConnected();
  }
  if (isConnectedResult) {
    CacheActionCreators.writeCaches();
    const tmpResult = CacheActionCreators;
  }
  return false;
};
prototype["handleWindowFocus"] = function handleWindowFocus(focused) {
  if (!focused.focused) {
    const _Date = Date;
    if (Date.now() - CacheStore.lastWriteTime > closure_6) {
      closure_5.verbose("Writing cache from window unfocus");
      CacheActionCreators.writeCaches();
    } else {
      closure_5.verbose("Not writing cache from window unfocus");
    }
  }
  return false;
};
const cacheManager = new CacheManager();
const size = fn(2);
let result = size.fileFinishedImporting("modules/cache/CacheManager.native.tsx");

export default cacheManager;