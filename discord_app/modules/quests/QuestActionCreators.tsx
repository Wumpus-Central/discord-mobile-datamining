// discord_app/modules/quests/QuestActionCreators.tsx
import LoggerDefault from "../debug/Logger.tsx";
import DispatcherDefault from "../../Dispatcher.tsx";
import DurationsDefault from "../../utils/Durations.tsx";
import discord_common_AnalyticsUtils from "../../../discord_common/js/packages/analytics-utils/AnalyticsUtils.tsx";
import HTTPUtils from "../../../discord_common/js/packages/http-utils/HTTPUtils.tsx";
import TrackedHTTPUtilsDefault from "../../utils/TrackedHTTPUtils.tsx";
import SessionHeartbeatScheduler from "../analytics_sessions/SessionHeartbeatScheduler.tsx";
import QuestTypes from "QuestTypes.tsx";
import AdCreativeType from "../../../discord_common/js/shared/shared-constants/AdCreativeType.tsx";
import AdDecisionUtils from "../ads/utils/AdDecisionUtils.tsx";
import captureAdUserAction from "../ads/analytics/captureAdUserAction.tsx";
import QuestDataUtils from "utils/QuestDataUtils.tsx";
import captureAdUserActionTypes from "../ads/analytics/captureAdUserActionTypes.tsx";
import VirtualCurrencyUtils from "../virtual_currency/VirtualCurrencyUtils.tsx";
import EarnedDecisionRoundtripTrackerDefault from "EarnedDecisionRoundtripTracker.tsx";
import QuestHomeHeroSharedAdRefreshExperiment2 from "experiments/QuestHomeHeroSharedAdRefreshExperiment.tsx";
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";
import AdDeliveryStore from "../ads/AdDeliveryStore.tsx";
import ExpandedGuildFolderStore from "../../stores/ExpandedGuildFolderStore.tsx";
import NetworkStore from "../../stores/NetworkStore.tsx";
import SortedGuildStore from "../../stores/SortedGuildStore.tsx";
import QuestStore from "QuestStore.tsx";
import VideoQuestUIStore from "VideoQuestUIStore.tsx";

require = fn;
let closure_19 = async function _manuallyStartConsoleQuest(arg0) {
  if (c8 === 2) {
    c8 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp6 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj3 = { value, done: true };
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
          const obj4 = { value, done: true };
          return obj4;
        } else {
          closure_4 = tmp3;
          closure_3 = tmp7;
          closure_131_1 = undefined;
          closure_131_0 = closure_0;
          let flag = closure_1;
          if (closure_1 === undefined) {
            flag = false;
          }
          closure_131_1 = flag;
          let body;
          closure_131_3 = undefined;
          closure_131_4 = undefined;
          c7 = 1;
          c8 = 1;
          return { value: "format", done: null };
        }
      } else if (1 === tmp7) {
        if (arg0 === 1) {
          c8 = 3;
          throw value;
        } else if (arg0 === 2) {
          c8 = 3;
          const obj5 = { value, done: true };
          return obj5;
        } else {
          c6 = 1;
          const HTTP = closure_132_0(closure_132_2[12]).HTTP;
          const request = {
            url: closure_132_16.QUEST_ON_CONSOLE_START(closure_131_0),
            query: null,
            failImmediatelyWhenRateLimited: true,
            rejectWithError: false,
          };
          let tmp48;
          if (closure_131_1) {
            const obj6 = { preview: closure_131_1 };
            tmp48 = obj6;
          }
          request.query = tmp48;
          c7 = 3;
          c8 = 1;
          const obj7 = { value: HTTP.post(request), done: false };
          return obj7;
        }
      } else if (2 === tmp7) {
        c6 = 0;
        closure_131_5 = closure_5;
        const tmp25 = new closure_132_1(closure_132_2[14])(closure_131_5);
        closure_131_3 = tmp25;
        if (429 === closure_131_3.status) {
          const obj8 = { errorHints: null };
          const obj9 = {
            type: closure_132_0(closure_132_2[11]).QuestConsoleStartErrorLocal.RATE_LIMITED,
            message: null,
            connected_account_id: "",
            connected_account_type: "",
          };
          const intl2 = closure_132_0(closure_132_2[15]).intl;
          obj9.message = intl2.string(closure_132_0(closure_132_2[15]).t.Whhv4w);
          items = [obj9];
          obj8.errorHints = items;
          c8 = 3;
          const obj10 = { value: obj8, done: true };
          return obj10;
        } else {
          const anyErrorMessage = closure_131_3.getAnyErrorMessage();
          closure_2 = anyErrorMessage;
          if (anyErrorMessage == null) {
            const intl = closure_132_0(closure_132_2[15]).intl;
            closure_2 = intl.string(closure_132_0(closure_132_2[15]).t.xSCvBf);
          }
          closure_131_4 = closure_2;
          const obj11 = { errorHints: null };
          const obj12 = {
            type: closure_132_0(closure_132_2[11]).QuestConsoleStartErrorLocal.GENERIC,
            message: closure_131_4,
            connected_account_id: "",
            connected_account_type: "",
          };
          const items1 = [obj12];
          obj11.errorHints = items1;
          c8 = 3;
          const obj13 = { value: obj11, done: true };
          return obj13;
        }
      } else if (arg0 === 1) {
        c8 = 3;
        throw value;
      } else if (arg0 === 2) {
        c6 = 0;
        c8 = 3;
        const obj14 = { value, done: true };
        return obj14;
      } else {
        body = value.body;
        if (null != body.quest_user_status) {
          const obj15 = { type: "QUESTS_USER_STATUS_UPDATE", user_status: body.quest_user_status };
          closure_132_1(closure_132_2[13]).dispatch(obj15);
          const obj2 = closure_132_1(closure_132_2[13]);
        } else if (null != body.error_hints_v2) {
          if (body.error_hints_v2.length > 0) {
            const obj16 = { errorHints: null };
            const error_hints_v2 = body.error_hints_v2;
            obj16.errorHints = error_hints_v2.slice(0, 5);
            c6 = 0;
            c8 = 3;
            const obj = { value: obj16, done: true };
            return obj;
          }
        }
        c6 = 0;
        const obj17 = { errorHints: [] };
        c8 = 3;
        const obj18 = { value: obj17, done: true };
        return obj18;
      }
    } catch (tmp50) {
      closure_5 = tmp50;
      if (tmp4 === c6) {
        c8 = tmp2;
        throw tmp50;
      } else {
        c7 = tmp;
      }
    }
  }
};
let closure_20 = async function _manualStopConsoleQuest(arg0) {
  if (c1 === 2) {
    c1 = 3;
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
      c1 = 2;
      if (0 === c2) {
        if (arg0 === 1) {
          c1 = 3;
          throw value;
        } else if (arg0 === 2) {
          c1 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          const HTTP = HTTPUtils.HTTP;
          const obj4 = { url: value.QUEST_ON_CONSOLE_STOP(closure_0), rejectWithError: false };
          c2 = 1;
          c1 = 1;
          const obj5 = { value: HTTP.post(obj4), done: false };
          return obj5;
        }
      } else if (arg0 === 1) {
        c1 = 3;
        throw value;
      } else if (arg0 === 2) {
        c1 = 3;
        const obj = { value, done: true };
        return obj;
      } else {
        c1 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      }
    } catch (tmp9) {
      c1 = tmp;
      throw tmp9;
    }
  }
};
let closure_21 = async function _resetRecentQuestCompletions() {
  if (c0 === 2) {
    c0 = 3;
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
          const HTTP = HTTPUtils.HTTP;
          const obj4 = { url: constants.QUESTS_RESET_RECENT_QUEST_COMPLETIONS, rejectWithError: false };
          c1 = 1;
          c0 = 1;
          const obj5 = { value: HTTP.del(obj4), done: false };
          return obj5;
        }
      } else if (arg0 === 1) {
        c0 = 3;
        throw value;
      } else if (arg0 === 2) {
        c0 = 3;
        const obj = { value, done: true };
        return obj;
      } else {
        c0 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      }
    } catch (tmp8) {
      c0 = tmp;
      throw tmp8;
    }
  }
};
function fetchCurrentQuests() {
  const self = this;
  const apply = closure_23.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_23 = async function _fetchCurrentQuests() {
  if (c6 === 2) {
    c6 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp7 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj3 = { value, done: true };
      return obj3;
    } else {
      return { value: "IconComponent", done: "IconComponent" };
    }
  } else {
    try {
      c6 = 2;
      if (0 === c5) {
        if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 3;
          const obj5 = { value, done: true };
          return obj5;
        } else {
          dependencyMap = tmp3;
          closure_1 = tmp5;
          closure_129_0 = undefined;
          closure_129_1 = undefined;
          let quests2;
          closure_129_3 = undefined;
          closure_129_4 = undefined;
          closure_129_5 = undefined;
          closure_129_6 = undefined;
          closure_129_7 = undefined;
          closure_129_8 = undefined;
          closure_129_9 = undefined;
          closure_129_10 = undefined;
          closure_129_11 = undefined;
          closure_129_12 = undefined;
          closure_129_13 = undefined;
          if (!QuestStore.isFetchingCurrentQuests) {
            closure_0 = 0;
            const quests = tmp70.quests;
            items = [];
            closure_0 = HermesBuiltin.arraySpread(quests.keys(), closure_0);
            closure_129_0 = items;
            DispatcherDefault.dispatch({ type: "QUESTS_FETCH_CURRENT_QUESTS_BEGIN" });
            c4 = 1;
            const HTTP = HTTPUtils.HTTP;
            const obj6 = { url: constants.QUESTS_CURRENT_QUESTS, rejectWithError: false };
            c5 = 2;
            c6 = 1;
            const obj7 = { value: HTTP.get(obj6), done: false };
            return obj7;
          }
        }
      } else {
        if (1 === tmp8) {
          c4 = 0;
          closure_129_14 = closure_3;
          const obj8 = { type: "QUESTS_FETCH_CURRENT_QUESTS_FAILURE", error: null };
          const tmp20 = new closure_130_1(closure_130_2[14])(closure_129_14);
          obj8.error = tmp20;
          closure_130_1(closure_130_2[13]).dispatch(obj8);
          const obj2 = closure_130_1(closure_130_2[13]);
        } else if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 !== 2) {
          closure_129_1 = value;
          quests2 = closure_129_1.body.quests;
          const found = quests2.filter((item) => closure_1_0(9705).isQuestWithKnownConfigVersion(item));
          closure_129_3 = found.map((item) => closure_1_0(9705).questWithUserStatusFromServer(item));
          closure_129_4 = closure_129_1.body.quest_enrollment_blocked_until;
          closure_129_5 = closure_129_1.body.quest_access_suspended_until;
          closure_129_6 = closure_129_3.filter((userStatus) => {
            userStatus = userStatus.userStatus;
            let claimedAt;
            if (userStatus != null) {
              claimedAt = userStatus.claimedAt;
            }
            let tmp2 = null != claimedAt;
            if (!tmp2) {
              tmp2 = userStatus.config.rewardsConfig.platforms.length > 0;
            }
            return tmp2;
          });
          closure_129_7 = quests2.map((id) => id.id);
          closure_129_8 = closure_129_3.map((id) => id.id);
          closure_129_9 = closure_129_7.filter((item) => !closure_1_8.includes(item));
          closure_129_10 = closure_129_6.map((id) => id.id);
          closure_129_11 = closure_129_8.filter((item) => !closure_1_10.includes(item));
          closure_129_12 = closure_129_0.filter((item) => !closure_1_10.includes(item));
          const obj10 = { category: "quests.fetch", message: "fetchCurrentQuests completed", data: null };
          const obj11 = {
            rawCount: closure_129_7.length,
            rawIds: closure_129_7,
            validCount: closure_129_10.length,
            validIds: closure_129_10,
            prevQuestIds: closure_129_0,
            droppedByConfigVersion: closure_129_9,
            droppedByPlatformFilter: closure_129_11,
            removedFromStore: closure_129_12,
          };
          obj10.data = obj11;
          closure_130_1(closure_130_2[17]).addBreadcrumb(obj10);
          const excluded_quests = closure_129_1.body.excluded_quests;
          closure_129_13 = excluded_quests.map((item) => closure_1_0(9705).excludedQuestFromServer(item));
          const obj9 = closure_130_1(closure_130_2[17]);
          const obj13 = {
            type: "QUESTS_FETCH_CURRENT_QUESTS_SUCCESS",
            quests: closure_129_6,
            excludedQuests: closure_129_13,
            questEnrollmentBlockedUntil: closure_129_4,
            questAccessSuspendedUntil: closure_129_5,
          };
          closure_130_1(closure_130_2[13]).dispatch(obj13);
          c4 = 0;
          const obj12 = closure_130_1(closure_130_2[13]);
        }
        c4 = 0;
        c6 = 3;
        const obj = { value, done: true };
        return obj;
      }
      c6 = 3;
    } catch (tmp31) {
      closure_3 = tmp31;
      if (tmp4 === c4) {
        c6 = tmp2;
        throw tmp31;
      } else {
        c5 = tmp;
      }
    }
  }
};
let closure_24 = async function _sendHeartbeat(arg0) {
  closure_3 = tmp3;
  ({ questId: closure_130_0, streamKey: closure_130_1, applicationId: closure_130_2, terminal } = closure_0);
  if (terminal === undefined) {
    terminal = false;
  }
  closure_130_3 = terminal;
  ({ executablePath: closure_130_4, executableFingerprint: closure_130_5 } = closure_0);
  await "format";
  const request = {
    url: closure_131_16.QUESTS_HEARTBEAT(closure_130_0),
    body: {
      stream_key: closure_130_1,
      application_id: closure_130_2,
      terminal: closure_130_3,
      executable_path: closure_130_4,
      executable_fingerprint: closure_130_5,
    },
    trackedActionData: null,
    rejectWithError: false,
  };
  const obj8 = { event: closure_131_0(closure_131_2[19]).NetworkActionNames.QUEST_HEARTBEAT, properties: null };
  const obj9 = {
    quest_id: closure_130_0,
    application_id: closure_130_2,
    terminal: closure_130_3,
    is_overlay: false,
    stack_trace: null,
    is_playtime_eligible: true,
  };
  const _Error = Error;
  const error = new Error();
  const stack = error.stack;
  let stack_trace = stack;
  if (stack == null) {
    stack_trace = "";
  }
  obj9.stack_trace = stack_trace;
  obj8.properties = obj9;
  request.trackedActionData = obj8;
  await closure_131_1(closure_131_2[18]).post(request);
  if (2 === tmp7) {
    c5 = 0;
    closure_130_7 = closure_4;
    const obj12 = { type: "QUESTS_SEND_HEARTBEAT_FAILURE", error: null, questId: null, streamKey: null };
    obj12.error = new closure_131_1(closure_131_2[14])(closure_130_7);
    obj12.questId = closure_130_0;
    obj12.streamKey = closure_130_1;
    closure_131_1(closure_131_2[13]).dispatch(obj12);
    c7 = 3;
    closure_131_1(closure_131_2[13]);
    new closure_131_1(closure_131_2[14])(closure_130_7);
  } else if (arg0 === 1) {
    c7 = 3;
    throw value;
  } else if (arg0 !== 2) {
    closure_130_6 = value;
    const obj13 = { type: "QUESTS_SEND_HEARTBEAT_SUCCESS", userStatus: null, questId: null, streamKey: null };
    obj13.userStatus = closure_131_0(closure_131_2[16]).questUserStatusFromServer(closure_130_6.body);
    obj13.questId = closure_130_0;
    obj13.streamKey = closure_130_1;
    closure_131_1(closure_131_2[13]).dispatch(obj13);
    c5 = 0;
    closure_131_0(closure_131_2[16]);
    closure_131_1(closure_131_2[13]);
  }
  return value;
};
let closure_26 = async function _enrollInQuest(arg0, arg1) {
  closure_0 = arg0;
  let questContentCTA = arg1;
  c5 = 0;
  c6 = 0;
  c4 = 0;
  return (async (arg0, value) => {
    if (c6 === 2) {
      c6 = 3;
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
        c6 = 2;
        if (0 === c5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            closure_3 = tmp3;
            closure_2 = tmp7;
            closure_130_0 = questId;
            closure_130_1 = undefined;
            closure_130_2 = undefined;
            if (null != questContentCTA.questContentCTA) {
              const obj5 = {
                type: captureAdUserActionTypes.AdUserActionType.CLICK_INTERNAL,
                adCreativeType: AdCreativeType.AdCreativeType.QUEST,
                adCreativeId: questId,
                questContentCTA: questContentCTA.questContentCTA,
                surfaceId: null,
                sourceQuestContent: null,
                questContentPosition: null,
                questContentRowIndex: null,
              };
              ({
                questContent: obj25.surfaceId,
                sourceQuestContent: obj25.sourceQuestContent,
                questContentPosition: obj25.questContentPosition,
                questContentRowIndex: obj25.questContentRowIndex,
              } = questContentCTA);
              captureAdUserAction.captureAdUserAction(obj5);
            }
            if (questId === closure_2_13) {
              const result = VirtualCurrencyUtils.dismissOrbsOnboardingExperience();
            }
            if (enrolling.isEnrolling(questId)) {
              const obj6 = { type: constants.PREVIOUS_IN_FLIGHT_REQUEST };
              c6 = 3;
              const obj9 = { value: obj6, done: true };
              return obj9;
            } else {
              const obj12 = { type: "QUESTS_ENROLL_BEGIN", questId };
              DispatcherDefault.dispatch(obj12);
              c4 = 1;
              const adMetadataSealed = QuestDataUtils.getAdMetadataSealed(questContentCTA.questContent);
              const adTrafficMetadataSealed = QuestDataUtils.getAdTrafficMetadataSealed(
                questContentCTA.questContent,
                questId,
              );
              const HTTP = HTTPUtils.HTTP;
              const request = { url: closure_2_16.QUESTS_ENROLL(questId), body: null, rejectWithError: true };
              const obj13 = { location: questContentCTA.questContent };
              const merged = Object.assign(QuestDataUtils.getAdDecisionData(questId, questContentCTA.questContent));
              let tmp36 = null;
              if (null != adMetadataSealed) {
                tmp36 = adMetadataSealed;
              }
              obj13.metadata_sealed = tmp36;
              let tmp37 = null;
              if (null != adTrafficMetadataSealed) {
                tmp37 = adTrafficMetadataSealed;
              }
              obj13.traffic_metadata_sealed = tmp37;
              request.body = obj13;
              c5 = 2;
              c6 = 1;
              const obj15 = { value: HTTP.post(request), done: false };
              return obj15;
            }
          }
        } else if (1 === tmp7) {
          c4 = 0;
          const obj16 = { type: "QUESTS_ENROLL_FAILURE", questId: closure_130_0 };
          closure_131_1(closure_131_2[13]).dispatch(obj16);
          const obj17 = { type: closure_131_25.UNKNOWN_ERROR };
          c6 = 3;
          const obj18 = { value: obj17, done: true };
          return obj18;
        } else if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 0;
          c6 = 3;
          const obj19 = { value, done: true };
          return obj19;
        } else {
          closure_130_1 = value;
          closure_130_2 = closure_131_0(closure_131_2[16]).questUserStatusFromServer(closure_130_1.body);
          const obj20 = closure_131_0(closure_131_2[16]);
          const obj22 = { type: "QUESTS_ENROLL_SUCCESS", enrolledQuestUserStatus: closure_130_2 };
          closure_131_1(closure_131_2[13]).dispatch(obj22);
          const obj23 = { type: closure_131_25.SUCCESS, userStatus: closure_130_2 };
          c4 = 0;
          c6 = 3;
          const obj = { value: obj23, done: true };
          return obj;
        }
      } catch (tmp39) {
        if (tmp4 === c4) {
          c6 = tmp2;
          throw tmp39;
        } else {
          c5 = tmp;
        }
      }
    }
  })();
};
let closure_27 = async function _checkInPlatformQuest() {
  closure_2 = tmp2;
  closure_1 = tmp5;
  const HTTP = HTTPUtils.HTTP;
  await HTTP.post({ url: closure_2_16.QUESTS_IN_PLATFORM_CHECK(closure_0), rejectWithError: true });
  closure_129_0 = value;
  closure_129_1 = closure_130_0(closure_130_2[16]).questUserStatusFromServer(closure_129_0.body.quest_user_status);
  closure_130_0(closure_130_2[16]);
  closure_130_1(closure_130_2[13]).dispatch({ type: "QUESTS_IN_PLATFORM_CHECK_SUCCESS", userStatus: closure_129_1 });
  return closure_129_1;
};
function claimQuestReward(id, defaultPlatform, QUEST_HOME_MOBILE) {
  value = map.get(id);
  if (null != value) {
    return value;
  } else {
    const tmp4 = (function trackClaimQuestReward() {
      const self = this;
      const apply = closure_1_30.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    })(id, defaultPlatform, QUEST_HOME_MOBILE);
    const result = map.set(id, tmp4);
    return tmp4;
  }
}
let closure_30 = async function _trackClaimQuestReward(arg0) {
  if (c8 === 2) {
    c8 = 3;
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
      c8 = 2;
      if (0 === c7) {
        if (arg0 === 1) {
          c8 = 3;
          throw value;
        } else if (arg0 === 2) {
          c8 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_4 = tmp3;
          closure_3 = tmp7;
          closure_131_0 = closure_0;
          c6 = 1;
          c7 = 2;
          c8 = 1;
          const obj4 = {
            value: (function performClaimQuestReward() {
              const self = this;
              const apply = closure_1_31.apply;
              if (typeof apply === "unknown") {
                let applyArgumentsResult = HermesBuiltin.applyArguments(self);
              } else {
                applyArgumentsResult = apply(self, arguments);
              }
              return applyArgumentsResult;
            })(closure_0, closure_1, closure_2),
            done: false,
          };
          return obj4;
        }
      } else if (1 === tmp7) {
        c6 = 0;
        closure_132_28.delete(closure_131_0);
        throw closure_5;
      } else if (arg0 === 1) {
        c8 = 3;
        throw value;
      } else if (arg0 === 2) {
        c6 = 0;
        closure_132_28.delete(closure_131_0);
        c8 = 3;
        const obj5 = { value, done: true };
        return obj5;
      } else {
        c6 = 0;
        closure_132_28.delete(closure_131_0);
        c8 = 3;
        const obj = { value, done: true };
        return obj;
      }
    } catch (tmp28) {
      closure_5 = tmp28;
      if (tmp4 === c6) {
        c8 = tmp2;
        throw tmp28;
      } else {
        c7 = tmp;
      }
    }
  }
};
let closure_31 = async function _performClaimQuestReward() {
  c7 = 0;
  c8 = 0;
  c6 = 0;
  return (async (arg0, value, arg2) => {
    if (c8 === 2) {
      c8 = 3;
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
            closure_4 = tmp3;
            closure_3 = tmp7;
            closure_131_0 = questId;
            closure_131_1 = undefined;
            closure_131_2 = undefined;
            const obj5 = { type: "QUESTS_CLAIM_REWARD_BEGIN", questId };
            DispatcherDefault.dispatch(obj5);
            c6 = 1;
            const adMetadataSealed = QuestDataUtils.getAdMetadataSealed(_location);
            const adTrafficMetadataSealed = QuestDataUtils.getAdTrafficMetadataSealed(_location, questId);
            const HTTP = HTTPUtils.HTTP;
            const request = { url: closure_2_16.QUESTS_CLAIM_REWARD(questId), body: null, rejectWithError: false };
            const obj7 = { platform, location: _location };
            const merged = Object.assign(QuestDataUtils.getAdDecisionData(questId, _location));
            let tmp40 = null;
            if (null != adMetadataSealed) {
              tmp40 = adMetadataSealed;
            }
            obj7.metadata_sealed = tmp40;
            let tmp41 = null;
            if (null != adTrafficMetadataSealed) {
              tmp41 = adTrafficMetadataSealed;
            }
            obj7.traffic_metadata_sealed = tmp41;
            request.body = obj7;
            c7 = 2;
            c8 = 1;
            const obj8 = { value: HTTP.post(request), done: false };
            return obj8;
          }
        } else if (1 === tmp7) {
          c6 = 0;
          closure_131_3 = closure_5;
          const obj9 = { type: "QUESTS_CLAIM_REWARD_FAILURE", error: null, questId: null };
          const tmp35 = new closure_132_1(closure_132_2[14])(closure_131_3);
          obj9.error = tmp35;
          obj9.questId = closure_131_0;
          closure_132_1(closure_132_2[13]).dispatch(obj9);
          throw closure_131_3;
        } else if (arg0 === 1) {
          c8 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 0;
          c8 = 3;
          const obj10 = { value, done: true };
          return obj10;
        } else {
          closure_131_1 = value;
          closure_131_2 = closure_132_0(closure_132_2[16]).questsEntitlementsFromServer(closure_131_1.body);
          if (0 === closure_131_2.errors.length) {
            const obj13 = { type: "QUESTS_CLAIM_REWARD_SUCCESS", questId: closure_131_0, entitlements: closure_131_2 };
            closure_132_1(closure_132_2[13]).dispatch(obj13);
            const obj3 = closure_132_1(closure_132_2[13]);
          } else {
            const obj16 = { type: "QUESTS_CLAIM_REWARD_FAILURE", error: closure_131_2.errors, questId: closure_131_0 };
            closure_132_1(closure_132_2[13]).dispatch(obj16);
            const obj = closure_132_1(closure_132_2[13]);
          }
          c6 = 0;
          c8 = 3;
          const obj11 = closure_132_0(closure_132_2[16]);
        }
      } catch (tmp42) {
        closure_5 = tmp42;
        if (tmp4 === c6) {
          c8 = tmp2;
          throw tmp42;
        } else {
          c7 = tmp;
        }
      }
    }
  })();
};
let closure_32 = async function _fetchQuestRewardCode() {
  c5 = 0;
  c6 = 0;
  c4 = 0;
  return (async (arg0) => {
    if (c6 === 2) {
      c6 = 3;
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
        c6 = 2;
        if (0 === c5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            closure_2 = tmp3;
            closure_1 = tmp7;
            closure_129_0 = questId;
            closure_129_1 = undefined;
            if (fetchingRewardCode.isFetchingRewardCode(questId)) {
              c6 = 3;
            } else {
              const obj6 = { type: "QUESTS_FETCH_REWARD_CODE_BEGIN", questId };
              DispatcherDefault.dispatch(obj6);
              c4 = 1;
              const HTTP = HTTPUtils.HTTP;
              const obj8 = { url: closure_2_16.QUESTS_REWARD_CODE(questId), rejectWithError: false };
              c5 = 2;
              c6 = 1;
              const obj9 = { value: HTTP.get(obj8), done: false };
              return obj9;
            }
          }
        } else if (1 === tmp7) {
          c4 = 0;
          closure_129_2 = closure_3;
          const obj10 = { type: "QUESTS_FETCH_REWARD_CODE_FAILURE", error: null, questId: null };
          const tmp28 = new closure_130_1(closure_130_2[14])(closure_129_2);
          obj10.error = tmp28;
          obj10.questId = closure_129_0;
          closure_130_1(closure_130_2[13]).dispatch(obj10);
          throw closure_129_2;
        } else if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 !== 2) {
          closure_129_1 = value;
          const obj11 = { type: "QUESTS_FETCH_REWARD_CODE_SUCCESS", questId: closure_129_0, rewardCode: null };
          const obj = closure_130_1(closure_130_2[13]);
          obj11.rewardCode = closure_130_0(closure_130_2[16]).questsRewardCodeFromServer(closure_129_1.body);
          obj.dispatch(obj11);
          c4 = 0;
          const obj3 = closure_130_0(closure_130_2[16]);
        }
        c4 = 0;
        c6 = 3;
        const obj12 = { value, done: true };
        return obj12;
      } catch (tmp39) {
        closure_3 = tmp39;
        if (tmp4 === c4) {
          c6 = tmp2;
          throw tmp39;
        } else {
          c5 = tmp;
        }
      }
    }
  })();
};
let closure_33 = async function _dismissQuestContent() {
  c7 = 0;
  c8 = 0;
  c6 = 0;
  return (async (arg0, value) => {
    if (c8 === 2) {
      c8 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp9 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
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
            const obj4 = { value, done: true };
            return obj4;
          } else {
            closure_4 = tmp4;
            closure_3 = tmp10;
            closure_131_0 = questId;
            closure_131_1 = content;
            closure_131_2 = undefined;
            closure_131_3 = undefined;
            closure_131_4 = undefined;
            closure_131_5 = undefined;
            closure_131_6 = undefined;
            const isDismissingContentResult = dismissingContent.isDismissingContent(questId);
            if (!isDismissingContentResult) {
              if (obj22.isDismissible(content)) {
                const obj6 = { type: "QUESTS_DISMISS_CONTENT_BEGIN", questId, content };
                DispatcherDefault.dispatch(obj6);
                closure_131_3 = false;
                c6 = 1;
                const adTrafficMetadataSealed = QuestDataUtils.getAdTrafficMetadataSealed(content, questId);
                const adDecisionData = QuestDataUtils.getAdDecisionData(questId, content);
                const obj8 = {};
                const merged = Object.assign(adDecisionData);
                const obj11 = {};
                const merged1 = Object.assign(obj8);
                let tmp60 = null;
                if (null != adTrafficMetadataSealed) {
                  tmp60 = adTrafficMetadataSealed;
                }
                obj11.traffic_metadata_sealed = tmp60;
                closure_131_4 = obj11;
                const obj12 = {
                  decisionData: obj8,
                  metadataSealed: null,
                  trafficMetadataSealed: obj11.traffic_metadata_sealed,
                };
                closure_131_2 = obj12;
                c6 = 2;
                if (adDecisionData !== closure_2_12) {
                  const adMetadataSealed = QuestDataUtils.getAdMetadataSealed(content, questId);
                  metadataSealed = adMetadataSealed;
                  if (adMetadataSealed == null) {
                    metadataSealed = null;
                  }
                  obj12.metadataSealed = metadataSealed;
                }
                c6 = 1;
                const HTTP = closure_132_0(closure_132_2[12]).HTTP;
                const request = {
                  url: closure_132_16.QUESTS_DISMISS_CONTENT(closure_131_0, closure_131_1),
                  body: closure_131_4,
                  rejectWithError: false,
                };
                HTTP.post(request);
                c7 = 3;
                c8 = 1;
              }
            }
            c8 = 3;
            c6 = 4;
            const obj = { quest_id: closure_131_0, content_id: closure_131_1 };
            closure_132_17.error("Failed to dismiss ad content", closure_131_6, obj);
            c6 = 0;
            obj22 = QuestDataUtils;
          }
        } else if (1 !== tmp10) {
          if (2 === tmp10) {
            c6 = 1;
          } else if (3 === tmp10) {
            if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 0;
              c8 = 3;
              const obj13 = { value, done: true };
              return obj13;
            } else {
              closure_131_5 = value;
              closure_131_3 = true;
              const obj15 = { type: "QUESTS_DISMISS_CONTENT_SUCCESS", dismissedQuestUserStatus: null };
              const obj18 = closure_132_1(closure_132_2[13]);
              obj15.dismissedQuestUserStatus = closure_132_0(closure_132_2[16]).questUserStatusFromServer(
                closure_131_5.body,
              );
              obj18.dispatch(obj15);
              if (closure_132_18.has(closure_131_1)) {
                const obj16 = { quest_id: closure_131_0 };
                closure_132_0(closure_132_2[25]).fireSurveyAction(
                  closure_132_0(closure_132_2[26]).SurveyActionTypes.QUEST_DISMISSED,
                  obj16,
                );
                const obj2 = closure_132_0(closure_132_2[25]);
              }
              c6 = 0;
              const obj20 = closure_132_0(closure_132_2[16]);
            }
          } else if (4 !== tmp10) {
            c6 = 0;
          }
        }
        c6 = 0;
        closure_131_7 = closure_5;
        const tmp35 = new closure_132_1(closure_132_2[14])(closure_131_7);
        closure_131_6 = tmp35;
        const obj17 = { type: "QUESTS_DISMISS_CONTENT_FAILURE", error: closure_131_6, questId: closure_131_0 };
        closure_132_1(closure_132_2[13]).dispatch(obj17);
        if (!closure_131_3) {
          if (null != closure_131_2) {
            c6 = 3;
            const obj21 = closure_132_0(closure_132_2[27]);
            obj21.createDismissContentFailureReporter(
              closure_131_0,
              closure_132_0(closure_132_2[22]).AdCreativeType.QUEST,
              closure_131_1,
              closure_131_2,
            )(closure_131_6);
            c6 = 0;
          }
        }
        const obj5 = closure_132_1(closure_132_2[13]);
      } catch (tmp75) {
        closure_5 = tmp75;
        if (tmp5 === c6) {
          c8 = tmp3;
          throw tmp75;
        } else if (tmp2 === tmp77) {
          c7 = tmp2;
        } else if (tmp === tmp77) {
          c7 = tmp;
        } else if (tmp3 === tmp77) {
          c7 = tmp7;
        } else {
          c7 = tmp6;
        }
      }
    }
  })();
};
let closure_34 = async function _completeQuestPreview(arg0) {
  closure_3 = tmp3;
  closure_130_0 = closure_0;
  let num7 = closure_1;
  if (closure_1 === undefined) {
    num7 = 1;
  }
  closure_130_1 = num7;
  await "format";
  const HTTP = closure_131_0(closure_131_2[12]).HTTP;
  const request = {
    url: closure_131_16.QUESTS_PREVIEW_COMPLETE(closure_130_0),
    body: { percent: closure_130_1 },
    rejectWithError: false,
  };
  await HTTP.post(request);
  if (2 === tmp7) {
    c5 = 0;
    closure_130_3 = closure_4;
    const obj9 = { type: "QUESTS_PREVIEW_UPDATE_FAILURE", error: null, questId: null };
    obj9.error = new closure_131_1(closure_131_2[14])(closure_130_3);
    obj9.questId = closure_130_0;
    closure_131_1(closure_131_2[13]).dispatch(obj9);
    c7 = 3;
    closure_131_1(closure_131_2[13]);
    new closure_131_1(closure_131_2[14])(closure_130_3);
  } else if (arg0 === 1) {
    c7 = 3;
    throw value;
  } else if (arg0 !== 2) {
    closure_130_2 = value;
    const obj10 = { type: "QUESTS_PREVIEW_UPDATE_SUCCESS", previewQuestUserStatus: null };
    obj10.previewQuestUserStatus = closure_131_0(closure_131_2[16]).questUserStatusFromServer(closure_130_2.body);
    closure_131_1(closure_131_2[13]).dispatch(obj10);
    c5 = 0;
    closure_131_0(closure_131_2[16]);
    closure_131_1(closure_131_2[13]);
  }
  return value;
};
let closure_35 = async function _resetQuestPreviewStatus(arg0) {
  closure_2 = tmp3;
  closure_129_0 = closure_0;
  const HTTP = HTTPUtils.HTTP;
  const request = { url: value.QUESTS_PREVIEW_STATUS(closure_0), body: {}, rejectWithError: false };
  await HTTP.del(request);
  if (1 === tmp7) {
    c4 = 0;
    closure_129_2 = closure_3;
    const obj7 = { type: "QUESTS_PREVIEW_UPDATE_FAILURE", error: null, questId: null };
    obj7.error = new closure_130_1(closure_130_2[14])(closure_129_2);
    obj7.questId = closure_129_0;
    closure_130_1(closure_130_2[13]).dispatch(obj7);
    c6 = 3;
    closure_130_1(closure_130_2[13]);
    new closure_130_1(closure_130_2[14])(closure_129_2);
  } else if (arg0 === 1) {
    c6 = 3;
    throw value;
  } else if (arg0 !== 2) {
    closure_129_1 = value;
    const obj8 = { type: "QUESTS_PREVIEW_UPDATE_SUCCESS", previewQuestUserStatus: null };
    obj8.previewQuestUserStatus = closure_130_0(closure_130_2[16]).questUserStatusFromServer(closure_129_1.body);
    closure_130_1(closure_130_2[13]).dispatch(obj8);
    c4 = 0;
    closure_130_0(closure_130_2[16]);
    closure_130_1(closure_130_2[13]);
  }
  return value;
};
let closure_36 = async function _resetQuestSeriesRewardPreviewStatus(arg0) {
  if (c1 === 2) {
    c1 = 3;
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
      c1 = 2;
      if (0 === c2) {
        if (arg0 === 1) {
          c1 = 3;
          throw value;
        } else if (arg0 === 2) {
          c1 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          const HTTP = HTTPUtils.HTTP;
          const request = { url: value.QUESTS_PREVIEW_STATUS(closure_0), query: null, rejectWithError: false };
          const obj4 = { ad_creative_type: AdCreativeType.AdCreativeType.QUEST_HOME_HERO };
          request.query = obj4;
          c2 = 1;
          c1 = 1;
          const obj5 = { value: HTTP.del(request), done: false };
          return obj5;
        }
      } else if (arg0 === 1) {
        c1 = 3;
        throw value;
      } else if (arg0 === 2) {
        c1 = 3;
        const obj = { value, done: true };
        return obj;
      } else {
        c1 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      }
    } catch (tmp5) {
      c1 = tmp;
      throw tmp5;
    }
  }
};
let closure_37 = async function _resetQuestDismissibilityStatus(arg0) {
  closure_2 = tmp3;
  closure_129_0 = closure_0;
  DispatcherDefault.dispatch({ type: "QUESTS_DOCK_RESET_SOFT_DISMISSAL" });
  const HTTP = HTTPUtils.HTTP;
  const request = { url: value.QUESTS_PREVIEW_DISMISSIBILITY(closure_0), body: {}, rejectWithError: false };
  await HTTP.del(request);
  if (1 === tmp7) {
    c4 = 0;
    closure_129_2 = closure_3;
    const obj7 = { type: "QUESTS_PREVIEW_UPDATE_FAILURE", error: null, questId: null };
    obj7.error = new closure_130_1(closure_130_2[14])(closure_129_2);
    obj7.questId = closure_129_0;
    closure_130_1(closure_130_2[13]).dispatch(obj7);
    c6 = 3;
    closure_130_1(closure_130_2[13]);
    new closure_130_1(closure_130_2[14])(closure_129_2);
  } else if (arg0 === 1) {
    c6 = 3;
    throw value;
  } else if (arg0 !== 2) {
    closure_129_1 = value;
    const obj8 = { type: "QUESTS_PREVIEW_UPDATE_SUCCESS", previewQuestUserStatus: null };
    obj8.previewQuestUserStatus = closure_130_0(closure_130_2[16]).questUserStatusFromServer(closure_129_1.body);
    closure_130_1(closure_130_2[13]).dispatch(obj8);
    c4 = 0;
    closure_130_0(closure_130_2[16]);
    closure_130_1(closure_130_2[13]);
  }
  return value;
};
let closure_38 = async function _fetchClaimedQuests() {
  if (c5 === 2) {
    c5 = 3;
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
          closure_1 = tmp3;
          closure_0 = tmp7;
          closure_128_0 = undefined;
          if (!QuestStore.isFetchingClaimedQuests) {
            DispatcherDefault.dispatch({ type: "QUESTS_FETCH_CLAIMED_QUESTS_BEGIN" });
            c3 = 1;
            const HTTP = HTTPUtils.HTTP;
            const obj5 = { url: constants.QUESTS_CLAIMED_QUESTS, rejectWithError: false };
            c4 = 2;
            c5 = 1;
            const obj7 = { value: HTTP.get(obj5), done: false };
            return obj7;
          }
        }
      } else {
        if (1 === tmp7) {
          c3 = 0;
          closure_128_1 = closure_2;
          const obj8 = { type: "QUESTS_FETCH_CLAIMED_QUESTS_FAILURE", error: null };
          const tmp25 = new closure_129_1(closure_129_2[14])(closure_128_1);
          obj8.error = tmp25;
          closure_129_1(closure_129_2[13]).dispatch(obj8);
          const obj4 = closure_129_1(closure_129_2[13]);
        } else if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 !== 2) {
          const quests = value.body.quests;
          closure_128_0 = quests.map((item) =>
            closure_1_0(closure_1_2[16]).getClaimedQuestWithUserStatusFromServer(item),
          );
          const obj9 = { type: "QUESTS_FETCH_CLAIMED_QUESTS_SUCCESS", quests: closure_128_0 };
          closure_129_1(closure_129_2[13]).dispatch(obj9);
          c3 = 0;
          const obj = closure_129_1(closure_129_2[13]);
        }
        c3 = 0;
        c5 = 3;
        const obj10 = { value, done: true };
        return obj10;
      }
      c5 = 3;
    } catch (tmp34) {
      closure_2 = tmp34;
      if (tmp4 === c3) {
        c5 = tmp2;
        throw tmp34;
      } else {
        c4 = tmp;
      }
    }
  }
};
let closure_39 = async function _fetchQuestToDeliver(arg0) {
  if (c10 === 2) {
    c10 = 3;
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
          const folderExpanded = tmp3;
          closure_5 = tmp7;
          closure_133_2 = undefined;
          closure_133_0 = closure_0;
          closure_133_1 = closure_1;
          let flag = closure_2;
          if (closure_2 === undefined) {
            flag = false;
          }
          closure_133_2 = flag;
          closure_133_3 = undefined;
          closure_133_4 = undefined;
          closure_133_5 = undefined;
          closure_133_6 = undefined;
          closure_133_7 = undefined;
          closure_133_8 = undefined;
          let guildsTree;
          closure_133_10 = undefined;
          closure_133_11 = undefined;
          closure_133_12 = undefined;
          closure_133_13 = undefined;
          let body;
          closure_133_15 = undefined;
          closure_133_16 = undefined;
          closure_133_17 = undefined;
          closure_133_18 = undefined;
          let creative_content2;
          let id;
          let user_status;
          closure_133_22 = undefined;
          let quest;
          let deliveredAdCreativeId;
          c9 = 1;
          c10 = 1;
          return { value: "format", done: null };
        }
      } else if (1 === tmp7) {
        if (arg0 === 1) {
          c10 = 3;
          throw value;
        } else if (arg0 === 2) {
          c10 = 3;
          const obj6 = { value, done: true };
          return obj6;
        } else {
          const _Date = Date;
          closure_133_3 = Date.now();
          closure_133_4 = closure_134_1(closure_134_2[28]).recordQuestRequestAttempt(
            "/quests/decision",
            closure_133_1,
            closure_133_0,
          );
          const obj41 = closure_134_1(closure_134_2[28]);
          const obj8 = { type: "QUESTS_FETCH_QUEST_TO_DELIVER_BEGIN", placement: closure_133_0 };
          closure_134_1(closure_134_2[13]).dispatch(obj8);
          c8 = 1;
          const obj42 = closure_134_1(closure_134_2[13]);
          c9 = 3;
          c10 = 1;
          const obj10 = { value: closure_134_0(closure_134_2[29]).getSession(), done: false };
          return obj10;
        }
      } else {
        if (2 === tmp7) {
          c8 = 0;
          closure_133_25 = closure_7;
          const obj11 = { wasSuccessful: false, currentFetchedAt: closure_133_3 };
          const result = closure_134_1(closure_134_2[28]).recordQuestRequestApiResponse(closure_133_4, obj11);
          const obj28 = closure_134_1(closure_134_2[28]);
          const obj13 = {};
          const merged = Object.assign(closure_134_1(closure_134_2[38])());
          let message;
          if (closure_133_25 != null) {
            message = closure_133_25.message;
          }
          let reason = message;
          if (message == null) {
            reason = null;
          }
          obj13.reason = reason;
          const obj32 = new closure_134_1(closure_134_2[14])(closure_133_25);
          obj13.api_error = obj32.getAnyErrorMessage();
          obj13.caller_source = closure_133_1;
          closure_134_1(closure_134_2[37]).track(closure_134_15.QUEST_DECISION_ROUNDTRIP_ERROR, obj13);
          const obj30 = closure_134_1(closure_134_2[37]);
          const obj17 = { type: "QUESTS_FETCH_QUEST_TO_DELIVER_FAILURE", error: null, placement: null };
          const tmp237 = new closure_134_1(closure_134_2[14])(closure_133_25);
          obj17.error = tmp237;
          obj17.placement = closure_133_0;
          closure_134_1(closure_134_2[13]).dispatch(obj17);
          c10 = 3;
          const obj33 = closure_134_1(closure_134_2[13]);
        } else if (3 === tmp7) {
          if (arg0 === 1) {
            c10 = 3;
            throw value;
          } else if (arg0 === 2) {
            c8 = 0;
            c10 = 3;
            const obj18 = { value, done: true };
            return obj18;
          } else {
            closure_133_5 = value;
            c9 = 4;
            c10 = 1;
            const obj19 = { value: closure_134_0(closure_134_2[30]).getOrRefreshAdSession(), done: false };
            return obj19;
          }
        } else if (4 === tmp7) {
          if (arg0 === 1) {
            c10 = 3;
            throw value;
          } else if (arg0 === 2) {
            c8 = 0;
            c10 = 3;
            const obj20 = { value, done: true };
            return obj20;
          } else {
            closure_133_6 = value;
            closure_133_7 = closure_134_5();
            if (null != closure_133_7) {
              items = closure_133_7();
            } else {
              items = [];
            }
            closure_133_8 = items;
            guildsTree = closure_134_8.getGuildsTree();
            const found = closure_133_8.filter((item) => {
              if (obj.isPseudoGuildId(item)) {
                return false;
              } else {
                node = node.getNode(item);
                let parentId;
                if (node != null) {
                  parentId = node.parentId;
                }
                let isFolderExpandedResult = null == parentId;
                if (!isFolderExpandedResult) {
                  isFolderExpandedResult = folderExpanded.isFolderExpanded(node.parentId);
                }
                return isFolderExpandedResult;
              }
              obj = closure_0(closure_2[31]);
            });
            closure_133_10 = found.slice(0, closure_134_0(closure_134_2[32]).MAX_BRAND_SAFETY_CONTEXT_ARRAY_LEN);
            const _URLSearchParams = URLSearchParams;
            const obj21 = { placement: null };
            const _String3 = String;
            obj21.placement = String(closure_133_0);
            const uRLSearchParams = new URLSearchParams(obj21);
            closure_133_11 = uRLSearchParams;
            let uuid;
            if (closure_133_5 != null) {
              uuid = closure_133_5.uuid;
            }
            if (null != uuid) {
              closure_133_11.append("client_heartbeat_session_id", closure_133_5.uuid);
            }
            if (null != closure_133_6.uuid) {
              closure_133_11.append("client_ad_session_id", closure_133_6.uuid);
            }
            const item = closure_133_10.forEach((item) => closure_1_11.append("visible_guild_ids", item));
            const HTTP = closure_134_0(closure_134_2[12]).HTTP;
            const obj22 = { url: null, rejectWithError: false, context: null };
            const _HermesInternal = HermesInternal;
            obj22.url = "" + closure_134_16.QUEST_FETCH_QUEST_TO_DELIVER + "?" + closure_133_11.toString();
            const obj23 = { connection_type: closure_134_7.getType() };
            obj22.context = obj23;
            c9 = 5;
            c10 = 1;
            const obj24 = { value: HTTP.get(obj22), done: false };
            return obj24;
          }
        } else {
          if (5 === tmp7) {
            if (arg0 === 1) {
              c10 = 3;
              throw value;
            } else if (arg0 === 2) {
              c8 = 0;
              c10 = 3;
              const obj26 = { value, done: true };
              return obj26;
            } else {
              body = value.body;
              let tmp16 = closure_133_0 === closure_134_0(closure_134_2[11]).AdPlacement.MOBILE_HOME_DOCK_AREA;
              if (!tmp16) {
                let enabled = closure_133_0 === closure_134_0(closure_134_2[11]).AdPlacement.DESKTOP_ACCOUNT_PANEL_AREA;
                if (enabled) {
                  const BountiesDesktopQuestBarExperiment = closure_134_0(
                    closure_134_2[33],
                  ).BountiesDesktopQuestBarExperiment;
                  enabled = BountiesDesktopQuestBarExperiment.getConfig({
                    location: "QuestActionCreators.fetchQuestToDeliver",
                  }).enabled;
                }
                tmp16 = enabled;
              }
              closure_133_15 = tmp16;
              const creative = body.creative;
              let creative_type1;
              if (creative != null) {
                creative_type1 = creative.creative_type;
              }
              if (creative_type1 !== closure_134_0(closure_134_2[22]).AdCreativeType.BOUNTY) {
                let creative1 = body.creative;
              } else {
                creative1 = null;
              }
              closure_133_16 = creative1;
              closure_133_17 = null;
              closure_133_18 = null;
              if (null != closure_133_16) {
                const creative_type = closure_133_16.creative_type;
                if (closure_134_0(closure_134_2[22]).AdCreativeType.QUEST === creative_type) {
                  creative_content2 = closure_133_16.creative_content;
                  id = creative_content2.id;
                  user_status = body.user_status;
                  let tmp53 = null != user_status;
                  if (tmp53) {
                    tmp53 = user_status.quest_id !== id;
                  }
                  closure_133_22 = tmp53;
                  if (closure_133_2) {
                    if (undefined !== user_status) {
                      if (!closure_133_22) {
                        const obj27 = {
                          id,
                          config: creative_content2,
                          user_status,
                          targeted_content: [],
                          preview: false,
                          traffic_metadata_sealed: body.traffic_metadata_sealed,
                        };
                        const result1 = closure_134_0(closure_134_2[16]).questWithUserStatusFromServer(obj27);
                        closure_133_13 = result1;
                        let config = result1.config;
                        const obj5 = closure_134_0(closure_134_2[16]);
                      }
                      closure_133_12 = config;
                      const obj29 = {
                        type: closure_134_0(closure_134_2[22]).AdCreativeType.QUEST,
                        questId: closure_133_12.id,
                      };
                      closure_133_17 = obj29;
                      let tmp78 = closure_133_2;
                      if (closure_133_2) {
                        let tmp81 = undefined === user_status;
                        if (!tmp81) {
                          tmp81 = closure_133_22;
                        }
                        tmp78 = tmp81;
                      }
                      if (tmp78) {
                        c9 = 6;
                        c10 = 1;
                        const obj31 = { value: closure_134_22(), done: false };
                        return obj31;
                      }
                    }
                  }
                  config = closure_134_0(closure_134_2[16]).questConfigFromServer(creative_content2);
                  const obj7 = closure_134_0(closure_134_2[16]);
                } else {
                  if (closure_134_0(closure_134_2[22]).AdCreativeType.BOUNTY !== creative_type) {
                    if (closure_134_0(closure_134_2[22]).AdCreativeType.PLAYABLE !== creative_type) {
                      if (closure_134_0(closure_134_2[22]).AdCreativeType.NO_FILL === creative_type) {
                        const creative_content = closure_133_16.creative_content;
                        let ad_content_id;
                        if (creative_content != null) {
                          ad_content_id = creative_content.ad_content_id;
                        }
                        c4 = ad_content_id;
                        if (ad_content_id == null) {
                          c4 = null;
                        }
                        closure_133_18 = c4;
                      }
                    }
                  }
                  closure_133_17 = closure_134_0(closure_134_2[34]).adCreativeFromServer(closure_133_16);
                  const obj4 = closure_134_0(closure_134_2[34]);
                }
              } else {
                quest = body.quest;
                if (null != quest) {
                  closure_133_12 = closure_134_0(closure_134_2[16]).questConfigFromServer(quest);
                  const obj34 = {
                    type: closure_134_0(closure_134_2[22]).AdCreativeType.QUEST,
                    questId: closure_133_12.id,
                  };
                  closure_133_17 = obj34;
                  if (closure_133_2) {
                    c9 = 7;
                    c10 = 1;
                    const obj35 = { value: closure_134_22(), done: false };
                    return obj35;
                  }
                  const obj39 = closure_134_0(closure_134_2[16]);
                }
              }
            }
          } else if (6 === tmp7) {
            if (arg0 === 1) {
              c10 = 3;
              throw value;
            } else if (arg0 === 2) {
              c8 = 0;
              c10 = 3;
              const obj36 = { value, done: true };
              return obj36;
            }
          } else if (arg0 === 1) {
            c10 = 3;
            throw value;
          } else if (arg0 === 2) {
            c8 = 0;
            c10 = 3;
            let obj = { value, done: true };
            return obj;
          }
          const obj37 = {
            type: "QUESTS_FETCH_QUEST_TO_DELIVER_SUCCESS",
            questWithUserStatus: closure_133_13,
            quest: closure_133_12,
            creative: closure_133_17,
            isNoFill: null,
            noFillAdContentId: null,
            adDecisionData: null,
            metadataSealed: null,
            trafficMetadataSealed: null,
            provenanceMetadataSealed: null,
            adContext: null,
            responseTtlSeconds: null,
            placement: null,
            fetchedAt: null,
          };
          let creative_type2;
          if (closure_133_16 != null) {
            creative_type2 = closure_133_16.creative_type;
          }
          obj37.isNoFill = creative_type2 === closure_134_0(closure_134_2[22]).AdCreativeType.NO_FILL;
          obj37.noFillAdContentId = closure_133_18;
          const ad_identifiers = body.ad_identifiers;
          let ad_id;
          if (ad_identifiers != null) {
            ad_id = ad_identifiers.ad_id;
          }
          const obj38 = {
            ad_id,
            adset_id: null,
            ad_set_id: null,
            campaign_id: null,
            creative_id: null,
            creative_type: null,
            decision_id: null,
            is_targeted: null,
          };
          const ad_identifiers2 = body.ad_identifiers;
          let adset_id;
          if (ad_identifiers2 != null) {
            adset_id = ad_identifiers2.adset_id;
          }
          obj38.adset_id = adset_id;
          const ad_identifiers3 = body.ad_identifiers;
          let ad_set_id;
          if (ad_identifiers3 != null) {
            ad_set_id = ad_identifiers3.ad_set_id;
          }
          obj38.ad_set_id = ad_set_id;
          const ad_identifiers4 = body.ad_identifiers;
          let campaign_id;
          if (ad_identifiers4 != null) {
            campaign_id = ad_identifiers4.campaign_id;
          }
          obj38.campaign_id = campaign_id;
          const ad_identifiers5 = body.ad_identifiers;
          let creative_id;
          if (ad_identifiers5 != null) {
            creative_id = ad_identifiers5.creative_id;
          }
          obj38.creative_id = creative_id;
          const ad_identifiers6 = body.ad_identifiers;
          let creative_type3;
          if (ad_identifiers6 != null) {
            creative_type3 = ad_identifiers6.creative_type;
          }
          obj38.creative_type = creative_type3;
          obj38.decision_id = body.request_id;
          obj38.is_targeted = null != body.ad_identifiers;
          obj37.adDecisionData = obj38;
          obj37.metadataSealed = body.metadata_sealed;
          obj37.trafficMetadataSealed = body.traffic_metadata_sealed;
          obj37.provenanceMetadataSealed = body.provenance_metadata_sealed;
          obj37.adContext = body.ad_context;
          obj37.responseTtlSeconds = body.response_ttl_seconds;
          obj37.placement = closure_133_0;
          obj37.fetchedAt = closure_133_3;
          closure_134_1(closure_134_2[13]).dispatch(obj37);
          const obj9 = closure_134_1(closure_134_2[13]);
          const obj40 = { wasSuccessful: true, adRequestId: null, currentCreative: null, currentFetchedAt: null };
          const _String = String;
          obj40.adRequestId = String(body.request_id);
          obj40.currentCreative = closure_133_17;
          obj40.currentFetchedAt = closure_133_3;
          const result2 = closure_134_1(closure_134_2[28]).recordQuestRequestApiResponse(closure_133_4, obj40);
          const obj12 = closure_134_1(closure_134_2[28]);
          deliveredAdCreativeId = closure_134_0(closure_134_2[35]).getDeliveredAdCreativeId(closure_133_17);
          if (null != closure_133_17) {
            if (null != deliveredAdCreativeId) {
              if (closure_133_0 === closure_134_0(closure_134_2[11]).AdPlacement.DESKTOP_ACCOUNT_PANEL_AREA) {
                closure_134_1(closure_134_2[36]).startTracking(deliveredAdCreativeId, closure_133_17.type);
                const obj15 = closure_134_1(closure_134_2[36]);
              }
              const obj43 = {};
              const merged1 = Object.assign(closure_134_1(closure_134_2[38])());
              let tmp154 = null;
              if (closure_133_17.type === closure_134_0(closure_134_2[22]).AdCreativeType.QUEST) {
                tmp154 = deliveredAdCreativeId;
              }
              obj43.quest_id = tmp154;
              obj43.ad_content_id = deliveredAdCreativeId;
              obj43.creative_type = closure_133_17.type;
              obj43.caller_source = closure_133_1;
              const _String2 = String;
              obj43.ad_request_id = String(body.request_id);
              closure_134_1(closure_134_2[37]).track(closure_134_15.QUEST_DECISION_RECEIVED, obj43);
              c8 = 0;
              const obj16 = closure_134_1(closure_134_2[37]);
            }
          }
          const obj14 = closure_134_0(closure_134_2[35]);
        }
        c8 = 0;
        c10 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      }
    } catch (tmp241) {
      closure_7 = tmp241;
      if (tmp4 === c8) {
        c10 = tmp2;
        throw tmp241;
      } else {
        c9 = tmp;
      }
    }
  }
};
let closure_40 = async function _fetchEarnedQuestToDeliver(arg0) {
  closure_0 = arg0;
  closure_2 = arg2;
  c8 = 0;
  c9 = 0;
  c7 = 0;
  return (async (arg0, value, arg2) => {
    if (c9 === 2) {
      c9 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp7 === 3) {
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
        c9 = 2;
        if (0 === c8) {
          if (arg0 === 1) {
            c9 = 3;
            throw value;
          } else if (arg0 === 2) {
            c9 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_5 = tmp3;
            closure_4 = tmp5;
            closure_132_0 = content;
            closure_132_1 = undefined;
            closure_132_2 = undefined;
            closure_132_3 = undefined;
            closure_132_4 = undefined;
            closure_132_5 = undefined;
            closure_132_6 = undefined;
            closure_132_7 = undefined;
            let quests;
            let response_ttl_seconds;
            closure_132_10 = undefined;
            if (!fetchingEarnedQuestToDeliverByPlacement.isFetchingEarnedQuestToDeliverByPlacement(content)) {
              const earnedQuestForPlacement = fetchingEarnedQuestToDeliverByPlacement.earnedQuestForPlacement;
              value = earnedQuestForPlacement.get(content);
              let prop;
              if (value != null) {
                prop = value.earnedDecisionByQuestId;
              }
              closure_132_1 = prop;
              const found = closure_0.filter((item) => {
                value = undefined;
                if (content != null) {
                  value = content.get(item);
                }
                return !closure_0(9740).earnedDecisionIsValid(value);
              });
              closure_132_2 = found;
              if (0 !== found.length) {
                const _Date = Date;
                closure_132_3 = Date.now();
                closure_132_4 = EarnedDecisionRoundtripTrackerDefault.recordEarnedRequestAttempt(dependencyMap);
                const obj4 = { type: "QUESTS_FETCH_EARNED_QUEST_TO_DELIVER_BEGIN", content };
                DispatcherDefault.dispatch(obj4);
                c7 = 1;
                c8 = 2;
                c9 = 1;
                const obj5 = { value: SessionHeartbeatScheduler.getSession(), done: false };
                return obj5;
              }
            }
          }
        } else {
          if (1 === tmp8) {
            c7 = 0;
            closure_132_11 = closure_6;
            const obj7 = { wasSuccessful: false, fetchedAt: closure_132_3 };
            const result = closure_133_1(closure_133_2[39]).recordEarnedRequestApiResponse(closure_132_4, obj7);
            const obj6 = closure_133_1(closure_133_2[39]);
            const obj9 = { type: "QUESTS_FETCH_EARNED_QUEST_TO_DELIVER_FAILURE", error: null, content: null };
            const tmp30 = new closure_133_1(closure_133_2[14])(closure_132_11);
            obj9.error = tmp30;
            obj9.content = closure_132_0;
            closure_133_1(closure_133_2[13]).dispatch(obj9);
            const obj8 = closure_133_1(closure_133_2[13]);
          } else if (2 === tmp8) {
            if (arg0 === 1) {
              c9 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 0;
              c9 = 3;
              const obj10 = { value, done: true };
              return obj10;
            } else {
              closure_132_5 = value;
              closure_132_6 = closure_132_2.join(",");
              const HTTP = closure_133_0(closure_133_2[12]).HTTP;
              let uuid;
              if (closure_132_5 != null) {
                uuid = closure_132_5.uuid;
              }
              const obj11 = {
                url: closure_133_16.QUEST_EARNED_DECISION(closure_132_6, closure_132_0, uuid),
                rejectWithError: false,
              };
              c8 = 3;
              c9 = 1;
              const obj12 = { value: HTTP.get(obj11), done: false };
              return obj12;
            }
          } else if (arg0 === 1) {
            c9 = 3;
            throw value;
          } else if (arg0 !== 2) {
            closure_132_7 = value;
            quests = closure_132_7.body.quests;
            response_ttl_seconds = closure_132_7.body.response_ttl_seconds;
            const _Map = Map;
            map = new Map(
              closure_132_2.map((item) => {
                let tmp;
                if (closure_1_8 != null) {
                  tmp = closure_1_8[item];
                }
                items = [item];
                let tmp2 = null;
                if (null != tmp) {
                  tmp2 = null;
                  if (obj.isQuestWithKnownConfigVersion(tmp)) {
                    tmp2 = tmp;
                  }
                  obj = closure_0(9705);
                }
                items[1] = tmp2;
                return items;
              }),
            );
            closure_132_10 = map;
            const obj14 = {
              type: "QUESTS_FETCH_EARNED_QUEST_TO_DELIVER_SUCCESS",
              serverQuests: closure_132_10,
              content: closure_132_0,
              fetchedAt: closure_132_3,
              responseTtlSeconds: response_ttl_seconds,
            };
            closure_133_1(closure_133_2[13]).dispatch(obj14);
            const obj13 = closure_133_1(closure_133_2[13]);
            const request_id = closure_132_7.body.request_id;
            requestId = request_id;
            if (request_id == null) {
              requestId = null;
            }
            let obj = { wasSuccessful: true, requestId, fetchedAt: closure_132_3 };
            const result1 = closure_133_1(closure_133_2[39]).recordEarnedRequestApiResponse(closure_132_4, obj);
            c7 = 0;
            const obj15 = closure_133_1(closure_133_2[39]);
          }
          c7 = 0;
          c9 = 3;
          const obj18 = { value, done: true };
          return obj18;
        }
        c9 = 3;
      } catch (tmp36) {
        closure_6 = tmp36;
        if (tmp4 === c7) {
          c9 = tmp2;
          throw tmp36;
        } else {
          c8 = tmp;
        }
      }
    }
  })();
};
let closure_41 = async function _updateVideoProgress() {
  c4 = 0;
  c3 = 0;
  return (async (arg0, value) => {
    if (c3 === 2) {
      c3 = 3;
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
        c3 = 2;
        if (0 === c4) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            const request = {
              url: closure_2_16.QUESTS_VIDEO_PROGRESS(quest_id),
              body: null,
              trackedActionData: null,
              rejectWithError: false,
            };
            const obj4 = { timestamp };
            request.body = obj4;
            const obj6 = {
              event: discord_common_AnalyticsUtils.NetworkActionNames.QUEST_VIDEO_PROGRESS,
              properties: null,
            };
            const obj7 = { quest_id, timestamp_sec: timestamp.toString(), stack_trace: null };
            const _Error = Error;
            const error = new Error();
            const stack = error.stack;
            stack_trace = stack;
            if (stack == null) {
              stack_trace = "";
            }
            obj7.stack_trace = stack_trace;
            obj6.properties = obj7;
            request.trackedActionData = obj6;
            c4 = 1;
            c3 = 1;
            const obj8 = { value: TrackedHTTPUtilsDefault.post(request), done: false };
            return obj8;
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
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp6) {
        c3 = tmp;
        throw tmp6;
      }
    }
  })();
};
let closure_42 = async function _fetchVideoTranscript(arg0) {
  if (c7 === 2) {
    c7 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp6 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj = { value, done: true };
      return obj;
    } else {
      return { value: "IconComponent", done: "IconComponent" };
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
          const obj2 = { value, done: true };
          return obj2;
        } else {
          closure_3 = tmp3;
          closure_2 = tmp7;
          closure_130_1 = undefined;
          closure_130_0 = closure_0;
          let flag = closure_1;
          if (closure_1 === undefined) {
            flag = false;
          }
          closure_130_1 = flag;
          let questAsset;
          closure_130_3 = undefined;
          c6 = 1;
          c7 = 1;
          return { value: "format", done: null };
        }
      } else {
        if (1 === tmp7) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            const obj15 = closure_131_0(closure_131_2[40]);
            questAsset = obj15.getQuestAsset(
              closure_130_0,
              closure_131_0(closure_131_2[40]).QuestAssetType.VIDEO_PLAYER_TRANSCRIPT,
              undefined,
              closure_130_1,
            );
            if (null != questAsset) {
              state = closure_131_10.getState();
              const obj4 = { questId: closure_130_0.id, fetchStatus: closure_131_11.FETCHING };
              state.setTranscriptAsset(obj4);
              c5 = 1;
              const HTTP = closure_131_0(closure_131_2[12]).HTTP;
              const obj5 = { url: questAsset.url, rejectWithError: true };
              c6 = 3;
              c7 = 1;
              const obj6 = { value: HTTP.get(obj5), done: false };
              return obj6;
            } else {
              const state1 = closure_131_10.getState();
              const obj7 = { questId: closure_130_0.id, fetchStatus: closure_131_11.FAILURE };
              state1.setTranscriptAsset(obj7);
            }
          }
        } else {
          if (2 === tmp7) {
            c5 = 0;
            state2 = closure_131_10.getState();
            const obj8 = { questId: closure_130_0.id, fetchStatus: closure_131_11.FAILURE };
            state2.setTranscriptAsset(obj8);
          } else if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 !== 2) {
            closure_130_3 = value;
            const state3 = closure_131_10.getState();
            const obj9 = {
              questId: closure_130_0.id,
              fetchStatus: closure_131_11.SUCCESS,
              text: closure_130_3.text,
              url: questAsset.url,
            };
            state3.setTranscriptAsset(obj9);
            c5 = 0;
          }
          c5 = 0;
          c7 = 3;
          const obj10 = { value, done: true };
          return obj10;
        }
        c7 = 3;
      }
    } catch (tmp41) {
      closure_4 = tmp41;
      if (tmp4 === c5) {
        c7 = tmp2;
        throw tmp41;
      } else {
        c6 = tmp;
      }
    }
  }
};
let closure_43 = async function _fetchQuest() {
  closure_2 = tmp2;
  closure_1 = tmp5;
  const HTTP = HTTPUtils.HTTP;
  await HTTP.get({ url: closure_2_16.QUEST(closure_0), rejectWithError: false });
  closure_129_0 = value;
  return closure_130_0(closure_130_2[16]).questConfigFromServer(closure_129_0.body);
};
let closure_44 = async function _fetchQuestPreview() {
  c5 = 0;
  c6 = 0;
  c4 = 0;
  return (async (arg0) => {
    if (c6 === 2) {
      c6 = 3;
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
        c6 = 2;
        if (0 === c5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            closure_2 = tmp3;
            closure_1 = tmp7;
            closure_129_0 = questId;
            closure_129_1 = undefined;
            if (fetchingQuestPreview.isFetchingQuestPreview(questId)) {
              c6 = 3;
            } else {
              const obj6 = { type: "QUESTS_FETCH_PREVIEW_BEGIN", questId };
              DispatcherDefault.dispatch(obj6);
              c4 = 1;
              const HTTP = HTTPUtils.HTTP;
              const obj8 = { url: closure_2_16.QUEST_PREVIEW(questId), rejectWithError: false };
              c5 = 2;
              c6 = 1;
              const obj9 = { value: HTTP.get(obj8), done: false };
              return obj9;
            }
          }
        } else if (1 === tmp7) {
          c4 = 0;
          closure_129_2 = closure_3;
          const obj10 = { type: "QUESTS_FETCH_PREVIEW_FAILURE", error: null, questId: null };
          const tmp28 = new closure_130_1(closure_130_2[14])(closure_129_2);
          obj10.error = tmp28;
          obj10.questId = closure_129_0;
          closure_130_1(closure_130_2[13]).dispatch(obj10);
          throw closure_129_2;
        } else if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 !== 2) {
          closure_129_1 = value;
          const obj11 = { type: "QUESTS_FETCH_PREVIEW_SUCCESS", questId: closure_129_0, quest: null };
          const obj = closure_130_1(closure_130_2[13]);
          obj11.quest = closure_130_0(closure_130_2[16]).questWithUserStatusFromServer(closure_129_1.body);
          obj.dispatch(obj11);
          c4 = 0;
          const obj3 = closure_130_0(closure_130_2[16]);
        }
        c4 = 0;
        c6 = 3;
        const obj12 = { value, done: true };
        return obj12;
      } catch (tmp39) {
        closure_3 = tmp39;
        if (tmp4 === c4) {
          c6 = tmp2;
          throw tmp39;
        } else {
          c5 = tmp;
        }
      }
    }
  })();
};
let closure_46 = async function _fetchQuestHomeHero() {
  if (c7 === 2) {
    c7 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp7 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj3 = { value, done: true };
      return obj3;
    } else {
      return { value: "IconComponent", done: "IconComponent" };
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
          const obj4 = { value, done: true };
          return obj4;
        } else {
          closure_3 = tmp3;
          closure_2 = tmp5;
          closure_130_0 = undefined;
          closure_130_1 = undefined;
          closure_130_2 = undefined;
          closure_130_3 = undefined;
          closure_130_4 = undefined;
          let body;
          closure_130_6 = undefined;
          closure_130_7 = undefined;
          closure_130_8 = undefined;
          const QUEST_HOME_BANNER_DESKTOP = QuestTypes.AdPlacement.QUEST_HOME_BANNER_DESKTOP;
          closure_130_0 = QUEST_HOME_BANNER_DESKTOP;
          if (!fetchingAdToDeliverByPlacement.isFetchingAdToDeliverByPlacement(QUEST_HOME_BANNER_DESKTOP)) {
            if (fetchingAdToDeliverByPlacement.canRefreshAd(QUEST_HOME_BANNER_DESKTOP)) {
              const QuestHomeHeroSharedAdRefreshExperiment =
                QuestHomeHeroSharedAdRefreshExperiment2.QuestHomeHeroSharedAdRefreshExperiment;
              const obj5 = { location: constants.QUEST_HOME_HERO };
              if (QuestHomeHeroSharedAdRefreshExperiment.getConfig(obj5, { autoTrackExposure: false }).enabled) {
                if ("focused" === obj16.getState()) {
                  AdDecisionUtils;
                }
                c7 = 3;
                return { value: "IconComponent", done: "IconComponent" };
              } else {
                const lastFetchedQuestHomeHero = fetchingAdToDeliverByPlacement.getLastFetchedQuestHomeHero();
                if (null != lastFetchedQuestHomeHero) {
                  const _Date2 = Date;
                  if (Date.now() - lastFetchedQuestHomeHero <= closure_2_45) {
                    c7 = 3;
                    return { value: "IconComponent", done: "IconComponent" };
                  }
                }
              }
              const _Date = Date;
              closure_130_1 = Date.now();
              const obj6 = { type: "QUESTS_FETCH_QUEST_HOME_HERO_BEGIN", placement: QUEST_HOME_BANNER_DESKTOP };
              DispatcherDefault.dispatch(obj6);
              c5 = 1;
              c6 = 2;
              c7 = 1;
              const obj7 = { value: SessionHeartbeatScheduler.getSession(), done: false };
              return obj7;
            }
          }
          c7 = 3;
        }
      } else if (1 === tmp8) {
        c5 = 0;
        closure_130_9 = closure_4;
        const obj8 = { type: "QUESTS_FETCH_QUEST_HOME_HERO_FAILURE", error: null, placement: null };
        const tmp91 = new closure_131_1(closure_131_2[14])(closure_130_9);
        obj8.error = tmp91;
        obj8.placement = closure_130_0;
        closure_131_1(closure_131_2[13]).dispatch(obj8);
        throw closure_130_9;
      } else if (2 === tmp8) {
        if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 0;
          c7 = 3;
          const obj9 = { value, done: true };
          return obj9;
        } else {
          closure_130_2 = value;
          c6 = 3;
          c7 = 1;
          const obj11 = { value: closure_131_0(closure_131_2[30]).getOrRefreshAdSession(), done: false };
          return obj11;
        }
      } else if (3 === tmp8) {
        if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 0;
          c7 = 3;
          const obj12 = { value, done: true };
          return obj12;
        } else {
          closure_130_3 = value;
          const _URLSearchParams = URLSearchParams;
          const obj14 = { placement: null, num_decisions_requested: "1" };
          const _String = String;
          obj14.placement = String(closure_130_0);
          const uRLSearchParams = new URLSearchParams(obj14);
          closure_130_4 = uRLSearchParams;
          let uuid;
          if (closure_130_2 != null) {
            uuid = closure_130_2.uuid;
          }
          if (null != uuid) {
            closure_130_4.append("client_heartbeat_session_id", closure_130_2.uuid);
          }
          if (null != closure_130_3.uuid) {
            closure_130_4.append("client_ad_session_id", closure_130_3.uuid);
          }
          const HTTP = closure_131_0(closure_131_2[12]).HTTP;
          const obj15 = { url: null, rejectWithError: false, context: null };
          const _HermesInternal = HermesInternal;
          obj15.url = "" + closure_131_16.QUESTS_GET_DECISIONS + "?" + closure_130_4.toString();
          const obj18 = { connection_type: closure_131_7.getType() };
          obj15.context = obj18;
          c6 = 4;
          c7 = 1;
          const obj20 = { value: HTTP.get(obj15), done: false };
          return obj20;
        }
      } else if (arg0 === 1) {
        c7 = 3;
        throw value;
      } else if (arg0 !== 2) {
        body = value.body;
        const decisions = body.decisions;
        let first;
        if (decisions != null) {
          first = decisions[0];
        }
        c0 = first;
        if (first == null) {
          c0 = null;
        }
        closure_130_6 = c0;
        let creative;
        if (closure_130_6 != null) {
          creative = closure_130_6.creative;
        }
        c1 = creative;
        if (creative == null) {
          c1 = null;
        }
        closure_130_7 = c1;
        closure_130_8 = null;
        let tmp16 = null != closure_130_7;
        if (tmp16) {
          tmp16 = closure_130_7.creative_type === closure_131_0(closure_131_2[22]).AdCreativeType.QUEST_HOME_HERO;
        }
        if (tmp16) {
          closure_130_8 = closure_131_0(closure_131_2[44]).questHomeHeroFromServer(closure_130_7);
          const obj = closure_131_0(closure_131_2[44]);
        }
        const obj21 = {
          type: "QUESTS_FETCH_QUEST_HOME_HERO_SUCCESS",
          questHomeHero: closure_130_8,
          adDecisionData: null,
          metadataSealed: null,
          trafficMetadataSealed: null,
          provenanceMetadataSealed: null,
          adContext: null,
          responseTtlSeconds: null,
          placement: null,
          fetchedAt: null,
        };
        let ad_id;
        if (closure_130_6 != null) {
          const ad_identifiers = closure_130_6.ad_identifiers;
          if (ad_identifiers != null) {
            ad_id = ad_identifiers.ad_id;
          }
        }
        const obj22 = {
          ad_id,
          ad_set_id: null,
          campaign_id: null,
          creative_id: null,
          creative_type: null,
          decision_id: null,
          is_targeted: null,
        };
        let ad_set_id;
        if (closure_130_6 != null) {
          const ad_identifiers2 = closure_130_6.ad_identifiers;
          if (ad_identifiers2 != null) {
            ad_set_id = ad_identifiers2.ad_set_id;
          }
        }
        obj22.ad_set_id = ad_set_id;
        let campaign_id;
        if (closure_130_6 != null) {
          const ad_identifiers3 = closure_130_6.ad_identifiers;
          if (ad_identifiers3 != null) {
            campaign_id = ad_identifiers3.campaign_id;
          }
        }
        obj22.campaign_id = campaign_id;
        let creative_id;
        if (closure_130_6 != null) {
          const ad_identifiers4 = closure_130_6.ad_identifiers;
          if (ad_identifiers4 != null) {
            creative_id = ad_identifiers4.creative_id;
          }
        }
        obj22.creative_id = creative_id;
        let creative_type;
        if (closure_130_6 != null) {
          const ad_identifiers5 = closure_130_6.ad_identifiers;
          if (ad_identifiers5 != null) {
            creative_type = ad_identifiers5.creative_type;
          }
        }
        obj22.creative_type = creative_type;
        obj22.decision_id = body.request_id;
        let ad_identifiers1;
        if (closure_130_6 != null) {
          ad_identifiers1 = closure_130_6.ad_identifiers;
        }
        obj22.is_targeted = null != ad_identifiers1;
        obj21.adDecisionData = obj22;
        let metadata_sealed;
        if (closure_130_6 != null) {
          metadata_sealed = closure_130_6.metadata_sealed;
        }
        obj21.metadataSealed = metadata_sealed;
        let prop;
        if (closure_130_6 != null) {
          prop = closure_130_6.traffic_metadata_sealed;
        }
        obj21.trafficMetadataSealed = prop;
        let prop1;
        if (closure_130_6 != null) {
          prop1 = closure_130_6.provenance_metadata_sealed;
        }
        obj21.provenanceMetadataSealed = prop1;
        let ad_context;
        if (closure_130_6 != null) {
          ad_context = closure_130_6.ad_context;
        }
        obj21.adContext = ad_context;
        let response_ttl_seconds;
        if (closure_130_6 != null) {
          response_ttl_seconds = closure_130_6.response_ttl_seconds;
        }
        obj21.responseTtlSeconds = response_ttl_seconds;
        obj21.placement = closure_130_0;
        obj21.fetchedAt = closure_130_1;
        closure_131_1(closure_131_2[13]).dispatch(obj21);
        c5 = 0;
        const obj2 = closure_131_1(closure_131_2[13]);
      }
      c5 = 0;
      c7 = 3;
      const obj23 = { value, done: true };
      return obj23;
    } catch (tmp107) {
      closure_4 = tmp107;
      if (tmp4 === c5) {
        c7 = tmp2;
        throw tmp107;
      } else {
        c6 = tmp;
      }
    }
  }
};
let closure_47 = async function _fetchQuestHomeHeroPreview(arg0) {
  if (c8 === 2) {
    c8 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp7 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj3 = { value, done: true };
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
          const obj4 = { value, done: true };
          return obj4;
        } else {
          closure_4 = tmp3;
          closure_3 = tmp5;
          closure_131_0 = undefined;
          closure_131_1 = undefined;
          let body;
          closure_131_3 = undefined;
          closure_131_4 = undefined;
          closure_131_5 = undefined;
          const QUEST_HOME_BANNER_DESKTOP = QuestTypes.AdPlacement.QUEST_HOME_BANNER_DESKTOP;
          closure_131_0 = QUEST_HOME_BANNER_DESKTOP;
          const _Date = Date;
          closure_131_1 = Date.now();
          const obj5 = { type: "QUESTS_FETCH_QUEST_HOME_HERO_BEGIN", placement: QUEST_HOME_BANNER_DESKTOP };
          DispatcherDefault.dispatch(obj5);
          c6 = 1;
          const _URLSearchParams = URLSearchParams;
          items = ["ad_creative_ids", closure_0];
          const items1 = [items];
          const _String = String;
          const items2 = ["placement", String(QUEST_HOME_BANNER_DESKTOP)];
          items1[1] = items2;
          const str4 = new URLSearchParams(items1);
          const HTTP = HTTPUtils.HTTP;
          const obj7 = { url: null, rejectWithError: false };
          const _HermesInternal = HermesInternal;
          obj7.url = "" + constants.QUESTS_CREATIVE_PREVIEW + "?" + str4.toString();
          c7 = 2;
          c8 = 1;
          const obj8 = { value: HTTP.get(obj7), done: false };
          return obj8;
        }
      } else if (1 === tmp8) {
        c6 = 0;
        closure_131_6 = closure_5;
        const obj9 = { type: "QUESTS_FETCH_QUEST_HOME_HERO_FAILURE", error: null, placement: null };
        const tmp69 = new closure_132_1(closure_132_2[14])(closure_131_6);
        obj9.error = tmp69;
        obj9.placement = closure_131_0;
        closure_132_1(closure_132_2[13]).dispatch(obj9);
        throw closure_131_6;
      } else if (arg0 === 1) {
        c8 = 3;
        throw value;
      } else if (arg0 === 2) {
        c6 = 0;
        c8 = 3;
        const obj10 = { value, done: true };
        return obj10;
      } else {
        body = value.body;
        const decisions = body.decisions;
        let first;
        if (decisions != null) {
          first = decisions[0];
        }
        c1 = first;
        if (first == null) {
          c1 = null;
        }
        closure_131_3 = c1;
        let creative;
        if (closure_131_3 != null) {
          creative = closure_131_3.creative;
        }
        c2 = creative;
        if (creative == null) {
          c2 = null;
        }
        closure_131_4 = c2;
        closure_131_5 = null;
        let tmp16 = null != closure_131_4;
        if (tmp16) {
          tmp16 = closure_131_4.creative_type === closure_132_0(closure_132_2[22]).AdCreativeType.QUEST_HOME_HERO;
        }
        if (tmp16) {
          closure_131_5 = closure_132_0(closure_132_2[44]).questHomeHeroFromServer(closure_131_4);
          const obj = closure_132_0(closure_132_2[44]);
        }
        const obj12 = {
          type: "QUESTS_FETCH_QUEST_HOME_HERO_SUCCESS",
          questHomeHero: closure_131_5,
          adDecisionData: null,
          metadataSealed: null,
          trafficMetadataSealed: null,
          provenanceMetadataSealed: null,
          adContext: null,
          responseTtlSeconds: null,
          placement: null,
          fetchedAt: null,
        };
        let ad_id;
        if (closure_131_3 != null) {
          const ad_identifiers = closure_131_3.ad_identifiers;
          if (ad_identifiers != null) {
            ad_id = ad_identifiers.ad_id;
          }
        }
        const obj13 = {
          ad_id,
          ad_set_id: null,
          campaign_id: null,
          creative_id: null,
          creative_type: null,
          decision_id: null,
          is_targeted: null,
        };
        let ad_set_id;
        if (closure_131_3 != null) {
          const ad_identifiers2 = closure_131_3.ad_identifiers;
          if (ad_identifiers2 != null) {
            ad_set_id = ad_identifiers2.ad_set_id;
          }
        }
        obj13.ad_set_id = ad_set_id;
        let campaign_id;
        if (closure_131_3 != null) {
          const ad_identifiers3 = closure_131_3.ad_identifiers;
          if (ad_identifiers3 != null) {
            campaign_id = ad_identifiers3.campaign_id;
          }
        }
        obj13.campaign_id = campaign_id;
        let creative_id;
        if (closure_131_3 != null) {
          const ad_identifiers4 = closure_131_3.ad_identifiers;
          if (ad_identifiers4 != null) {
            creative_id = ad_identifiers4.creative_id;
          }
        }
        obj13.creative_id = creative_id;
        let creative_type;
        if (closure_131_3 != null) {
          const ad_identifiers5 = closure_131_3.ad_identifiers;
          if (ad_identifiers5 != null) {
            creative_type = ad_identifiers5.creative_type;
          }
        }
        obj13.creative_type = creative_type;
        obj13.decision_id = body.request_id;
        let ad_identifiers1;
        if (closure_131_3 != null) {
          ad_identifiers1 = closure_131_3.ad_identifiers;
        }
        obj13.is_targeted = null != ad_identifiers1;
        obj12.adDecisionData = obj13;
        let metadata_sealed;
        if (closure_131_3 != null) {
          metadata_sealed = closure_131_3.metadata_sealed;
        }
        obj12.metadataSealed = metadata_sealed;
        let prop;
        if (closure_131_3 != null) {
          prop = closure_131_3.traffic_metadata_sealed;
        }
        obj12.trafficMetadataSealed = prop;
        let prop1;
        if (closure_131_3 != null) {
          prop1 = closure_131_3.provenance_metadata_sealed;
        }
        obj12.provenanceMetadataSealed = prop1;
        let ad_context;
        if (closure_131_3 != null) {
          ad_context = closure_131_3.ad_context;
        }
        obj12.adContext = ad_context;
        let response_ttl_seconds;
        if (closure_131_3 != null) {
          response_ttl_seconds = closure_131_3.response_ttl_seconds;
        }
        obj12.responseTtlSeconds = response_ttl_seconds;
        obj12.placement = closure_131_0;
        obj12.fetchedAt = closure_131_1;
        closure_132_1(closure_132_2[13]).dispatch(obj12);
        c6 = 0;
        c8 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      }
    } catch (tmp74) {
      closure_5 = tmp74;
      if (tmp4 === c6) {
        c8 = tmp2;
        throw tmp74;
      } else {
        c7 = tmp;
      }
    }
  }
};
function claimQuestSeriesReward(id, QUEST_HOME_HERO) {
  value = map1.get(id.id);
  if (null != value) {
    return value;
  } else {
    const tmp3 = (function trackClaimQuestSeriesReward() {
      const self = this;
      const apply = closure_1_51.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    })(id.id, QUEST_HOME_HERO);
    const result = map1.set(id.id, tmp3);
    return tmp3;
  }
}
let closure_50 = async function _claimRewardModalReward() {
  closure_4 = tmp2;
  if (null == closure_3) {
    return claimQuestReward(tmp23, tmp24, tmp25);
  }
  await claimQuestSeriesReward(tmp26, QuestTypes.QuestContent.QUEST_HOME_HERO);
  closure_132_0 = value;
  if (closure_132_0.errors.length > 0) {
    const _Error = Error;
    const error = new Error("Failed to claim quest series reward");
    throw error;
  }
  return closure_132_0;
};
let closure_51 = async function _trackClaimQuestSeriesReward(arg0) {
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
      return { value: "IconComponent", done: "IconComponent" };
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
          closure_130_0 = closure_0;
          c5 = 1;
          c6 = 2;
          c7 = 1;
          const obj4 = {
            value: (function performClaimQuestSeriesReward() {
              const self = this;
              const apply = closure_1_52.apply;
              if (typeof apply === "unknown") {
                let applyArgumentsResult = HermesBuiltin.applyArguments(self);
              } else {
                applyArgumentsResult = apply(self, arguments);
              }
              return applyArgumentsResult;
            })(closure_0, closure_1),
            done: false,
          };
          return obj4;
        }
      } else if (1 === tmp7) {
        c5 = 0;
        closure_131_48.delete(closure_130_0);
        throw closure_4;
      } else if (arg0 === 1) {
        c7 = 3;
        throw value;
      } else if (arg0 === 2) {
        c5 = 0;
        closure_131_48.delete(closure_130_0);
        c7 = 3;
        const obj5 = { value, done: true };
        return obj5;
      } else {
        c5 = 0;
        closure_131_48.delete(closure_130_0);
        c7 = 3;
        const obj = { value, done: true };
        return obj;
      }
    } catch (tmp27) {
      closure_4 = tmp27;
      if (tmp4 === c5) {
        c7 = tmp2;
        throw tmp27;
      } else {
        c6 = tmp;
      }
    }
  }
};
let closure_52 = async function _performClaimQuestSeriesReward() {
  closure_1 = arg1;
  c6 = 0;
  c7 = 0;
  c5 = 0;
  return (async (arg0, value) => {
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
        return { value: "IconComponent", done: "IconComponent" };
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
            const obj4 = { value, done: true };
            return obj4;
          } else {
            closure_3 = tmp3;
            closure_2 = tmp7;
            closure_130_0 = heroId;
            closure_130_1 = closure_1;
            closure_130_2 = undefined;
            let orRefreshAdSession;
            let adMetadataSealed;
            let adTrafficMetadataSealed;
            closure_130_6 = undefined;
            closure_130_7 = undefined;
            closure_130_8 = undefined;
            const obj5 = { type: "QUEST_SERIES_CLAIM_REWARD_BEGIN", heroId };
            DispatcherDefault.dispatch(obj5);
            c5 = 1;
            c6 = 2;
            c7 = 1;
            const obj6 = { value: SessionHeartbeatScheduler.getSession(), done: false };
            return obj6;
          }
        } else if (1 === tmp7) {
          c5 = 0;
          closure_130_9 = closure_4;
          const tmp42 = new closure_131_1(closure_131_2[14])(closure_130_9);
          closure_130_8 = tmp42;
          const obj7 = { type: "QUEST_SERIES_CLAIM_REWARD_FAILURE", heroId: closure_130_0, error: closure_130_8 };
          closure_131_1(closure_131_2[13]).dispatch(obj7);
          throw closure_130_8;
        } else if (2 === tmp7) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 0;
            c7 = 3;
            const obj9 = { value, done: true };
            return obj9;
          } else {
            closure_130_2 = value;
            orRefreshAdSession = closure_131_0(closure_131_2[30]).getOrRefreshAdSession();
            const obj14 = closure_131_0(closure_131_2[30]);
            adMetadataSealed = closure_131_0(closure_131_2[24]).getAdMetadataSealed(closure_130_1, closure_130_0);
            const obj15 = closure_131_0(closure_131_2[24]);
            adTrafficMetadataSealed = closure_131_0(closure_131_2[24]).getAdTrafficMetadataSealed(
              closure_130_1,
              undefined,
              closure_130_0,
            );
            const HTTP = closure_131_0(closure_131_2[12]).HTTP;
            const request = {
              url: closure_131_16.QUESTS_CREATIVES_CLAIM_REWARD(closure_130_0),
              body: null,
              rejectWithError: false,
            };
            const obj10 = {
              ad_creative_type: closure_131_0(closure_131_2[22]).AdCreativeType.QUEST_HOME_HERO,
              decision_metadata_sealed: null,
              traffic_metadata_sealed: null,
              client_ad_session_id: null,
              client_heartbeat_session_id: null,
            };
            let tmp25 = null;
            if (null != adMetadataSealed) {
              tmp25 = adMetadataSealed;
            }
            obj10.decision_metadata_sealed = tmp25;
            let tmp28 = null;
            if (null != adTrafficMetadataSealed) {
              tmp28 = adTrafficMetadataSealed;
            }
            obj10.traffic_metadata_sealed = tmp28;
            obj10.client_ad_session_id = orRefreshAdSession.uuid;
            let uuid;
            if (closure_130_2 != null) {
              uuid = closure_130_2.uuid;
            }
            obj10.client_heartbeat_session_id = uuid;
            request.body = obj10;
            c6 = 3;
            c7 = 1;
            const obj11 = { value: HTTP.post(request), done: false };
            return obj11;
          }
        } else if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 0;
          c7 = 3;
          const obj12 = { value, done: true };
          return obj12;
        } else {
          closure_130_6 = value;
          closure_130_7 = closure_131_0(closure_131_2[16]).questsEntitlementsFromServer(closure_130_6.body);
          if (0 === closure_130_7.errors.length) {
            const obj17 = {
              type: "QUEST_SERIES_CLAIM_REWARD_SUCCESS",
              heroId: closure_130_0,
              entitlements: closure_130_7,
            };
            closure_131_1(closure_131_2[13]).dispatch(obj17);
            const obj3 = closure_131_1(closure_131_2[13]);
          } else {
            const obj18 = {
              type: "QUEST_SERIES_CLAIM_REWARD_FAILURE",
              heroId: closure_130_0,
              error: closure_130_7.errors,
            };
            closure_131_1(closure_131_2[13]).dispatch(obj18);
            const obj = closure_131_1(closure_131_2[13]);
          }
          c5 = 0;
          c7 = 3;
          const obj13 = closure_131_0(closure_131_2[16]);
        }
      } catch (tmp50) {
        closure_4 = tmp50;
        if (tmp4 === c5) {
          c7 = tmp2;
          throw tmp50;
        } else {
          c6 = tmp;
        }
      }
    }
  })();
};
const getVisibleGuildIdsMethod = fn(9733).getVisibleGuildIdsMethod;
const FetchStatus = fn(9698).FetchStatus;
const QuestConstants = fn(6106);
({
  EMPTY_AD_DECISION_DATA: closure_12,
  ORBS_INTRO_QUEST_ID: map1,
  QuestsExperimentLocations: closure_14,
} = QuestConstants);
const Constants = fn(1071);
({ AnalyticEvents: closure_15, Endpoints: closure_16 } = Constants);
let closure_17 = new LoggerDefault("QuestActionCreators");
let items = [
  fn(6109).QuestContent.QUEST_BAR,
  fn(6109).QuestContent.QUEST_BAR_V2,
  fn(6109).QuestContent.QUEST_BAR_MOBILE,
];
const set = new Set(items);
const QuestEnrollmentResultType = {
  SUCCESS: "success",
  UNKNOWN_ERROR: "unknown_error",
  PREVIOUS_IN_FLIGHT_REQUEST: "previous_in_flight_request",
};
let map = new Map();
let closure_45 = 5 * DurationsDefault.Millis.MINUTE;
map1 = new Map();
const size = fn(2);
let result = size.fileFinishedImporting("modules/quests/QuestActionCreators.tsx");

export function manuallyStartConsoleQuest() {
  const self = this;
  const apply = closure_19.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function manualStopConsoleQuest() {
  const self = this;
  const apply = closure_20.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function resetRecentQuestCompletions() {
  const self = this;
  const apply = closure_21.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export { fetchCurrentQuests };
export function sendHeartbeat() {
  const self = this;
  const apply = closure_24.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export { QuestEnrollmentResultType };
export function enrollInQuest() {
  const self = this;
  const apply = closure_26.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function checkInPlatformQuest() {
  const self = this;
  const apply = closure_27.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export { claimQuestReward };
export function fetchQuestRewardCode() {
  const self = this;
  const apply = closure_32.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function dismissQuestContent() {
  const self = this;
  const apply = closure_33.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function dismissProgressTrackingFailureNotice(streamKey) {
  DispatcherDefault.dispatch({ type: "QUESTS_DISMISS_PROGRESS_TRACKING_FAILURE_NOTICE", streamKey });
}
export function completeQuestPreview() {
  const self = this;
  const apply = closure_34.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function resetQuestPreviewStatus() {
  const self = this;
  const apply = closure_35.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function resetQuestSeriesRewardPreviewStatus() {
  const self = this;
  const apply = closure_36.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function resetQuestDismissibilityStatus() {
  const self = this;
  const apply = closure_37.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function overrideQuestForPlacement(placement, questId) {
  DispatcherDefault.dispatch({ type: "QUESTS_PREVIEW_OVERRIDE", placement, questId });
}
export function selectTaskPlatform(questId, platform) {
  DispatcherDefault.dispatch({ type: "QUESTS_SELECT_TASK_PLATFORM", questId, platform });
}
export function questsVisibleMobileMessagesChanged(payload) {
  const action = { type: "QUESTS_VISIBLE_MOBILE_MESSAGES_CHANGED", payload };
  DispatcherDefault.dispatch(action);
}
export function fetchClaimedQuests() {
  const self = this;
  const apply = closure_38.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function updateOptimisticProgress(id, taskType, currentTime) {
  DispatcherDefault.dispatch({
    type: "QUESTS_UPDATE_OPTIMISTIC_PROGRESS",
    questId: id,
    taskEventName: taskType,
    progress: currentTime,
  });
}
export function resetOptimisticProgress(questId) {
  DispatcherDefault.dispatch({ type: "QUESTS_RESET_OPTIMISTIC_PROGRESS", questId });
}
export function fetchQuestToDeliver() {
  const self = this;
  const apply = closure_39.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export const clearQuestAdDecision = fn(9865).clearQuestAdDecision;
export function fetchEarnedQuestToDeliver() {
  const self = this;
  const apply = closure_40.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function updatePrevRestingQuestDockMode(mode) {
  DispatcherDefault.dispatch({ type: "QUESTS_PREV_RESTING_QUEST_DOCK_MODE_UPDATE", mode });
}
export function updateVideoProgress() {
  const self = this;
  const apply = closure_41.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function fetchVideoTranscript() {
  const self = this;
  const apply = closure_42.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function updateQuestDockVisibilityEligibility(isEligibleToBeVisible) {
  DispatcherDefault.dispatch({
    type: "QUESTS_DOCK_VISIBILITY_ELIGIBILITY_UPDATE",
    isEligibleToBeVisible: isEligibleToBeVisible.isEligibleToBeVisible,
  });
}
export function updateQuestDockExpandedOnScreen(isExpandedOnScreen) {
  DispatcherDefault.dispatch({
    type: "QUESTS_DOCK_EXPANDED_ON_SCREEN_UPDATE",
    isExpandedOnScreen: isExpandedOnScreen.isExpandedOnScreen,
  });
}
export function fetchQuest() {
  const self = this;
  const apply = closure_43.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function fetchQuestPreview() {
  const self = this;
  const apply = closure_44.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function fetchQuestHomeHero() {
  const self = this;
  const apply = closure_46.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function fetchQuestHomeHeroPreview() {
  const self = this;
  const apply = closure_47.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export { claimQuestSeriesReward };
export function claimRewardModalReward() {
  const self = this;
  const apply = closure_50.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function dismissQuestActivityModal(id) {
  DispatcherDefault.dispatch({ type: "UNENROLLED_ACTIVITY_QUEST_DISMISS", questId: id });
}
export function setAutoEnroll(autoEnroll) {
  DispatcherDefault.dispatch({ type: "UNENROLLED_ACTIVITY_QUEST_AUTO_ENROLL", autoEnroll });
}
export function markAdContentSeen(QUEST, items) {
  DispatcherDefault.dispatch({ type: "AD_CONTENT_MARK_SEEN", adCreativeType: QUEST, contentIds: items });
}
export function markAdContentUnseen(QUEST, items) {
  DispatcherDefault.dispatch({ type: "AD_CONTENT_MARK_UNSEEN", adCreativeType: QUEST, contentIds: items });
}
export function markQuestDiscovered(questId) {
  DispatcherDefault.dispatch({ type: "QUESTS_MARK_DISCOVERED", questId });
}
