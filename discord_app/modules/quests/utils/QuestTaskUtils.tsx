// discord_app/modules/quests/utils/QuestTaskUtils.tsx
import apply from "../../../../_runtime/00012_apply.js";
import DurationsDefault from "../../../utils/Durations.tsx";
import FirstPartyQuestTaskTypes from "../../../../discord_common/js/shared/shared-constants/FirstPartyQuestTaskTypes.tsx";
import QuestDataUtils from "QuestDataUtils.tsx";
import QuestStore from "../QuestStore.tsx";

require = fn;
function getApplicationIdsByTaskTypes(nextResult, items) {
  if (null != nextResult) {
    const _Set = Set;
    set = new Set();
    const tmp7 = items[Symbol.iterator]();
    while (tmp7 !== undefined) {
      let tmp11 = nextResult.config.taskConfigV2.tasks[tmp9];
      let tmp12 = tmp11;
      if (null != tmp11) {
        if ("applications" in tmp12) {
          let _Array = Array;
          if (Array.isArray(tmp12.applications)) {
            let applications = tmp12.applications;
            for (const item10034 of applications) {
              let addResult = set.add(item10034.id);
              continue;
            }
          }
        }
      }
      continue;
    }
    let arr;
    if (set.size > 0) {
      const _Array2 = Array;
      arr = Array.from(set);
    }
    return arr;
  }
}
function isQuestProgressingOnConsole(quest) {
  let tmp = null != quest.userStatus;
  if (tmp) {
    const userStatus = quest.userStatus;
    let expiresAt;
    if (userStatus != null) {
      if (userStatus.progress[tmp4] != null) {
        const heartbeat = tmp6.heartbeat;
        if (heartbeat != null) {
          expiresAt = heartbeat.expiresAt;
        }
      }
    }
    let flag = false;
    if (null != expiresAt) {
      const _Date = Date;
      const date = new Date(expiresAt);
      const valueOfResult = date.valueOf();
      const _isNaN = isNaN;
      const isNaNResult = isNaN(valueOfResult);
      let tmp14 = !isNaNResult;
      if (!isNaNResult) {
        const _Date2 = Date;
        tmp14 = valueOfResult > Date.now();
      }
      flag = tmp14;
    }
    if (!flag) {
      const userStatus2 = quest.userStatus;
      let expiresAt1;
      if (userStatus2 != null) {
        if (userStatus2.progress[tmp15] != null) {
          const heartbeat2 = tmp17.heartbeat;
          if (heartbeat2 != null) {
            expiresAt1 = heartbeat2.expiresAt;
          }
        }
      }
      let flag2 = false;
      if (null != expiresAt1) {
        const _Date3 = Date;
        const date1 = new Date(expiresAt1);
        const valueOfResult2 = date1.valueOf();
        const _isNaN2 = isNaN;
        const isNaNResult1 = isNaN(valueOfResult2);
        let tmp25 = !isNaNResult1;
        if (!isNaNResult1) {
          const _Date4 = Date;
          tmp25 = valueOfResult2 > Date.now();
        }
        flag2 = tmp25;
      }
      flag = flag2;
    }
    tmp = flag;
  }
  return tmp;
}
function _isPlayOnDesktopTaskType(type) {
  type = undefined;
  if (type != null) {
    type = type.type;
  }
  return type === FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.PLAY_ON_DESKTOP;
}
function _getTaskDetailsForType(arg0) {
  ({ quest, taskType, includeTaskTypes } = arg0);
  if (includeTaskTypes === undefined) {
    includeTaskTypes = FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypesSets.ALL;
  }
  quest = includeTaskTypes;
  const taskConfigV2 = quest.config.taskConfigV2;
  let tmp3 = taskType;
  if (taskType == null) {
    const _Object = Object;
    const values = Object.values(taskConfigV2.tasks);
    const first = values.filter((type) => quest.has(type.type))[0];
    let type;
    if (first != null) {
      type = first.type;
    }
    tmp3 = type;
  }
  let floorResult = taskConfigV2.tasks[tmp3];
  if (floorResult == null) {
    floorResult = taskConfigV2.tasks[FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.STREAM_ON_DESKTOP];
  }
  if (null == floorResult) {
    const _Error = Error;
    const _HermesInternal = HermesInternal;
    const error = new Error("Quest " + quest.id + " has no task matching the include filters");
    const obj = { tags: { source: "_getTaskDetailsForType" }, extra: null };
    const obj4 = { questId: quest.id, taskType, includeTaskTypes: null };
    if (includeTaskTypes == null) {
      includeTaskTypes = [];
    }
    obj4.includeTaskTypes = Array.from(includeTaskTypes);
    obj.extra = obj4;
    const result = QuestDataUtils.captureQuestsException(error, obj);
    return null;
  } else {
    ({ target: target2, target } = floorResult);
    const userStatus3 = quest.userStatus;
    let completedAt;
    if (userStatus3 != null) {
      completedAt = userStatus3.completedAt;
    }
    if (null != completedAt) {
      const _Object2 = Object;
      const values2 = Object.values(taskConfigV2.tasks);
      const found = values2.find(_isPlayOnDesktopTaskType);
      let mapped;
      if (found != null) {
        const applications = found.applications;
        if (applications != null) {
          mapped = applications.map((id) => id.id);
        }
      }
      const obj7 = { progressSeconds: target, targetSeconds: target2, targetMinutes: null, percentComplete: null, taskType: null, applications: null };
      const _Math3 = Math;
      obj7.targetMinutes = Math.ceil(target2 / DurationsDefault.Seconds.MINUTE);
      let num7 = 0;
      if (target2 > 0) {
        const _Math4 = Math;
        num7 = apply.floor(Math.min(target / target2, 1), 4);
      }
      obj7.percentComplete = num7;
      obj7.taskType = tmp3;
      obj7.applications = mapped;
      return obj7;
    } else {
      const userStatus4 = quest.userStatus;
      let tmp12;
      if (userStatus4 != null) {
        const progress = userStatus4.progress;
        if (progress != null) {
          tmp12 = progress[floorResult.type];
        }
      }
      let num;
      if (tmp12 != null) {
        num = tmp12.value;
      }
      if (num == null) {
        const userStatus = quest.userStatus;
        let prop;
        if (userStatus != null) {
          prop = userStatus.streamProgressSeconds;
        }
        num = prop;
      }
      if (num == null) {
        num = 0;
      }
      if (typeof fn4 === "function") {
        if (closure_136_0.some((item) => null != config.config.taskConfigV2.tasks[item])) {
          let optimisticProgress = QuestStore.getOptimisticProgress(quest.id, floorResult.type);
          if (null == optimisticProgress) {
            optimisticProgress = num;
          }
          let sum = optimisticProgress;
        } else {
          const userStatus2 = quest.userStatus;
          let lastBeatAt;
          if (userStatus2 != null) {
            const progress2 = userStatus2.progress;
            if (progress2 != null) {
              if (progress2[floorResult.type] != null) {
                const heartbeat = tmp17.heartbeat;
                if (heartbeat != null) {
                  lastBeatAt = heartbeat.lastBeatAt;
                }
              }
            }
          }
          let num2 = 0;
          if (null != lastBeatAt) {
            let result1 = isQuestProgressingOnConsole(quest);
            if (!result1) {
              result1 = QuestStore.isProgressingOnDesktop(quest.id);
            }
            num2 = 0;
            if (result1) {
              const _Date = Date;
              const _Date2 = Date;
              const timestamp = Date.now();
              const date = new Date(lastBeatAt);
              const diff = timestamp - date.valueOf();
              num2 = apply.floor(diff / DurationsDefault.Millis.SECOND, 2);
            }
          }
          sum = num + num2;
        }
        const _Math = Math;
        target = Math.min(0.99 * target, sum);
        const _Math2 = Math;
        num = Math.max;
        floorResult = apply.floor(target, 2);
        num(floorResult, 0);
      } else {
        throw new TypeError("Trying to call a non-function");
      }
    }
  }
}
function _parseFirstPartyTaskType(eventName) {
  const ALL = FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypesSets.ALL;
  let tmp = null;
  if (ALL.has(eventName)) {
    tmp = eventName;
  }
  return tmp;
}
function formatWatchTaskTimeFromSeconds(arg0, arg1) {
  let truncate1;
  if (arg1 != null) {
    truncate1 = arg1.truncate;
  }
  if (null != truncate1) {
    if (arg0 > arg1.truncate) {
      const truncate = arg1.truncate;
      const _Math = Math;
      const _Math2 = Math;
      const _Math3 = Math;
      const _Math4 = Math;
      const bound = Math.max(0, Math.floor(truncate / 60));
      const _String = String;
      const bound1 = Math.max(0, Math.floor(truncate % 60));
      const _String2 = String;
      const StringResult = String(bound);
      const padStartResult = String(bound).padStart(2, "0");
      const _HermesInternal = HermesInternal;
      const _HermesInternal2 = HermesInternal;
      return "" + "" + padStartResult + ":" + String(bound1).padStart(2, "0") + "+";
    }
  }
  const bound2 = Math.max(0, Math.floor(arg0 / 60));
  const bound3 = Math.max(0, Math.floor(arg0 % 60));
  const StringResult2 = String(bound2);
  const padStartResult1 = String(bound2).padStart(2, "0");
  return "" + padStartResult1 + ":" + String(bound3).padStart(2, "0");
}
let items = [fn(6086).FirstPartyQuestTaskTypes.PLAY_ON_XBOX, fn(6086).FirstPartyQuestTaskTypes.PLAY_ON_PLAYSTATION];
let closure_129_0 = items;
const hasSomeConsoleTasks = (arg0) => {
  const config = arg0;
  return config.some((item) => null != config.config.taskConfigV2.tasks[item]);
};
const items1 = [fn(6086).FirstPartyQuestTaskTypes.WATCH_VIDEO];
let closure_130_0 = items1;
const fn2 = (arg0) => {
  const config = arg0;
  return config.some((item) => null != config.config.taskConfigV2.tasks[item]);
};
const items2 = [fn(6086).FirstPartyQuestTaskTypes.WATCH_VIDEO_ON_MOBILE];
let closure_131_0 = items2;
const fn3 = (arg0) => {
  const config = arg0;
  return config.some((item) => null != config.config.taskConfigV2.tasks[item]);
};
const items3 = [fn(6086).FirstPartyQuestTaskTypes.WATCH_VIDEO, fn(6086).FirstPartyQuestTaskTypes.WATCH_VIDEO_ON_MOBILE];
let closure_132_0 = items3;
const fn4 = (arg0) => {
  const config = arg0;
  return config.some((item) => null != config.config.taskConfigV2.tasks[item]);
};
const items4 = [fn(6086).FirstPartyQuestTaskTypes.PLAY_ON_DESKTOP, fn(6086).FirstPartyQuestTaskTypes.STREAM_ON_DESKTOP, fn(6086).FirstPartyQuestTaskTypes.PLAY_ON_PLAYSTATION, fn(6086).FirstPartyQuestTaskTypes.PLAY_ON_XBOX, fn(6086).FirstPartyQuestTaskTypes.ACHIEVEMENT_IN_GAME];
let closure_133_0 = items4;
const items5 = [fn(6086).FirstPartyQuestTaskTypes.ACHIEVEMENT_IN_ACTIVITY, fn(6086).FirstPartyQuestTaskTypes.PLAY_ACTIVITY];
let closure_134_0 = items5;
const size = fn(2);
let result = size.fileFinishedImporting("modules/quests/utils/QuestTaskUtils.tsx");

export function getAllApplicationIds(quest) {
  if (null != quest) {
    const _Object = Object;
    return getApplicationIdsByTaskTypes(quest, Object.keys(quest.config.taskConfigV2.tasks));
  }
}
export function getDesktopApplicationIds(nextResult) {
  items = [FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.PLAY_ON_DESKTOP];
  return getApplicationIdsByTaskTypes(nextResult, items);
}
export function getConsoleApplicationId(id) {
  items = [FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.PLAY_ON_XBOX, FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.PLAY_ON_PLAYSTATION];
  const tmp = getApplicationIdsByTaskTypes(id, items);
  let first;
  if (tmp != null) {
    first = tmp[0];
  }
  return first;
}
export function getPlayActivityApplicationId(item10047) {
  items = [FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.PLAY_ACTIVITY];
  const tmp = getApplicationIdsByTaskTypes(item10047, items);
  let first;
  if (tmp != null) {
    first = tmp[0];
  }
  return first;
}
export function getInGameApplicationId(quest) {
  items = [FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.ACHIEVEMENT_IN_GAME];
  const tmp = getApplicationIdsByTaskTypes(quest, items);
  let first;
  if (tmp != null) {
    first = tmp[0];
  }
  return first;
}
export function getActivityApplicationId(quest) {
  items = [FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.PLAY_ACTIVITY, FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.ACHIEVEMENT_IN_ACTIVITY];
  const tmp = getApplicationIdsByTaskTypes(quest, items);
  let first;
  if (tmp != null) {
    first = tmp[0];
  }
  return first;
}
export function getStreamingApplicationId(nextResult) {
  items = [FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.STREAM_ON_DESKTOP];
  const tmp = getApplicationIdsByTaskTypes(nextResult, items);
  let first;
  if (tmp != null) {
    first = tmp[0];
  }
  return first;
}
export function hasPlayOnDesktopTask(arg0) {
  return null != arg0.quest.config.taskConfigV2.tasks[FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.PLAY_ON_DESKTOP];
}
export function hasStreamOnDesktopTask(arg0) {
  return null != arg0.quest.config.taskConfigV2.tasks[FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.STREAM_ON_DESKTOP];
}
export function hasAchievementActivityTask(quest) {
  return null != quest.config.taskConfigV2.tasks[FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.ACHIEVEMENT_IN_ACTIVITY];
}
export function hasAchievementInGameTask(quest) {
  return null != quest.config.taskConfigV2.tasks[FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.ACHIEVEMENT_IN_GAME];
}
export function hasAchievementInPlatformTask(userStatus) {
  return null != userStatus.config.taskConfigV2.tasks[FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.ACHIEVEMENT_IN_PLATFORM];
}
export function hasPlayActivityTask(quest) {
  return null != quest.config.taskConfigV2.tasks[FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.PLAY_ACTIVITY];
}
export function shouldUsePlayOnDesktopTask(quest) {
  let tmp = null != quest;
  if (tmp) {
    tmp = null != quest.config.taskConfigV2.tasks[FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.PLAY_ON_DESKTOP];
  }
  return tmp;
}
export function hasSomeFirstPartyTasks(arg0) {
  closure_0 = arg0;
  return (arg0) => {
    const config = arg0;
    return config.some((item) => null != config.config.taskConfigV2.tasks[item]);
  };
}
export function isInGameQuest(quest) {
  closure_0 = quest;
  return Array.from(FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypesSets.IN_GAME).some((item) => null != value.config.taskConfigV2.tasks[item]);
}
export { hasSomeConsoleTasks };
export const hasWatchVideoOnDesktopTasks = fn2;
export const hasWatchVideoOnMobileTasks = fn3;
export const hasWatchVideoTasks = fn4;
export (arg0) => {
  const config = arg0;
  return config.some((item) => null != config.config.taskConfigV2.tasks[item]);
}
export function isVideoQuestForMobilePlatformOnly(id) {
  if (typeof fn3 === "function") {
    closure_0 = id;
    let someResult = closure_135_0.some((item) => null != config.config.taskConfigV2.tasks[item]);
    if (someResult) {
      if (typeof fn2 === "function") {
        closure_0 = id;
        someResult = !closure_134_0.some((item) => null != config.config.taskConfigV2.tasks[item]);
      } else {
        throw new TypeError("Trying to call a non-function");
      }
    }
    return someResult;
  } else {
    throw new TypeError("Trying to call a non-function");
  }
}
export function isConsoleQuest(quest) {
  if (typeof fn === "function") {
    closure_0 = quest;
    return closure_133_0.some((item) => null != config.config.taskConfigV2.tasks[item]);
  } else {
    throw new TypeError("Trying to call a non-function");
  }
}
export function isDesktopOnlyPlayQuest(arg0) {
  if (typeof fn === "function") {
    closure_0 = arg0;
    const someResult = closure_133_0.some((item) => null != config.config.taskConfigV2.tasks[item]);
    let tmp4 = !someResult;
    if (!someResult) {
      tmp4 = null != arg0.config.taskConfigV2.tasks[FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.PLAY_ON_DESKTOP];
    }
    return tmp4;
  } else {
    throw new TypeError("Trying to call a non-function");
  }
}
export { isQuestProgressingOnConsole };
export function getQuestTaskTypes(config) {
  return new Set(Object.keys(config.config.taskConfigV2.tasks));
}
export function getDefaultWatchVideoTask(config) {
  const tmp = config.taskConfigV2.tasks[FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.WATCH_VIDEO];
  const tmp2 = config.taskConfigV2.tasks[FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.WATCH_VIDEO_ON_MOBILE];
  if (null == tmp) {
    let tmp4 = tmp2;
    if (tmp2 == null) {
      tmp4 = tmp;
    }
    if (tmp4 == null) {
      tmp4 = null;
    }
    let tmp3 = tmp4;
  } else {
    tmp3 = tmp2;
  }
  return tmp3;
}
export function getQuestTaskDetails(value, DESKTOP) {
  if (null != value.config.taskConfigV2.tasks[FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.ACHIEVEMENT_IN_PLATFORM]) {
    const obj2 = { quest: value, taskType: FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.ACHIEVEMENT_IN_PLATFORM };
    let tmp12Result = _getTaskDetailsForType(obj2);
  } else {
    const _Array = Array;
    if (arr.some((item) => null != value.config.taskConfigV2.tasks[item])) {
      let obj3 = { progressSeconds: 0, targetSeconds: 1, targetMinutes: 1, percentComplete: 0, taskType: FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.STREAM_ON_DESKTOP };
      tmp12Result = obj3;
    } else if (typeof fn === "function") {
      if (closure_133_0.some((item) => null != config.config.taskConfigV2.tasks[item])) {
        const obj4 = { quest: value, includeTaskTypes: null };
        if (DESKTOP != null) {
          obj4.includeTaskTypes = DESKTOP;
          tmp12Result = (function _getLatestTaskDetails(arg0) {
            ({ quest, includeTaskTypes } = arg0);
            if (includeTaskTypes === undefined) {
              includeTaskTypes = value(6086).FirstPartyQuestTaskTypesSets.ALL;
            }
            const userStatus = quest.userStatus;
            let progress;
            if (userStatus != null) {
              progress = userStatus.progress;
            }
            if (progress == null) {
              progress = {};
            }
            const values = Object.values(progress);
            const sorted = values.sort((heartbeat, heartbeat2) => {
              let lastBeatAt1;
              if (heartbeat != null) {
                heartbeat = heartbeat.heartbeat;
                if (heartbeat != null) {
                  lastBeatAt1 = heartbeat.lastBeatAt;
                }
              }
              if (heartbeat2 != null) {
                heartbeat2 = heartbeat2.heartbeat;
                if (heartbeat2 != null) {
                  const lastBeatAt = heartbeat2.lastBeatAt;
                }
              }
              if (null != lastBeatAt1) {
                if (null != lastBeatAt) {
                  const _Date3 = Date;
                  const date = new Date(lastBeatAt1);
                  const _Date4 = Date;
                  const date1 = new Date(lastBeatAt);
                  let num3 = 1;
                  if (valueOfResult > date1.valueOf()) {
                    num3 = -1;
                  }
                  let num = num3;
                  valueOfResult = date.valueOf();
                }
                return num;
              }
              if (null == lastBeatAt1) {
                if (null == lastBeatAt) {
                  let updatedAt;
                  if (heartbeat != null) {
                    updatedAt = heartbeat.updatedAt;
                  }
                  if (null != updatedAt) {
                    let updatedAt1;
                    if (heartbeat2 != null) {
                      updatedAt1 = heartbeat2.updatedAt;
                    }
                    if (null != updatedAt1) {
                      const _Date = Date;
                      const date2 = new Date(heartbeat.updatedAt);
                      const _Date2 = Date;
                      const date3 = new Date(heartbeat2.updatedAt);
                      let num2 = 1;
                      if (valueOfResult2 > date3.valueOf()) {
                        num2 = -1;
                      }
                      num = num2;
                      valueOfResult2 = date2.valueOf();
                    }
                  }
                }
              }
              num = 1;
              if (null != lastBeatAt1) {
                num = 1;
                if (null == lastBeatAt) {
                  num = -1;
                }
              }
            });
            const found = sorted.filter(value(1257).isNotNullish);
            const obj3 = found[Symbol.iterator]();
            while (obj3 !== undefined) {
              let tmp6 = _parseFirstPartyTaskType(tmp4.eventName);
              let tmp7 = tmp6;
              if (null != tmp6) {
                let hasItem;
                if (includeTaskTypes != null) {
                  hasItem = includeTaskTypes.has(tmp7);
                }
                if (hasItem) {
                  let obj = { quest, taskType: null, includeTaskTypes: null };
                  obj.taskType = tmp7;
                  obj.includeTaskTypes = includeTaskTypes;
                  let tmp12 = _getTaskDetailsForType(obj);
                  if (null != tmp12) {
                    obj3.return();
                    return tmp12;
                  }
                }
              }
              continue;
            }
            return _getTaskDetailsForType({ quest, includeTaskTypes });
          })(obj4);
        } else {
          const FirstPartyQuestTaskTypesSets = FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypesSets;
          const tmp20 = isQuestProgressingOnConsole(value);
        }
      } else if (typeof fn4 === "function") {
        if (closure_136_0.some((item) => null != config.config.taskConfigV2.tasks[item])) {
          const obj5 = { quest: value, taskType: null };
          const config = value.config;
          let tmp13 = config.taskConfigV2.tasks[FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.WATCH_VIDEO];
          let tmp14 = config.taskConfigV2.tasks[FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.WATCH_VIDEO_ON_MOBILE];
          if (null == tmp13) {
            let tmp16 = tmp14;
            if (tmp14 == null) {
              tmp16 = tmp13;
            }
            if (tmp16 == null) {
              tmp16 = null;
            }
            let tmp15 = tmp16;
          } else {
            tmp15 = tmp14;
          }
          let type;
          if (tmp15 != null) {
            type = tmp15.type;
          }
          obj5.taskType = type;
          tmp12Result = _getTaskDetailsForType(obj5);
        } else {
          let tmp7 = null != value;
          if (tmp7) {
            tmp7 = null != value.config.taskConfigV2.tasks[FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.PLAY_ON_DESKTOP];
          }
          if (tmp7) {
            const obj6 = { quest: value, taskType: FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.PLAY_ON_DESKTOP };
            tmp12Result = _getTaskDetailsForType(obj6);
          } else if (null != value.config.taskConfigV2.tasks[FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.PLAY_ACTIVITY]) {
            const obj7 = { quest: value, taskType: FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.PLAY_ACTIVITY };
            tmp12Result = _getTaskDetailsForType(obj7);
          } else {
            let obj = { quest: value, taskType: FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.STREAM_ON_DESKTOP };
            tmp12Result = _getTaskDetailsForType(obj);
          }
        }
      } else {
        throw new TypeError("Trying to call a non-function");
      }
    } else {
      throw new TypeError("Trying to call a non-function");
    }
    arr = Array.from(FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypesSets.IN_GAME);
  }
  if (null != tmp12Result) {
    return tmp12Result;
  } else {
    const obj8 = { quest: value };
    let tmp24 = _getTaskDetailsForType(obj8);
    if (null == tmp24) {
      const obj9 = { progressSeconds: 0, targetSeconds: 1, targetMinutes: 1, percentComplete: 0, taskType: FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.STREAM_ON_DESKTOP };
      tmp24 = obj9;
    }
    return tmp24;
  }
}
export function getDefaultInGameTask(config) {
  const tasks = config.taskConfigV2.tasks;
  let tmp = tasks[FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.ACHIEVEMENT_IN_ACTIVITY];
  if (tmp == null) {
    tmp = tasks[FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.ACHIEVEMENT_IN_GAME];
  }
  if (tmp == null) {
    tmp = null;
  }
  return tmp;
}
export function getThirdPartyTaskDetails(config) {
  const tasks = config.config.taskConfigV2.tasks;
  let tmp3 = tasks[FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.ACHIEVEMENT_IN_ACTIVITY];
  if (tmp3 == null) {
    tmp3 = tasks[FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.ACHIEVEMENT_IN_GAME];
  }
  if (tmp3 == null) {
    tmp3 = null;
  }
  if (null == tmp3) {
    return null;
  } else {
    const userStatus = config.userStatus;
    let num;
    if (userStatus != null) {
      const progress = userStatus.progress;
      if (progress != null) {
        if (progress[tmp3.type] != null) {
          num = iter.value;
        }
      }
    }
    if (num == null) {
      num = 0;
    }
    const target = tmp3.target;
    let num2 = 0;
    if (target > 0) {
      const _Math = Math;
      num2 = apply.floor(Math.min(num / target, 1), 4);
      const tmpResult = apply;
    }
    const obj = { title: tmp3.messages.taskTitle, description: tmp3.messages.taskDescription, target: tmp3.target, progress: num, percentComplete: num2 };
    return obj;
  }
}
export function getRemainingTaskTime(targetSeconds) {
  const diff = targetSeconds.targetSeconds - targetSeconds.progressSeconds;
  const time = { minutes: Math.max(0, Math.floor(diff / 60)), seconds: Math.max(0, Math.floor(diff % 60)) };
  return time;
}
export function parseMinutesAndSecondsFromSeconds(arg0) {
  const time = { minutes: Math.max(0, Math.floor(arg0 / 60)), seconds: Math.max(0, Math.floor(arg0 % 60)) };
  return time;
}
export function formatWatchTaskRemainingTime(targetSeconds) {
  return formatWatchTaskTimeFromSeconds(targetSeconds.targetSeconds - targetSeconds.progressSeconds);
}
export function formatWatchTaskTime(minutes, seconds) {
  const StringResult = String(minutes);
  const padStartResult = String(minutes).padStart(2, "0");
  return "" + padStartResult + ":" + String(seconds).padStart(2, "0");
}
export { formatWatchTaskTimeFromSeconds };
export function getWatchVideoTaskDetailsFromProgress(arg0) {
  ({ progressSeconds, targetSeconds } = arg0);
  const obj = { progressSeconds, targetSeconds, targetMinutes: Math.ceil(targetSeconds / DurationsDefault.Seconds.MINUTE), percentComplete: null, taskType: null };
  let num = 0;
  if (targetSeconds > 0) {
    const _Math = Math;
    num = apply.floor(Math.min(progressSeconds / targetSeconds, 1), 4);
  }
  obj.percentComplete = num;
  obj.taskType = FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.WATCH_VIDEO_ON_MOBILE;
  return obj;
}