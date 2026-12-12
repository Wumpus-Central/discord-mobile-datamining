// discord_app/modules/upsell_tooltip/native/useMainViewTooltipActionSheetEligibilityMap.tsx
import initialize from "../../../../discord_common/js/packages/flux/index.tsx";
import DurationsDefault from "../../../utils/Durations.tsx";
import MetaQuestUtils from "../../device/MetaQuestUtils.android.tsx";
import dismissible_content from "../../../../discord_common/js/packages/protos/discord_protos/discord_users/v1/dismissible_content.tsx";
import DismissibleContentUnsafeUtils from "../../dismissible_content/DismissibleContentUnsafeUtils.tsx";
import usePremiumTrialOffer from "../../premium/hooks/usePremiumTrialOffer.android.tsx";
import useGetOrFetchApplications from "../../applications/useGetOrFetchApplications.tsx";
import useAuthorizedAppsToken from "../../application_account_linking/hooks/useAuthorizedAppsToken.tsx";
import useIsEligibleSenderForReferralProgram from "../../premium/referral_program/hooks/useIsEligibleSenderForReferralProgram.tsx";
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
import RecurringReferralReminderExperiment2 from "../../premium/experiments/RecurringReferralReminderExperiment.tsx";
import PremiumTrialOfferActionSheetKillSwitchExperiment2 from "../../premium/experiments/PremiumTrialOfferActionSheetKillSwitchExperiment.tsx";
import useGiftingPromotionAssetsReadyDefault from "../../premium/gifting/native/hooks/useGiftingPromotionAssetsReady.tsx";
import useNitroFileUploadMarketingEligible from "../../premium/file_upload/useNitroFileUploadMarketingEligible.tsx";
import useEclairMarketingEligible from "../../premium/file_upload/useEclairMarketingEligible.tsx";
import useLaunchAccountLinkingCampaignDefault from "../../application_account_linking/native/useLaunchAccountLinkingCampaign.tsx";
import useHexagonCampaignExpirySheetEligibility from "../../hexagon_campaign/native/useHexagonCampaignExpirySheetEligibility.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import ApexExperimentStore from "../../experiments/apex/ApexExperimentStore.tsx";
import ReferralTrialStore from "../../premium/ReferralTrialStore.tsx";
import GooglePlayPriceChangeStore from "../../premium/native/google_play_price_changes/GooglePlayPriceChangeStore.tsx";
import PromotionsStore from "../../premium/promotions/PromotionsStore.tsx";
import UserSettingsProtoStore from "../../user_settings/UserSettingsProtoStore.tsx";
import UserRequiredActionStore from "../../../stores/UserRequiredActionStore.tsx";

require = fn;
let closure_10 = fn(7671).ApplicationAccountLinkingConstants;
const PremiumConstants = fn(1391);
({
  SubscriptionTrials: closure_11,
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
  const tmpResult24 = initialize;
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
  const tmpResult25 = usePremiumDiscountOffer;
  const items3 = [ApexExperimentStore];
  let stateFromStores2 = initialize.useStateFromStores(items3, () => {
    const RecurringReferralReminderExperiment =
      RecurringReferralReminderExperiment2.RecurringReferralReminderExperiment;
    return RecurringReferralReminderExperiment.getConfig({ location: _location }, { autoTrackExposure: false })
      .bottomSheetEnabled;
  });
  const tmpResult26 = initialize;
  const isEligibleSenderForReferralProgram =
    useIsEligibleSenderForReferralProgram.useIsEligibleSenderForReferralProgram(!stateFromStores2);
  const tmpResult27 = useIsEligibleSenderForReferralProgram;
  const items4 = [ReferralTrialStore];
  const tmpResult28 = initialize;
  [tmp14, tmp15] = initialize.useStateFromStoresArray(items4, () => {
    items = [
      ReferralTrialStore.getReferralsRemaining({ bypassFetch: true }),
      ReferralTrialStore.getRecurringReminderStateId(),
    ];
    return items;
  });
  const tmp13 = _slicedToArray(
    initialize.useStateFromStoresArray(items4, () => {
      items = [
        ReferralTrialStore.getReferralsRemaining({ bypassFetch: true }),
        ReferralTrialStore.getRecurringReminderStateId(),
      ];
      return items;
    }),
    2,
  );
  const premiumTrialOffer = usePremiumTrialOffer.usePremiumTrialOffer();
  const PremiumTrialOfferActionSheetKillSwitchExperiment =
    PremiumTrialOfferActionSheetKillSwitchExperiment2.PremiumTrialOfferActionSheetKillSwitchExperiment;
  const tmpResult29 = usePremiumTrialOffer;
  const promotionMarketingSurface = usePromotionMarketingSurface.usePromotionMarketingSurface(
    MarketingSurfaceType.MarketingSurfaceType.MOBILE_BOTTOM_SHEET,
  );
  if (promotionMarketingSurface != null) {
    let surface = promotionMarketingSurface.surface;
  }
  let mobileBottomSheetCopy = null;
  if (null != promotionMarketingSurface) {
    mobileBottomSheetCopy = MobileBottomSheetCopy.getMobileBottomSheetCopy(promotionMarketingSurface);
    const tmpResult31 = MobileBottomSheetCopy;
  }
  const tmpResult30 = usePromotionMarketingSurface;
  const items5 = [PromotionsStore];
  const stateFromStores3 = initialize.useStateFromStores(items5, () => {
    const giftPromotion = PromotionsStore.getGiftPromotion();
    let id;
    if (giftPromotion != null) {
      id = giftPromotion.id;
    }
    return id;
  });
  const tmpResult32 = initialize;
  const items6 = [PromotionsStore];
  const stateFromStores4 = initialize.useStateFromStores(items6, () => {
    const marketingComponentBySurface = PromotionsStore.getMarketingComponentBySurface(
      MarketingSurfaceType.MarketingSurfaceType.GIFT_ICON_COACHMARK,
    );
    let surface = null;
    if (null != marketingComponentBySurface) {
      surface = marketingComponentBySurface.surface;
    }
    return surface;
  });
  const tmpResult33 = initialize;
  const items7 = [PromotionsStore];
  const stateFromStores5 = initialize.useStateFromStores(items7, () => {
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
  const tmpResult34 = initialize;
  let isDismissed = null != stateFromStores3;
  const isEligibleToShowGiftingBadgeCoachmark = GiftingBadgesUtils.useIsEligibleToShowGiftingBadgeCoachmark();
  if (isDismissed) {
    isDismissed = DismissibleContentUnsafeUtils.UNSAFE_isSnowflakeBoundDismissibleContentDismissed(
      dismissible_content.DismissibleContent.GIFTING_PROMOTION_MOBILE_FIRST_TIME_HALFSHEET,
      stateFromStores3,
    ).isDismissed;
    const tmpResult36 = DismissibleContentUnsafeUtils;
  }
  let isDismissed2 = null != stateFromStores3;
  if (isDismissed2) {
    isDismissed2 = DismissibleContentUnsafeUtils.UNSAFE_isSnowflakeBoundDismissibleContentDismissed(
      dismissible_content.DismissibleContent.GIFTING_PROMOTION_REMINDER,
      stateFromStores3,
    ).isDismissed;
    const tmpResult37 = DismissibleContentUnsafeUtils;
  }
  let tmp24 = null;
  const tmpResult35 = GiftingBadgesUtils;
  if (!isDismissed) {
    tmp24 = stateFromStores4;
  }
  let tmp25 = null;
  if (!isDismissed2) {
    tmp25 = stateFromStores5;
  }
  const tmp4Result = useGiftingPromotionAssetsReadyDefault;
  ({ isGiftCoachmarkAssetReady, isGiftReminderAssetReady } = useGiftingPromotionAssetsReadyDefault(tmp24, tmp25));
  const tmp4ResultResult = useGiftingPromotionAssetsReadyDefault(tmp24, tmp25);
  const nitroFileUploadAnnouncementEligible =
    useNitroFileUploadMarketingEligible.useNitroFileUploadAnnouncementEligible(MainViewTooltipActionSheets);
  const tmpResult38 = useNitroFileUploadMarketingEligible;
  const nitroFileUploadUpsellEligible =
    useNitroFileUploadMarketingEligible.useNitroFileUploadUpsellEligible(MainViewTooltipActionSheets);
  const tmpResult39 = useNitroFileUploadMarketingEligible;
  const eclairAnnouncementEligible =
    useEclairMarketingEligible.useEclairAnnouncementEligible(MainViewTooltipActionSheets);
  const tmpResult40 = useEclairMarketingEligible;
  const eclairUpsellEligible = useEclairMarketingEligible.useEclairUpsellEligible(MainViewTooltipActionSheets);
  const tmpResult41 = useEclairMarketingEligible;
  const shouldShowRobloxConnectionCoachmark = RobloxConnectionCoachmark.useShouldShowRobloxConnectionCoachmark();
  const tmp32 = useLaunchAccountLinkingCampaignDefault(stateFromStores);
  const tmpResult42 = RobloxConnectionCoachmark;
  const enabled2 =
    CustomTypingIndicatorNewPresetsExperiment.useCustomTypingIndicatorNewPresetsConfig(
      MainViewTooltipActionSheets,
    ).enabled;
  const tmpResult43 = CustomTypingIndicatorNewPresetsExperiment;
  const hexagonCampaignExpirySheetEligibility =
    useHexagonCampaignExpirySheetEligibility.useHexagonCampaignExpirySheetEligibility(MainViewTooltipActionSheets);
  ({ isExpiringSoonEligible, isExpiredEligible } = hexagonCampaignExpirySheetEligibility);
  const bloonsTDBattlesUpsellExperiment = bloonsTDBattlesUpsellExperiment2.bloonsTDBattlesUpsellExperiment;
  const enabled3 = bloonsTDBattlesUpsellExperiment.getConfig(
    { location: MainViewTooltipActionSheets },
    { autoTrackExposure: false },
  ).enabled;
  const tmpResult44 = useHexagonCampaignExpirySheetEligibility;
  const authorizedAppsToken = useAuthorizedAppsToken.useAuthorizedAppsToken(
    closure_10.BLOONS_TD_BATTLES_2_APPLICATION_ID,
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
    let tmp40 = null != premiumDiscountOffer;
    if (tmp40) {
      tmp40 = null == premiumDiscountOffer.expiresAt;
    }
    const obj8 = { isEligible: tmp40, newSnowflakeId: null, actionSheetProperties: null };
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
    let tmp42 = null != premiumTrialOffer;
    if (tmp42) {
      tmp42 = null == premiumTrialOffer.expiresAt;
    }
    if (tmp42) {
      tmp42 = !PremiumTrialOfferActionSheetKillSwitchExperiment.useConfig({ location: MainViewTooltipActionSheets })
        .enabled;
    }
    if (tmp42) {
      let hasItem = set.has(premiumTrialOffer.trialId);
      if (!hasItem) {
        let isGeneric = premiumTrialOffer.isGeneric;
        if (isGeneric) {
          isGeneric = !(premiumTrialOffer.trialId in closure_1_11);
        }
        hasItem = isGeneric;
      }
      tmp42 = hasItem;
    }
    const obj11 = { isEligible: tmp42, newSnowflakeId: null, actionSheetProperties: null };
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
    let tmp47 = null != mobileBottomSheetCopy;
    if (tmp47) {
      let dismissibleContent;
      if (surface != null) {
        dismissibleContent = surface.dismissibleContent;
      }
      tmp47 =
        dismissibleContent === dismissible_content.DismissibleContent.PREMIUM_MARKETING_MOMENT_ANNOUNCEMENT_UPSELL;
    }
    const obj14 = { isEligible: tmp47, newSnowflakeId: null, actionSheetProperties: null };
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
    let tmp53 = null != mobileBottomSheetCopy;
    if (tmp53) {
      let dismissibleContent1;
      if (surface != null) {
        dismissibleContent1 = surface.dismissibleContent;
      }
      tmp53 = dismissibleContent1 === dismissible_content.DismissibleContent.PREMIUM_MARKETING_MOMENT_REMINDER_UPSELL;
    }
    const obj16 = { isEligible: tmp53, newSnowflakeId: null, actionSheetProperties: null };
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
    let tmp59 = tmp37;
    if (tmp37) {
      tmp59 = isGiftCoachmarkAssetReady;
    }
    const obj18 = { isEligible: tmp59, newSnowflakeId: stateFromStores3, actionSheetProperties: null };
    const obj19 = { coachmarkComponent: stateFromStores4 };
    obj18.actionSheetProperties = obj19;
    obj6[dismissible_content.DismissibleContent.GIFTING_PROMOTION_MOBILE_FIRST_TIME_HALFSHEET] = obj18;
    let tmp60 = !tmp37;
    if (tmp37) {
      tmp60 = null == stateFromStores5;
    }
    let tmp61 = !tmp60;
    if (!tmp60) {
      let tmp62 = null != stateFromStores3;
      if (tmp62) {
        let tmp63 = isDismissed;
        if (tmp63) {
          if (enabled) {
            enabled = null != stateFromStores5;
          }
          if (enabled) {
            enabled = isGiftReminderAssetReady;
          }
          tmp63 = enabled;
        }
        tmp62 = tmp63;
      }
      tmp61 = tmp62;
    }
    const obj20 = { isEligible: tmp61, newSnowflakeId: stateFromStores3, actionSheetProperties: null };
    const obj21 = { coachmarkComponent: stateFromStores5 };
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
    if (stateFromStores2) {
      stateFromStores2 = isEligibleSenderForReferralProgram;
    }
    if (stateFromStores2) {
      stateFromStores2 = null != tmp14;
    }
    if (stateFromStores2) {
      stateFromStores2 = tmp14 > 0;
    }
    if (stateFromStores2) {
      stateFromStores2 = null != tmp15;
    }
    const obj34 = { isEligible: stateFromStores2, newSnowflakeId: tmp15, actionSheetProperties: {} };
    obj6[dismissible_content.DismissibleContent.MOBILE_REFERRAL_PROGRAM_BOTTOM_SHEET_ENTRYPOINT] = obj34;
    let tmp64 = enabled3;
    if (tmp64) {
      let tmp65 = null != tmp36;
      if (tmp65) {
        let tmp66 = !fetched;
        if (fetched) {
          tmp66 = null != token;
        }
        tmp65 = !tmp66;
      }
      tmp64 = tmp65;
    }
    const obj35 = { isEligible: tmp64, actionSheetProperties: {} };
    obj6[dismissible_content.DismissibleContent.BLOONS_TD_BATTLES_ACCOUNT_LINK_UPSELL] = obj35;
    const obj36 = { isEligible: isExpiredEligible, actionSheetProperties: {} };
    obj6[dismissible_content.DismissibleContent.HEXAGON_CAMPAIGN_PERKS_EXPIRED_PROMO_SHEET] = obj36;
    const obj37 = { isEligible: isExpiringSoonEligible, actionSheetProperties: {} };
    obj6[dismissible_content.DismissibleContent.HEXAGON_CAMPAIGN_PERKS_EXPIRING_PROMO_SHEET] = obj37;
    const obj38 = { isEligible: null != tmp32, cooldownConfig, actionSheetProperties: null };
    let str;
    if (tmp32 != null) {
      str = tmp32.campaignId;
    }
    if (str == null) {
      str = "";
    }
    const obj39 = { campaignId: str, applicationId: null, orbCount: null, endAtUnixS: null };
    let str2;
    if (tmp32 != null) {
      str2 = tmp32.applicationId;
    }
    if (str2 == null) {
      str2 = "";
    }
    obj39.applicationId = str2;
    let num2;
    if (tmp32 != null) {
      num2 = tmp32.orbCount;
    }
    if (num2 == null) {
      num2 = 0;
    }
    obj39.orbCount = num2;
    let num3;
    if (tmp32 != null) {
      num3 = tmp32.endAtUnixS;
    }
    if (num3 == null) {
      num3 = 0;
    }
    obj39.endAtUnixS = num3;
    obj38.actionSheetProperties = obj39;
    obj6[dismissible_content.DismissibleContent.LAUNCH_ACCOUNT_LINKING_CAMPAIGN_ACTION_SHEET] = obj38;
    let tmp38 = obj6;
  } else {
    tmp38 = obj6;
  }
  return tmp38;
}
