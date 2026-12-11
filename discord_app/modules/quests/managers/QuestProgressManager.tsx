// discord_app/modules/quests/managers/QuestProgressManager.tsx
import DurationsDefault from "../../../utils/Durations.tsx";
import GlobalUtils from "../../../utils/GlobalUtils.tsx";
import GameAnalyticsUtils from "../../game_detection/GameAnalyticsUtils.tsx";
import RobloxSubgameUtils from "../../roblox_subgame_detection/RobloxSubgameUtils.tsx";
import RobloxSubgameTypes from "../../roblox_subgame_detection/RobloxSubgameTypes.tsx";
import QuestVariants from "../../../../discord_common/js/shared/shared-constants/QuestVariants.tsx";
import QuestTypes from "../QuestTypes.tsx";
import FirstPartyQuestTaskTypes from "../../../../discord_common/js/shared/shared-constants/FirstPartyQuestTaskTypes.tsx";
import QuestExpirationUtils from "../utils/QuestExpirationUtils.tsx";
import QuestActionCreators from "../QuestActionCreators.tsx";
import utils_QuestUtils from "../utils/QuestUtils.tsx";
import QuestTaskUtils from "../utils/QuestTaskUtils.tsx";
import AnalyticsTypes from "../lib/analytics/AnalyticsTypes.tsx";
import QuestMatchingUtils from "../utils/QuestMatchingUtils.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import EmbeddedActivitiesStore from "../../activities/EmbeddedActivitiesStore.tsx";
import FramesStore from "../../frames/FramesStore.tsx";
import RunningGameStore from "../../game_detection/RunningGameStore.native.tsx";
import ApplicationStreamingStore from "../../../stores/ApplicationStreamingStore.tsx";
import DetectableGameStore from "../../../stores/DetectableGameStore.tsx";
import SortedVoiceStateStore from "../../../stores/views/SortedVoiceStateStore.tsx";
import QuestStore from "../QuestStore.tsx";
import UnenrolledActivityQuestStore from "../UnenrolledActivityQuestStore.tsx";
import AutomaticLifecycleManager from "../../../lib/AutomaticLifecycleManager.tsx";

require = fn;
function isQuestProgressable(nextResult) {
  const isQuestExpiredResult = QuestExpirationUtils.isQuestExpired(nextResult);
  let tmp2 = !isQuestExpiredResult;
  if (!isQuestExpiredResult) {
    tmp2 = null != nextResult.userStatus;
  }
  if (tmp2) {
    tmp2 = null != nextResult.userStatus.enrolledAt;
  }
  if (tmp2) {
    tmp2 = null == nextResult.userStatus.completedAt;
  }
  return tmp2;
}
function handleEmbeddedActivityLaunchSuccess(applicationId) {
  const eligibleQuestsForApplicationId = QuestMatchingUtils.getEligibleQuestsForApplicationId(
    QuestStore.quests,
    applicationId,
  );
  for (const item10020 of eligibleQuestsForApplicationId) {
    if (tmp) {
      let features = tmp3.config.features;
      if (features.includes(QuestVariants.QuestVariants.MOBILE_ACTIVITY_QUEST)) {
        let tmp6Result = QuestActionCreators;
        let obj3 = {
          questContent: QuestTypes.QuestContent.RUNNING_ACTIVITY,
          questContentCTA: AnalyticsTypes.QuestContentCTA.START_QUEST,
          sourceQuestContent: QuestTypes.QuestContent.RUNNING_ACTIVITY,
        };
        let enrollInQuestResult = tmp6Result.enrollInQuest(item10020.id, obj3);
        obj2.return();
        return enrollInQuestResult;
      }
    }
    continue;
  }
}
function isQuestRobloxRelated(desktopApplicationIds, distributor) {
  let tmp = null != distributor;
  if (tmp) {
    let someResult = desktopApplicationIds.some((item) => item === RobloxSubgameTypes.ROBLOX_APPLICATION_ID);
    if (someResult) {
      someResult = RobloxSubgameUtils.isRobloxSubgame(distributor);
    }
    tmp = someResult;
  }
  return tmp;
}
const QuestConstants = fn(6106);
({ DISCORD_APPLICATION_ID: closure_12, QuestsExperimentLocations } = QuestConstants);
const isLaunched = fn(5437).isLaunched;
const MINUTE = DurationsDefault.Millis.MINUTE;
const SECOND = DurationsDefault.Millis.SECOND;
const getQuestLogger = fn(9704);
const logger = getQuestLogger.getQuestLogger({ location: QuestsExperimentLocations.QUESTS_MANAGER });
class QuestProgressManager extends tmp4 {
  constructor() {
    applyArgumentsResult = HermesBuiltin.applyArguments(new.target, new.target);
    closure_0 = applyArgumentsResult;
    obj = {};
    map = new Map();
    obj[closure_0(closure_2[23]).FirstPartyQuestTaskTypes.PLAY_ON_DESKTOP] = map;
    map1 = new Map();
    obj[closure_0(closure_2[23]).FirstPartyQuestTaskTypes.STREAM_ON_DESKTOP] = map1;
    map2 = new Map();
    obj[closure_0(closure_2[23]).FirstPartyQuestTaskTypes.PLAY_ACTIVITY] = map2;
    applyArgumentsResult.heartbeats = obj;
    applyArgumentsResult.calculateHeartbeatDurationMs = function calculateHeartbeatDurationMs(questId) {
      quests = quests.quests;
      value = quests.get(questId);
      if (null != value) {
        if (null != value.config) {
          if (null != value.userStatus) {
            const questTaskDetails = applyArgumentsResult(9743).getQuestTaskDetails(
              value,
              applyArgumentsResult(6114).FirstPartyQuestTaskTypesSets.DESKTOP,
            );
            const _Math = Math;
            const diff = questTaskDetails.targetSeconds - questTaskDetails.progressSeconds;
            const bound = Math.max(0, diff * DurationsDefault.Millis.SECOND);
            let sum = MINUTE;
            if (bound <= MINUTE) {
              sum = bound + SECOND;
            }
            return sum;
          }
        }
      }
      return MINUTE;
    };
    applyArgumentsResult.initiateHeartbeat = function initiateHeartbeat(questId, arg1, arg2) {
      closure_1 = arg1;
      closure_2 = arg2;
      if (obj.has(questId)) {
        let _HermesInternal2 = HermesInternal;
        logger.log("~ initiateHeartbeat -> Heartbeat already initiated for questId: " + questId);
      } else {
        function maybeSendHeartbeat() {
          const activelyProgressingQuests = applyArgumentsResult.getActivelyProgressingQuests(closure_1);
          if (activelyProgressingQuests.has(questId)) {
            value = activelyProgressingQuests.get(questId);
            applicationId = undefined;
            if (value != null) {
              applicationId = value.applicationId;
            }
            if (applicationId == null) {
              let applicationId1;
              if (closure_2 != null) {
                applicationId1 = closure_2.applicationId;
              }
              applicationId = applicationId1;
            }
            let prop;
            if (value != null) {
              prop = value.executableFingerprint;
            }
            let executablePath;
            if (value != null) {
              executablePath = value.executablePath;
            }
            if (executablePath == null) {
              let executablePath1;
              if (closure_2 != null) {
                executablePath1 = closure_2.executablePath;
              }
              executablePath = executablePath1;
            }
            let timerId = require;
            if (closure_1 === FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.STREAM_ON_DESKTOP) {
              const currentUserActiveStream = ApplicationStreamingStore.getCurrentUserActiveStream();
              if (null == currentUserActiveStream) {
                const _HermesInternal3 = HermesInternal;
                logger.log(
                  "~ initiateHeartbeat -> Attempted to beat for stream quest but no active stream, terminating heartbeat for questId: " +
                    questId,
                );
                applyArgumentsResult.terminateHeartbeat(questId, closure_1);
              } else {
                const _HermesInternal4 = HermesInternal;
                const timerIdResult = timerId(5823);
                logger.log("~ initiateHeartbeat -> Sending heartbeat for questId: " + questId);
                const encodeStreamKeyResult = timerId(5823).encodeStreamKey(currentUserActiveStream);
                const obj2 = {
                  questId,
                  streamKey: encodeStreamKeyResult,
                  applicationId,
                  executablePath,
                  executableFingerprint: prop,
                };
                timerId(9732).sendHeartbeat(obj2);
                const timerIdResult1 = timerId(9732);
              }
            } else {
              const _HermesInternal2 = HermesInternal;
              logger.log("~ initiateHeartbeat -> Sending heartbeat for questId: " + questId);
              const obj3 = { questId, applicationId, executablePath, executableFingerprint: prop };
              timerId(9732).sendHeartbeat(obj3);
              const timerIdResult2 = timerId(9732);
            }
            prop = applyArgumentsResult.calculateHeartbeatDurationMs(questId);
            const _window = window;
            timerId = window.setTimeout(maybeSendHeartbeat, prop);
            const result = applyArgumentsResult.set(questId, timerId);
          } else {
            const _HermesInternal = HermesInternal;
            logger.log(
              "~ initiateHeartbeat -> Quest " + questId + " is no longer actively progressing, terminating heartbeat",
            );
            applyArgumentsResult.terminateHeartbeat(questId, closure_1);
          }
        }
        let _HermesInternal = HermesInternal;
        logger.log("~ initiateHeartbeat -> Initiating heartbeat for Quest " + questId);
        maybeSendHeartbeat();
      }
      applyArgumentsResult = questId;
      obj = questId.heartbeats[arg1];
    };
    applyArgumentsResult.terminateHeartbeat = function terminateHeartbeat(questId, item10030) {
      quests = QuestStore.quests;
      value = obj.get(questId);
      if (null != value) {
        const _HermesInternal2 = HermesInternal;
        logger.log("~ terminateHeartbeat -> Terminating heartbeat for questId: " + questId);
        const _window = window;
        window.clearTimeout(value);
        obj.delete(questId);
        const value2 = quests.get(questId);
        let tmp6 = null != value2;
        if (tmp6) {
          const isQuestExpiredResult = QuestExpirationUtils.isQuestExpired(value2);
          let tmp5 = !isQuestExpiredResult;
          if (!isQuestExpiredResult) {
            tmp5 = null != value2.userStatus;
          }
          if (tmp5) {
            tmp5 = null != value2.userStatus.enrolledAt;
          }
          if (tmp5) {
            tmp5 = null == value2.userStatus.completedAt;
          }
          tmp6 = tmp5;
        }
        if (tmp6) {
          const _HermesInternal = HermesInternal;
          logger.log("~ terminateHeartbeat -> Sending terminal heartbeat for questId: " + questId);
          const obj4 = { questId, terminal: true };
          QuestActionCreators.sendHeartbeat(obj4);
        }
      }
    };
    applyArgumentsResult.handleSendHeartbeatSuccess = function handleSendHeartbeatSuccess(questId) {
      questId = questId.questId;
      logger.log("~ handleSendHeartbeatSuccess -> Heartbeat succeeded for questId: " + questId + ")");
      if (null != questId.userStatus.completedAt) {
        const _HermesInternal = HermesInternal;
        logger.log(
          "~ handleSendHeartbeatSuccess -> Quest " + questId + " completed, terminating any heartbeats for it",
        );
        const _Object = Object;
        const keys = Object.keys(applyArgumentsResult.heartbeats);
        for (const item10030 of keys) {
          let terminateHeartbeatResult = applyArgumentsResult.terminateHeartbeat(questId, item10030);
          continue;
        }
      }
    };
    applyArgumentsResult.handleSendHeartbeatFailure = function handleSendHeartbeatFailure(questId) {
      logger.log("~ handleSendHeartbeatFailure -> Heartbeat failed for questId: " + questId.questId);
    };
    obj1 = {
      QUESTS_FETCH_QUEST_TO_DELIVER_SUCCESS(questWithUserStatus) {
        if (null != questWithUserStatus.questWithUserStatus) {
          items = [
            FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.PLAY_ON_DESKTOP,
            FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.STREAM_ON_DESKTOP,
          ];
          applyArgumentsResult.syncHeartbeats(items, "QUESTS_FETCH_QUEST_TO_DELIVER_SUCCESS");
        }
      },
      QUESTS_FETCH_CURRENT_QUESTS_SUCCESS() {
        items = [
          FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.PLAY_ON_DESKTOP,
          FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.STREAM_ON_DESKTOP,
        ];
        return applyArgumentsResult.syncHeartbeats(items, "QUESTS_FETCH_CURRENT_QUESTS_SUCCESS");
      },
      QUESTS_ENROLL_SUCCESS() {
        items = [
          FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.PLAY_ON_DESKTOP,
          FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.STREAM_ON_DESKTOP,
          FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.PLAY_ACTIVITY,
        ];
        return applyArgumentsResult.syncHeartbeats(items, "QUESTS_ENROLL_SUCCESS", (config) => {
          let hasItem = null != config;
          if (hasItem) {
            const features = config.config.features;
            hasItem = features.includes(closure_1_0(dependencyMap[16]).QuestVariants.MANUAL_HEARTBEAT_INITIALIZATION);
          }
          return !hasItem;
        });
      },
      QUESTS_SEND_HEARTBEAT_SUCCESS: applyArgumentsResult.handleSendHeartbeatSuccess,
      QUESTS_SEND_HEARTBEAT_FAILURE: applyArgumentsResult.handleSendHeartbeatFailure,
      QUESTS_PREVIEW_UPDATE_SUCCESS() {
        items = [
          FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.PLAY_ON_DESKTOP,
          FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.STREAM_ON_DESKTOP,
          FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.PLAY_ACTIVITY,
        ];
        return applyArgumentsResult.syncHeartbeats(items, "QUESTS_PREVIEW_UPDATE_SUCCESS");
      },
      GAME_FETCH_SUCCESS() {
        items = [FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.PLAY_ON_DESKTOP];
        return applyArgumentsResult.syncHeartbeats(items, "GAME_FETCH_SUCCESS");
      },
      APPLICATIONS_FETCH_SUCCESS() {
        items = [FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.PLAY_ON_DESKTOP];
        return applyArgumentsResult.syncHeartbeats(items, "APPLICATIONS_FETCH_SUCCESS");
      },
      RUNNING_GAMES_CHANGE() {
        items = [FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.PLAY_ON_DESKTOP];
        return applyArgumentsResult.syncHeartbeats(items, "RUNNING_GAMES_CHANGE");
      },
      RUNNING_NON_GAMES_CHANGE() {
        items = [FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.PLAY_ON_DESKTOP];
        return applyArgumentsResult.syncHeartbeats(items, "RUNNING_NON_GAMES_CHANGE");
      },
      LOCAL_ACTIVITY_UPDATE() {
        items = [FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.PLAY_ON_DESKTOP];
        return applyArgumentsResult.syncHeartbeats(items, "LOCAL_ACTIVITY_UPDATE");
      },
      RPC_APP_DISCONNECTED() {
        items = [FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.PLAY_ON_DESKTOP];
        return applyArgumentsResult.syncHeartbeats(items, "RPC_APP_DISCONNECTED");
      },
      STREAM_START() {
        items = [FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.STREAM_ON_DESKTOP];
        return applyArgumentsResult.syncHeartbeats(items, "STREAM_START");
      },
      STREAM_CREATE() {
        items = [FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.STREAM_ON_DESKTOP];
        return applyArgumentsResult.syncHeartbeats(items, "STREAM_CREATE");
      },
      STREAM_CLOSE() {
        items = [FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.STREAM_ON_DESKTOP];
        return applyArgumentsResult.syncHeartbeats(items, "STREAM_CLOSE");
      },
      PASSIVE_UPDATE_V2() {
        items = [FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.STREAM_ON_DESKTOP];
        return applyArgumentsResult.syncHeartbeats(items, "PASSIVE_UPDATE_V2");
      },
      VOICE_STATE_UPDATES() {
        items = [FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.STREAM_ON_DESKTOP];
        return applyArgumentsResult.syncHeartbeats(items, "VOICE_STATE_UPDATES");
      },
      EMBEDDED_ACTIVITY_LAUNCH_SUCCESS(applicationId) {
        handleEmbeddedActivityLaunchSuccess(applicationId.applicationId);
      },
      FRAME_LAUNCH: null,
      FRAME_STOP: null,
      EMBEDDED_ACTIVITY_UPDATE_V2: null,
      QUEST_APPLICATION_START_TIMER: null,
    };
    closure_129_0 = undefined;
    closure_129_1 = applyArgumentsResult;
    closure_129_0 = closure_3(async (arg0) => {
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
              dependencyMap = tmp5;
              closure_1 = tmp2;
              applicationId = undefined;
              applicationId = applyArgumentsResult.applicationId;
              c3 = 1;
              c4 = 1;
              return { value: "format", done: null };
            }
          } else if (1 === tmp5) {
            if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              c3 = 2;
              c4 = 1;
              const obj5 = { value: handleEmbeddedActivityLaunchSuccess(applicationId), done: false };
              return obj5;
            }
          } else if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            items = [applyArgumentsResult(dependencyMap[23]).FirstPartyQuestTaskTypes.PLAY_ACTIVITY];
            closure_130_1.syncHeartbeats(items, "FRAME_LAUNCH", (config) => {
              let hasItem = null != config;
              if (hasItem) {
                const features = config.config.features;
                hasItem = features.includes(closure_1_0(closure_1_2[16]).QuestVariants.MANUAL_HEARTBEAT_INITIALIZATION);
              }
              return !hasItem;
            });
            c4 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp17) {
          c4 = tmp;
          throw tmp17;
        }
      }
    });
    obj1.FRAME_LAUNCH = function FRAME_LAUNCH(arg0) {
      const self = this;
      const apply = applyArgumentsResult.apply;
      if (typeof apply === "unknown") {
        applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    };
    obj1.FRAME_STOP = function FRAME_STOP() {
      items = [FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.PLAY_ACTIVITY];
      applyArgumentsResult.syncHeartbeats(items, "FRAME_STOP");
    };
    obj1.EMBEDDED_ACTIVITY_UPDATE_V2 = function EMBEDDED_ACTIVITY_UPDATE_V2() {
      items = [FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.PLAY_ACTIVITY];
      applyArgumentsResult.syncHeartbeats(items, "EMBEDDED_ACTIVITY_UPDATE_V2", (config) => {
        let hasItem = null != config;
        if (hasItem) {
          const features = config.config.features;
          hasItem = features.includes(closure_1_0(dependencyMap[16]).QuestVariants.MANUAL_HEARTBEAT_INITIALIZATION);
        }
        return !hasItem;
      });
    };
    obj1.QUEST_APPLICATION_START_TIMER = function QUEST_APPLICATION_START_TIMER(questId) {
      questId = questId.questId;
      items = [FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.PLAY_ACTIVITY];
      applyArgumentsResult.syncHeartbeats(items, "QUEST_APPLICATION_START_TIMER", (id) => {
        let tmp = null != id;
        if (tmp) {
          tmp = id.id === questId;
        }
        if (tmp) {
          let hasItem = null != id;
          if (hasItem) {
            const features = id.config.features;
            hasItem = features.includes(applyArgumentsResult(6107).QuestVariants.MANUAL_HEARTBEAT_INITIALIZATION);
          }
          tmp = hasItem;
        }
        return tmp;
      });
    };
    applyArgumentsResult.actions = obj1;
    return applyArgumentsResult;
  }
}
const prototype = QuestProgressManager.prototype;
prototype["syncHeartbeats"] = function syncHeartbeats(items, APPLICATIONS_FETCH_SUCCESS, arg2) {};
prototype["getActivelyProgressingQuests"] = function getActivelyProgressingQuests(type) {
  const self = this;
  if (FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.PLAY_ON_DESKTOP === type) {
    return self.getActivelyProgressingPlayOnDesktopQuests();
  } else if (FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.STREAM_ON_DESKTOP === type) {
    return self.getActivelyProgressingStreamOnDesktopQuests();
  } else if (FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.PLAY_ACTIVITY === type) {
    return self.getActivelyProgressingActivityQuests();
  } else {
    GlobalUtils.assertNever(type);
    const tmpResult = GlobalUtils;
  }
};
prototype["getActivelyProgressingPlayOnDesktopQuests"] = function getActivelyProgressingPlayOnDesktopQuests() {
  const map = new Map();
  const runningGames = RunningGameStore.getRunningGames();
  const runningNonGames = RunningGameStore.getRunningNonGames();
  const quests = QuestStore.quests;
  logger.log(
    "~ getActivelyProgressingPlayOnDesktopQuestIds -> Running games: ",
    runningGames,
    "Running non-games: ",
    runningNonGames,
  );
  let obj = {};
  let iter = runningGames[Symbol.iterator]();
  let nextResult = iter.next();
  while (iter !== undefined) {
    let tmp5 = nextResult;
    if (!nextResult.isLauncher) {
      let id = tmp5.id;
      let tmp7 = id;
      if (null == id) {
        let overrideForGame = RunningGameStore.getOverrideForGame(tmp5);
        let findGameResult = DetectableGameStore.findGame(tmp5);
        let id1;
        if (findGameResult != null) {
          id1 = findGameResult.id;
        }
        tmp7 = id1;
      }
      if (null != tmp7) {
        let obj3 = map(obj[15]);
        let questApplicationIdsForRunningGame = obj3.getQuestApplicationIdsForRunningGame(tmp5, tmp7);
        for (const item10062 of questApplicationIdsForRunningGame) {
          obj[item10062] = tmp5;
          continue;
        }
      }
    }
    continue;
  }
  for (const item10070 of runningNonGames) {
    if (null != item10070.id) {
      obj[item10070.id] = item10070;
    }
    continue;
  }
  function _loop(iter2) {
    closure_0 = iter2;
    obj = GameAnalyticsUtils;
    const result = obj.removeExecutablePathPrefix(tmp.exePath);
    const values = quests.values();
    const iter = values[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp5 = nextResult;
      let obj2 = QuestTaskUtils;
      let desktopApplicationIds = obj2.getDesktopApplicationIds(nextResult);
      if (isQuestProgressable(nextResult)) {
        if (null != desktopApplicationIds) {
          let found = desktopApplicationIds.find((item) => item === closure_0);
          if (null != found) {
            let obj3 = { applicationId: null, executablePath: null, executableFingerprint: null };
            obj3.applicationId = tmp25;
            obj3.executablePath = result;
            obj3.executableFingerprint = tmp.executableFingerprint;
            let result1 = map.set(tmp5.id, obj3);
          } else if (isQuestRobloxRelated(desktopApplicationIds, tmp)) {
            let obj4 = {
              applicationId: RobloxSubgameTypes.ROBLOX_APPLICATION_ID,
              executablePath: result,
              executableFingerprint: tmp.executableFingerprint,
            };
            let result2 = map.set(tmp5.id, obj4);
          }
        }
      }
      continue;
    }
  }
  const keys = Object.keys(obj);
  const iter2 = keys[Symbol.iterator]();
  while (iter2 !== undefined) {
    let _loopResult = _loop(iter2.next());
    continue;
  }
  logger.log(
    "~ getActivelyProgressingPlayOnDesktopQuestIds -> Actively progressing questIds: ",
    Array.from(map.keys()),
  );
  return map;
};
prototype["getActivelyProgressingStreamOnDesktopQuests"] = function getActivelyProgressingStreamOnDesktopQuests() {
  const map = new Map();
  const currentUserActiveStream = ApplicationStreamingStore.getCurrentUserActiveStream();
  if (null == currentUserActiveStream) {
    return map;
  } else if (SortedVoiceStateStore.countVoiceStatesForChannel(currentUserActiveStream.channelId) < 2) {
    return map;
  } else {
    const streamerActiveStreamMetadata = ApplicationStreamingStore.getStreamerActiveStreamMetadata();
    if (null == streamerActiveStreamMetadata) {
      return map;
    } else {
      logger.log(
        "~ getActivelyProgressingStreamOnDesktopQuestIds -> Active stream metadata: ",
        streamerActiveStreamMetadata,
      );
      const id = streamerActiveStreamMetadata.id;
      if (null == id) {
        return map;
      } else {
        const quests = QuestStore.quests;
        const values = quests.values();
        const iter = values[Symbol.iterator]();
        const nextResult = iter.next();
        while (iter !== undefined) {
          let tmp5 = nextResult;
          let obj3 = QuestTaskUtils;
          let streamingApplicationId = obj3.getStreamingApplicationId(nextResult);
          let tmp10 = isQuestProgressable(nextResult);
          if (tmp10) {
            tmp10 = null != streamingApplicationId;
          }
          if (tmp10) {
            if (streamingApplicationId === id) {
              let obj = { applicationId: id };
              let result = map.set(tmp5.id, obj);
            }
          }
          continue;
        }
        const _Array = Array;
        logger.log(
          "~ getActivelyProgressingStreamOnDesktopQuestIds -> Actively progressing questIds: ",
          Array.from(map.keys()),
        );
        return map;
      }
    }
  }
};
prototype["getActivelyProgressingActivityQuests"] = function getActivelyProgressingActivityQuests() {
  const map = new Map();
  const selfEmbeddedActivities = EmbeddedActivitiesStore.getSelfEmbeddedActivities();
  const mainFrame = FramesStore.getMainFrame();
  set = new Set(selfEmbeddedActivities.keys());
  if (isLaunched(mainFrame)) {
    set.add(mainFrame.applicationId);
  }
  logger.log("~ getActivelyProgressingActivityQuestIds -> Running activity applicationIds: ", Array.from(set));
  if (0 === set.size) {
    return map;
  } else {
    const quests = QuestStore.quests;
    const iter = tmp2[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp8 = nextResult;
      let values = quests.values();
      for (const item10047 of values) {
        let obj4 = QuestTaskUtils;
        let playActivityApplicationId = obj4.getPlayActivityApplicationId(item10047);
        let tmp17 = isQuestProgressable(item10047);
        if (tmp17) {
          tmp17 = null != playActivityApplicationId;
        }
        if (tmp17) {
          if (playActivityApplicationId === tmp8) {
            let obj = { applicationId: null };
            obj.applicationId = tmp8;
            let result = map.set(item10047.id, obj);
          }
        }
        continue;
      }
      continue;
    }
    const values2 = quests.values();
    for (const item10074 of values2) {
      let result1 = isQuestProgressable(item10074);
      if (result1) {
        let obj6 = utils_QuestUtils;
        result1 = obj6.isPlayAnyActivityQuest(item10074);
      }
      if (result1) {
        let obj2 = { applicationId };
        let result2 = map.set(item10074.id, obj2);
      }
      continue;
    }
    const _Array = Array;
    logger.log("~ getActivelyProgressingActivityQuestIds -> Actively progressing questIds: ", Array.from(map.keys()));
    return map;
  }
};
const questProgressManager = new QuestProgressManager();
const size = fn(2);
let result = size.fileFinishedImporting("modules/quests/managers/QuestProgressManager.tsx");

export default questProgressManager;
