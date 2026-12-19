// discord_app/modules/frames/FramesActionCreators.shared.tsx
import DispatcherDefault from "../../Dispatcher.tsx";
import getChannelIdForEmbeddedSurface from "../embedded_apps/utils/getChannelIdForEmbeddedSurface.tsx";
import createProxyTicket from "../activities/createProxyTicket.tsx";
import leaveFrame from "leaveFrame.tsx";
import leaveCurrentEmbeddedActivity from "../activities/utils/leaveCurrentEmbeddedActivity.tsx";
import _slicedToArray from "../../../_runtime/metro/00032__.js";
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";
import FramesStore from "FramesStore.tsx";

require = fn;
let closure_15 = async function _launchFrame(arg0) {
  let invite = arg0;
  c6 = 0;
  c7 = 0;
  c5 = 0;
  let iter = (async (arg0) => {
    if (c7 === 2) {
      c7 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp6 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        let obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: "+95" };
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
            let obj3 = { value, done: true };
            return obj3;
          } else {
            closure_3 = tmp3;
            closure_2 = tmp7;
            closure_130_0 = undefined;
            closure_130_1 = undefined;
            closure_130_2 = undefined;
            closure_130_3 = undefined;
            closure_130_4 = undefined;
            closure_130_5 = undefined;
            closure_130_6 = undefined;
            invite = undefined;
            ({
              applicationId: closure_130_0,
              surface: closure_130_1,
              launch: closure_130_2,
              analyticsContext: closure_130_3,
              hostWindowKey: closure_130_4,
              shareTicket: closure_130_5,
              showErrorModal,
            } = invite);
            if (showErrorModal === undefined) {
              showErrorModal = true;
            }
            closure_130_6 = showErrorModal;
            invite = invite.invite;
            closure_130_8 = undefined;
            let frame;
            let frameLaunchTiming;
            closure_130_11 = undefined;
            closure_130_12 = undefined;
            closure_130_13 = undefined;
            closure_130_14 = undefined;
            closure_130_15 = undefined;
            closure_130_16 = undefined;
            closure_130_17 = undefined;
            c6 = 1;
            c7 = 1;
            return { value: "formatToPlainString", done: true };
          }
        } else if (1 === tmp7) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            let obj5 = { value, done: true };
            return obj5;
          } else {
            closure_130_8 = closure_131_10(closure_130_0, closure_130_1);
            frame = closure_131_5.getFrame(closure_130_8);
            if (null != frame) {
              frameLaunchTiming = closure_131_0(closure_131_2[5]).getFrameLaunchTiming(closure_130_8);
              if (null == frameLaunchTiming) {
                const obj15 = closure_131_0(closure_131_2[5]);
                frameLaunchTiming = obj15.startLaunchTiming(
                  closure_131_0(closure_131_2[6]).LaunchTrigger.LAUNCH_FRAME,
                  closure_130_8,
                  closure_130_0,
                  closure_130_1,
                );
              }
              let obj7 = { type: closure_131_0(closure_131_2[6]).FrameLaunchCloseType.REUSED };
              frameLaunchTiming.finish(obj7);
              if (frame.intent === closure_131_6.MAIN) {
                closure_131_18(closure_130_8);
                const obj11 = { frameId: closure_130_8, layoutMode: closure_131_7.FOCUSED };
                closure_131_19(obj11);
              }
              c7 = 3;
              const obj13 = { value: closure_130_8, done: true };
              return obj13;
            } else {
              if (closure_131_8(closure_130_1) === closure_131_6.MAIN) {
                const result = closure_131_0(closure_131_2[7]).leaveCurrentEmbeddedActivity();
                closure_131_16();
                let obj8 = closure_131_0(closure_131_2[7]);
              }
              let obj9 = closure_131_0(closure_131_2[5]);
              closure_130_11 = obj9.startLaunchTiming(
                closure_131_0(closure_131_2[6]).LaunchTrigger.LAUNCH_FRAME,
                closure_130_8,
                closure_130_0,
                closure_130_1,
              );
              const sum = closure_131_12 + 1;
              closure_131_12 = sum;
              closure_130_12 = sum;
              const obj16 = {
                type: "FRAME_LAUNCH_START",
                applicationId: closure_130_0,
                frameId: closure_130_8,
                surface: closure_130_1,
                hostWindowKey: closure_130_4,
                launch: closure_130_2,
                invite,
                launchRequestId: closure_130_12,
              };
              closure_131_1(closure_131_2[8]).dispatch(obj16);
              c5 = 1;
              closure_130_13 = closure_130_11.span(
                closure_131_0(closure_131_2[6]).LaunchStep.PROXY_TICKET,
                (() => {
                  closure_0 = closure_1_4(function* (arg0) {
                    if (c4 === 2) {
                      c4 = 3;
                      throw new TypeError("Generator functions may not be called on executing generators");
                    } else if (tmp4 === 3) {
                      if (arg0 === 1) {
                        throw value;
                      } else if (arg0 === 2) {
                        const obj2 = { value, done: true };
                        return obj2;
                      } else {
                        return { value: "JSON", done: "+95" };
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
                            closure_2 = tmp5;
                            closure_129_0 = closure_0;
                            closure_129_1 = undefined;
                            const proxyTicketChannelId = closure_0(5488).getProxyTicketChannelId(tmp2);
                            if (tmp2.type === closure_0(5482).EmbeddedSurfaceType.DEMO) {
                              const obj6 = closure_0(7916);
                              c3 = 2;
                              c4 = 1;
                              const obj5 = {
                                value: obj6.takeProxyTicket(closure_0, undefined, tmp2.type, undefined, closure_1_5),
                                done: false,
                              };
                              return obj5;
                            } else {
                              const obj4 = closure_0(7916);
                              c3 = 1;
                              c4 = 1;
                              const obj7 = {
                                value: obj4.takeProxyTicket(closure_0, proxyTicketChannelId, tmp2.type, closure_1_7),
                                done: false,
                              };
                              return obj7;
                            }
                            const obj10 = closure_0(5488);
                          }
                        } else {
                          if (1 === tmp5) {
                            if (arg0 === 1) {
                              c4 = 3;
                              throw value;
                            } else if (arg0 === 2) {
                              c4 = 3;
                              const obj8 = { value, done: true };
                              return obj8;
                            }
                          } else if (arg0 === 1) {
                            c4 = 3;
                            throw value;
                          } else if (arg0 === 2) {
                            c4 = 3;
                            const obj = { value, done: true };
                            return obj;
                          }
                          closure_129_1 = value;
                          if (closure_129_1.prefetched) {
                            closure_129_0.setStatus(closure_0(7915).StepStatus.PREFETCHED);
                          }
                          c4 = 3;
                          const obj9 = { value: closure_129_1.ticket, done: true };
                          return obj9;
                        }
                      } catch (tmp27) {
                        c4 = tmp;
                        throw tmp27;
                      }
                    }
                  });
                  return function () {
                    const self = this;
                    const apply = closure_0.apply;
                    if (typeof apply === "unknown") {
                      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                    } else {
                      applyArgumentsResult = apply(self, arguments);
                    }
                    return applyArgumentsResult;
                  };
                })(),
              );
              let obj10 = closure_131_1(closure_131_2[8]);
              closure_130_14 = closure_131_0(closure_131_2[12]).loadLaunchCSP(closure_130_11, closure_130_0);
              items = [closure_130_13, closure_130_14];
              c6 = 3;
              c7 = 1;
              const obj17 = { value: Promise.all(items), done: false };
              return obj17;
            }
          }
        } else {
          if (2 === tmp7) {
            c5 = 0;
            closure_130_18 = closure_4;
            if (closure_130_6) {
              c6 = 4;
              c7 = 1;
              const obj18 = {
                value: closure_131_0(closure_131_2[13]).getActivityLaunchErrorInfo(closure_130_18, closure_130_0),
                done: false,
              };
              return obj18;
            }
          } else if (3 === tmp7) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 0;
              c7 = 3;
              const obj19 = { value, done: true };
              return obj19;
            } else {
              closure_130_15 = value;
              closure_130_16 = closure_131_3(closure_130_15, 1)[0];
              const obj20 = {
                type: "FRAME_LAUNCH",
                applicationId: closure_130_0,
                frameId: closure_130_8,
                surface: closure_130_1,
                proxyTicket: closure_130_16,
                analyticsContext: closure_130_3,
                launch: null,
                invite: null,
                hostWindowKey: null,
                launchRequestId: null,
              };
              launch = closure_130_2;
              if (closure_130_2 == null) {
                launch = {};
              }
              obj20.launch = launch;
              obj20.invite = invite;
              obj20.hostWindowKey = closure_130_4;
              obj20.launchRequestId = closure_130_12;
              closure_131_1(closure_131_2[8]).dispatch(obj20);
              c5 = 0;
              c7 = 3;
              const obj21 = { value: closure_130_8, done: true };
              return obj21;
            }
          } else if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            let obj = { value, done: true };
            return obj;
          } else {
            closure_130_17 = value;
            closure_131_1(closure_131_2[14])(closure_130_17.message);
          }
          const obj23 = {
            type: "FRAME_LAUNCH_FAIL",
            surface: closure_130_1,
            applicationId: closure_130_0,
            frameId: closure_130_8,
            launchRequestId: closure_130_12,
            error: closure_130_18,
            analyticsContext: closure_130_3,
          };
          closure_131_1(closure_131_2[8]).dispatch(obj23);
          throw closure_130_18;
        }
      } catch (tmp114) {
        closure_4 = tmp114;
        if (tmp4 === c5) {
          c7 = tmp2;
          throw tmp114;
        } else {
          c6 = tmp;
        }
      }
    }
  })();
  iter.next();
  return iter;
};
function clearMainFrameSlot() {
  const mainFrame = FramesStore.getMainFrame();
  if (null != mainFrame) {
    if (mainFrame.intent === constants.MAIN) {
      leaveFrame.leaveFrame(mainFrame.id);
    } else {
      demoteMainFrame(mainFrame.id);
    }
  }
}
function demoteMainFrame(id) {
  const mainFrame = FramesStore.getMainFrame();
  id = undefined;
  if (mainFrame != null) {
    id = mainFrame.id;
  }
  if (id === id) {
    const frame = FramesStore.getFrame(id);
    if (null != frame) {
      const obj3 = {
        type: "FRAME_UPDATE_LAYOUT_MODE",
        applicationId: frame.applicationId,
        frameId: id,
        layoutMode: constants2.FOCUSED,
      };
      DispatcherDefault.dispatch(obj3);
    }
    const obj5 = { type: "FRAME_SET_PANEL_MODE", frameId: id, activityPanelMode: ActivityPanelModes.PANEL };
    DispatcherDefault.dispatch(obj5);
    const obj7 = { type: "FRAME_CLEAR_MAIN_SLOT", frameId: id };
    DispatcherDefault.dispatch(obj7);
  }
}
function promoteFrame(frameId) {
  let tmp = null != FramesStore.getFrame(frameId);
  if (tmp) {
    const mainFrame = FramesStore.getMainFrame();
    let id;
    if (mainFrame != null) {
      id = mainFrame.id;
    }
    tmp = id !== frameId;
  }
  if (tmp) {
    let obj2 = require;
    const result = leaveCurrentEmbeddedActivity.leaveCurrentEmbeddedActivity();
    let mainFrame1 = FramesStore.getMainFrame();
    if (null == mainFrame1) {
      mainFrame1 = DispatcherDefault;
      const obj4 = { type: "FRAME_PROMOTE", frameId };
      mainFrame1.dispatch(obj4);
    } else if (mainFrame1.intent !== constants.MAIN) {
      demoteMainFrame(mainFrame1.id);
    }
    obj2 = obj2(7923);
    obj2.leaveFrame(mainFrame1.id);
  }
}
function updateFrameLayoutMode(frameId) {
  frameId = frameId.frameId;
  const frame = FramesStore.getFrame(frameId);
  if (null != frame) {
    const obj2 = {
      type: "FRAME_UPDATE_LAYOUT_MODE",
      applicationId: frame.applicationId,
      frameId,
      layoutMode: frameId.layoutMode,
    };
    DispatcherDefault.dispatch(obj2);
  }
}
let closure_20 = async function _refreshProxyTicket(arg0) {
  if (c7 === 2) {
    c7 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp6 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj2 = { value, done: true };
      return obj2;
    } else {
      return { value: "JSON", done: "+95" };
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
          closure_2 = tmp7;
          closure_130_1 = undefined;
          closure_130_0 = closure_0;
          let obj4 = closure_1;
          if (closure_1 === undefined) {
            obj4 = {};
          }
          let flag = obj4.refresh;
          if (flag === undefined) {
            flag = false;
          }
          closure_130_1 = flag;
          let frame;
          closure_130_3 = undefined;
          closure_130_4 = undefined;
          c6 = 1;
          c7 = 1;
          return { value: "formatToPlainString", done: true };
        }
      } else if (1 === tmp7) {
        if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c7 = 3;
          const obj5 = { value, done: true };
          return obj5;
        } else {
          frame = closure_131_5.getFrame(closure_130_0);
          if (null == frame) {
            c7 = 3;
            return { value: false, done: true };
          } else if (frame.surface.type === closure_131_0(closure_131_2[10]).EmbeddedSurfaceType.DEMO) {
            c7 = 3;
            return { value: false, done: true };
          } else {
            const sum = closure_131_13 + 1;
            closure_131_13 = sum;
            closure_130_3 = sum;
            closure_130_4 = (function requestProxyTicket() {
              const self = this;
              const apply = closure_1_21.apply;
              if (typeof apply === "unknown") {
                let applyArgumentsResult = HermesBuiltin.applyArguments(self);
              } else {
                applyArgumentsResult = apply(self, arguments);
              }
              return applyArgumentsResult;
            })(frame, closure_130_3, closure_130_1);
            if (closure_130_1) {
              const result = closure_131_14.set(closure_130_3, closure_130_4);
              c5 = 1;
              c6 = 3;
              c7 = 1;
              const obj6 = { value: closure_130_4, done: false };
              return obj6;
            } else {
              c7 = 3;
              const obj7 = { value: closure_130_4, done: true };
              return obj7;
            }
          }
        }
      } else if (2 === tmp7) {
        c5 = 0;
        closure_131_14.delete(closure_130_3);
        throw closure_4;
      } else if (arg0 === 1) {
        c7 = 3;
        throw value;
      } else if (arg0 === 2) {
        c5 = 0;
        closure_131_14.delete(closure_130_3);
        c7 = 3;
        const obj8 = { value, done: true };
        return obj8;
      } else {
        c5 = 0;
        closure_131_14.delete(closure_130_3);
        c7 = 3;
        const obj = { value, done: true };
        return obj;
      }
    } catch (tmp32) {
      closure_4 = tmp32;
      if (tmp4 === c5) {
        c7 = tmp2;
        throw tmp32;
      } else {
        c6 = tmp;
      }
    }
  }
};
let closure_21 = async function _requestProxyTicket(arg0, arg1, arg2) {
  let applicationId = arg0;
  closure_1 = arg1;
  closure_2 = arg2;
  c7 = 0;
  c8 = 0;
  c6 = 0;
  return (async (arg0, value, arg2) => {
    if (c8 === 2) {
      c8 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp8 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: "+95" };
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
            const obj4 = { value, done: true };
            return obj4;
          } else {
            closure_4 = tmp4;
            closure_3 = tmp6;
            let proxyTicket = applicationId;
            let obj20 = closure_1;
            closure_131_0 = closure_1;
            closure_131_1 = closure_2;
            closure_131_2 = undefined;
            closure_131_3 = undefined;
            closure_131_4 = undefined;
            closure_131_5 = undefined;
            applicationId = applicationId.applicationId;
            closure_131_2 = applicationId;
            ({ surface, id } = applicationId);
            closure_131_3 = id;
            if (closure_2_9(applicationId)) {
              let invite = proxyTicket.data.invite;
            } else {
              invite = proxyTicket.invite;
            }
            const obj6 = {
              type: "FRAME_SET_PROXY_TICKET_REFRESHING",
              applicationId,
              frameId: id,
              refreshing: true,
              requestId: obj20,
            };
            DispatcherDefault.dispatch(obj6);
            c6 = 2;
            const obj19 = createProxyTicket;
            obj20 = getChannelIdForEmbeddedSurface;
            proxyTicket = obj19.createProxyTicket(
              applicationId,
              obj20.getProxyTicketChannelId(surface),
              surface.type,
              invite,
            );
            c7 = 4;
            c8 = 1;
          }
        } else if (1 === tmp9) {
          c6 = 0;
          if (closure_132_22(closure_131_3, closure_131_0)) {
            const obj7 = {
              type: "FRAME_SET_PROXY_TICKET_REFRESHING",
              applicationId: closure_131_2,
              frameId: closure_131_3,
              refreshing: false,
              requestId: closure_131_0,
            };
            closure_132_1(closure_132_2[8]).dispatch(obj7);
            const obj15 = closure_132_1(closure_132_2[8]);
          }
          throw closure_5;
        } else if (2 === tmp9) {
          c6 = 1;
          closure_131_6 = closure_5;
          c7 = 3;
          c8 = 1;
          const obj9 = {
            value: closure_132_0(closure_132_2[13]).getActivityLaunchErrorInfo(closure_131_6, closure_131_2),
            done: false,
          };
          return obj9;
        } else if (3 === tmp9) {
          if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 0;
            if (closure_132_22(closure_131_3, closure_131_0)) {
              const obj11 = {
                type: "FRAME_SET_PROXY_TICKET_REFRESHING",
                applicationId: closure_131_2,
                frameId: closure_131_3,
                refreshing: false,
                requestId: closure_131_0,
              };
              closure_132_1(closure_132_2[8]).dispatch(obj11);
              const obj10 = closure_132_1(closure_132_2[8]);
            }
            c8 = 3;
            const obj12 = { value, done: true };
            return obj12;
          } else {
            closure_131_5 = value;
            closure_132_1(closure_132_2[14])(closure_131_5.message);
            c6 = 0;
            if (closure_132_22(closure_131_3, closure_131_0)) {
              const obj14 = {
                type: "FRAME_SET_PROXY_TICKET_REFRESHING",
                applicationId: closure_131_2,
                frameId: closure_131_3,
                refreshing: false,
                requestId: closure_131_0,
              };
              closure_132_1(closure_132_2[8]).dispatch(obj14);
              const obj8 = closure_132_1(closure_132_2[8]);
            }
            c8 = 3;
            return { value: false, done: true };
          }
        } else if (arg0 === 1) {
          c8 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 0;
          if (closure_132_22(closure_131_3, closure_131_0)) {
            const obj16 = {
              type: "FRAME_SET_PROXY_TICKET_REFRESHING",
              applicationId: closure_131_2,
              frameId: closure_131_3,
              refreshing: false,
              requestId: closure_131_0,
            };
            closure_132_1(closure_132_2[8]).dispatch(obj16);
            const obj5 = closure_132_1(closure_132_2[8]);
          }
          c8 = 3;
          const obj18 = { value, done: true };
          return obj18;
        } else {
          closure_131_4 = value;
          if (closure_132_22(closure_131_3, closure_131_0)) {
            const obj21 = {
              type: "FRAME_UPDATE_PROXY_TICKET",
              applicationId: closure_131_2,
              frameId: closure_131_3,
              proxyTicket: closure_131_4,
              refresh: closure_131_1,
            };
            closure_132_1(closure_132_2[8]).dispatch(obj21);
            const obj = closure_132_1(closure_132_2[8]);
          }
          c6 = 0;
          if (closure_132_22(closure_131_3, closure_131_0)) {
            const obj22 = {
              type: "FRAME_SET_PROXY_TICKET_REFRESHING",
              applicationId: closure_131_2,
              frameId: closure_131_3,
              refreshing: false,
              requestId: closure_131_0,
            };
            closure_132_1(closure_132_2[8]).dispatch(obj22);
            const obj3 = closure_132_1(closure_132_2[8]);
          }
          c8 = 3;
          return { value: true, done: true };
        }
      } catch (tmp100) {
        closure_5 = tmp100;
        if (tmp5 === c6) {
          c8 = tmp3;
          throw tmp100;
        } else if (tmp2 === tmp102) {
          c7 = tmp2;
        } else {
          c7 = tmp;
        }
      }
    }
  })();
};
function isLatestProxyTicketRequest(arg0, arg1) {
  const frame = FramesStore.getFrame(arg0);
  let tmp2 = React6(frame);
  if (tmp2) {
    tmp2 = frame.data.proxyTicketRequestId === arg1;
  }
  return tmp2;
}
const FramesConstants = fn(5481);
({
  FrameIntent: closure_6,
  FrameLayoutModes: metroImportDefault,
  getFrameIntentForSurface: closure_8,
  isLaunched: closure_9,
  makeFrameId: closure_10,
} = FramesConstants);
const ActivityPanelModes = fn(5483).ActivityPanelModes;
let c12 = 0;
let c13 = 0;
const map = new Map();
const size = fn(2);
let result = size.fileFinishedImporting("modules/frames/FramesActionCreators.shared.tsx");

export function launchFrame() {
  const self = this;
  const apply = closure_15.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export { clearMainFrameSlot };
export { demoteMainFrame };
export { promoteFrame };
export { updateFrameLayoutMode };
export function setFrameRunsInBackground(id, enabled) {
  DispatcherDefault.dispatch({ type: "FRAME_SET_RUNS_IN_BACKGROUND", frameId: id, enabled });
}
export function setFramePictureInPictureInteractive(id, enabled) {
  DispatcherDefault.dispatch({ type: "FRAME_SET_PICTURE_IN_PICTURE_INTERACTIVE", frameId: id, enabled });
}
export function resetFrameGuestClaims(frameId) {
  DispatcherDefault.dispatch({ type: "FRAME_SET_PICTURE_IN_PICTURE_INTERACTIVE", frameId, enabled: false });
}
export function setFrameUserMuted(id, muted) {
  DispatcherDefault.dispatch({ type: "FRAME_SET_USER_MUTED", frameId: id, muted });
}
export function updateFramePanelMode(id, PIP) {
  DispatcherDefault.dispatch({ type: "FRAME_SET_PANEL_MODE", frameId: id, activityPanelMode: PIP });
}
export function resetFrameLayoutModes(frameId) {
  const frame = FramesStore.getFrame(frameId);
  if (null != frame) {
    const obj2 = {
      type: "FRAME_UPDATE_LAYOUT_MODE",
      applicationId: frame.applicationId,
      frameId,
      layoutMode: constants2.FOCUSED,
    };
    DispatcherDefault.dispatch(obj2);
  }
  DispatcherDefault.dispatch({ type: "FRAME_SET_PANEL_MODE", frameId, activityPanelMode: ActivityPanelModes.PANEL });
  const obj4 = { type: "FRAME_SET_PANEL_MODE", frameId, activityPanelMode: ActivityPanelModes.PANEL };
}
export function attachFrameIframe(id, iframeId) {
  DispatcherDefault.dispatch({ type: "FRAME_IFRAME_MOUNT", frameId: id, iframeId });
}
export function detachFrameIframe(frameId, iframeId) {
  DispatcherDefault.dispatch({ type: "FRAME_IFRAME_UNMOUNT", frameId, iframeId });
}
export function attachFrameHostWindow(frameId, windowKey) {
  DispatcherDefault.dispatch({ type: "FRAME_HOST_WINDOW_MOUNT", frameId, windowKey });
}
export function detachFrameHostWindow(frameId, windowKey) {
  DispatcherDefault.dispatch({ type: "FRAME_HOST_WINDOW_UNMOUNT", frameId, windowKey });
}
export function getPendingExplicitRefresh(arg0) {
  const frame = FramesStore.getFrame(arg0);
  let proxyTicketRequestId = null;
  if (React6(frame)) {
    proxyTicketRequestId = frame.data.proxyTicketRequestId;
  }
  value = undefined;
  if (null != proxyTicketRequestId) {
    value = map.get(proxyTicketRequestId);
  }
  return value;
}
export function refreshProxyTicket() {
  const self = this;
  const apply = closure_20.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export { isLatestProxyTicketRequest };
