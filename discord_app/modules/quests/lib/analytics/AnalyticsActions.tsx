// discord_app/modules/quests/lib/analytics/AnalyticsActions.tsx
import AnalyticsUtilsDefault from "../../../../utils/AnalyticsUtils.tsx";
import AppAnalyticsUtilsDefault from "../../../app_analytics/AppAnalyticsUtils.tsx";
import SessionHeartbeatScheduler from "../../../analytics_sessions/SessionHeartbeatScheduler.tsx";
import QuestTypes from "../../QuestTypes.tsx";
import AdCreativeType from "../../../../../discord_common/js/shared/shared-constants/AdCreativeType.tsx";
import SessionAdGenerator from "../../../analytics_sessions/SessionAdGenerator.tsx";
import QuestDataUtils from "../../utils/QuestDataUtils.tsx";
import utils_QuestUtils from "../../utils/QuestUtils.tsx";
import QuestTaskUtils from "../../utils/QuestTaskUtils.tsx";
import AnalyticsTypes from "AnalyticsTypes.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import DevToolsSettingsStore from "../../../devtools/DevToolsSettingsStore.tsx";
import DeveloperOptionsStore from "../../../../stores/DeveloperOptionsStore.tsx";
import QuestStore from "../../QuestStore.tsx";

require = fn;
function getCommonProperties(adContentId, sourceQuestContent, QUEST, shouldExtendSession) {
  let uuid = SessionAdGenerator.getOrRefreshAdSession(shouldExtendSession).uuid;
  const obj2 = { client_ad_session_id: uuid, billing_session_id: null };
  if (!obj3.isBillableQuestContent(sourceQuestContent, QUEST)) {
    const activeSessionUnsafe = SessionHeartbeatScheduler.getActiveSessionUnsafe();
    let uuid1;
    if (activeSessionUnsafe != null) {
      uuid1 = activeSessionUnsafe.uuid;
    }
    if (uuid1 == null) {
      uuid1 = null;
    }
    uuid = uuid1;
    const tmpResult = SessionHeartbeatScheduler;
  }
  obj2.billing_session_id = uuid;
  obj3 = QuestDataUtils;
  const adDecisionData = QuestDataUtils.getAdDecisionData(adContentId, sourceQuestContent);
  const obj4 = {};
  const merged = Object.assign(obj2);
  obj4.ad_content_id = adContentId;
  const merged1 = Object.assign(adDecisionData);
  let creative_type = adDecisionData.creative_type;
  if (creative_type == null) {
    creative_type = QUEST;
  }
  obj4.creative_type = creative_type;
  return obj4;
}
function trackQuestEvent(sourceQuestContent) {
  ({ event, properties, trackGuildAndChannelMetadata, shouldExtendSession } = sourceQuestContent);
  ({ questId, quest } = sourceQuestContent);
  if (shouldExtendSession === undefined) {
    shouldExtendSession = false;
  }
  sourceQuestContent = sourceQuestContent.sourceQuestContent;
  const quests = QuestStore.quests;
  value = quests.get(questId);
  if (value == null) {
    value = quest;
  }
  if (null != value) {
    const obj2 = {
      quest_id: value.id,
      quest_type: utils_QuestUtils.getQuestType(value.config),
      application_ids: null,
      quest_status: null,
    };
    let allApplicationIds = QuestTaskUtils.getAllApplicationIds(value);
    if (allApplicationIds == null) {
      allApplicationIds = [];
    }
    const obj = {};
    obj2.application_ids = allApplicationIds;
    obj2.quest_status = AnalyticsTypes.getQuestStatus(value);
    const id = value.id;
    const merged = Object.assign(
      getCommonProperties(id, sourceQuestContent, AdCreativeType.AdCreativeType.QUEST, shouldExtendSession),
    );
    const merged1 = Object.assign(obj2);
    const merged2 = Object.assign(properties);
    if (trackGuildAndChannelMetadata === undefined) {
      trackGuildAndChannelMetadata = false;
    }
    if (!DevToolsSettingsStore.displayTools) {
      const isLoggingAnalyticsEvents = DeveloperOptionsStore.isLoggingAnalyticsEvents;
      if (!value.preview) {
        const hasItem = set.has(event);
        if (trackGuildAndChannelMetadata) {
          AppAnalyticsUtilsDefault.trackWithMetadata(event, obj, hasItem);
          const tmp18Result = AppAnalyticsUtilsDefault;
        } else {
          const obj3 = { flush: hasItem };
          AnalyticsUtilsDefault.track(event, obj, obj3);
          const tmp18Result2 = AnalyticsUtilsDefault;
        }
      }
    }
    const tmp21Result = AnalyticsTypes;
  }
}
function trackAdContentEvent(sourceQuestContent) {
  ({
    adContentId,
    relatedQuestId,
    noFillDecision,
    adCreativeType,
    event,
    properties,
    trackGuildAndChannelMetadata,
    shouldExtendSession,
  } = sourceQuestContent);
  if (shouldExtendSession === undefined) {
    shouldExtendSession = false;
  }
  sourceQuestContent = sourceQuestContent.sourceQuestContent;
  let quest = null;
  if (null != relatedQuestId) {
    quest = QuestStore.getQuest(relatedQuestId);
  }
  const obj = {};
  const merged = Object.assign(
    getCommonProperties(adContentId, sourceQuestContent, adCreativeType, shouldExtendSession),
  );
  let adMetadataSealed = QuestDataUtils.getAdMetadataSealed(sourceQuestContent, adContentId);
  if (adMetadataSealed == null) {
    adMetadataSealed = null;
  }
  obj.metadata_sealed = adMetadataSealed;
  let adTrafficMetadataSealed = QuestDataUtils.getAdTrafficMetadataSealed(sourceQuestContent, undefined, adContentId);
  if (adTrafficMetadataSealed == null) {
    adTrafficMetadataSealed = null;
  }
  obj.traffic_metadata_sealed = adTrafficMetadataSealed;
  if (null != noFillDecision) {
    const obj3 = { decision_id: null, is_targeted: false, metadata_sealed: null, traffic_metadata_sealed: null };
    ({ decisionId: obj5.decision_id, metadataSealed } = noFillDecision);
    if (metadataSealed == null) {
      metadataSealed = null;
    }
    obj3.metadata_sealed = metadataSealed;
    let prop = noFillDecision.trafficMetadataSealed;
    if (prop == null) {
      prop = null;
    }
    obj3.traffic_metadata_sealed = prop;
    let obj4 = obj3;
  } else {
    obj4 = {};
  }
  const merged1 = Object.assign(obj4);
  if (null != relatedQuestId) {
    const obj6 = { quest_id: relatedQuestId, quest_status: null };
    let questStatus = null;
    if (null != quest) {
      questStatus = AnalyticsTypes.getQuestStatus(quest);
      const tmp4Result2 = AnalyticsTypes;
    }
    obj6.quest_status = questStatus;
    let obj7 = obj6;
  } else {
    obj7 = {};
  }
  const obj8 = {};
  const merged2 = Object.assign(obj7);
  const merged3 = Object.assign(obj);
  const merged4 = Object.assign(properties);
  if (trackGuildAndChannelMetadata === undefined) {
    trackGuildAndChannelMetadata = false;
  }
  if (!DevToolsSettingsStore.displayTools) {
    const isLoggingAnalyticsEvents = DeveloperOptionsStore.isLoggingAnalyticsEvents;
    const hasItem = set.has(event);
    if (trackGuildAndChannelMetadata) {
      AppAnalyticsUtilsDefault.trackWithMetadata(event, obj8, hasItem);
      const tmp18Result = AppAnalyticsUtilsDefault;
    } else {
      const obj9 = { flush: hasItem };
      AnalyticsUtilsDefault.track(event, obj8, obj9);
      const tmp18Result2 = AnalyticsUtilsDefault;
    }
  }
  const tmp4Result = QuestDataUtils;
}
function getCommonClickEventProperties() {
  const self = this;
  const apply = closure_13.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_13 = async function _getCommonClickEventProperties() {
  closure_2 = tmp2;
  ({
    questContent: closure_130_0,
    questContentPosition: closure_130_1,
    questContentRowIndex: closure_130_2,
    questContentCTA: closure_130_3,
    impressionId: closure_130_4,
    clickId: closure_130_5,
  } = closure_0);
  await "format";
  const _Date = Date;
  closure_130_6 = Date.now();
  await closure_131_0(closure_131_2[14]).getAdUser(closure_131_0(closure_131_2[10]).getQuestContentName(closure_130_0));
  closure_130_7 = value;
  const obj11 = { client_track_timestamp: closure_130_6 };
  const merged = Object.assign(
    closure_131_0(closure_131_2[10]).getContentProperties(closure_130_0, closure_130_1, closure_130_2),
  );
  const merged1 = Object.assign(closure_131_1(closure_131_2[15])());
  obj11.cta_name = closure_130_3;
  obj11.impression_id = closure_130_4;
  let advertisingId = null;
  if (null != closure_130_7) {
    advertisingId = null;
    if (obj.isIOS()) {
      advertisingId = closure_130_7.advertisingId;
    }
    obj = closure_131_0(closure_131_2[16]);
  }
  obj11.apple_advertising_id = advertisingId;
  let advertisingId1 = null;
  if (null != closure_130_7) {
    advertisingId1 = null;
    if (obj2.isAndroid()) {
      advertisingId1 = closure_130_7.advertisingId;
    }
    obj2 = closure_131_0(closure_131_2[16]);
  }
  obj11.android_advertising_id = advertisingId1;
  let click_id = closure_130_5;
  if (closure_130_5 == null) {
    click_id = closure_131_0(closure_131_2[17]).v4();
    closure_131_0(closure_131_2[17]);
  }
  obj11.click_id = click_id;
  return obj11;
};
let closure_14 = async function _trackQuestContentClicked(arg0) {
  if (c10 === 2) {
    c10 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp4 === 3) {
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
      c10 = 2;
      if (0 === c9) {
        if (arg0 === 1) {
          c10 = 3;
          throw value;
        } else if (arg0 === 2) {
          c10 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else {
          closure_6 = tmp5;
          closure_7 = tmp2;
          closure_135_0 = undefined;
          closure_135_1 = undefined;
          closure_135_2 = undefined;
          closure_135_3 = undefined;
          closure_135_4 = undefined;
          closure_135_5 = undefined;
          closure_135_6 = undefined;
          closure_135_7 = undefined;
          closure_135_8 = undefined;
          ({
            questId: closure_135_0,
            questContent: closure_135_1,
            questContentCTA: closure_135_2,
            questContentPosition: closure_135_3,
            questContentRowIndex: closure_135_4,
            impressionId: closure_135_5,
            clickId: closure_135_6,
            trackGuildAndChannelMetadata: closure_135_7,
            sourceQuestContent: closure_135_8,
          } = closure_0);
          let adTrafficMetadataSealed;
          c9 = 1;
          c10 = 1;
          return { value: "format", done: null };
        }
      } else if (1 === tmp5) {
        if (arg0 === 1) {
          c10 = 3;
          throw value;
        } else if (arg0 === 2) {
          c10 = 3;
          const obj5 = { value, done: true };
          return obj5;
        } else {
          adTrafficMetadataSealed = closure_134_0(closure_134_2[7]).getAdTrafficMetadataSealed(
            closure_135_8,
            closure_135_0,
          );
          set = closure_134_10;
          const obj6 = { questId: closure_135_0, event: closure_134_7.QUEST_CONTENT_CLICKED };
          const properties = {};
          const obj7 = {
            questContent: closure_135_1,
            questContentPosition: closure_135_3,
            questContentRowIndex: closure_135_4,
            questContentCTA: closure_135_2,
            impressionId: closure_135_5,
            clickId: closure_135_6,
          };
          c9 = 2;
          c10 = 1;
          const obj10 = { value: closure_134_12(obj7), done: false };
          return obj10;
        }
      } else if (arg0 === 1) {
        c10 = 3;
        throw value;
      } else if (arg0 === 2) {
        c10 = 3;
        const obj11 = { value, done: true };
        return obj11;
      } else {
        const merged = Object.assign(value);
        const adMetadataSealed = closure_134_0(closure_134_2[7]).getAdMetadataSealed(closure_135_8);
        let metadata_sealed = adMetadataSealed;
        if (adMetadataSealed == null) {
          metadata_sealed = null;
        }
        properties.metadata_sealed = metadata_sealed;
        let traffic_metadata_sealed = adTrafficMetadataSealed;
        if (adTrafficMetadataSealed == null) {
          traffic_metadata_sealed = null;
        }
        properties.traffic_metadata_sealed = traffic_metadata_sealed;
        const obj8 = closure_134_0(closure_134_2[7]);
        const currentQuestHomeSearchSession = closure_134_0(closure_134_2[18]).getCurrentQuestHomeSearchSession();
        let uuid;
        if (currentQuestHomeSearchSession != null) {
          uuid = currentQuestHomeSearchSession.uuid;
        }
        let search_session_id = uuid;
        if (uuid == null) {
          search_session_id = null;
        }
        properties.search_session_id = search_session_id;
        obj6.properties = properties;
        obj6.trackGuildAndChannelMetadata = closure_135_7;
        const obj = closure_134_0(closure_134_2[18]);
        obj6.shouldExtendSession = closure_134_0(closure_134_2[7]).isBillableQuestContent(closure_135_1);
        obj6.sourceQuestContent = closure_135_8;
        set(obj6);
        c10 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      }
    } catch (tmp29) {
      c10 = tmp;
      throw tmp29;
    }
  }
};
let closure_15 = async function _trackAdContentClicked(arg0) {
  if (c6 === 2) {
    c6 = 3;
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
      c6 = 2;
      if (0 === c5) {
        if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_3 = tmp5;
          closure_4 = tmp2;
          closure_132_0 = undefined;
          closure_132_1 = undefined;
          closure_132_2 = undefined;
          closure_132_3 = undefined;
          closure_132_4 = undefined;
          closure_132_5 = undefined;
          closure_132_6 = undefined;
          closure_132_7 = undefined;
          closure_132_8 = undefined;
          closure_132_9 = undefined;
          ({
            adContentId: closure_132_0,
            relatedQuestId: closure_132_1,
            adCreativeType: closure_132_2,
            questContent: closure_132_3,
            questContentCTA: closure_132_4,
            questContentPosition: closure_132_5,
            questContentRowIndex: closure_132_6,
            impressionId: closure_132_7,
            trackGuildAndChannelMetadata: closure_132_8,
            sourceQuestContent: closure_132_9,
          } = closure_0);
          c5 = 1;
          c6 = 1;
          return { value: "format", done: null };
        }
      } else if (1 === tmp5) {
        if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else {
          dependencyMap = closure_131_11;
          const obj5 = {
            adContentId: closure_132_0,
            relatedQuestId: closure_132_1,
            adCreativeType: closure_132_2,
            event: closure_131_7.QUEST_CONTENT_CLICKED,
          };
          const obj6 = {
            questContent: closure_132_3,
            questContentPosition: closure_132_5,
            questContentRowIndex: closure_132_6,
            questContentCTA: closure_132_4,
            impressionId: closure_132_7,
          };
          c5 = 2;
          c6 = 1;
          const obj7 = { value: closure_131_12(obj6), done: false };
          return obj7;
        }
      } else if (arg0 === 1) {
        c6 = 3;
        throw value;
      } else if (arg0 === 2) {
        c6 = 3;
        const obj8 = { value, done: true };
        return obj8;
      } else {
        obj5.properties = value;
        obj5.trackGuildAndChannelMetadata = closure_132_8;
        obj5.shouldExtendSession = closure_131_0(closure_131_2[7]).isBillableQuestContent(closure_132_3);
        obj5.sourceQuestContent = closure_132_9;
        dependencyMap(obj5);
        c6 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      }
    } catch (tmp16) {
      c6 = tmp;
      throw tmp16;
    }
  }
};
const AnalyticEvents = fn(1071).AnalyticEvents;
const items = [, ,];
({
  QUEST_CONTENT_VIEWED: arr[0],
  QUEST_CONTENT_ENGAGED_VIEWED: arr[1],
  QUEST_CONTENT_CLICKED: arr[2],
} = AnalyticEvents);
let set = new Set(items);
const size = fn(2);
const result = size.fileFinishedImporting("modules/quests/lib/analytics/AnalyticsActions.tsx");

export function getAdSessionProperties(sourceQuestContent, QUEST_HOME_HERO, shouldExtendSession) {
  let uuid = SessionAdGenerator.getOrRefreshAdSession(shouldExtendSession).uuid;
  const obj2 = { client_ad_session_id: uuid, billing_session_id: null };
  if (!obj3.isBillableQuestContent(sourceQuestContent, QUEST_HOME_HERO)) {
    const activeSessionUnsafe = SessionHeartbeatScheduler.getActiveSessionUnsafe();
    let uuid1;
    if (activeSessionUnsafe != null) {
      uuid1 = activeSessionUnsafe.uuid;
    }
    if (uuid1 == null) {
      uuid1 = null;
    }
    uuid = uuid1;
    const tmpResult = SessionHeartbeatScheduler;
  }
  obj2.billing_session_id = uuid;
  return obj2;
}
export { trackQuestEvent };
export const AppStoreOverlayVariant = { NATIVE: "native", CUSTOM: "custom" };
export const AppStoreOverlaySurfaces = { MAIN_CTA: "main_cta", RATING_STAT: "rating_stat", SEE_MORE: "see_more" };
export function trackAppStoreOverlayEvent(arg0) {
  ({ quest, trackingCtx, event, timeSpentMs, overlaySurface } = arg0);
  const obj = {
    content_name: AnalyticsTypes.getQuestContentName(trackingCtx.content),
    cta_name: null,
    impression_id: null,
    source_content_name: null,
    app_id: null,
    content_position: null,
    overlay_variant: null,
  };
  ({ inlineStoreAppId, overlayVariant } = arg0);
  ({ ctaContent: obj.cta_name, impressionId: obj.impression_id } = trackingCtx);
  obj.source_content_name = AnalyticsTypes.getQuestContentName(trackingCtx.sourceQuestContent);
  obj.app_id = inlineStoreAppId;
  obj.content_position = trackingCtx.position;
  obj.overlay_variant = overlayVariant;
  if (AnalyticEvents.QUEST_APP_STORE_OVERLAY_CLOSED === event) {
    const obj4 = { questId: quest.id, event, properties: null, sourceQuestContent: null };
    const obj5 = {};
    const merged = Object.assign(obj);
    if (timeSpentMs == null) {
      timeSpentMs = null;
    }
    obj5.time_spent_ms = timeSpentMs;
    obj4.properties = obj5;
    obj4.sourceQuestContent = trackingCtx.sourceQuestContent;
    trackQuestEvent(obj4);
  } else if (AnalyticEvents.QUEST_APP_STORE_OVERLAY_RETURNED === event) {
    const obj6 = { questId: quest.id, event, properties: null, sourceQuestContent: null };
    const obj7 = {};
    const merged1 = Object.assign(obj);
    let tmp16 = timeSpentMs;
    if (timeSpentMs == null) {
      tmp16 = null;
    }
    obj7.time_spent_ms = tmp16;
    if (overlaySurface == null) {
      overlaySurface = null;
    }
    obj7.overlay_surface = overlaySurface;
    obj6.properties = obj7;
    obj6.sourceQuestContent = trackingCtx.sourceQuestContent;
    trackQuestEvent(obj6);
  } else if (AnalyticEvents.QUEST_APP_STORE_OVERLAY_BACKGROUNDED === event) {
    const obj8 = { questId: quest.id, event, properties: null, sourceQuestContent: null };
    const obj9 = {};
    const merged2 = Object.assign(obj);
    let tmp9 = overlaySurface;
    if (overlaySurface == null) {
      tmp9 = null;
    }
    obj9.overlay_surface = tmp9;
    obj8.properties = obj9;
    obj8.sourceQuestContent = trackingCtx.sourceQuestContent;
    trackQuestEvent(obj8);
  } else if (AnalyticEvents.QUEST_APP_STORE_OVERLAY_OPEN_SUCCEEDED === event) {
    const obj10 = { questId: quest.id, event, properties: obj, sourceQuestContent: trackingCtx.sourceQuestContent };
    trackQuestEvent(obj10);
  }
}
export const AppStoreOverlayCarouselTypes = { MEDIA: "media", STATS: "stats" };
export function getAppStoreOverlayStoreAppIds(appId) {
  appId = appId.appId;
  let tmp;
  if ("ios" === appId.platform) {
    tmp = appId;
  }
  const obj = { iosAppId: tmp, androidAppId: null };
  let tmp2;
  if ("android" === appId.platform) {
    tmp2 = appId;
  }
  obj.androidAppId = tmp2;
  return obj;
}
export function trackAppStoreOverlayCarouselScroll(arg0) {
  ({ questId, adContentId, iosAppId, androidAppId } = arg0);
  ({ carouselType, scrollingDirection, carouselPosition, carouselSize } = arg0);
  if (questId == null) {
    questId = null;
  }
  const obj2 = {
    quest_id: questId,
    ad_content_id: null,
    ios_app_id: null,
    android_app_id: null,
    carousel_type: null,
    scrolling_direction: null,
    carousel_position: null,
    carousel_size: null,
  };
  if (adContentId == null) {
    adContentId = null;
  }
  obj2.ad_content_id = adContentId;
  if (iosAppId == null) {
    iosAppId = null;
  }
  obj2.ios_app_id = iosAppId;
  if (androidAppId == null) {
    androidAppId = null;
  }
  obj2.android_app_id = androidAppId;
  obj2.carousel_type = carouselType;
  obj2.scrolling_direction = scrollingDirection;
  obj2.carousel_position = carouselPosition;
  obj2.carousel_size = carouselSize;
  AnalyticsUtilsDefault.track(AnalyticEvents.QUEST_APP_STORE_OVERLAY_CAROUSEL_SCROLL, obj2);
}
export function createAppStoreOverlayCarouselScrollTracker(arg0, appId) {
  closure_0 = arg0;
  return (arg0) => {
    const obj = {};
    const merged = Object.assign(closure_0);
    appId = appId.appId;
    let tmp3;
    if ("ios" === appId.platform) {
      tmp3 = appId;
    }
    const obj2 = { iosAppId: tmp3, androidAppId: null };
    let tmp4;
    if ("android" === appId.platform) {
      tmp4 = appId;
    }
    obj2.androidAppId = tmp4;
    const merged1 = Object.assign(obj2);
    const merged2 = Object.assign(arg0);
    ({ questId, adContentId, iosAppId, androidAppId } = obj);
    ({ carouselType, scrollingDirection, carouselPosition, carouselSize } = obj);
    if (questId == null) {
      questId = null;
    }
    const obj4 = {
      quest_id: questId,
      ad_content_id: null,
      ios_app_id: null,
      android_app_id: null,
      carousel_type: null,
      scrolling_direction: null,
      carousel_position: null,
      carousel_size: null,
    };
    if (adContentId == null) {
      adContentId = null;
    }
    obj4.ad_content_id = adContentId;
    if (iosAppId == null) {
      iosAppId = null;
    }
    obj4.ios_app_id = iosAppId;
    if (androidAppId == null) {
      androidAppId = null;
    }
    obj4.android_app_id = androidAppId;
    obj4.carousel_type = carouselType;
    obj4.scrolling_direction = scrollingDirection;
    obj4.carousel_position = carouselPosition;
    obj4.carousel_size = carouselSize;
    AnalyticsUtilsDefault.track(AnalyticEvents.QUEST_APP_STORE_OVERLAY_CAROUSEL_SCROLL, obj4);
  };
}
export function trackAdContentAppStoreOverlayEvent(arg0) {
  ({ adContentId, adCreativeType, trackingCtx, event, timeSpentMs, overlaySurface } = arg0);
  const obj = {
    content_name: AnalyticsTypes.getQuestContentName(trackingCtx.content),
    cta_name: null,
    impression_id: null,
    source_content_name: null,
    app_id: null,
    content_position: null,
    overlay_variant: null,
  };
  ({ inlineStoreAppId, overlayVariant } = arg0);
  ({ ctaContent: obj.cta_name, impressionId: obj.impression_id } = trackingCtx);
  obj.source_content_name = AnalyticsTypes.getQuestContentName(trackingCtx.sourceQuestContent);
  obj.app_id = inlineStoreAppId;
  obj.content_position = trackingCtx.position;
  obj.overlay_variant = overlayVariant;
  if (AnalyticEvents.QUEST_APP_STORE_OVERLAY_CLOSED === event) {
    const obj4 = { adContentId, adCreativeType, event, properties: null, sourceQuestContent: null };
    const obj5 = {};
    const merged = Object.assign(obj);
    if (timeSpentMs == null) {
      timeSpentMs = null;
    }
    obj5.time_spent_ms = timeSpentMs;
    obj4.properties = obj5;
    obj4.sourceQuestContent = trackingCtx.sourceQuestContent;
    trackAdContentEvent(obj4);
  } else if (AnalyticEvents.QUEST_APP_STORE_OVERLAY_RETURNED === event) {
    const obj6 = { adContentId, adCreativeType, event, properties: null, sourceQuestContent: null };
    const obj7 = {};
    const merged1 = Object.assign(obj);
    let tmp16 = timeSpentMs;
    if (timeSpentMs == null) {
      tmp16 = null;
    }
    obj7.time_spent_ms = tmp16;
    if (overlaySurface == null) {
      overlaySurface = null;
    }
    obj7.overlay_surface = overlaySurface;
    obj6.properties = obj7;
    obj6.sourceQuestContent = trackingCtx.sourceQuestContent;
    trackAdContentEvent(obj6);
  } else if (AnalyticEvents.QUEST_APP_STORE_OVERLAY_BACKGROUNDED === event) {
    const obj8 = { adContentId, adCreativeType, event, properties: null, sourceQuestContent: null };
    const obj9 = {};
    const merged2 = Object.assign(obj);
    let tmp9 = overlaySurface;
    if (overlaySurface == null) {
      tmp9 = null;
    }
    obj9.overlay_surface = tmp9;
    obj8.properties = obj9;
    obj8.sourceQuestContent = trackingCtx.sourceQuestContent;
    trackAdContentEvent(obj8);
  } else if (AnalyticEvents.QUEST_APP_STORE_OVERLAY_OPEN_SUCCEEDED === event) {
    const obj10 = {
      adContentId,
      adCreativeType,
      event,
      properties: obj,
      sourceQuestContent: trackingCtx.sourceQuestContent,
    };
    trackAdContentEvent(obj10);
  }
}
export { trackAdContentEvent };
export { getCommonClickEventProperties };
export function trackQuestContentClicked() {
  const self = this;
  const apply = closure_14.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function trackAdContentClicked() {
  const self = this;
  const apply = closure_15.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function trackQuestHomeOrbShopCarouselViewed(arg0) {
  ({ obtainableOrbRewards, carouselSize, isPlaceholderCarousel } = arg0);
  AnalyticsUtilsDefault.track(AnalyticEvents.QUEST_HOME_ORB_SHOP_CAROUSEL_VIEWED, {
    obtainable_orb_rewards: obtainableOrbRewards,
    carousel_size: carouselSize,
    is_placeholder_carousel: isPlaceholderCarousel,
  });
}
export function trackQuestHomeOrbShopCarouselScroll(arg0) {
  ({ scrollingDirection, carouselPosition, carouselSize } = arg0);
  AnalyticsUtilsDefault.track(AnalyticEvents.QUEST_HOME_ORB_SHOP_CAROUSEL_SCROLL, {
    scrolling_direction: scrollingDirection,
    carousel_position: carouselPosition,
    carousel_size: carouselSize,
  });
}
export function trackBountyCarouselEmptyStateViewed(reason) {
  let uuid = SessionAdGenerator.getOrRefreshAdSession().uuid;
  const obj3 = { client_ad_session_id: uuid, billing_session_id: null, reason: null };
  const obj2 = AnalyticsUtilsDefault;
  if (!obj4.isBillableQuestContent(QuestTypes.QuestContent.QUEST_HOME_ENTRYPOINT_MOBILE)) {
    const activeSessionUnsafe = SessionHeartbeatScheduler.getActiveSessionUnsafe();
    let uuid1;
    if (activeSessionUnsafe != null) {
      uuid1 = activeSessionUnsafe.uuid;
    }
    if (uuid1 == null) {
      uuid1 = null;
    }
    uuid = uuid1;
    const tmpResult = SessionHeartbeatScheduler;
  }
  obj3.billing_session_id = uuid;
  obj3.reason = reason;
  obj2.track(AnalyticEvents.BOUNTY_CAROUSEL_EMPTY_STATE_VIEWED, obj3);
  obj4 = QuestDataUtils;
}
export function trackBountyVerticalScroll(result) {
  ({ scrollingType, scrollingDirection, verticalScrollingPosition, scrollSessionId, timeWatchedPreScrollMs } = result);
  const obj = SessionAdGenerator;
  const obj3 = {
    client_ad_session_id: obj.getOrRefreshAdSession().uuid,
    billing_session_id: null,
    scrolling_type: null,
    scrolling_direction: null,
    vertical_scrolling_position: null,
    scroll_session_id: null,
    time_watched_pre_scroll_ms: null,
  };
  const obj2 = AnalyticsUtilsDefault;
  const activeSessionUnsafe = SessionHeartbeatScheduler.getActiveSessionUnsafe();
  let uuid;
  if (activeSessionUnsafe != null) {
    uuid = activeSessionUnsafe.uuid;
  }
  if (uuid == null) {
    uuid = null;
  }
  obj3.billing_session_id = uuid;
  obj3.scrolling_type = scrollingType;
  obj3.scrolling_direction = scrollingDirection;
  obj3.vertical_scrolling_position = verticalScrollingPosition;
  obj3.scroll_session_id = scrollSessionId;
  obj3.time_watched_pre_scroll_ms = timeWatchedPreScrollMs;
  obj2.track(AnalyticEvents.BOUNTY_VERTICAL_SCROLL, obj3);
}
export function trackQuestHomeCarouselScroll(questContent) {
  questContent = questContent.questContent;
  ({ scrollingType, scrollingDirection, scrollWindowStartIndex, scrollWindowEndIndex, scrollWindowSize, carouselSize } =
    questContent);
  let uuid = SessionAdGenerator.getOrRefreshAdSession().uuid;
  const obj3 = {
    scrolling_type: scrollingType,
    client_ad_session_id: uuid,
    billing_session_id: null,
    scrolling_direction: null,
    scroll_window_start_index: null,
    scroll_window_end_index: null,
    scroll_window_size: null,
    content_name: null,
    content_id: null,
    carousel_size: null,
  };
  const obj2 = AnalyticsUtilsDefault;
  if (!obj4.isBillableQuestContent(questContent)) {
    const activeSessionUnsafe = SessionHeartbeatScheduler.getActiveSessionUnsafe();
    let uuid1;
    if (activeSessionUnsafe != null) {
      uuid1 = activeSessionUnsafe.uuid;
    }
    if (uuid1 == null) {
      uuid1 = null;
    }
    uuid = uuid1;
    const tmpResult = SessionHeartbeatScheduler;
  }
  obj3.billing_session_id = uuid;
  obj3.scrolling_direction = scrollingDirection;
  obj3.scroll_window_start_index = scrollWindowStartIndex;
  obj3.scroll_window_end_index = scrollWindowEndIndex;
  obj3.scroll_window_size = scrollWindowSize;
  obj4 = QuestDataUtils;
  obj3.content_name = AnalyticsTypes.getQuestContentName(questContent);
  obj3.content_id = questContent;
  obj3.carousel_size = carouselSize;
  obj2.track(AnalyticEvents.QUEST_HOME_CAROUSEL_SCROLL, obj3);
  const tmpResult2 = AnalyticsTypes;
}
export function trackQuestHomeSearchEntered(searchSessionId) {
  const obj = SessionAdGenerator;
  const obj3 = {
    client_ad_session_id: obj.getOrRefreshAdSession().uuid,
    billing_session_id: null,
    search_session_id: null,
  };
  const obj2 = AnalyticsUtilsDefault;
  const activeSessionUnsafe = SessionHeartbeatScheduler.getActiveSessionUnsafe();
  let uuid;
  if (activeSessionUnsafe != null) {
    uuid = activeSessionUnsafe.uuid;
  }
  if (uuid == null) {
    uuid = null;
  }
  obj3.billing_session_id = uuid;
  obj3.search_session_id = searchSessionId.searchSessionId;
  obj2.track(AnalyticEvents.QUEST_HOME_SEARCH_ENTERED, obj3);
}
export function trackQuestHomeSearchClosed(arg0) {
  ({ searchSessionId, searchSessionDurationMs } = arg0);
  const obj = SessionAdGenerator;
  const obj3 = {
    client_ad_session_id: obj.getOrRefreshAdSession().uuid,
    billing_session_id: null,
    search_session_id: null,
    search_session_duration_ms: null,
  };
  const obj2 = AnalyticsUtilsDefault;
  const activeSessionUnsafe = SessionHeartbeatScheduler.getActiveSessionUnsafe();
  let uuid;
  if (activeSessionUnsafe != null) {
    uuid = activeSessionUnsafe.uuid;
  }
  if (uuid == null) {
    uuid = null;
  }
  obj3.billing_session_id = uuid;
  obj3.search_session_id = searchSessionId;
  obj3.search_session_duration_ms = searchSessionDurationMs;
  obj2.track(AnalyticEvents.QUEST_HOME_SEARCH_CLOSED, obj3);
}
export function trackQuestHomeSearchQuerySubmitted(arg0) {
  ({ searchSessionId, searchQuery, searchQueryLength, resultsCount, hasResults } = arg0);
  const obj = SessionAdGenerator;
  const obj3 = {
    client_ad_session_id: obj.getOrRefreshAdSession().uuid,
    billing_session_id: null,
    search_session_id: null,
    search_query: null,
    search_query_length: null,
    results_count: null,
    has_results: null,
  };
  const obj2 = AnalyticsUtilsDefault;
  const activeSessionUnsafe = SessionHeartbeatScheduler.getActiveSessionUnsafe();
  let uuid;
  if (activeSessionUnsafe != null) {
    uuid = activeSessionUnsafe.uuid;
  }
  if (uuid == null) {
    uuid = null;
  }
  obj3.billing_session_id = uuid;
  obj3.search_session_id = searchSessionId;
  obj3.search_query = searchQuery;
  obj3.search_query_length = searchQueryLength;
  obj3.results_count = resultsCount;
  obj3.has_results = hasResults;
  obj2.track(AnalyticEvents.QUEST_HOME_SEARCH_QUERY_SUBMITTED, obj3);
}
export function trackQuestContentQuestBarOrDockModeChange(arg0) {
  ({ sourceQuestContent, questId } = arg0);
  ({ questContent, mode, prevMode } = arg0);
  const contentProperties = AnalyticsTypes.getContentProperties(questContent);
  const obj2 = { questId, event: AnalyticEvents.QUEST_BAR_MODE_CHANGED, properties: null, sourceQuestContent: null };
  const obj3 = {
    content_id: contentProperties.content_id,
    content_name: contentProperties.content_name,
    mode,
    previous_mode: prevMode,
    metadata_sealed: null,
    traffic_metadata_sealed: null,
  };
  let adMetadataSealed = QuestDataUtils.getAdMetadataSealed(sourceQuestContent, questId);
  if (adMetadataSealed == null) {
    adMetadataSealed = null;
  }
  obj3.metadata_sealed = adMetadataSealed;
  let adTrafficMetadataSealed = QuestDataUtils.getAdTrafficMetadataSealed(sourceQuestContent, questId);
  if (adTrafficMetadataSealed == null) {
    adTrafficMetadataSealed = null;
  }
  obj3.traffic_metadata_sealed = adTrafficMetadataSealed;
  obj2.properties = obj3;
  obj2.sourceQuestContent = sourceQuestContent;
  trackQuestEvent(obj2);
  const tmpResult = QuestDataUtils;
}
export function trackAdContentQuestBarOrDockModeChange(arg0) {
  ({ adContentId, adCreativeType, questContent, sourceQuestContent, mode, prevMode } = arg0);
  const contentProperties = AnalyticsTypes.getContentProperties(questContent);
  trackAdContentEvent({
    adContentId,
    adCreativeType,
    event: AnalyticEvents.QUEST_BAR_MODE_CHANGED,
    properties: {
      content_id: contentProperties.content_id,
      content_name: contentProperties.content_name,
      mode,
      previous_mode: prevMode,
    },
    sourceQuestContent,
  });
}
export function trackQuestContentRenderingFailure(arg0) {
  ({ questId, questContent, sourceQuestContent, reason, impressionId } = arg0);
  const contentProperties = AnalyticsTypes.getContentProperties(questContent);
  trackQuestEvent({
    questId,
    event: AnalyticEvents.QUEST_CONTENT_RENDERING_FAILURE,
    properties: {
      content_id: contentProperties.content_id,
      content_name: contentProperties.content_name,
      reason,
      impression_id: impressionId,
    },
    sourceQuestContent,
  });
}
export function trackAdContentRenderingFailure(arg0) {
  ({ adContentId, adCreativeType, questContent, sourceQuestContent, reason, impressionId } = arg0);
  const contentProperties = AnalyticsTypes.getContentProperties(questContent);
  trackAdContentEvent({
    adContentId,
    adCreativeType,
    event: AnalyticEvents.QUEST_CONTENT_RENDERING_FAILURE,
    properties: {
      content_id: contentProperties.content_id,
      content_name: contentProperties.content_name,
      reason,
      impression_id: impressionId,
    },
    sourceQuestContent,
  });
}
export function trackQuestEmbedFallbackViewed(questId, EXCLUDED_QUEST) {
  AppAnalyticsUtilsDefault.trackWithMetadata(AnalyticEvents.QUEST_EMBED_FALLBACK_VIEWED, {
    quest_id: questId,
    reason: EXCLUDED_QUEST,
  });
}
