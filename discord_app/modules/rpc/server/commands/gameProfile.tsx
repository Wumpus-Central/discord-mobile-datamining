// === Module 16400: gameProfile ===

// Module 16400 (gameProfile)
import createSocketGateDefault from "createSocketGate" /* 16396 */;
import asyncGeneratorStep from "asyncGeneratorStep" /* 5 */;

const require = fn;
const Constants = fn(1071);
({ RPCCommands, RPCErrors: closure_4 } = Constants);
let closure_5 = createSocketGateDefault({ cooldownMs: 1000 });
let obj = {};
const CONTEXT_MENU_ICON_NAMES = fn(16379);
obj[RPCCommands.OPEN_GAME_PROFILE] = CONTEXT_MENU_ICON_NAMES.createRPCCommand(RPCCommands.OPEN_GAME_PROFILE, {
  scope: fn(5920).RPC_EMBEDDED_APP_SCOPE,
  handler(arg0) {
    ({ socket: require, args } = arg0);
    ({ game_id: importDefault, application_id: dependencyMap } = args);
    return (async () => {
      if (v3 === 2) {
        v3 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          let obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          v3 = 2;
          if (0 === v1) {
            if (arg0 === 1) {
              v3 = 3;
              throw value;
            } else if (arg0 === 2) {
              v3 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              const iframeId = v1(dependencyMap[5])(require).iframeId;
              if (null == importDefault === (null == dependencyMap)) {
                const obj4 = { errorCode: constants.INVALID_COMMAND };
                const tmp11 = new tmp18(dependencyMap[6])(obj4, "Pass exactly one of game_id or application_id");
                throw tmp11;
              } else {
                if (obj8.isEmbeddedAppFrameVisible(tmp22)) {
                  v1 = 1;
                  v3 = 1;
                  const obj5 = {
                    value: closure_1_5.runExclusive(require, asyncGeneratorStep(async () => {
                                  const gameId = tmp2;
                                  closure_0 = tmp5;
                                  await v1(16401)({ gameId, applicationId });
                                  closure_128_0 = value;
                                  if (null != closure_128_0) {
                                    if (!obj11.isGameDisabled(closure_128_0)) {
                                      closure_128_1 = iframeId(16371).tryValidateEmbeddedAppFrame(closure_0);
                                      let appContextForIframeId = null;
                                      if (null != closure_128_1) {
                                        appContextForIframeId = null;
                                        if (obj2.isEmbeddedAppFrameVisible(closure_128_1.frame)) {
                                          appContextForIframeId = iframeId(16402).getAppContextForIframeId(closure_129_0);
                                          iframeId(16402);
                                        }
                                        obj2 = iframeId(16397);
                                      }
                                      closure_128_2 = appContextForIframeId;
                                      if (null != closure_128_2) {
                                        const obj10 = { gameId: closure_128_0.id, gameProfileModalChecks: null, source: null, appContext: null };
                                        obj10.gameProfileModalChecks = { shouldOpenGameProfile: true, gameId: closure_128_0.id };
                                        obj10.source = iframeId(9408).GameProfileSources.Frame;
                                        obj10.appContext = closure_128_2;
                                        v1(9403).openGameProfileModal(obj10);
                                        v1(9403);
                                      }
                                      c3 = 3;
                                      iframeId(16371);
                                    }
                                    obj11 = iframeId(9400);
                                  }
                                  return { opened: false };
                                }), { opened: false }),
                    done: false
                  };
                  return obj5;
                } else {
                  let obj = { opened: false };
                }
                obj8 = v3(dependencyMap[7]);
              }
              tmp18 = v1;
              const tmp21 = v1(dependencyMap[5])(require);
            }
          } else if (arg0 === 1) {
            v3 = 3;
            throw value;
          } else {
            obj = value;
            if (arg0 === 2) {
              v3 = 3;
              const obj6 = { value, done: true };
              return obj6;
            }
          }
          v3 = 3;
          const obj7 = { value: obj, done: true };
          return obj7;
        } catch (tmp13) {
          v3 = tmp;
          throw tmp13;
        }
      }
    })();
  }
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/rpc/server/commands/gameProfile.tsx");

export default obj;