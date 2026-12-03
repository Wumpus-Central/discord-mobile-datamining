// discord_app/modules/quests/lib/analytics/createDismissContentFailureReporter.tsx
import LoggerDefault from "../../../debug/Logger.tsx";
import Constants from "../../../../Constants.tsx";
import AnalyticsUtilsDefault from "../../../../utils/AnalyticsUtils.tsx";
import SessionHeartbeatScheduler from "../../../analytics_sessions/SessionHeartbeatScheduler.tsx";
import SessionAdGenerator from "../../../analytics_sessions/SessionAdGenerator.tsx";
import QuestDataUtils from "../../utils/QuestDataUtils.tsx";
import getDeviceMetadataDefault from "../../../device/getDeviceMetadata.native.tsx";
import size from "../../../../../_runtime/metro/00002__.js";

const require = globalThis.__r;

function getErrorType(status) {
  if (null != status.status) {
    if (status.status > 0) {
      return "http";
    }
  }
  items = [status.cause];
  let cause;
  if (status.cause instanceof Error) {
    cause = status.cause.cause;
  }
  items[1] = cause;
  const iter = items[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp3 = nextResult;
    if (null != nextResult) {
      if (typeof tmp3 === "object") {
        if ("timeout" in tmp3) {
          if (null != tmp3.timeout) {
            iter.return();
            return "timeout";
          }
        }
        if ("code" in tmp3) {
          if ("ABORTED" === tmp3.code) {
            iter.return();
            let str2 = "aborted";
            return "aborted";
          }
        }
        if ("crossDomain" in tmp3) {
          if (true === tmp3.crossDomain) {
            iter.return();
            let str = "network";
            return "network";
          }
        }
      }
    }
    continue;
  }
  let str3 = "unknown";
  if (0 === status.status) {
    str3 = "network";
  }
  return str3;
}
const AnalyticEvents = Constants.AnalyticEvents;
let closure_4 = new LoggerDefault("QuestDismissal");
const result = size.fileFinishedImporting("modules/quests/lib/analytics/createDismissContentFailureReporter.tsx");

export function createDismissContentFailureReporter(ad_content_id, QUEST, content_id, arg3) {
  _require = QUEST;
  closure_1 = content_id;
  ({ decisionData, metadataSealed: dependencyMap, trafficMetadataSealed: AnalyticEvents } = arg3);
  let obj = {};
  let merged = Object.assign(decisionData);
  obj.ad_content_id = ad_content_id;
  let creative_type = decisionData.creative_type;
  if (creative_type == null) {
    creative_type = QUEST;
  }
  obj.creative_type = creative_type;
  let tmp4 = null;
  if (QUEST === require("AdCreativeType").AdCreativeType.QUEST) {
    tmp4 = ad_content_id;
  }
  obj.quest_id = tmp4;
  obj.content_id = content_id;
  obj.content_name = require("AnalyticsTypes").getQuestContentName(content_id);
  const tmp2Result = require("AnalyticsTypes");
  let questPlacementFromQuestContent = require("QuestDataUtils").getQuestPlacementFromQuestContent(content_id);
  if (questPlacementFromQuestContent == null) {
    questPlacementFromQuestContent = null;
  }
  obj.placement = questPlacementFromQuestContent;
  return (status) => {
    try {
      obj = {};
      const merged = Object.assign(obj);
      status = status.status;
      if (status == null) {
        status = null;
      }
      obj.status_code = status;
      obj.error_code = status.code;
      obj.error_type = getErrorType(status);
      try {
        closure_4.error("Failed to dismiss ad content", status, tmp9);
        const currentAdSession = SessionAdGenerator.getCurrentAdSession();
        let uuid;
        if (currentAdSession != null) {
          uuid = currentAdSession.uuid;
        }
        if (uuid == null) {
          uuid = null;
        }
        const error_type = tmp9.error_type;
        const tmp19 = (function getApiErrorCode(cause) {
          cause = cause.cause;
          if (null != cause) {
            if (typeof cause === "object") {
              if ("body" in cause) {
                const body = cause.body;
                let code = null;
                if (null != body) {
                  code = null;
                  if (typeof body === "object") {
                    code = null;
                    if ("code" in body) {
                      code = null;
                      if (typeof body.code === "number") {
                        const _Number = Number;
                        code = null;
                        if (Number.isFinite(body.code)) {
                          code = body.code;
                        }
                      }
                    }
                  }
                }
                return code;
              }
            }
          }
          return null;
        })(status);
        const obj4 = {};
        const merged1 = Object.assign(getDeviceMetadataDefault());
        obj4.client_ad_session_id = uuid;
        const obj3 = AnalyticsUtilsDefault;
        if (tmp13Result.isBillableQuestContent(closure_1, closure_0)) {
          let uuid1 = uuid;
        } else {
          const activeSessionUnsafe = SessionHeartbeatScheduler.getActiveSessionUnsafe();
          uuid1 = undefined;
          if (activeSessionUnsafe != null) {
            uuid1 = activeSessionUnsafe.uuid;
          }
          if (uuid1 == null) {
            uuid1 = null;
          }
          const tmp13Result2 = SessionHeartbeatScheduler;
        }
        obj4.billing_session_id = uuid1;
        const merged2 = Object.assign(tmp2);
        obj4.status_code = obj.status_code;
        obj4.metadata_sealed = metadata_sealed;
        obj4.traffic_metadata_sealed = traffic_metadata_sealed;
        obj4.action = "DISMISS";
        obj4.api_error_code = tmp19;
        let str3 = "api";
        if (null == tmp19) {
          let str4 = "network";
          if ("http" === error_type) {
            str4 = "http";
          }
          str3 = str4;
        }
        obj4.error_type = str3;
        obj4.reason = error_type;
        obj3.track(AnalyticEvents.AD_CLIENT_ACTION_FAILED, obj4, { flush: true });
        tmp13Result = QuestDataUtils;
      } catch (err) {}
    } catch (tmp35) {
      try {
        closure_4.error("Failed to report ad content dismissal failure", tmp35);
      } catch (err) {}
    }
  };
}
