// discord_app/modules/upsell_tooltip/native/useMainViewTooltipActionSheetEligibilityMap.tsx
import initialize from "../../../../discord_common/js/packages/flux/index.tsx";
import DurationsDefault from "../../../utils/Durations.tsx";
import MetaQuestUtils from "../../device/MetaQuestUtils.android.tsx";
import dismissible_content from "../../../../discord_common/js/packages/protos/discord_protos/discord_users/v1/dismissible_content.tsx";
import DismissibleContentUnsafeUtils from "../../dismissible_content/DismissibleContentUnsafeUtils.tsx";
import usePremiumTrialOffer from "../../premium/hooks/usePremiumTrialOffer.android.tsx";
import useGetOrFetchApplications from "../../applications/useGetOrFetchApplications.tsx";
import useAuthorizedAppsToken from "../../application_account_linking/hooks/useAuthorizedAppsToken.tsx";
import usePremiumDiscountOffer from "../../premium/hooks/usePremiumDiscountOffer.android.tsx";
import MarketingSurfaceType from "../../../../discord_common/js/shared/shared-constants/MarketingSurfaceType.tsx";
import usePromotionMarketingSurface from "../../premium/hooks/usePromotionMarketingSurface.tsx";
import GiftPromotionReminderExperiment2 from "../../premium/gifting/experiments/GiftPromotionReminderExperiment.tsx";
import GiftingBadgesUtils from "../../premium/gifting/GiftingBadgesUtils.tsx";
import CustomTypingIndicatorNewPresetsExperiment from "../../custom_typing_indicator/CustomTypingIndicatorNewPresetsExperiment.tsx";
import MobileBottomSheetCopy from "../../premium/promotions/MobileBottomSheetCopy.tsx";
import RobloxConnectionCoachmark from "../../local_app_detection/native/RobloxConnectionCoachmark.tsx";
import bloonsTDBattlesUpsellExperiment2 from "../../application_account_linking/experiments/bloonsTDBattlesUpsellExperiment.tsx";
import MainViewTooltipActionSheetsDisabledExperimentDefault from "../experiments/MainViewTooltipActionSheetsDisabledExperiment.tsx";
import PremiumTrialOfferActionSheetKillSwitchExperiment2 from "../../premium/experiments/PremiumTrialOfferActionSheetKillSwitchExperiment.tsx";
import useGiftingPromotionAssetsReadyDefault from "../../premium/gifting/native/hooks/useGiftingPromotionAssetsReady.tsx";
import useNitroFileUploadMarketingEligible from "../../premium/file_upload/useNitroFileUploadMarketingEligible.tsx";
import useEclairMarketingEligible from "../../premium/file_upload/useEclairMarketingEligible.tsx";
import useLaunchAccountLinkingCampaignDefault from "../../application_account_linking/native/useLaunchAccountLinkingCampaign.tsx";
import useHexagonCampaignExpirySheetEligibility from "../../hexagon_campaign/native/useHexagonCampaignExpirySheetEligibility.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import GooglePlayPriceChangeStore from "../../premium/native/google_play_price_changes/GooglePlayPriceChangeStore.tsx";
import PromotionsStore from "../../premium/promotions/PromotionsStore.tsx";
import UserSettingsProtoStore from "../../user_settings/UserSettingsProtoStore.tsx";
import UserRequiredActionStore from "../../../stores/UserRequiredActionStore.tsx";

require = fn;
let closure_8 = fn(7756).ApplicationAccountLinkingConstants;
const PremiumConstants = fn(1393);
({
  SubscriptionTrials: closure_9,
  PREMIUM_TIER_0_LIKELIHOOD_TRIAL_ID,
  PREMIUM_TIER_2_HFU_TWO_WEEK_TRIAL_ID,
  PREMIUM_TIER_2_LIKELIHOOD_TRIAL_ID,
  PREMIUM_TIER_2_REACTIVATION_TRIAL_ID,
} = PremiumConstants);
const UserSettingsTypes = fn(1081).UserSettingsTypes;
const MainViewTooltipActionSheets = "MainViewTooltipActionSheets";
let cooldownConfig = { cooldownDurationMs: DurationsDefault.Millis.DAY };
let items = [
  PREMIUM_TIER_2_LIKELIHOOD_TRIAL_ID,
  PREMIUM_TIER_0_LIKELIHOOD_TRIAL_ID,
  PREMIUM_TIER_2_REACTIVATION_TRIAL_ID,
  PREMIUM_TIER_2_HFU_TWO_WEEK_TRIAL_ID,
];
const set = new Set(items);
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/upsell_tooltip/native/useMainViewTooltipActionSheetEligibilityMap.tsx",
);

export function useMainViewTooltipActionSheetMap() {
  cooldownConfig = initialize;
  items = [UserSettingsProtoStore];
  let stateFromStores = cooldownConfig.useStateFromStores(items, () =>
    UserSettingsProtoStore.hasLoaded(constants.PRELOADED_USER_SETTINGS),
  );
  const obj2 = MainViewTooltipActionSheetsDisabledExperimentDefault;
  const obj3 = { location: MainViewTooltipActionSheets };
  const items1 = [UserRequiredActionStore];
  const stateFromStores1 = initialize.useStateFromStores(items1, () => UserRequiredActionStore.hasAction());
  if (stateFromStores) {
    stateFromStores = !obj2.getConfig(obj3).disabled;
  }
  if (stateFromStores) {
    stateFromStores = !stateFromStores1;
  }
  if (stateFromStores) {
    stateFromStores = !MetaQuestUtils.isMetaQuest();
    const tmpResult = MetaQuestUtils;
  }
  const items2 = [GooglePlayPriceChangeStore];
  const tmpResult21 = initialize;
  [tmp8, tmp9] = initialize.useStateFromStoresArray(items2, () => {
    items = [,];
    ({ shouldShowGooglePlayPriceChange: arr[0], priceChangeRecord: arr[1] } = GooglePlayPriceChangeStore);
    return items;
  });
  const tmp7 = _slicedToArray(
    initialize.useStateFromStoresArray(items2, () => {
      items = [,];
      ({ shouldShowGooglePlayPriceChange: arr[0], priceChangeRecord: arr[1] } = GooglePlayPriceChangeStore);
      return items;
    }),
    2,
  );
  const premiumDiscountOffer = usePremiumDiscountOffer.usePremiumDiscountOffer();
  const tmpResult22 = usePremiumDiscountOffer;
  const premiumTrialOffer = usePremiumTrialOffer.usePremiumTrialOffer();
  const PremiumTrialOfferActionSheetKillSwitchExperiment =
    PremiumTrialOfferActionSheetKillSwitchExperiment2.PremiumTrialOfferActionSheetKillSwitchExperiment;
  const tmpResult23 = usePremiumTrialOffer;
  const promotionMarketingSurface = usePromotionMarketingSurface.usePromotionMarketingSurface(
    MarketingSurfaceType.MarketingSurfaceType.MOBILE_BOTTOM_SHEET,
  );
  if (promotionMarketingSurface != null) {
    let surface = promotionMarketingSurface.surface;
  }
  let mobileBottomSheetCopy = null;
  if (null != promotionMarketingSurface) {
    mobileBottomSheetCopy = MobileBottomSheetCopy.getMobileBottomSheetCopy(promotionMarketingSurface);
    const tmpResult25 = MobileBottomSheetCopy;
  }
  const tmpResult24 = usePromotionMarketingSurface;
  const items3 = [PromotionsStore];
  const stateFromStores2 = initialize.useStateFromStores(items3, () => {
    const giftPromotion = PromotionsStore.getGiftPromotion();
    let id;
    if (giftPromotion != null) {
      id = giftPromotion.id;
    }
    return id;
  });
  const tmpResult26 = initialize;
  const items4 = [PromotionsStore];
  const stateFromStores3 = initialize.useStateFromStores(items4, () => {
    const marketingComponentBySurface = PromotionsStore.getMarketingComponentBySurface(
      MarketingSurfaceType.MarketingSurfaceType.GIFT_ICON_COACHMARK,
    );
    let surface = null;
    if (null != marketingComponentBySurface) {
      surface = marketingComponentBySurface.surface;
    }
    return surface;
  });
  const tmpResult27 = initialize;
  const items5 = [PromotionsStore];
  const stateFromStores4 = initialize.useStateFromStores(items5, () => {
    const marketingComponentBySurface = PromotionsStore.getMarketingComponentBySurface(
      MarketingSurfaceType.MarketingSurfaceType.GIFT_REMINDER_COACHMARK,
    );
    let surface = null;
    if (null != marketingComponentBySurface) {
      surface = marketingComponentBySurface.surface;
    }
    return surface;
  });
  const GiftPromotionReminderExperiment = GiftPromotionReminderExperiment2.GiftPromotionReminderExperiment;
  let enabled = GiftPromotionReminderExperiment.useConfig({ location: MainViewTooltipActionSheets }).enabled;
  const tmpResult28 = initialize;
  let isDismissed = null != stateFromStores2;
  const isEligibleToShowGiftingBadgeCoachmark = GiftingBadgesUtils.useIsEligibleToShowGiftingBadgeCoachmark();
  if (isDismissed) {
    isDismissed = DismissibleContentUnsafeUtils.UNSAFE_isSnowflakeBoundDismissibleContentDismissed(
      dismissible_content.DismissibleContent.GIFTING_PROMOTION_MOBILE_FIRST_TIME_HALFSHEET,
      stateFromStores2,
    ).isDismissed;
    const tmpResult30 = DismissibleContentUnsafeUtils;
  }
  let isDismissed2 = null != stateFromStores2;
  if (isDismissed2) {
    isDismissed2 = DismissibleContentUnsafeUtils.UNSAFE_isSnowflakeBoundDismissibleContentDismissed(
      dismissible_content.DismissibleContent.GIFTING_PROMOTION_REMINDER,
      stateFromStores2,
    ).isDismissed;
    const tmpResult31 = DismissibleContentUnsafeUtils;
  }
  let tmp19 = null;
  const tmpResult29 = GiftingBadgesUtils;
  if (!isDismissed) {
    tmp19 = stateFromStores3;
  }
  let tmp20 = null;
  if (!isDismissed2) {
    tmp20 = stateFromStores4;
  }
  const tmp4Result = useGiftingPromotionAssetsReadyDefault;
  ({ isGiftCoachmarkAssetReady, isGiftReminderAssetReady } = useGiftingPromotionAssetsReadyDefault(tmp19, tmp20));
  const tmp4ResultResult = useGiftingPromotionAssetsReadyDefault(tmp19, tmp20);
  const nitroFileUploadAnnouncementEligible =
    useNitroFileUploadMarketingEligible.useNitroFileUploadAnnouncementEligible(MainViewTooltipActionSheets);
  const tmpResult32 = useNitroFileUploadMarketingEligible;
  const nitroFileUploadUpsellEligible =
    useNitroFileUploadMarketingEligible.useNitroFileUploadUpsellEligible(MainViewTooltipActionSheets);
  const tmpResult33 = useNitroFileUploadMarketingEligible;
  const eclairAnnouncementEligible =
    useEclairMarketingEligible.useEclairAnnouncementEligible(MainViewTooltipActionSheets);
  const tmpResult34 = useEclairMarketingEligible;
  const eclairUpsellEligible = useEclairMarketingEligible.useEclairUpsellEligible(MainViewTooltipActionSheets);
  const tmpResult35 = useEclairMarketingEligible;
  const shouldShowRobloxConnectionCoachmark = RobloxConnectionCoachmark.useShouldShowRobloxConnectionCoachmark();
  const tmp27 = useLaunchAccountLinkingCampaignDefault(stateFromStores);
  const tmpResult36 = RobloxConnectionCoachmark;
  const enabled2 =
    CustomTypingIndicatorNewPresetsExperiment.useCustomTypingIndicatorNewPresetsConfig(
      MainViewTooltipActionSheets,
    ).enabled;
  const tmpResult37 = CustomTypingIndicatorNewPresetsExperiment;
  const hexagonCampaignExpirySheetEligibility =
    useHexagonCampaignExpirySheetEligibility.useHexagonCampaignExpirySheetEligibility(MainViewTooltipActionSheets);
  ({ isExpiringSoonEligible, isExpiredEligible } = hexagonCampaignExpirySheetEligibility);
  const bloonsTDBattlesUpsellExperiment = bloonsTDBattlesUpsellExperiment2.bloonsTDBattlesUpsellExperiment;
  const enabled3 = bloonsTDBattlesUpsellExperiment.getConfig(
    { location: MainViewTooltipActionSheets },
    { autoTrackExposure: false },
  ).enabled;
  const tmpResult38 = useHexagonCampaignExpirySheetEligibility;
  const authorizedAppsToken = useAuthorizedAppsToken.useAuthorizedAppsToken(
    closure_8.BLOONS_TD_BATTLES_2_APPLICATION_ID,
    { disableFetch: !enabled3 },
  );
  ({ fetched, token } = authorizedAppsToken);
  useGetOrFetchApplications;
  const obj6 = {};
  if (stateFromStores) {
    const obj7 = { isEligible: tmp8, newSnowflakeId: null, actionSheetProperties: null };
    let priceChangeId;
    if (tmp9 != null) {
      priceChangeId = tmp9.priceChangeId;
    }
    obj7.newSnowflakeId = priceChangeId;
    obj7.actionSheetProperties = {};
    obj6[dismissible_content.DismissibleContent.GOOGLE_PLAY_PRICE_CHANGE_ACTION_SHEET] = obj7;
    let tmp35 = null != premiumDiscountOffer;
    if (tmp35) {
      tmp35 = null == premiumDiscountOffer.expiresAt;
    }
    const obj8 = { isEligible: tmp35, newSnowflakeId: null, actionSheetProperties: null };
    let id;
    if (premiumDiscountOffer != null) {
      id = premiumDiscountOffer.id;
    }
    obj8.newSnowflakeId = id;
    if (null != premiumDiscountOffer) {
      const obj9 = { userDiscountOffer: premiumDiscountOffer };
      let obj10 = obj9;
    } else {
      obj10 = {};
    }
    obj8.actionSheetProperties = obj10;
    obj6[dismissible_content.DismissibleContent.DISCOUNT_OFFER_ACTION_SHEET] = obj8;
    let tmp37 = null != premiumTrialOffer;
    if (tmp37) {
      tmp37 = null == premiumTrialOffer.expiresAt;
    }
    if (tmp37) {
      tmp37 = !PremiumTrialOfferActionSheetKillSwitchExperiment.useConfig({ location: MainViewTooltipActionSheets })
        .enabled;
    }
    if (tmp37) {
      let hasItem = set.has(premiumTrialOffer.trialId);
      if (!hasItem) {
        let isGeneric = premiumTrialOffer.isGeneric;
        if (isGeneric) {
          isGeneric = !(premiumTrialOffer.trialId in React6);
        }
        hasItem = isGeneric;
      }
      tmp37 = hasItem;
    }
    const obj11 = { isEligible: tmp37, newSnowflakeId: null, actionSheetProperties: null };
    let id1;
    if (premiumTrialOffer != null) {
      id1 = premiumTrialOffer.id;
    }
    obj11.newSnowflakeId = id1;
    if (null != premiumTrialOffer) {
      const obj12 = { userTrialOffer: premiumTrialOffer };
      let obj13 = obj12;
    } else {
      obj13 = {};
    }
    obj11.actionSheetProperties = obj13;
    obj6[dismissible_content.DismissibleContent.MOBILE_PREMIUM_TRIAL_OFFER_ACTION_SHEET] = obj11;
    let tmp42 = null != mobileBottomSheetCopy;
    if (tmp42) {
      let dismissibleContent;
      if (surface != null) {
        dismissibleContent = surface.dismissibleContent;
      }
      tmp42 =
        dismissibleContent === dismissible_content.DismissibleContent.PREMIUM_MARKETING_MOMENT_ANNOUNCEMENT_UPSELL;
    }
    const obj14 = { isEligible: tmp42, newSnowflakeId: null, actionSheetProperties: null };
    let promotionId;
    if (promotionMarketingSurface != null) {
      promotionId = promotionMarketingSurface.promotionId;
    }
    obj14.newSnowflakeId = promotionId;
    const obj15 = {
      bottomSheetData: surface,
      copy: mobileBottomSheetCopy,
      componentId: null,
      componentType: null,
      promotionId: null,
    };
    let id2;
    if (promotionMarketingSurface != null) {
      id2 = promotionMarketingSurface.id;
    }
    obj15.componentId = id2;
    let componentType;
    if (promotionMarketingSurface != null) {
      componentType = promotionMarketingSurface.componentType;
    }
    obj15.componentType = componentType;
    let promotionId1;
    if (promotionMarketingSurface != null) {
      promotionId1 = promotionMarketingSurface.promotionId;
    }
    obj15.promotionId = promotionId1;
    obj14.actionSheetProperties = obj15;
    obj6[dismissible_content.DismissibleContent.PREMIUM_MARKETING_MOMENT_ANNOUNCEMENT_UPSELL] = obj14;
    let tmp48 = null != mobileBottomSheetCopy;
    if (tmp48) {
      let dismissibleContent1;
      if (surface != null) {
        dismissibleContent1 = surface.dismissibleContent;
      }
      tmp48 = dismissibleContent1 === dismissible_content.DismissibleContent.PREMIUM_MARKETING_MOMENT_REMINDER_UPSELL;
    }
    const obj16 = { isEligible: tmp48, newSnowflakeId: null, actionSheetProperties: null };
    let promotionId2;
    if (promotionMarketingSurface != null) {
      promotionId2 = promotionMarketingSurface.promotionId;
    }
    obj16.newSnowflakeId = promotionId2;
    const obj17 = {
      bottomSheetData: surface,
      copy: mobileBottomSheetCopy,
      componentId: null,
      componentType: null,
      promotionId: null,
    };
    let id3;
    if (promotionMarketingSurface != null) {
      id3 = promotionMarketingSurface.id;
    }
    obj17.componentId = id3;
    let componentType1;
    if (promotionMarketingSurface != null) {
      componentType1 = promotionMarketingSurface.componentType;
    }
    obj17.componentType = componentType1;
    let promotionId3;
    if (promotionMarketingSurface != null) {
      promotionId3 = promotionMarketingSurface.promotionId;
    }
    obj17.promotionId = promotionId3;
    obj16.actionSheetProperties = obj17;
    obj6[dismissible_content.DismissibleContent.PREMIUM_MARKETING_MOMENT_REMINDER_UPSELL] = obj16;
    let tmp54 = tmp32;
    if (tmp32) {
      tmp54 = isGiftCoachmarkAssetReady;
    }
    const obj18 = { isEligible: tmp54, newSnowflakeId: stateFromStores2, actionSheetProperties: null };
    const obj19 = { coachmarkComponent: stateFromStores3 };
    obj18.actionSheetProperties = obj19;
    obj6[dismissible_content.DismissibleContent.GIFTING_PROMOTION_MOBILE_FIRST_TIME_HALFSHEET] = obj18;
    let tmp55 = !tmp32;
    if (tmp32) {
      tmp55 = null == stateFromStores4;
    }
    let tmp56 = !tmp55;
    if (!tmp55) {
      let tmp57 = null != stateFromStores2;
      if (tmp57) {
        let tmp58 = isDismissed;
        if (tmp58) {
          if (enabled) {
            enabled = null != stateFromStores4;
          }
          if (enabled) {
            enabled = isGiftReminderAssetReady;
          }
          tmp58 = enabled;
        }
        tmp57 = tmp58;
      }
      tmp56 = tmp57;
    }
    const obj20 = { isEligible: tmp56, newSnowflakeId: stateFromStores2, actionSheetProperties: null };
    const obj21 = { coachmarkComponent: stateFromStores4 };
    obj20.actionSheetProperties = obj21;
    obj6[dismissible_content.DismissibleContent.GIFTING_PROMOTION_REMINDER] = obj20;
    const obj22 = { isEligible: isEligibleToShowGiftingBadgeCoachmark, actionSheetProperties: {} };
    obj6[dismissible_content.DismissibleContent.NEW_GIFTING_BADGES_COACHMARK] = obj22;
    const obj23 = { isEligible: true, actionSheetProperties: {} };
    obj6[dismissible_content.DismissibleContent.CUSTOM_APP_ICONS_COACHMARK] = obj23;
    const obj24 = { isEligible: shouldShowRobloxConnectionCoachmark, actionSheetProperties: {} };
    obj6[dismissible_content.DismissibleContent.ROBLOX_CONNECTION_COACHMARK] = obj24;
    const obj25 = { isEligible: true, actionSheetProperties: {} };
    obj6[dismissible_content.DismissibleContent.DISPLAY_NAME_STYLES_FLYWHEEL_MOBILE_COACHMARK] = obj25;
    const obj26 = { isEligible: true, actionSheetProperties: {} };
    obj6[dismissible_content.DismissibleContent.COLLECTIBLES_PROFILE_FRAMES_ANNOUNCEMENT] = obj26;
    const obj27 = { isEligible: nitroFileUploadAnnouncementEligible, actionSheetProperties: {} };
    obj6[dismissible_content.DismissibleContent.NITRO_FILE_UPLOAD_1GB_ANNOUNCEMENT] = obj27;
    const obj28 = { isEligible: nitroFileUploadUpsellEligible, actionSheetProperties: {} };
    obj6[dismissible_content.DismissibleContent.NITRO_FILE_UPLOAD_1GB_UPSELL] = obj28;
    const obj29 = { isEligible: eclairAnnouncementEligible, actionSheetProperties: {} };
    obj6[dismissible_content.DismissibleContent.ECLAIR_ANNOUNCEMENT] = obj29;
    const obj30 = { isEligible: eclairUpsellEligible, actionSheetProperties: {} };
    obj6[dismissible_content.DismissibleContent.ECLAIR_UPSELL] = obj30;
    const obj31 = { isEligible: true, actionSheetProperties: null };
    const obj32 = { dismissNewPresetsSheet: enabled2 };
    obj31.actionSheetProperties = obj32;
    obj6[dismissible_content.DismissibleContent.CUSTOM_TYPING_INDICATOR_MOBILE_COACHMARK] = obj31;
    const obj33 = { isEligible: enabled2, actionSheetProperties: { variant: "new_presets" } };
    obj6[dismissible_content.DismissibleContent.CUSTOM_TYPING_INDICATOR_MOBILE_NEW_PRESETS_ACTION_SHEET] = obj33;
    let tmp59 = enabled3;
    if (tmp59) {
      let tmp60 = null != tmp31;
      if (tmp60) {
        let tmp61 = !fetched;
        if (fetched) {
          tmp61 = null != token;
        }
        tmp60 = !tmp61;
      }
      tmp59 = tmp60;
    }
    const obj34 = { isEligible: tmp59, actionSheetProperties: {} };
    obj6[dismissible_content.DismissibleContent.BLOONS_TD_BATTLES_ACCOUNT_LINK_UPSELL] = obj34;
    const obj35 = { isEligible: isExpiredEligible, actionSheetProperties: {} };
    obj6[dismissible_content.DismissibleContent.HEXAGON_CAMPAIGN_PERKS_EXPIRED_PROMO_SHEET] = obj35;
    const obj36 = { isEligible: isExpiringSoonEligible, actionSheetProperties: {} };
    obj6[dismissible_content.DismissibleContent.HEXAGON_CAMPAIGN_PERKS_EXPIRING_PROMO_SHEET] = obj36;
    const obj37 = { isEligible: null != tmp27, cooldownConfig, actionSheetProperties: null };
    let str;
    if (tmp27 != null) {
      str = tmp27.campaignId;
    }
    if (str == null) {
      str = "";
    }
    const obj38 = { campaignId: str, applicationId: null, orbCount: null, endAtUnixS: null };
    let str2;
    if (tmp27 != null) {
      str2 = tmp27.applicationId;
    }
    if (str2 == null) {
      str2 = "";
    }
    obj38.applicationId = str2;
    let num;
    if (tmp27 != null) {
      num = tmp27.orbCount;
    }
    if (num == null) {
      num = 0;
    }
    obj38.orbCount = num;
    let num2;
    if (tmp27 != null) {
      num2 = tmp27.endAtUnixS;
    }
    if (num2 == null) {
      num2 = 0;
    }
    obj38.endAtUnixS = num2;
    obj37.actionSheetProperties = obj38;
    obj6[dismissible_content.DismissibleContent.LAUNCH_ACCOUNT_LINKING_CAMPAIGN_ACTION_SHEET] = obj37;
    let tmp33 = obj6;
  } else {
    tmp33 = obj6;
  }
  return tmp33;
}
