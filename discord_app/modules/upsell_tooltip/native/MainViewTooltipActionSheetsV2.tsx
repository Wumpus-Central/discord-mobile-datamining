// discord_app/modules/upsell_tooltip/native/MainViewTooltipActionSheetsV2.tsx
import AnalyticsUtilsDefault from "../../../utils/AnalyticsUtils.tsx";
import asyncRequireImpl from "../../../../_runtime/02126_asyncRequireImpl.js";
import dismissible_content from "../../../../discord_common/js/packages/protos/discord_protos/discord_users/v1/dismissible_content.tsx";
import DismissibleContentFatigueConfig from "../../dismissible_content/DismissibleContentFatigueConfig.tsx";
import DismissibleContentTypes from "../../dismissible_content/DismissibleContentTypes.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import "module_19";
import ActionSheetStore from "../../action_sheet/native/ActionSheetStore.tsx";
import UserSettingsProtoStore from "../../user_settings/UserSettingsProtoStore.tsx";

require = fn;
class GiftingPromotionCoachmarkImporter {
  constructor() {
    return closure_0(closure_2[9])(closure_2[10], closure_2.paths);
  }
}
class PremiumMarketingMomentActionSheetImporter {
  constructor() {
    return closure_0(closure_2[9])(closure_2[13], closure_2.paths);
  }
}
class CustomTypingIndicatorAnnounceActionSheetImporter {
  constructor() {
    return closure_0(closure_2[9])(closure_2[23], closure_2.paths);
  }
}
function trackActionSheetImpression(actionSheetConfig) {
  const tmp = null != ActionSheetStore.getContent();
  const obj2 = {
    dc_id: dismissible_content.DismissibleContent[actionSheetConfig.id],
    dc_type: null,
    bypass_fatigue: null,
    is_another_action_sheet_open: null,
  };
  const id = actionSheetConfig.id;
  const obj = AnalyticsUtilsDefault;
  let str = "snowflake_bound";
  if (!obj3.isSnowflakeBoundDismissibleContent(id)) {
    let str2 = "versioned";
    if (!tmp3Result.isVersionedDismissibleContent(id)) {
      let str3 = "single_use";
      if (tmp3Result2.isTimeRecurringDismissibleContent(id)) {
        str3 = "time_recurring";
      }
      str2 = str3;
      tmp3Result2 = DismissibleContentTypes;
    }
    str = str2;
    tmp3Result = DismissibleContentTypes;
  }
  obj2.dc_type = str;
  const CONTENT_TYPES_WITH_BYPASS_FATIGUE = DismissibleContentFatigueConfig.CONTENT_TYPES_WITH_BYPASS_FATIGUE;
  obj2.bypass_fatigue = CONTENT_TYPES_WITH_BYPASS_FATIGUE.has(actionSheetConfig.id);
  obj2.is_another_action_sheet_open = tmp;
  obj.track(AnalyticEvents.MAIN_VIEW_ACTION_SHEET_SELECTED, obj2);
  obj3 = DismissibleContentTypes;
}
function TrackedDismissibleActionSheet(actionSheetConfig) {
  actionSheetConfig = actionSheetConfig.actionSheetConfig;
  const hasTrackedRef = actionSheetConfig.hasTrackedRef;
  const merged = Object.assign(actionSheetConfig, Object.assign({ actionSheetConfig: 0, hasTrackedRef: 0 }));
  items = [actionSheetConfig, hasTrackedRef];
  closure_6(() => {
    if (!hasTrackedRef.current) {
      tmp.current = true;
      trackActionSheetImpression(actionSheetConfig);
    }
  }, items);
  const merged1 = Object.assign(merged);
  return jsx(actionSheetConfig(11558).DismissibleActionSheet, {});
}
let noop = fn(19);
({ useEffect: closure_6, useMemo: metroImportDefault, useRef: closure_8 } = noop);
const AnalyticEvents = fn(1071).AnalyticEvents;
const constants = fn(5159).DismissibleContentGroupName;
const jsx = fn(21).jsx;
const MainViewTooltipActionSheets = "MainViewTooltipActionSheets";
let items = [
  {
    id: fn(5146).DismissibleContent.HEXAGON_CAMPAIGN_PERKS_EXPIRED_PROMO_SHEET,
    importer: function HexagonCampaignExpiredPromoSheetImporter() {
      return asyncRequireImpl(20121, dependencyMap.paths);
    },
  },
  ,
  ,
];
let obj = {
  id: fn(5146).DismissibleContent.HEXAGON_CAMPAIGN_PERKS_EXPIRED_PROMO_SHEET,
  importer: function HexagonCampaignExpiredPromoSheetImporter() {
    return asyncRequireImpl(20121, dependencyMap.paths);
  },
};
items[1] = {
  id: fn(5146).DismissibleContent.GOOGLE_PLAY_PRICE_CHANGE_ACTION_SHEET,
  importer: function GooglePlayPriceChangeActionSheetImporter() {
    return asyncRequireImpl(20078, dependencyMap.paths);
  },
};
let obj2 = {
  id: fn(5146).DismissibleContent.GOOGLE_PLAY_PRICE_CHANGE_ACTION_SHEET,
  importer: function GooglePlayPriceChangeActionSheetImporter() {
    return asyncRequireImpl(20078, dependencyMap.paths);
  },
};
items[2] = {
  id: fn(5146).DismissibleContent.DISCOUNT_OFFER_ACTION_SHEET,
  importer: function PremiumDiscountOfferActionSheetImporter() {
    return asyncRequireImpl(20080, dependencyMap.paths);
  },
};
let obj3 = {
  id: fn(5146).DismissibleContent.DISCOUNT_OFFER_ACTION_SHEET,
  importer: function PremiumDiscountOfferActionSheetImporter() {
    return asyncRequireImpl(20080, dependencyMap.paths);
  },
};
items[3] = {
  id: fn(5146).DismissibleContent.MOBILE_PREMIUM_TRIAL_OFFER_ACTION_SHEET,
  importer: function PremiumTrialOfferActionSheetImporter() {
    return asyncRequireImpl(17988, dependencyMap.paths);
  },
};
let items1 = [...items];
let obj4 = {
  id: fn(5146).DismissibleContent.MOBILE_PREMIUM_TRIAL_OFFER_ACTION_SHEET,
  importer: function PremiumTrialOfferActionSheetImporter() {
    return asyncRequireImpl(17988, dependencyMap.paths);
  },
};
items1[tmp3] = {
  id: fn(5146).DismissibleContent.HEXAGON_CAMPAIGN_PERKS_EXPIRING_PROMO_SHEET,
  importer: function HexagonCampaignExpiringPromoSheetImporter() {
    return asyncRequireImpl(20129, dependencyMap.paths);
  },
};
const sum = tmp3 + 1;
let obj5 = {
  id: fn(5146).DismissibleContent.HEXAGON_CAMPAIGN_PERKS_EXPIRING_PROMO_SHEET,
  importer: function HexagonCampaignExpiringPromoSheetImporter() {
    return asyncRequireImpl(20129, dependencyMap.paths);
  },
};
items1[sum] = {
  id: fn(5146).DismissibleContent.PREMIUM_MARKETING_MOMENT_ANNOUNCEMENT_UPSELL,
  importer: PremiumMarketingMomentActionSheetImporter,
};
const sum1 = sum + 1;
let obj6 = {
  id: fn(5146).DismissibleContent.PREMIUM_MARKETING_MOMENT_ANNOUNCEMENT_UPSELL,
  importer: PremiumMarketingMomentActionSheetImporter,
};
items1[sum1] = {
  id: fn(5146).DismissibleContent.PREMIUM_MARKETING_MOMENT_REMINDER_UPSELL,
  importer: PremiumMarketingMomentActionSheetImporter,
};
const sum2 = sum1 + 1;
let obj7 = {
  id: fn(5146).DismissibleContent.PREMIUM_MARKETING_MOMENT_REMINDER_UPSELL,
  importer: PremiumMarketingMomentActionSheetImporter,
};
items1[sum2] = {
  id: fn(5146).DismissibleContent.LAUNCH_ACCOUNT_LINKING_CAMPAIGN_ACTION_SHEET,
  importer: function LaunchAccountLinkingCampaignActionSheetImporter() {
    return asyncRequireImpl(20107, dependencyMap.paths);
  },
};
const sum3 = sum2 + 1;
let obj8 = {
  id: fn(5146).DismissibleContent.LAUNCH_ACCOUNT_LINKING_CAMPAIGN_ACTION_SHEET,
  importer: function LaunchAccountLinkingCampaignActionSheetImporter() {
    return asyncRequireImpl(20107, dependencyMap.paths);
  },
};
items1[sum3] = {
  id: fn(5146).DismissibleContent.MOBILE_REFERRAL_PROGRAM_BOTTOM_SHEET_ENTRYPOINT,
  importer: function ReferralProgramEntryPointActionSheetImporter() {
    return asyncRequireImpl(20114, dependencyMap.paths);
  },
};
const sum4 = sum3 + 1;
let obj9 = {
  id: fn(5146).DismissibleContent.MOBILE_REFERRAL_PROGRAM_BOTTOM_SHEET_ENTRYPOINT,
  importer: function ReferralProgramEntryPointActionSheetImporter() {
    return asyncRequireImpl(20114, dependencyMap.paths);
  },
};
items1[sum4] = {
  id: fn(5146).DismissibleContent.GIFTING_PROMOTION_MOBILE_FIRST_TIME_HALFSHEET,
  importer: GiftingPromotionCoachmarkImporter,
};
const sum5 = sum4 + 1;
let obj10 = {
  id: fn(5146).DismissibleContent.GIFTING_PROMOTION_MOBILE_FIRST_TIME_HALFSHEET,
  importer: GiftingPromotionCoachmarkImporter,
};
items1[sum5] = {
  id: fn(5146).DismissibleContent.GIFTING_PROMOTION_REMINDER,
  importer: GiftingPromotionCoachmarkImporter,
};
const sum6 = sum5 + 1;
const obj11 = {
  id: fn(5146).DismissibleContent.GIFTING_PROMOTION_REMINDER,
  importer: GiftingPromotionCoachmarkImporter,
};
items1[sum6] = {
  id: fn(5146).DismissibleContent.NEW_GIFTING_BADGES_COACHMARK,
  importer: function GiftingBadgesCoachmarkImporter() {
    return asyncRequireImpl(20088, dependencyMap.paths);
  },
};
const sum7 = sum6 + 1;
const obj12 = {
  id: fn(5146).DismissibleContent.NEW_GIFTING_BADGES_COACHMARK,
  importer: function GiftingBadgesCoachmarkImporter() {
    return asyncRequireImpl(20088, dependencyMap.paths);
  },
};
items1[sum7] = {
  id: fn(5146).DismissibleContent.CUSTOM_APP_ICONS_COACHMARK,
  importer: function AppIconsCoachMarkImporter() {
    return asyncRequireImpl(20074, dependencyMap.paths);
  },
};
const sum8 = sum7 + 1;
const obj13 = {
  id: fn(5146).DismissibleContent.CUSTOM_APP_ICONS_COACHMARK,
  importer: function AppIconsCoachMarkImporter() {
    return asyncRequireImpl(20074, dependencyMap.paths);
  },
};
items1[sum8] = {
  id: fn(5146).DismissibleContent.ROBLOX_CONNECTION_COACHMARK,
  importer: function RobloxConnectionCoachmarkImporter() {
    return asyncRequireImpl(20077, dependencyMap.paths);
  },
};
const sum9 = sum8 + 1;
const obj14 = {
  id: fn(5146).DismissibleContent.ROBLOX_CONNECTION_COACHMARK,
  importer: function RobloxConnectionCoachmarkImporter() {
    return asyncRequireImpl(20077, dependencyMap.paths);
  },
};
items1[sum9] = {
  id: fn(5146).DismissibleContent.DISPLAY_NAME_STYLES_FLYWHEEL_MOBILE_COACHMARK,
  importer: function DisplayNameStylesFlywheelMobileActionSheetImporter() {
    return asyncRequireImpl(20082, dependencyMap.paths);
  },
};
const sum10 = sum9 + 1;
const obj15 = {
  id: fn(5146).DismissibleContent.DISPLAY_NAME_STYLES_FLYWHEEL_MOBILE_COACHMARK,
  importer: function DisplayNameStylesFlywheelMobileActionSheetImporter() {
    return asyncRequireImpl(20082, dependencyMap.paths);
  },
};
items1[sum10] = {
  id: fn(5146).DismissibleContent.COLLECTIBLES_PROFILE_FRAMES_ANNOUNCEMENT,
  importer: function CollectiblesMobileAnnouncementActionSheetImporter() {
    return asyncRequireImpl(20090, dependencyMap.paths);
  },
};
const sum11 = sum10 + 1;
const obj16 = {
  id: fn(5146).DismissibleContent.COLLECTIBLES_PROFILE_FRAMES_ANNOUNCEMENT,
  importer: function CollectiblesMobileAnnouncementActionSheetImporter() {
    return asyncRequireImpl(20090, dependencyMap.paths);
  },
};
items1[sum11] = {
  id: fn(5146).DismissibleContent.NITRO_FILE_UPLOAD_1GB_ANNOUNCEMENT,
  importer: function NitroFileUploadAnnouncementPromoSheetImporter() {
    return asyncRequireImpl(20097, dependencyMap.paths);
  },
};
const sum12 = sum11 + 1;
const obj17 = {
  id: fn(5146).DismissibleContent.NITRO_FILE_UPLOAD_1GB_ANNOUNCEMENT,
  importer: function NitroFileUploadAnnouncementPromoSheetImporter() {
    return asyncRequireImpl(20097, dependencyMap.paths);
  },
};
items1[sum12] = {
  id: fn(5146).DismissibleContent.NITRO_FILE_UPLOAD_1GB_UPSELL,
  importer: function NitroFileUploadUpsellPromoSheetImporter() {
    return asyncRequireImpl(20102, dependencyMap.paths);
  },
};
const sum13 = sum12 + 1;
const obj18 = {
  id: fn(5146).DismissibleContent.NITRO_FILE_UPLOAD_1GB_UPSELL,
  importer: function NitroFileUploadUpsellPromoSheetImporter() {
    return asyncRequireImpl(20102, dependencyMap.paths);
  },
};
items1[sum13] = {
  id: fn(5146).DismissibleContent.ECLAIR_ANNOUNCEMENT,
  importer: function EclairAnnouncementPromoSheetImporter() {
    return asyncRequireImpl(20103, dependencyMap.paths);
  },
};
const sum14 = sum13 + 1;
const obj19 = {
  id: fn(5146).DismissibleContent.ECLAIR_ANNOUNCEMENT,
  importer: function EclairAnnouncementPromoSheetImporter() {
    return asyncRequireImpl(20103, dependencyMap.paths);
  },
};
items1[sum14] = {
  id: fn(5146).DismissibleContent.ECLAIR_UPSELL,
  importer: function EclairUpsellPromoSheetImporter() {
    return asyncRequireImpl(20106, dependencyMap.paths);
  },
};
const sum15 = sum14 + 1;
const obj20 = {
  id: fn(5146).DismissibleContent.ECLAIR_UPSELL,
  importer: function EclairUpsellPromoSheetImporter() {
    return asyncRequireImpl(20106, dependencyMap.paths);
  },
};
items1[sum15] = {
  id: fn(5146).DismissibleContent.CUSTOM_TYPING_INDICATOR_MOBILE_COACHMARK,
  importer: CustomTypingIndicatorAnnounceActionSheetImporter,
};
const sum16 = sum15 + 1;
const obj21 = {
  id: fn(5146).DismissibleContent.CUSTOM_TYPING_INDICATOR_MOBILE_COACHMARK,
  importer: CustomTypingIndicatorAnnounceActionSheetImporter,
};
items1[sum16] = {
  id: fn(5146).DismissibleContent.CUSTOM_TYPING_INDICATOR_MOBILE_NEW_PRESETS_ACTION_SHEET,
  importer: CustomTypingIndicatorAnnounceActionSheetImporter,
};
const obj22 = {
  id: fn(5146).DismissibleContent.CUSTOM_TYPING_INDICATOR_MOBILE_NEW_PRESETS_ACTION_SHEET,
  importer: CustomTypingIndicatorAnnounceActionSheetImporter,
};
items1[sum16 + 1] = {
  id: fn(5146).DismissibleContent.BLOONS_TD_BATTLES_ACCOUNT_LINK_UPSELL,
  importer: function BloonsTDBattlesAccountLinkUpsellImporter() {
    return asyncRequireImpl(20115, dependencyMap.paths);
  },
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/upsell_tooltip/native/MainViewTooltipActionSheetsV2.tsx");

export default function MainViewTooltipActionSheetsV2() {
  mainViewTooltipActionSheetMap = mainViewTooltipActionSheetMap(
    actionSheetConfig[36],
  ).useMainViewTooltipActionSheetMap();
  let obj = mainViewTooltipActionSheetMap(actionSheetConfig[36]);
  const isModalOpen = mainViewTooltipActionSheetMap(actionSheetConfig[37]).useIsModalOpen();
  [actionSheetConfig, closure_3] = noop.useState(null);
  _slicedToArray = ref2(false);
  noop = ref2(false);
  items = [actionSheetConfig];
  stateFromStores(() => {
    closure_5.current = false;
  }, items);
  let obj2 = mainViewTooltipActionSheetMap(actionSheetConfig[37]);
  items1 = [obj6];
  stateFromStores = mainViewTooltipActionSheetMap(actionSheetConfig[38]).useStateFromStores(
    items1,
    () => obj6.getKey() === MainViewTooltipActionSheets,
  );
  let obj3 = mainViewTooltipActionSheetMap(actionSheetConfig[38]);
  const items2 = [hideSheetOnUnmount];
  const stateFromStores1 = mainViewTooltipActionSheetMap(actionSheetConfig[38]).useStateFromStores(items2, () => {
    const userContent = hideSheetOnUnmount.settings.userContent;
    let dismissedContents;
    if (userContent != null) {
      dismissedContents = userContent.dismissedContents;
    }
    return dismissedContents;
  });
  let obj4 = mainViewTooltipActionSheetMap(actionSheetConfig[38]);
  const items3 = [hideSheetOnUnmount];
  const items4 = [
    mainViewTooltipActionSheetMap,
    stateFromStores1,
    mainViewTooltipActionSheetMap(actionSheetConfig[38]).useStateFromStores(items3, () => {
      const userContent = hideSheetOnUnmount.settings.userContent;
      let prop;
      if (userContent != null) {
        prop = userContent.recurringDismissibleContentStates;
      }
      return prop;
    }),
  ];
  const tmp10 = closure_7(() => {
    let found = items1.find((id) => {
      let tmp = mainViewTooltipActionSheetMap;
      let UNSAFE_isSnowflakeBoundDismissibleContentDismissed = first;
      if (
        id.id ===
        mainViewTooltipActionSheetMap(first[29]).DismissibleContent.PREMIUM_MARKETING_MOMENT_ANNOUNCEMENT_UPSELL
      ) {
        let newSnowflakeId;
        if (dependencyMap[id.id] != null) {
          newSnowflakeId = tmp3.newSnowflakeId;
        }
        if (null != newSnowflakeId) {
          if ("" !== tmp3.newSnowflakeId) {
            const actionSheetProperties = tmp3.actionSheetProperties;
            let bottomSheetData;
            if (actionSheetProperties != null) {
              bottomSheetData = actionSheetProperties.bottomSheetData;
            }
            if (null != bottomSheetData) {
              const actionSheetProperties2 = tmp3.actionSheetProperties;
              let copy;
              if (actionSheetProperties2 != null) {
                copy = actionSheetProperties2.copy;
              }
            }
          }
        }
        return false;
      }
      let result = dependencyMap[id.id];
      let isEligible;
      if (result != null) {
        isEligible = result.isEligible;
      }
      if (isEligible) {
        id = id.id;
        if (null == result) {
          isEligible = !tmp10;
        } else {
          if (tmpResult.isSnowflakeBoundDismissibleContent(id)) {
            let isDismissed3 = null == result.newSnowflakeId;
            if (!isDismissed3) {
              tmp = tmp(UNSAFE_isSnowflakeBoundDismissibleContentDismissed[34]);
              UNSAFE_isSnowflakeBoundDismissibleContentDismissed =
                tmp.UNSAFE_isSnowflakeBoundDismissibleContentDismissed;
              result = UNSAFE_isSnowflakeBoundDismissibleContentDismissed(id, result.newSnowflakeId);
              isDismissed3 = result.isDismissed;
            }
            let isDismissed = isDismissed3;
          } else {
            if (tmpResult6.isVersionedDismissibleContent(id)) {
              isDismissed = tmp(
                UNSAFE_isSnowflakeBoundDismissibleContentDismissed[35],
              ).isVersionedDismissibleContentDismissed(id, result.latestVersion).isDismissed;
              const tmpResult7 = tmp(UNSAFE_isSnowflakeBoundDismissibleContentDismissed[35]);
            } else {
              if (tmpResult8.isTimeRecurringDismissibleContent(id)) {
                let isDismissed2 = null == result.cooldownConfig;
                if (!isDismissed2) {
                  isDismissed2 = tmp(
                    UNSAFE_isSnowflakeBoundDismissibleContentDismissed[35],
                  ).isTimeRecurringDismissibleContentDismissed(id, result.cooldownConfig).isDismissed;
                  const tmpResult9 = tmp(UNSAFE_isSnowflakeBoundDismissibleContentDismissed[35]);
                }
                isDismissed = isDismissed2;
              } else {
                isDismissed = tmp(
                  UNSAFE_isSnowflakeBoundDismissibleContentDismissed[34],
                ).UNSAFE_isDismissibleContentDismissed(id);
                const tmpResult10 = tmp(UNSAFE_isSnowflakeBoundDismissibleContentDismissed[34]);
              }
              tmpResult8 = tmp(UNSAFE_isSnowflakeBoundDismissibleContentDismissed[30]);
            }
            tmpResult6 = tmp(UNSAFE_isSnowflakeBoundDismissibleContentDismissed[30]);
          }
          tmpResult = tmp(UNSAFE_isSnowflakeBoundDismissibleContentDismissed[30]);
        }
      }
      return isEligible;
    });
    if (found == null) {
      found = null;
    }
    return found;
  }, items4);
  closure_7 = tmp10;
  ref2 = ref2(null);
  const items5 = [tmp10, stateFromStores, isModalOpen];
  stateFromStores(() => {
    c0 = false;
    if (null != ref2.current) {
      let _clearTimeout = clearTimeout;
      clearTimeout(ref2.current);
      ref2.current = null;
    }
    if (stateFromStores) {
      ref.current = true;
    } else if (!isModalOpen) {
      let num = 0;
      if (ref.current) {
        num = 350;
      }
      if (null == closure_7) {
        ref.current = false;
      }
      const _setTimeout = setTimeout;
      ref2.current = setTimeout(
        closure_3(function* () {
          if (v3 === 2) {
            v3 = 3;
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
              v3 = 2;
              if (0 === c2) {
                if (arg0 === 1) {
                  v3 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  v3 = 3;
                  const obj3 = { value, done: true };
                  return obj3;
                } else {
                  closure_1 = tmp5;
                  closure_0 = tmp2;
                  closure_128_0 = undefined;
                  ref.current = null;
                  if (null != closure_1_7) {
                    c2 = 1;
                    v3 = 1;
                    const obj4 = { value: closure_1_7.importer(), done: false };
                    return obj4;
                  } else {
                    v3(null);
                    v3 = 3;
                  }
                }
              } else if (arg0 === 1) {
                v3 = 3;
                throw value;
              } else if (arg0 !== 2) {
                closure_128_0 = value;
                let isModalOpenResult = closure_129_0;
                if (!closure_129_0) {
                  isModalOpenResult = tmp2(first[37]).isModalOpen();
                  const obj = tmp2(first[37]);
                }
                if (!isModalOpenResult) {
                  const obj5 = {};
                  const merged = Object.assign(closure_1_7);
                  obj5.importer = function importer() {
                    return Promise.resolve(closure_1_0);
                  };
                  v3(obj5);
                }
              }
              v3 = 3;
              obj6 = { value, done: true };
              return obj6;
            } catch (tmp24) {
              v3 = tmp;
              throw tmp24;
            }
          }
        }),
        num,
      );
    }
    return () => {
      c0 = true;
      if (null != ref.current) {
        const _clearTimeout = clearTimeout;
        clearTimeout(ref.current);
        ref.current = null;
      }
    };
  }, items5);
  if (null == actionSheetConfig) {
    return null;
  } else {
    obj6 = mainViewTooltipActionSheetMap[actionSheetConfig.id];
    if (obj6 == null) {
      obj6 = {};
    }
    let tmp12 = actionSheetConfig.id === tmp(tmp2[29]).DismissibleContent.PREMIUM_MARKETING_MOMENT_ANNOUNCEMENT_UPSELL;
    if (!tmp12) {
      tmp12 = actionSheetConfig.id === tmp(tmp2[29]).DismissibleContent.PREMIUM_MARKETING_MOMENT_REMINDER_UPSELL;
    }
    hideSheetOnUnmount = tmp12;
    if (tmp12) {
      if (true === obj6.isEligible) {
        if (null != obj6.newSnowflakeId) {
          if ("" !== obj6.newSnowflakeId) {
            let actionSheetProperties = obj6.actionSheetProperties;
            let bottomSheetData;
            if (actionSheetProperties != null) {
              bottomSheetData = actionSheetProperties.bottomSheetData;
            }
            if (null != bottomSheetData) {
              let actionSheetProperties2 = obj6.actionSheetProperties;
              let copy;
              if (actionSheetProperties2 != null) {
                copy = actionSheetProperties2.copy;
              }
            }
          }
        }
      }
      return null;
    }
    let id = actionSheetConfig.id;
    let str2 = "snowflake_bound";
    if (!tmpResult.isSnowflakeBoundDismissibleContent(id)) {
      let str3 = "versioned";
      if (!tmpResult3.isVersionedDismissibleContent(id)) {
        let str4 = "single_use";
        if (tmpResult4.isTimeRecurringDismissibleContent(id)) {
          str4 = "time_recurring";
        }
        str3 = str4;
        tmpResult4 = tmp(tmp2[30]);
      }
      str2 = str3;
      tmpResult3 = tmp(tmp2[30]);
    }
    if ("snowflake_bound" === str2) {
      const obj7 = { contentType: actionSheetConfig.id, newSnowflakeId: null, groupName: null, children: null };
      let str6 = obj6.newSnowflakeId;
      if (str6 == null) {
        str6 = "";
      }
      obj7.newSnowflakeId = str6;
      obj7.groupName = constants.MAIN_VIEW_TOOLTIPS;
      obj7.children = function children(visibleContent) {
        let tmp3 = null;
        if (visibleContent.visibleContent === actionSheetConfig.id) {
          const obj = {
            actionSheetConfig,
            hasTrackedRef,
            actionSheetKey: MainViewTooltipActionSheets,
            hideSheetOnUnmount,
            importer: actionSheetConfig.importer,
            markAsDismissed: tmp,
          };
          const merged = Object.assign(obj6.actionSheetProperties);
          tmp3 = (
            <TrackedDismissibleActionSheet
              actionSheetConfig={actionSheetConfig}
              hasTrackedRef={hasTrackedRef}
              actionSheetKey={MainViewTooltipActionSheets}
              hideSheetOnUnmount={hideSheetOnUnmount}
              importer={actionSheetConfig.importer}
              markAsDismissed={tmp}
            />
          );
        }
        return tmp3;
      };
      return jsx(tmp(tmp2[39]).SelectedSnowflakeBoundDismissibleContent, {
        contentType: actionSheetConfig.id,
        newSnowflakeId: null,
        groupName: null,
        children: null,
      });
    } else if ("versioned" === str2) {
      let num = obj6.latestVersion;
      if (num == null) {
        num = 0;
      }
      const obj8 = {
        latestVersion: num,
        contentType: actionSheetConfig.id,
        groupName: constants.MAIN_VIEW_TOOLTIPS,
        children(visibleContent) {
          let tmp3 = null;
          if (visibleContent.visibleContent === actionSheetConfig.id) {
            const obj = {
              actionSheetConfig,
              hasTrackedRef,
              actionSheetKey: MainViewTooltipActionSheets,
              importer: actionSheetConfig.importer,
              markAsDismissed: tmp,
              versionedDismissibleContentType: actionSheetConfig.id,
            };
            const merged = Object.assign(obj6.actionSheetProperties);
            tmp3 = (
              <TrackedDismissibleActionSheet
                actionSheetConfig={actionSheetConfig}
                hasTrackedRef={hasTrackedRef}
                actionSheetKey={MainViewTooltipActionSheets}
                importer={actionSheetConfig.importer}
                markAsDismissed={tmp}
                versionedDismissibleContentType={actionSheetConfig.id}
              />
            );
          }
          return tmp3;
        },
      };
      return jsx(tmp(tmp2[39]).SelectedVersionedDismissibleContent, {
        latestVersion: num,
        contentType: actionSheetConfig.id,
        groupName: constants.MAIN_VIEW_TOOLTIPS,
        children(visibleContent) {
          let tmp3 = null;
          if (visibleContent.visibleContent === actionSheetConfig.id) {
            const obj = {
              actionSheetConfig,
              hasTrackedRef,
              actionSheetKey: MainViewTooltipActionSheets,
              importer: actionSheetConfig.importer,
              markAsDismissed: tmp,
              versionedDismissibleContentType: actionSheetConfig.id,
            };
            const merged = Object.assign(obj6.actionSheetProperties);
            tmp3 = (
              <TrackedDismissibleActionSheet
                actionSheetConfig={actionSheetConfig}
                hasTrackedRef={hasTrackedRef}
                actionSheetKey={MainViewTooltipActionSheets}
                importer={actionSheetConfig.importer}
                markAsDismissed={tmp}
                versionedDismissibleContentType={actionSheetConfig.id}
              />
            );
          }
          return tmp3;
        },
      });
    } else if ("time_recurring" === str2) {
      const obj9 = {
        contentType: actionSheetConfig.id,
        timeRecurringConfig: obj6.cooldownConfig,
        groupName: constants.MAIN_VIEW_TOOLTIPS,
        bypassAutoDismiss:
          actionSheetConfig.id === tmp(tmp2[29]).DismissibleContent.LAUNCH_ACCOUNT_LINKING_CAMPAIGN_ACTION_SHEET,
        children(visibleContent) {
          let tmp3 = null;
          if (visibleContent.visibleContent === actionSheetConfig.id) {
            const obj = {
              actionSheetConfig,
              hasTrackedRef,
              actionSheetKey: MainViewTooltipActionSheets,
              hideSheetOnUnmount:
                actionSheetConfig.id ===
                dismissible_content.DismissibleContent.LAUNCH_ACCOUNT_LINKING_CAMPAIGN_ACTION_SHEET,
              importer: actionSheetConfig.importer,
              markAsDismissed: tmp,
            };
            const merged = Object.assign(obj6.actionSheetProperties);
            tmp3 = (
              <TrackedDismissibleActionSheet
                actionSheetConfig={actionSheetConfig}
                hasTrackedRef={hasTrackedRef}
                actionSheetKey={MainViewTooltipActionSheets}
                hideSheetOnUnmount={
                  actionSheetConfig.id ===
                  dismissible_content.DismissibleContent.LAUNCH_ACCOUNT_LINKING_CAMPAIGN_ACTION_SHEET
                }
                importer={actionSheetConfig.importer}
                markAsDismissed={tmp}
              />
            );
          }
          return tmp3;
        },
      };
      return jsx(tmp(tmp2[39]).SelectedTimeRecurringDismissibleContent, {
        contentType: actionSheetConfig.id,
        timeRecurringConfig: obj6.cooldownConfig,
        groupName: constants.MAIN_VIEW_TOOLTIPS,
        bypassAutoDismiss:
          actionSheetConfig.id === tmp(tmp2[29]).DismissibleContent.LAUNCH_ACCOUNT_LINKING_CAMPAIGN_ACTION_SHEET,
        children(visibleContent) {
          let tmp3 = null;
          if (visibleContent.visibleContent === actionSheetConfig.id) {
            const obj = {
              actionSheetConfig,
              hasTrackedRef,
              actionSheetKey: MainViewTooltipActionSheets,
              hideSheetOnUnmount:
                actionSheetConfig.id ===
                dismissible_content.DismissibleContent.LAUNCH_ACCOUNT_LINKING_CAMPAIGN_ACTION_SHEET,
              importer: actionSheetConfig.importer,
              markAsDismissed: tmp,
            };
            const merged = Object.assign(obj6.actionSheetProperties);
            tmp3 = (
              <TrackedDismissibleActionSheet
                actionSheetConfig={actionSheetConfig}
                hasTrackedRef={hasTrackedRef}
                actionSheetKey={MainViewTooltipActionSheets}
                hideSheetOnUnmount={
                  actionSheetConfig.id ===
                  dismissible_content.DismissibleContent.LAUNCH_ACCOUNT_LINKING_CAMPAIGN_ACTION_SHEET
                }
                importer={actionSheetConfig.importer}
                markAsDismissed={tmp}
              />
            );
          }
          return tmp3;
        },
      });
    } else if ("single_use" === str2) {
      const obj10 = { contentTypes: null, groupName: null, children: null };
      const items6 = [actionSheetConfig.id];
      obj10.contentTypes = items6;
      obj10.groupName = constants.MAIN_VIEW_TOOLTIPS;
      obj10.children = function children(visibleContent) {
        let tmp3 = null;
        if (visibleContent.visibleContent === actionSheetConfig.id) {
          const obj = {
            actionSheetConfig,
            hasTrackedRef,
            markAsDismissed: tmp,
            importer: actionSheetConfig.importer,
            actionSheetKey: MainViewTooltipActionSheets,
          };
          const merged = Object.assign(obj6.actionSheetProperties);
          tmp3 = (
            <TrackedDismissibleActionSheet
              actionSheetConfig={actionSheetConfig}
              hasTrackedRef={hasTrackedRef}
              markAsDismissed={tmp}
              importer={actionSheetConfig.importer}
              actionSheetKey={MainViewTooltipActionSheets}
            />
          );
        }
        return tmp3;
      };
      return jsx(isModalOpen(tmp2[39]), { contentTypes: null, groupName: null, children: null });
    } else {
      return null;
    }
    tmpResult = tmp(tmp2[30]);
  }
  let obj5 = mainViewTooltipActionSheetMap(actionSheetConfig[38]);
}
export const ACTION_SHEET_REGISTRY = items1;
export { trackActionSheetImpression };
