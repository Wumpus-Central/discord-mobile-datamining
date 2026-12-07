// discord_app/modules/premium/roadblocks/native/views/PremiumUpsellActionSheet.tsx
import nativeDefault from "../../../../../../discord_common/js/packages/tokens/native.tsx";
import AnalyticsUtilsDefault from "../../../../../utils/AnalyticsUtils.tsx";
import PremiumUtils from "../../../../../utils/PremiumUtils.tsx";
import ActionSheetActionCreatorsDefault from "../../../../action_sheet/native/ActionSheetActionCreators.tsx";
import LinearGradientDefault from "../../../../../../_runtime/05735_LinearGradient.js";
import ChatInputUtils from "../../../../../utils/native/ChatInputUtils.tsx";
import FastImageDefault from "../../../../../components_native/common/FastImage.tsx";
import openPremiumUpsellActionSheet from "../utils/openPremiumUpsellActionSheet.tsx";
import noop from "../../../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../../../a11y/AccessibilityStore.tsx";
import ThemeStore from "../../../../user_settings/ThemeStore.tsx";
import RTCConnectionStore from "../../../../../stores/RTCConnectionStore.tsx";
import SelectedGuildStore from "../../../../../stores/SelectedGuildStore.tsx";
import UserStore from "../../../../../stores/UserStore.tsx";

require = fn;
function PremiumUpsellImage(arg0) {
  ({ ImageComponent, style } = arg0);
  if (null != ImageComponent) {
    const obj2 = { resizeMode: "contain", style, accessible: false };
    let tmp6 = collapsedCategories(ImageComponent, obj2);
  } else {
    const obj = { source: tmp, resizeMode: "contain", style, enableAnimation: !tmp2, accessible: false };
    tmp6 = collapsedCategories(FastImageDefault, obj);
  }
  return tmp6;
}
function PremiumUpsellHero(arg0) {
  ({ pageConfig, styles, useReducedMotion } = arg0);
  if (null != pageConfig.illustration) {
    const obj2 = { style: styles.hero, children: pageConfig.illustration };
    let tmp = collapsedCategories(View, obj2);
  } else {
    if (null == pageConfig.image) {
      tmp = null;
    }
    if (null != pageConfig.imageGradientBackground) {
      const obj3 = { style: styles.imageGradientBackgroundContainer, children: null };
      const obj5 = {
        colors: pageConfig.imageGradientBackground.colors,
        start: pageConfig.imageGradientBackground.start,
        end: pageConfig.imageGradientBackground.end,
        style: styles.imageGradientBackground,
        children: null,
      };
      const obj9 = { image: null, ImageComponent: null, style: null, useReducedMotion: null };
      ({ image: obj4.image, ImageComponent: obj4.ImageComponent } = pageConfig);
      items = [, ,];
      ({ hero: arr2[0], image: arr2[1], imageInGradientBackground: arr2[2] } = styles);
      obj9.style = items;
      obj9.useReducedMotion = useReducedMotion;
      obj5.children = collapsedCategories(PremiumUpsellImage, obj9);
      obj3.children = collapsedCategories(LinearGradientDefault, obj5);
      let tmp4 = collapsedCategories(View, obj3);
    } else {
      const obj = { image: null, ImageComponent: null, style: null, useReducedMotion: null };
      ({ image: obj.image, ImageComponent: obj.ImageComponent } = pageConfig);
      const items1 = [,];
      ({ hero: arr[0], image: arr[1] } = styles);
      obj.style = items1;
      obj.useReducedMotion = useReducedMotion;
      tmp4 = collapsedCategories(PremiumUpsellImage, obj);
    }
  }
  return tmp;
}
const View = fn(17).View;
const PremiumConstants = fn(1391);
({ PremiumSubscriptionSKUs: closure_10, PremiumTypes: closure_11, PremiumUpsellTypes: closure_12 } = PremiumConstants);
const Constants = fn(1071);
({ AnalyticEvents: map1, AnalyticsPages: closure_14, ThemeTypes: closure_15 } = Constants);
const ApplicationStreamFPS = fn(5493).ApplicationStreamFPS;
const premiumMax = fn(9958).MAX_SCHEDULED_MESSAGES_PER_USER;
const jsxProd = fn(21);
({ jsx: closure_18, Fragment: closure_19, jsxs: closure_20 } = jsxProd);
const createStyles = fn(5186);
let obj2 = {
  hero: { alignSelf: "center", marginTop: nativeDefault.space.PX_16 },
  image: { width: 240, height: 144 },
  text: { alignSelf: "center", textAlign: "center" },
  betaTag: { marginLeft: 0 },
  description: null,
  textContainer: null,
  buttonContainer: null,
  imageGradientBackgroundContainer: null,
  imageGradientBackground: null,
  imageInGradientBackground: null,
};
let obj3 = { alignSelf: "center", marginTop: nativeDefault.space.PX_16 };
obj2.description = { marginHorizontal: nativeDefault.space.PX_16 };
let obj4 = { marginHorizontal: nativeDefault.space.PX_16 };
obj2.textContainer = {
  marginTop: nativeDefault.space.PX_24,
  marginHorizontal: nativeDefault.space.PX_8,
  alignItems: "center",
  gap: nativeDefault.space.PX_8,
};
let obj5 = {
  marginTop: nativeDefault.space.PX_24,
  marginHorizontal: nativeDefault.space.PX_8,
  alignItems: "center",
  gap: nativeDefault.space.PX_8,
};
obj2.buttonContainer = { marginTop: nativeDefault.space.PX_32, gap: nativeDefault.space.PX_8 };
obj2.imageGradientBackgroundContainer = {
  display: "flex",
  width: "100%",
  justifyContent: "center",
  alignItems: "center",
};
let obj6 = { marginTop: nativeDefault.space.PX_32, gap: nativeDefault.space.PX_8 };
obj2.imageGradientBackground = {
  width: "100%",
  marginHorizontal: nativeDefault.space.PX_16,
  borderRadius: nativeDefault.space.PX_12,
};
let obj7 = { width: "100%", marginHorizontal: nativeDefault.space.PX_16, borderRadius: nativeDefault.space.PX_12 };
obj2.imageInGradientBackground = { marginTop: nativeDefault.space.PX_32, marginBottom: nativeDefault.space.PX_32 };
let closure_21 = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting("modules/premium/roadblocks/native/views/PremiumUpsellActionSheet.tsx");

export default function PremiumUpsellActionSheet(analyticsLocations) {
  ({ featureName, legacyProps } = analyticsLocations);
  let analyticsLocations1 = analyticsLocations.analyticsLocations;
  if (analyticsLocations1 === undefined) {
    analyticsLocations1 = [];
  }
  analyticsLocations = undefined;
  let useTier0UpsellContent;
  let onViewAllPerks;
  closure_4 = undefined;
  const tmp = closure_21();
  const tmp3 = useTier0UpsellContent;
  items = [UserStore];
  const stateFromStores = legacyProps(useTier0UpsellContent[34]).useStateFromStores(items, () =>
    currentUser.getCurrentUser(),
  );
  analyticsLocations = analyticsLocations(useTier0UpsellContent[35])(analyticsLocations1).analyticsLocations;
  let obj = legacyProps(useTier0UpsellContent[34]);
  let initialUpsellKey;
  if (legacyProps != null) {
    initialUpsellKey = legacyProps.initialUpsellKey;
  }
  if (initialUpsellKey == null) {
    initialUpsellKey = legacyProps(tmp3[31]).getUpsellType(featureName);
    const tmp2Result = legacyProps(tmp3[31]);
  }
  const premiumUpsellConfig = legacyProps(useTier0UpsellContent[36]).usePremiumUpsellConfig(
    initialUpsellKey,
    analyticsLocations,
  );
  useTier0UpsellContent = premiumUpsellConfig.useTier0UpsellContent;
  onViewAllPerks = premiumUpsellConfig.onViewAllPerks;
  let obj2 = legacyProps(useTier0UpsellContent[36]);
  const tmp6 = analyticsLocations1;
  const premiumTrialOffer = legacyProps(tmp3[37]).usePremiumTrialOffer();
  legacyProps(tmp3[38]);
  let mobileRoadblockButtonText = null;
  if (!useTier0UpsellContent) {
    let obj3 = { subscriptionTier: TIER_2.TIER_2, trialOffer: premiumTrialOffer, discountOffer: tmp11 };
    mobileRoadblockButtonText = legacyProps(tmp3[39]).getMobileRoadblockButtonText(obj3);
    const tmp2Result16 = legacyProps(tmp3[39]);
  }
  const tmp2Result14 = legacyProps(tmp3[37]);
  const items1 = [ThemeStore];
  const stateFromStores1 = legacyProps(tmp3[34]).useStateFromStores(items1, () => theme.theme);
  const tmp2Result17 = legacyProps(tmp3[34]);
  const items2 = [SelectedGuildStore];
  const stateFromStores2 = legacyProps(tmp3[34]).useStateFromStores(items2, () => guildId.getGuildId());
  const tmp17 = useTier0UpsellContent ? closure_11.TIER_0 : closure_11.TIER_2;
  const tmp2Result18 = legacyProps(tmp3[34]);
  const token = legacyProps(tmp3[14]).useToken(tmp5(tmp3[13]).colors.EXPRESSIVE_GRADIENT_NITRO_GREEN_START);
  const tmp2Result19 = legacyProps(tmp3[14]);
  let str = "dark";
  const token1 = legacyProps(tmp3[14]).useToken(tmp5(tmp3[13]).colors.EXPRESSIVE_GRADIENT_NITRO_GREEN_END);
  if (stateFromStores1 === constants4.LIGHT) {
    str = "light";
  }
  const tmp2Result20 = legacyProps(tmp3[14]);
  const premiumTypeDisplayName = legacyProps(tmp3[15]).getPremiumTypeDisplayName(tmp17);
  let effectiveUploadLimit;
  if (featureName === legacyProps(tmp3[16]).EntitlementFeatureNames.INCREASED_FILE_UPLOAD_SIZE) {
    const tmp2Result22 = legacyProps(tmp3[17]);
    effectiveUploadLimit = tmp2Result22.getEffectiveUploadLimit(legacyProps(tmp3[18]).maxFileSize(stateFromStores2));
    const tmp2Result23 = legacyProps(tmp3[18]);
  }
  const obj4 = {};
  const obj5 = { title: null, description: null, analyticsPage: null, upsellType: null, image: null };
  const intl = legacyProps(tmp3[19]).intl;
  obj5.title = intl.string(legacyProps(tmp3[19]).t.jGDYF0);
  const intl2 = legacyProps(tmp3[19]).intl;
  obj5.description = intl2.formatToPlainString(legacyProps(tmp3[19]).t["fc+8uy"], {
    nitroTierName: premiumTypeDisplayName,
  });
  obj5.analyticsPage = constants3.PREMIUM_UPSELL_SOUNDBOARD_EVERYWHERE;
  obj5.upsellType = constants.SOUNDBOARD_EVERYWHERE_UPSELL;
  const tmp2Result21 = legacyProps(tmp3[15]);
  obj5.image = { uri: "https://cdn.discordapp.com/assets/premium/roadblocks/soundboard_" + str + ".png" };
  obj4[legacyProps(tmp3[16]).EntitlementFeatureNames.SOUNDBOARD_EVERYWHERE] = obj5;
  const obj7 = { title: null, description: null, analyticsPage: null, upsellType: null, illustration: null };
  const intl3 = legacyProps(tmp3[19]).intl;
  obj7.title = intl3.string(legacyProps(tmp3[19]).t.zY5PPb);
  const intl4 = legacyProps(tmp3[19]).intl;
  obj7.description = intl4.formatToPlainString(legacyProps(tmp3[19]).t["uukIF/"], {
    nitroTierName: premiumTypeDisplayName,
  });
  obj7.analyticsPage = constants3.PREMIUM_UPSELL_EMOJI_EVERYWHERE;
  obj7.upsellType = constants.EMOJI_EVERYWHERE_UPSELL;
  obj7.illustration = closure_18(legacyProps(tmp3[20]).ReactionsSpotIllustration, {
    width: 198,
    height: 132,
    accessible: false,
  });
  obj4[legacyProps(tmp3[16]).EntitlementFeatureNames.EMOJIS_EVERYWHERE] = obj7;
  const obj8 = { title: null, description: null, analyticsPage: null, upsellType: null, illustration: null };
  const intl5 = legacyProps(tmp3[19]).intl;
  obj8.title = intl5.string(legacyProps(tmp3[19]).t.Eukdgl);
  const intl6 = legacyProps(tmp3[19]).intl;
  obj8.description = intl6.string(legacyProps(tmp3[19]).t.sMmd7s);
  obj8.analyticsPage = constants3.PREMIUM_UPSELL_STICKERS_EVERYWHERE;
  obj8.upsellType = constants.STICKERS_EVERYWHERE_UPSELL;
  obj8.illustration = closure_18(legacyProps(tmp3[21]).StickersSpotIllustration, {
    width: 235,
    height: 132,
    accessible: false,
  });
  obj4[legacyProps(tmp3[16]).EntitlementFeatureNames.STICKERS_EVERYWHERE] = obj8;
  const obj9 = { title: null, description: null, analyticsPage: null, upsellType: null, image: null };
  const intl7 = legacyProps(tmp3[19]).intl;
  obj9.title = intl7.string(legacyProps(tmp3[19]).t["G+pngo"]);
  const obj10 = { children: null };
  const obj6 = { uri: "https://cdn.discordapp.com/assets/premium/roadblocks/soundboard_" + str + ".png" };
  obj10.children = legacyProps(tmp3[18]).fileUploadLimitRoadblockDescription({
    guildId: stateFromStores2,
    maxSize: effectiveUploadLimit,
  });
  obj9.description = closure_18(closure_19, obj10);
  obj9.analyticsPage = constants3.PREMIUM_UPSELL_FILE_UPLOAD;
  obj9.upsellType = constants.LARGER_FILE_UPLOAD_UPSELL;
  const tmp2Result24 = legacyProps(tmp3[18]);
  obj9.image = { uri: "https://cdn.discordapp.com/assets/premium/roadblocks/file_upload_" + str + "_v2.png" };
  obj4[legacyProps(tmp3[16]).EntitlementFeatureNames.INCREASED_FILE_UPLOAD_SIZE] = obj9;
  const obj12 = { title: null, description: null, analyticsPage: null, upsellType: null, illustration: null };
  const intl8 = legacyProps(tmp3[19]).intl;
  obj12.title = intl8.string(legacyProps(tmp3[19]).t.SI7R9I);
  const intl9 = legacyProps(tmp3[19]).intl;
  obj12.description = intl9.formatToPlainString(legacyProps(tmp3[19]).t.uGkSY2, {
    nitroTierName: premiumTypeDisplayName,
  });
  obj12.analyticsPage = constants3.PREMIUM_UPSELL_ANIMATED_EMOJI;
  obj12.upsellType = constants.ANIMATED_EMOJI_UPSELL;
  obj12.illustration = closure_18(legacyProps(tmp3[20]).ReactionsSpotIllustration, {
    width: 198,
    height: 132,
    accessible: false,
  });
  obj4[legacyProps(tmp3[16]).EntitlementFeatureNames.ANIMATED_EMOJIS] = obj12;
  const obj13 = { title: null, description: null, analyticsPage: null, upsellType: null, image: null };
  const intl10 = legacyProps(tmp3[19]).intl;
  obj13.title = intl10.string(legacyProps(tmp3[19]).t.p0I2Bk);
  const intl11 = legacyProps(tmp3[19]).intl;
  obj13.description = intl11.string(legacyProps(tmp3[19]).t.jBqF2k);
  obj13.analyticsPage = constants3.PREMIUM_UPSELL_CLIENT_THEMES;
  obj13.upsellType = constants.CLIENT_THEMES_UPSELL;
  obj13.image = analyticsLocations(tmp3[22]);
  obj4[legacyProps(tmp3[16]).EntitlementFeatureNames.CLIENT_THEMES] = obj13;
  const obj14 = { title: null, description: null, analyticsPage: null, upsellType: null, image: null };
  const intl12 = legacyProps(tmp3[19]).intl;
  obj14.title = intl12.string(legacyProps(tmp3[19]).t.TYFwcy);
  const intl13 = legacyProps(tmp3[19]).intl;
  obj14.description = intl13.string(legacyProps(tmp3[19]).t.HDt8ip);
  obj14.analyticsPage = constants3.PREMIUM_UPSELL_APP_ICONS;
  obj14.upsellType = constants.APP_ICON_UPSELL;
  obj14.image = analyticsLocations(tmp3[23]);
  obj4[legacyProps(tmp3[16]).EntitlementFeatureNames.APP_ICONS] = obj14;
  const obj15 = {
    title: null,
    showBetaBadge: true,
    description: null,
    analyticsPage: null,
    upsellType: null,
    illustration: null,
  };
  const intl14 = legacyProps(tmp3[19]).intl;
  obj15.title = intl14.formatToPlainString(legacyProps(tmp3[19]).t.GNoaxo, { premiumMax });
  const obj17 = { children: null };
  const intl15 = legacyProps(tmp3[19]).intl;
  obj17.children = intl15.format(legacyProps(tmp3[19]).t["1kFyto"], {
    premiumMax,
    onClick() {
      analyticsLocations(useTier0UpsellContent[24]).hideActionSheet(
        legacyProps(useTier0UpsellContent[25]).PREMIUM_UPSELL_ACTION_SHEET_KEY,
      );
      const obj = analyticsLocations(useTier0UpsellContent[24]);
      const result = legacyProps(useTier0UpsellContent[26]).showScheduledMessagesModal();
    },
  });
  obj15.description = closure_18(closure_19, obj17);
  obj15.analyticsPage = constants3.PREMIUM_UPSELL_SCHEDULED_MESSAGES;
  obj15.upsellType = constants.SCHEDULED_MESSAGES_MODAL_UPSELL;
  obj15.illustration = closure_18(legacyProps(tmp3[27]).NitroScheduleMessageSpotIllustration, {
    width: 198,
    height: 132,
    accessible: false,
  });
  obj4[legacyProps(tmp3[16]).EntitlementFeatureNames.SCHEDULED_MESSAGES] = obj15;
  const obj19 = {
    title: null,
    description: null,
    analyticsPage: null,
    upsellType: null,
    ImageComponent: null,
    imageGradientBackground: null,
  };
  const intl16 = legacyProps(tmp3[19]).intl;
  obj19.title = intl16.string(legacyProps(tmp3[19]).t.ETZQx5);
  const intl17 = legacyProps(tmp3[19]).intl;
  obj19.description = intl17.formatToPlainString(legacyProps(tmp3[19]).t["4nlpei"], {
    fps: ApplicationStreamFPS.FPS_60,
  });
  obj19.analyticsPage = constants3.PREMIUM_UPSELL_STREAM_HIGH_QUALITY;
  obj19.upsellType = constants.STREAM_QUALITY_UPSELL;
  obj19.ImageComponent = legacyProps(tmp3[28]).WhatYouLoseHdVideoImage;
  const obj21 = {
    colors: null,
    start: legacyProps(tmp3[29]).HorizontalGradient.START,
    end: legacyProps(tmp3[29]).HorizontalGradient.END,
  };
  const items3 = [token, token1];
  obj21.colors = items3;
  obj19.imageGradientBackground = obj21;
  obj4[legacyProps(tmp3[16]).EntitlementFeatureNames.STREAM_HIGH_QUALITY] = obj19;
  const obj22 = {
    title: null,
    description: null,
    analyticsPage: null,
    upsellType: null,
    illustration: null,
    primaryCtaVariant: "experimental_premium-primary",
    hideSecondaryCta: true,
  };
  const intl18 = legacyProps(tmp3[19]).intl;
  obj22.title = intl18.string(legacyProps(tmp3[19]).t.rTY76D);
  const intl19 = legacyProps(tmp3[19]).intl;
  obj22.description = intl19.string(legacyProps(tmp3[19]).t["2LCxoj"]);
  obj22.analyticsPage = constants3.PREMIUM_UPSELL_PROFILE_CUSTOMIZATION;
  obj22.upsellType = constants.CUSTOM_PROFILE_UPSELL;
  obj22.illustration = closure_18(legacyProps(tmp3[30]).ProfileEffectsAbstractUI, { accessible: false });
  obj4[legacyProps(tmp3[16]).EntitlementFeatureNames.PROFILE_PREMIUM_FEATURES] = obj22;
  closure_4 = tmp23;
  const obj11 = { uri: "https://cdn.discordapp.com/assets/premium/roadblocks/file_upload_" + str + "_v2.png" };
  const obj16 = { premiumMax };
  const obj18 = {
    premiumMax,
    onClick() {
      analyticsLocations(useTier0UpsellContent[24]).hideActionSheet(
        legacyProps(useTier0UpsellContent[25]).PREMIUM_UPSELL_ACTION_SHEET_KEY,
      );
      const obj = analyticsLocations(useTier0UpsellContent[24]);
      const result = legacyProps(useTier0UpsellContent[26]).showScheduledMessagesModal();
    },
  };
  const obj20 = { fps: ApplicationStreamFPS.FPS_60 };
  const items4 = [AccessibilityStore];
  const items5 = [obj4[featureName], analyticsLocations, useTier0UpsellContent, legacyProps];
  const stateFromStores3 = legacyProps(tmp3[34]).useStateFromStores(items4, () => useReducedMotion.useReducedMotion);
  const effect = onViewAllPerks.useEffect(() => {
    let analyticsProperties;
    if (legacyProps != null) {
      analyticsProperties = legacyProps.analyticsProperties;
    }
    const obj2 = {};
    const merged = Object.assign(analyticsProperties);
    let upsellType;
    if (closure_4 != null) {
      upsellType = closure_4.upsellType;
    }
    obj2.type = upsellType;
    let analyticsPage;
    if (closure_4 != null) {
      analyticsPage = closure_4.analyticsPage;
    }
    obj2.location = { page: analyticsPage };
    obj2.location_stack = analyticsLocations;
    const obj = AnalyticsUtilsDefault;
    obj2.sku_id = PremiumUtils.castPremiumSubscriptionAsSkuId(useTier0UpsellContent ? TIER_2.TIER_0 : TIER_2.TIER_2);
    guildId = RTCConnectionStore.getGuildId();
    if (guildId == null) {
      guildId = null;
    }
    obj2.voice_guild_id = guildId;
    obj.track(constants2.PREMIUM_UPSELL_VIEWED, obj2);
  }, items5);
  const tmp26 = analyticsLocations(tmp3[41])(
    useTier0UpsellContent,
    onViewAllPerks,
    obj4[featureName].analyticsPage,
    undefined,
    tmp6,
  );
  const loading = tmp26.loading;
  [][0] = onViewAllPerks;
  let tmp22Result4 = null;
  if (null != obj4[featureName]) {
    const obj23 = { pageConfig: tmp23, styles: tmp, useReducedMotion: stateFromStores3 };
    const items6 = [closure_18(PremiumUpsellHero, obj23), ,];
    const obj24 = { style: tmp.textContainer, children: null };
    let tmp22Result = null;
    if (true === tmp23.showBetaBadge) {
      const obj25 = { size: legacyProps(tmp3[44]).BetaSizes.SMALL, gradient: true, style: tmp.betaTag };
      tmp22Result = closure_18(tmp5(tmp3[44]), obj25);
      const tmp5Result = tmp5(tmp3[44]);
    }
    const items7 = [tmp22Result, ,];
    const obj26 = {
      style: tmp.text,
      variant: "heading-lg/semibold",
      accessibilityRole: "header",
      children: tmp23.title,
    };
    items7[1] = closure_18(legacyProps(tmp3[45]).Text, obj26);
    const obj27 = { style: null, variant: "body-sm/normal", children: null };
    const items8 = [,];
    ({ text: arr10[0], description: arr10[1] } = tmp);
    obj27.style = items8;
    obj27.children = tmp23.description;
    items7[2] = closure_18(legacyProps(tmp3[45]).Text, obj27);
    obj24.children = items7;
    items6[1] = closure_20(closure_4, obj24);
    const obj28 = { style: tmp.buttonContainer, children: null };
    const obj29 = { loading, onPress: null, text: null, icon: null, variant: null };
    let onPress = null;
    if (!loading) {
      onPress = tmp26.onPress;
    }
    obj29.onPress = onPress;
    if (useTier0UpsellContent) {
      const intl21 = legacyProps(tmp3[19]).intl;
      mobileRoadblockButtonText = intl21.string(legacyProps(tmp3[19]).t.cM8bbx);
    } else if (mobileRoadblockButtonText == null) {
      const intl20 = legacyProps(tmp3[19]).intl;
      mobileRoadblockButtonText = intl20.string(legacyProps(tmp3[19]).t["8x0jKT"]);
    }
    obj29.text = mobileRoadblockButtonText;
    obj29.icon = tmp5(tmp3[47]);
    let primaryCtaVariant = tmp23.primaryCtaVariant;
    if (primaryCtaVariant == null) {
      let str2 = "primary";
      if (tmp2Result26.isExpressionPickerUpsellFeature(featureName)) {
        let str3 = "experimental_premium-primary";
        if (useTier0UpsellContent) {
          str3 = "experimental_premium-basic";
        }
        str2 = str3;
      }
      primaryCtaVariant = str2;
      tmp2Result26 = legacyProps(tmp3[31]);
    }
    obj29.variant = primaryCtaVariant;
    const items9 = [closure_18(legacyProps(tmp3[46]).Button, obj29)];
    const hideSecondaryCta = tmp23.hideSecondaryCta;
    let tmp22Result3 = !hideSecondaryCta;
    if (!hideSecondaryCta) {
      const obj30 = { variant: "secondary", text: null, onPress: null };
      const intl22 = legacyProps(tmp3[19]).intl;
      obj30.text = intl22.string(legacyProps(tmp3[19]).t.PcTCB7);
      obj30.onPress = tmp27;
      tmp22Result3 = closure_18(legacyProps(tmp3[46]).Button, obj30);
    }
    const obj31 = { startExpanded: true, children: null };
    const obj32 = { children: null };
    items9[1] = tmp22Result3;
    obj28.children = items9;
    items6[2] = closure_20(closure_4, obj28);
    obj32.children = items6;
    obj31.children = closure_20(closure_4, obj32);
    tmp22Result4 = closure_18(legacyProps(tmp3[43]).ActionSheet, obj31);
  }
  return tmp22Result4;
}
