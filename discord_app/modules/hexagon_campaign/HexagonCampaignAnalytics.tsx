// discord_app/modules/hexagon_campaign/HexagonCampaignAnalytics.tsx
import AnalyticsUtilsDefault from "../../utils/AnalyticsUtils.tsx";
import AdCreativeType from "../../../discord_common/js/shared/shared-constants/AdCreativeType.tsx";
import AnalyticsActions from "../quests/lib/analytics/AnalyticsActions.tsx";
import AnalyticsTypes from "../quests/lib/analytics/AnalyticsTypes.tsx";
import getDeviceMetadataDefault from "../device/getDeviceMetadata.native.tsx";
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../_runtime/metro/00019__.js";

require = fn;
let closure_8 = async function _trackHexagonCampaignContentClicked(arg0) {
  let content = arg0;
  c6 = 0;
  c7 = 0;
  let iter = (async (arg0) => {
    if (c7 === 2) {
      c7 = 3;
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
            closure_3 = tmp5;
            closure_4 = tmp2;
            closure_132_0 = undefined;
            closure_132_1 = undefined;
            closure_132_2 = undefined;
            content = content.content;
            closure_132_0 = content;
            ({ questContentCTA: closure_132_1, sourceQuestContent } = content);
            if (sourceQuestContent === undefined) {
              sourceQuestContent = content;
            }
            closure_132_2 = sourceQuestContent;
            c6 = 1;
            c7 = 1;
            return { value: "format", done: null };
          }
        } else if (1 === tmp5) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            const tmp22 = closure_131_0(closure_131_2[4]);
            closure_5 = tmp22;
            trackAdContentEvent = tmp22.trackAdContentEvent;
            obj5 = {
              adContentId: closure_131_5,
              adCreativeType: closure_131_0(closure_131_2[5]).AdCreativeType.QUEST_HOME_HERO,
              event: closure_131_7.QUEST_CONTENT_CLICKED,
            };
            const obj6 = { questContent: closure_132_0, questContentCTA: closure_132_1 };
            c6 = 2;
            c7 = 1;
            const obj8 = { value: closure_131_0(closure_131_2[4]).getCommonClickEventProperties(obj6), done: false };
            return obj8;
          }
        } else if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c7 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          obj5.properties = value;
          obj5.sourceQuestContent = closure_132_2;
          trackAdContentEvent(obj5);
          c7 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp13) {
        c7 = tmp;
        throw tmp13;
      }
    }
  })();
  iter.next();
  return iter;
};
const HexagonCampaignConstants = fn(5267);
({ HEXAGON_CAMPAIGN_AD_CONTENT_ID: hasOwnProperty, HEXAGON_CAMPAIGN_PERK_ANALYTICS_ACTION: closure_6 } =
  HexagonCampaignConstants);
const AnalyticEvents = fn(1071).AnalyticEvents;
const size = fn(2);
const result = size.fileFinishedImporting("modules/hexagon_campaign/HexagonCampaignAnalytics.tsx");

export const HexagonCampaignContentSurface = {
  FONT_PICKER: "FONT_PICKER",
  PROFILE_ROW_PROMO: "PROFILE_ROW_PROMO",
  NON_NITRO_CARD: "NON_NITRO_CARD",
  THEME_PICKER: "THEME_PICKER",
  APP_ICON_PICKER: "APP_ICON_PICKER",
  USER_PROFILE: "USER_PROFILE",
  GUILD_PROFILE: "GUILD_PROFILE",
  EXPIRING_SOON_SHEET: "EXPIRING_SOON_SHEET",
  EXPIRED_SHEET: "EXPIRED_SHEET",
  EXPIRING_SOON_POPOVER: "EXPIRING_SOON_POPOVER",
};
export function trackHexagonCampaignContentViewed(contentSurface) {
  ({ content, sourceQuestContent } = contentSurface);
  if (sourceQuestContent === undefined) {
    sourceQuestContent = content;
  }
  const obj2 = {
    adContentId,
    adCreativeType: AdCreativeType.AdCreativeType.QUEST_HOME_HERO,
    event: AnalyticEvents.QUEST_CONTENT_VIEWED,
    properties: null,
    sourceQuestContent: null,
  };
  const obj3 = {};
  const obj = AnalyticsActions;
  const merged = Object.assign(AnalyticsTypes.getContentProperties(content));
  const merged1 = Object.assign(getDeviceMetadataDefault());
  obj3.content_surface = contentSurface.contentSurface;
  obj2.properties = obj3;
  obj2.sourceQuestContent = sourceQuestContent;
  obj.trackAdContentEvent(obj2);
}
export function useTrackHexagonCampaignContentViewed(
  DISPLAY_NAME_STYLES_SETTINGS,
  APP_ICON_PICKER,
  isThumbstickScrollDevice,
) {
  const content = DISPLAY_NAME_STYLES_SETTINGS;
  const contentSurface = APP_ICON_PICKER;
  closure_2 = isThumbstickScrollDevice;
  items = [DISPLAY_NAME_STYLES_SETTINGS, APP_ICON_PICKER, isThumbstickScrollDevice];
  const effect = noop.useEffect(() => {
    if (closure_2) {
      const obj = { content, contentSurface };
      ({ content, sourceQuestContent } = obj);
      if (sourceQuestContent === undefined) {
        sourceQuestContent = content;
      }
      const obj3 = {
        adContentId,
        adCreativeType: AdCreativeType.AdCreativeType.QUEST_HOME_HERO,
        event: AnalyticEvents.QUEST_CONTENT_VIEWED,
        properties: null,
        sourceQuestContent: null,
      };
      const obj4 = {};
      const obj2 = AnalyticsActions;
      const merged = Object.assign(AnalyticsTypes.getContentProperties(content));
      const merged1 = Object.assign(getDeviceMetadataDefault());
      obj4.content_surface = obj.contentSurface;
      obj3.properties = obj4;
      obj3.sourceQuestContent = sourceQuestContent;
      obj2.trackAdContentEvent(obj3);
    }
  }, items);
}
export function trackHexagonCampaignContentClicked() {
  const self = this;
  const apply = closure_8.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function trackHexagonCampaignPerkAction(contentSurface) {
  ({ perks, content, sourceQuestContent } = contentSurface);
  if (sourceQuestContent === undefined) {
    sourceQuestContent = content;
  }
  const obj2 = {};
  const obj = AnalyticsUtilsDefault;
  const merged = Object.assign(
    AnalyticsActions.getAdSessionProperties(sourceQuestContent, AdCreativeType.AdCreativeType.QUEST_HOME_HERO),
  );
  obj2.actions = perks.map((item) => closure_1_6[item]);
  obj2.content_id = content;
  obj2.content_name = AnalyticsTypes.getQuestContentName(content);
  obj2.content_surface = contentSurface.contentSurface;
  obj2.ad_content_id = ad_content_id;
  obj.track(AnalyticEvents.QUEST_PROMOTIONAL_EVENT_USER_ACTION, obj2);
}
