// discord_app/modules/quests/native/launchPlayable.tsx
import LoggerDefault from "../../debug/Logger.tsx";
import RootNavigationRef from "../../main_tabs_v2/RootNavigationRef.native.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import ApplicationStore from "../../applications/ApplicationStore.tsx";
import FramesStore from "../../frames/FramesStore.tsx";
import AuthenticationStore from "../../../stores/AuthenticationStore.tsx";
import PlayableStore from "PlayableStore.tsx";

require = fn;
let closure_12 = async function _launchPlayable(arg0, arg1, arg2) {
  let id = arg0;
  closure_1 = arg1;
  dependencyMap = arg2;
  c7 = 0;
  c8 = 0;
  c6 = 0;
  return (async (arg0, value, arg2) => {
    if (c8 === 2) {
      c8 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp9 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        let obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        c8 = 2;
        if (0 === c7) {
          if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c8 = 3;
            let obj4 = { value, done: true };
            return obj4;
          } else {
            closure_4 = tmp4;
            const ready = tmp10;
            closure_131_0 = id;
            closure_131_1 = closure_1;
            closure_131_2 = dependencyMap;
            closure_131_3 = undefined;
            closure_131_4 = undefined;
            closure_131_5 = undefined;
            closure_131_6 = undefined;
            closure_131_7 = undefined;
            let message;
            closure_131_9 = function _startPlayableFrame() {
              const self = this;
              const tmp = ready(function* () {
                if (c4 === 2) {
                  c4 = 3;
                  throw new TypeError("Generator functions may not be called on executing generators");
                } else if (tmp6 === 3) {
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
                        closure_0 = tmp7;
                        let frame;
                        closure_128_1 = undefined;
                        closure_128_2 = undefined;
                        if (null == c4.getApplication(closure_2_0.applicationId)) {
                          items = [closure_2_0.applicationId];
                          c3 = 1;
                          c4 = 1;
                          const obj8 = { value: tmp3(7667).fetchApplications(items, false), done: false };
                          return obj8;
                        }
                      }
                    } else if (1 === tmp7) {
                      if (arg0 === 1) {
                        c4 = 3;
                        throw value;
                      } else if (arg0 === 2) {
                        c4 = 3;
                        const obj9 = { value, done: true };
                        return obj9;
                      }
                    } else if (2 === tmp7) {
                      dependencyMap = 0;
                      c4 = 3;
                      return { value: null, done: true };
                    } else if (arg0 === 1) {
                      c4 = 3;
                      throw value;
                    } else if (arg0 === 2) {
                      dependencyMap = 0;
                      c4 = 3;
                      const obj11 = { value, done: true };
                      return obj11;
                    } else {
                      closure_128_2 = value;
                      let tmp12 = null;
                      if (null != closure_1_5.getFrame(closure_128_2)) {
                        tmp12 = closure_128_2;
                      }
                      dependencyMap = 0;
                      c4 = 3;
                      const obj = { value: tmp12, done: true };
                      return obj;
                    }
                    if (closure_129_7()) {
                      c4 = 3;
                      return { value: null, done: true };
                    } else {
                      if (obj4.canLaunchContextlessFrame(c4.getApplication(closure_129_0.applicationId))) {
                        frame = closure_1_5.getFrame(closure_1_9(closure_129_0.applicationId, surface));
                        let tmp32 = null != frame;
                        if (tmp32) {
                          launchedPlayableForFrame = launchedPlayableForFrame.getLaunchedPlayableForFrame(frame.id);
                          id = undefined;
                          if (launchedPlayableForFrame != null) {
                            id = launchedPlayableForFrame.id;
                          }
                          tmp32 = id !== closure_129_0.id;
                        }
                        if (tmp32) {
                          closure_0(7845).leaveFrame(frame.id);
                          const obj5 = closure_0(7845);
                        }
                        closure_129_5.id = closure_0(17337).recordPlayableLaunch(closure_129_0, closure_129_2);
                        const obj6 = closure_0(17337);
                        const obj13 = { applicationId: closure_129_0.applicationId, surface, analyticsContext: null };
                        const obj14 = { isStart: true, analyticsLocations: closure_129_1 };
                        obj13.analyticsContext = obj14;
                        closure_128_1 = tmp3(9906).launchFrame(obj13);
                        const obj7 = tmp3(9906);
                        tmp3(9906).demoteMainFrame(closure_1_9(closure_129_0.applicationId, surface));
                        dependencyMap = 1;
                        c3 = 3;
                        c4 = 1;
                        const obj15 = { value: closure_128_1, done: false };
                        return obj15;
                      } else {
                        const _Error = Error;
                        const error = new Error("Application cannot launch a contextless frame");
                        throw error;
                      }
                      obj4 = closure_0(13125);
                    }
                  } catch (tmp69) {
                    if (tmp4 === dependencyMap) {
                      c4 = tmp2;
                      throw tmp69;
                    } else {
                      c3 = tmp;
                    }
                  }
                }
              });
              closure_9 = tmp;
              const apply = tmp.apply;
              if (typeof apply === "unknown") {
                let applyArgumentsResult = HermesBuiltin.applyArguments(self);
              } else {
                applyArgumentsResult = apply(self, arguments);
              }
              return applyArgumentsResult;
            };
            closure_131_10 = function cleanUpFrame() {
              let isPendingLaunchResult = null != closure_1_5.id;
              if (isPendingLaunchResult) {
                isPendingLaunchResult = c7.isPendingLaunch(closure_1_5.id);
              }
              if (isPendingLaunchResult) {
                const result = closure_0(17337).completePlayableLaunch(closure_1_5.id, { success: false });
                const obj = closure_0(17337);
              }
              closure_1_5.id = null;
              let tmp7 = null != c6;
              if (tmp7) {
                tmp7 = null != closure_5.getFrame(c6);
              }
              if (tmp7) {
                closure_0(7845).leaveFrame(c6);
                const obj2 = closure_0(7845);
              }
              c6 = null;
            };
            let rootNavigationRef = RootNavigationRef.getRootNavigationRef();
            closure_131_3 = rootNavigationRef;
            id = id.getId();
            closure_131_4 = id;
            if (!c11) {
              if (null != id) {
                if (null != rootNavigationRef) {
                  if (rootNavigationRef.isReady()) {
                    if (
                      !(function focusExistingRoute(id) {
                        const rootNavigationRef = closure_1_0(5418).getRootNavigationRef();
                        if (rootNavigationRef != null) {
                          const routes = rootNavigationRef.getRootState().routes;
                          const found = routes.find((name) => "playable-game" === name.name);
                        }
                        if (null != rootNavigationRef) {
                          if (null != found) {
                            const params = found.params;
                            if (params.playableId === id) {
                              rootNavigationRef.navigate("playable-game", params);
                            }
                            return true;
                          }
                        }
                        return false;
                      })(id.id)
                    ) {
                      closure_131_5 = { id: null };
                      closure_131_6 = null;
                      closure_131_7 = function isStale() {
                        let tmp = _null.getId() !== closure_1_4;
                        if (!tmp) {
                          tmp = !ready.isReady();
                        }
                        if (!tmp) {
                          let tmp5 = null != closure_1_5.id;
                          if (tmp5) {
                            tmp5 = !c7.isPendingLaunch(tmp3.id);
                          }
                          tmp = tmp5;
                        }
                        if (!tmp) {
                          let tmp9 = null != _null;
                          if (tmp9) {
                            tmp9 = null == closure_5.getFrame(_null);
                          }
                          tmp = tmp9;
                        }
                        return tmp;
                      };
                      c11 = true;
                      c6 = 2;
                      c7 = 3;
                      c8 = 1;
                      let obj5 = {
                        value: (function startPlayableFrame() {
                          const self = this;
                          const apply = closure_9.apply;
                          if (typeof apply === "unknown") {
                            let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                          } else {
                            applyArgumentsResult = apply(self, arguments);
                          }
                          return applyArgumentsResult;
                        })(),
                        done: false,
                      };
                      return obj5;
                    }
                  }
                }
              }
            }
            c8 = 3;
          }
        } else if (1 === tmp10) {
          c6 = 0;
          closure_131_10();
          closure_132_11 = false;
          throw closure_5;
        } else if (2 === tmp10) {
          c6 = 1;
          closure_131_11 = closure_5;
          if (closure_131_7()) {
            c6 = 0;
            closure_131_10();
            closure_132_11 = false;
            c8 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          } else {
            closure_132_10.error("Playable launch failed", closure_131_11);
            closure_131_10();
            const intl = closure_132_0(closure_132_2[9]).intl;
            message = intl.string(closure_132_0(closure_132_2[9]).t["IOy+I5"]);
            c6 = 3;
            c7 = 6;
            c8 = 1;
            let obj7 = {
              value: closure_132_0(closure_132_2[10]).getActivityLaunchErrorInfo(
                closure_131_11,
                closure_131_0.applicationId,
              ),
              done: false,
            };
            return obj7;
          }
        } else {
          if (3 === tmp10) {
            if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 0;
              closure_131_10();
              closure_132_11 = false;
              c8 = 3;
              let obj8 = { value, done: true };
              return obj8;
            } else {
              closure_131_6 = value;
              if (null != closure_131_6) {
                if (null != closure_131_5.id) {
                  if (!closure_131_7()) {
                    let obj9 = { success: true, frameId: closure_131_6 };
                    let result = closure_132_0(closure_132_2[8]).completePlayableLaunch(closure_131_5.id, obj9);
                    closure_131_5.id = null;
                    const obj10 = { frameId: closure_131_6, playableId: closure_131_0.id };
                    closure_131_3.navigate("playable-game", obj10);
                    closure_131_6 = null;
                    c6 = 1;
                    let obj2 = closure_132_0(closure_132_2[8]);
                  }
                }
              }
            }
          } else if (4 === tmp10) {
            c6 = 1;
            c6 = 4;
            if (!closure_131_7()) {
              closure_132_1(closure_132_2[11])(message);
            }
            c6 = 1;
          } else if (5 === tmp10) {
            c6 = 1;
            closure_131_12 = closure_5;
            closure_132_10.error("Failed to show playable launch error", closure_131_12);
          } else if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 0;
            closure_131_10();
            closure_132_11 = false;
            c8 = 3;
            let obj = { value, done: true };
            return obj;
          } else {
            message = value.message;
            c6 = 1;
          }
          c6 = 0;
          closure_131_10();
          closure_132_11 = false;
        }
        c6 = 0;
        closure_131_10();
        closure_132_11 = false;
        c8 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      } catch (tmp86) {
        closure_5 = tmp86;
        if (tmp5 === c6) {
          c8 = tmp3;
          throw tmp86;
        } else if (tmp2 === tmp88) {
          c7 = tmp2;
        } else if (tmp === tmp88) {
          c7 = tmp;
        } else if (tmp3 === tmp88) {
          c7 = tmp7;
        } else {
          c7 = tmp6;
        }
      }
    }
  })();
};
const FramesConstants = fn(5437);
({ MAIN_SURFACE: closure_8, makeFrameId: closure_9 } = FramesConstants);
let closure_10 = new LoggerDefault("launchPlayable");
let c11 = false;
const size = fn(2);
let result = size.fileFinishedImporting("modules/quests/native/launchPlayable.tsx");

export default function launchPlayable() {
  const self = this;
  const apply = closure_12.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
