// discord_app/modules/notifications/native/NativeNotificationsManager.tsx
import LoggerDefault from "../../debug/Logger.tsx";
import PlatformUtils from "../../../utils/PlatformUtils.tsx";
import PushNotificationDefault from "../../../lib/pushnotification/PushNotification.tsx";
import NativeNotificationManagerModuleDefault from "../../../../discord_common/js/packages/rtn-codegen/js/NativeNotificationManagerModule.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import GuildReadStateStore from "../../../stores/GuildReadStateStore.tsx";
import AutomaticLifecycleManager from "../../../lib/AutomaticLifecycleManager.tsx";

require = fn;
const AnalyticEvents = fn(1071).AnalyticEvents;
let closure_6 = new LoggerDefault("NativeNotificationsManager");
const prototype = function NativeNotificationsManager() {
  let applyArgumentsResult = HermesBuiltin.applyArguments(new.target, new.target);
  applyArgumentsResult.handleAck = function handleAck(channelId) {
    channelId = channelId.channelId;
    if (obj.isIOS()) {
      const result = PushNotificationDefault.setApplicationIconBadgeNumber(totalMentionCount.getTotalMentionCount());
    }
    if (null != channelId) {
      const result1 = NativeNotificationManagerModuleDefault.clearNotificationsForChannel(channelId);
    }
    obj = PlatformUtils;
  };
  applyArgumentsResult.handlePostConnectionOpen = asyncGeneratorStep(async () => {
    if (c10 === 2) {
      c10 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp8 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj4 = { value, done: true };
        return obj4;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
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
            const obj5 = { value, done: true };
            return obj5;
          } else {
            closure_6 = tmp3;
            closure_5 = tmp6;
            closure_133_0 = undefined;
            closure_133_1 = undefined;
            closure_133_2 = undefined;
            closure_133_3 = undefined;
            closure_133_4 = undefined;
            closure_133_5 = undefined;
            closure_133_6 = undefined;
            closure_133_7 = undefined;
            closure_133_8 = undefined;
            c8 = 1;
            function moveAndReadData() {
              const self = this;
              const apply = closure_10.apply;
              if (typeof apply === "unknown") {
                let applyArgumentsResult = HermesBuiltin.applyArguments(self);
              } else {
                applyArgumentsResult = apply(self, arguments);
              }
              return applyArgumentsResult;
            }
            closure_133_9 = moveAndReadData;
            closure_133_10 = function _moveAndReadData() {
              const self = this;
              const tmp = closure_2_3(function* (arg0, arg1) {
                closure_130_0 = closure_0;
                closure_130_1 = closure_1;
                yield closure_0(tmp2[8]).removeFile(closure_2_0, closure_1);
                yield closure_0(tmp2[8]).moveFile(closure_131_0, closure_130_0, closure_130_1);
                if (2 === tmp5) {
                  if (arg0 === 1) {
                    c5 = 3;
                    throw value;
                  } else if (arg0 === 2) {
                    c5 = 3;
                    return { value, done: true };
                  } else {
                    let tmp6 = null;
                    if (value) {
                      c4 = 3;
                      c5 = 1;
                      return { value: closure_0(tmp2[8]).readFile(closure_131_0, closure_130_1, "utf8"), done: false };
                    }
                  }
                } else if (arg0 === 1) {
                  c5 = 3;
                  throw value;
                } else {
                  tmp6 = value;
                  if (arg0 === 2) {
                    c5 = 3;
                    return { value, done: true };
                  }
                }
                return tmp6;
              });
              closure_10 = tmp;
              const apply = tmp.apply;
              if (typeof apply === "unknown") {
                let applyArgumentsResult = HermesBuiltin.applyArguments(self);
              } else {
                applyArgumentsResult = apply(self, arguments);
              }
              return applyArgumentsResult;
            };
            closure_133_11 = function normalizeTimestampToMs(match) {
              if (null != match) {
                if (typeof match === "number") {
                  const _Math = Math;
                  let rounded = Math.round(1000 * match);
                } else if (typeof match === "string") {
                  const _parseInt = parseInt;
                  rounded = parseInt(match, 10);
                }
                return rounded;
              }
            };
            let str2 = "cache";
            if (obj13.isIOS()) {
              str2 = "shared";
            }
            closure_133_0 = str2;
            closure_133_1 = "processing_notifications";
            closure_133_2 = "processing_notification_states";
            c9 = 2;
            c10 = 1;
            const obj6 = { value: moveAndReadData("notifications_to_track", "processing_notifications"), done: false };
            return obj6;
          }
        } else {
          if (1 === tmp9) {
            c8 = 0;
            closure_133_12 = closure_7;
            closure_134_6.error("Error tracking push notifications", closure_133_12);
            c10 = 3;
          } else {
            if (2 === tmp9) {
              if (arg0 === 1) {
                c10 = 3;
                throw value;
              } else if (arg0 === 2) {
                c8 = 0;
                c10 = 3;
                const obj7 = { value, done: true };
                return obj7;
              } else {
                closure_133_3 = value;
                if (null == closure_133_3) {
                  c8 = 0;
                  c10 = 3;
                  return { value: "IconComponent", done: "IconComponent" };
                } else {
                  const _Map = Map;
                  const map = new Map();
                  closure_133_4 = map;
                  if (obj12.isIOS()) {
                    c9 = 3;
                    c10 = 1;
                    const obj8 = { value: closure_133_9("notification_states_to_track", closure_133_2), done: false };
                    return obj8;
                  } else {
                    closure_133_6 = closure_133_3.trim().split("\n");
                    closure_1 = closure_133_6;
                    closure_1 = closure_133_6;
                    closure_0 = closure_133_6[Symbol.iterator]();
                    const str = closure_133_3.trim();
                  }
                  obj12 = closure_134_0(closure_134_2[5]);
                }
              }
            } else if (3 === tmp9) {
              if (arg0 === 1) {
                c10 = 3;
                throw value;
              } else if (arg0 !== 2) {
                closure_133_5 = value;
                if (null !== closure_133_5) {
                  const parts = closure_133_5.trim().split("\n");
                  const item = parts.forEach((item) => {
                    const parsed = JSON.parse(item);
                    const result = closure_1_4.set(parsed._local_uuid, parsed.app_state);
                  });
                  const str13 = closure_133_5.trim();
                }
              }
            } else if (4 === tmp9) {
              c8 = 1;
              closure_0.return();
              throw closure_7;
            } else {
              if (5 === tmp9) {
                if (arg0 === 1) {
                  c10 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c8 = 0;
                  c10 = 3;
                  const obj9 = { value, done: true };
                  return obj9;
                } else {
                  closure_134_0(closure_134_2[5]);
                }
              } else if (arg0 === 1) {
                c10 = 3;
                throw value;
              } else if (arg0 === 2) {
                c8 = 0;
                c10 = 3;
                const obj = { value, done: true };
                return obj;
              }
              c8 = 0;
            }
            c8 = 0;
            c10 = 3;
            const obj10 = { value, done: true };
            return obj10;
          }
          c9 = 6;
          c10 = 1;
          const obj11 = {
            value: closure_134_0(closure_134_2[8]).removeFile(closure_133_0, closure_133_2),
            done: false,
          };
          return obj11;
        }
      } catch (tmp38) {
        closure_7 = tmp38;
        if (tmp4 === c8) {
          c10 = tmp2;
          throw tmp38;
        } else if (tmp === tmp40) {
          c9 = tmp;
        } else {
          c9 = tmp5;
        }
      }
    }
  });
  applyArgumentsResult.actions = {
    MESSAGE_ACK: applyArgumentsResult.handleAck,
    CHANNEL_SELECT: applyArgumentsResult.handleAck,
    POST_CONNECTION_OPEN: applyArgumentsResult.handlePostConnectionOpen,
  };
  return applyArgumentsResult;
}.prototype;
class prototype extends tmp3 {}
const prototype1 = new prototype();
const size = fn(2);
let result = size.fileFinishedImporting("modules/notifications/native/NativeNotificationsManager.tsx");

export default prototype1;
