// discord_app/modules/quests/native/QuestCard.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import PlatformUtils from "../../../utils/PlatformUtils.tsx";
import asyncRequireImpl from "../../../../_runtime/02126_asyncRequireImpl.js";
import ColorUtils from "../../../utils/ColorUtils.tsx";
import design_shared from "../../../../discord_common/js/packages/design/shared.tsx";
import ActionSheetActionCreatorsDefault from "../../action_sheet/native/ActionSheetActionCreators.tsx";
import Text_Text from "../../../design/components/Text/native/Text.tsx";
import MonitoringAgentDefault from "../../monitoring/MonitoringAgent.tsx";
import MetricEvents from "../../../../discord_common/js/shared/shared-constants/MetricEvents.tsx";
import AdCreativeType from "../../../../discord_common/js/shared/shared-constants/AdCreativeType.tsx";
import OrbsIcon from "../../../design/components/Icon/native/redesign/generated/OrbsIcon.tsx";
import QuestUtils from "QuestUtils.native.tsx";
import captureAdUserAction from "../../ads/analytics/captureAdUserAction.tsx";
import AnalyticsTypes from "../lib/analytics/AnalyticsTypes.tsx";
import captureAdUserActionTypes from "../../ads/analytics/captureAdUserActionTypes.tsx";
import AssetUtils from "../lib/AssetUtils.tsx";
import QuestPlatformUtils from "../utils/QuestPlatformUtils.tsx";
import openQuestAccessSuspendedBottomSheetDefault from "openQuestAccessSuspendedBottomSheet.tsx";
import openVideoQuestModalDefault from "VideoQuestModal/openVideoQuestModal.tsx";
import VideoQuestModal from "VideoQuestModal/VideoQuestModal.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import UserStore from "../../../stores/UserStore.tsx";
import QuestStore from "../QuestStore.tsx";

const require = globalThis.__r;

require = fn;
get_ActivityIndicator = fn(17);
({ StyleSheet, View: closure_6 } = get_ActivityIndicator);
let QuestsExperimentLocations = fn(6176).QuestsExperimentLocations;
const Constants = fn(1082);
({ NOOP: closure_10, Fonts } = Constants);
const jsxProd = fn(21);
({ jsx: closure_11, jsxs: closure_12, Fragment: map1 } = jsxProd);
let PX_64 = nativeDefault.space.PX_64;
let createStyles = fn(5310);
let result = createStyles.experimental_createToken((theme) => {
  theme = theme.theme;
  const internal = nativeDefault.internal;
  colors = nativeDefault.colors;
  const semanticColor = internal.resolveSemanticColor(
    theme,
    design_shared.isThemeDark(theme) ? colors.BACKGROUND_SURFACE_HIGH : colors.BLACK,
  );
  const isThemeDarkResult = design_shared.isThemeDark(theme);
  return ColorUtils.hexOpacityToRgba(semanticColor, 0);
});
createStyles = fn(5310);
let result1 = createStyles.experimental_createToken((theme) => {
  theme = theme.theme;
  const isThemeDarkResult = design_shared.isThemeDark(theme);
  const internal = nativeDefault.internal;
  colors = nativeDefault.colors;
  const semanticColor = internal.resolveSemanticColor(
    theme,
    isThemeDarkResult ? colors.BACKGROUND_SURFACE_HIGH : colors.BLACK,
  );
  let num = 0.5;
  if (isThemeDarkResult) {
    num = 0.8;
  }
  return ColorUtils.hexOpacityToRgba(semanticColor, num);
});
createStyles = fn(5310);
let result2 = createStyles.experimental_createToken((theme) => {
  colors = nativeDefault.colors;
  return design_shared.isThemeDark(theme.theme) ? colors.BACKGROUND_SURFACE_HIGH : colors.BLACK;
});
const PX_16 = nativeDefault.space.PX_16;
createStyles = fn(5310);
let obj = {
  container: {
    position: "relative",
    padding: 0,
    borderRadius: nativeDefault.radii.sm,
    backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
    marginBottom: nativeDefault.space.PX_16,
    overflow: "hidden",
  },
  heroContainer: null,
  heroImg: null,
  heroLinearGradientOverlay: null,
  previewBadge: null,
  previewBadgeText: null,
  rewardImgContainer: null,
  heroFooterContainer: null,
  heroFooterLeftContainer: null,
  gameLogoContainer: null,
  promotedByRow: null,
  shrinkableText: null,
  detailsWrapper: null,
  detailsContainer: null,
  questName: null,
  bodyContainer: null,
  subtitleRow: null,
  rewardSubtitleRow: null,
  orbWithAmountRow: null,
  detailsTextContainer: null,
  buttonContainers: null,
  equalWidthContainer: null,
};
let obj6 = {
  position: "relative",
  padding: 0,
  borderRadius: nativeDefault.radii.sm,
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
  marginBottom: nativeDefault.space.PX_16,
  overflow: "hidden",
};
obj.heroContainer = {
  display: "flex",
  flexDirection: "column",
  justifyContent: "flex-end",
  padding: nativeDefault.space.PX_12,
};
let merged = Object.assign(StyleSheet.absoluteFillObject);
obj.heroImg = { resizeMode: "cover" };
obj.heroLinearGradientOverlay = StyleSheet.absoluteFillObject;
const rect = {
  position: "absolute",
  top: nativeDefault.space.PX_8,
  right: nativeDefault.space.PX_8,
  backgroundColor: nativeDefault.colors.BACKGROUND_BRAND,
  padding: nativeDefault.space.PX_4,
  borderRadius: nativeDefault.radii.sm,
};
let merged1 = Object.assign(nativeDefault.shadows.SHADOW_LOW);
obj.previewBadge = rect;
obj.previewBadgeText = { textTransform: "uppercase" };
let size = { height: 64, width: 64, marginRight: nativeDefault.space.PX_12 };
obj.rewardImgContainer = size;
obj.heroFooterContainer = {
  display: "flex",
  flexDirection: "row",
  flexWrap: "wrap",
  justifyContent: "space-between",
  alignItems: "flex-end",
};
obj.heroFooterLeftContainer = { display: "flex", flexDirection: "column", alignItems: "flex-start", flexShrink: 1 };
let size1 = { width: 120, height: PX_64 + nativeDefault.space.PX_4 };
obj.gameLogoContainer = size1;
let obj7 = { display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: nativeDefault.space.PX_12 };
let obj8 = { resizeMode: "cover" };
obj.promotedByRow = {
  flexDirection: "row",
  alignItems: "center",
  flexWrap: "wrap",
  columnGap: nativeDefault.space.PX_4,
  rowGap: nativeDefault.space.PX_4,
};
obj.shrinkableText = { flexShrink: 1 };
let obj9 = {
  flexDirection: "row",
  alignItems: "center",
  flexWrap: "wrap",
  columnGap: nativeDefault.space.PX_4,
  rowGap: nativeDefault.space.PX_4,
};
obj.detailsWrapper = { display: "flex", padding: nativeDefault.space.PX_12 };
obj.detailsContainer = { display: "flex", flexDirection: "row" };
let obj10 = { display: "flex", padding: nativeDefault.space.PX_12 };
obj.questName = {
  marginBottom: nativeDefault.space.PX_4,
  fontSize: 12,
  lineHeight: 16,
  fontFamily: Fonts.PRIMARY_BOLD,
  letterSpacing: 0.2,
  textTransform: "uppercase",
};
let obj11 = {
  marginBottom: nativeDefault.space.PX_4,
  fontSize: 12,
  lineHeight: 16,
  fontFamily: Fonts.PRIMARY_BOLD,
  letterSpacing: 0.2,
  textTransform: "uppercase",
};
obj.bodyContainer = { display: "flex", flexDirection: "column", gap: nativeDefault.space.PX_4 };
let obj12 = { display: "flex", flexDirection: "column", gap: nativeDefault.space.PX_4 };
obj.subtitleRow = {
  flexDirection: "row",
  alignItems: "center",
  rowGap: nativeDefault.space.PX_4,
  columnGap: nativeDefault.space.PX_8,
  flexWrap: "wrap",
};
obj.rewardSubtitleRow = { flexDirection: "row", alignItems: "center", flexWrap: "wrap", flexShrink: 1 };
obj.orbWithAmountRow = { flexDirection: "row", alignItems: "center", flexShrink: 1 };
obj.detailsTextContainer = { flex: 1, justifyContent: "center" };
let obj13 = {
  flexDirection: "row",
  alignItems: "center",
  rowGap: nativeDefault.space.PX_4,
  columnGap: nativeDefault.space.PX_8,
  flexWrap: "wrap",
};
obj.buttonContainers = {
  borderTopWidth: 1,
  borderTopColor: nativeDefault.colors.BORDER_SUBTLE,
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  padding: nativeDefault.space.PX_12,
};
obj.equalWidthContainer = { flexBasis: 0, flexGrow: 1, flexShrink: 1 };
let closure_16 = createStyles.createStyles(obj);
createStyles = fn(5310);
let closure_17 = createStyles.createStyleProperties({
  gradientStart: result,
  gradientMid: result1,
  gradientEnd: result2,
});
let obj14 = {
  borderTopWidth: 1,
  borderTopColor: nativeDefault.colors.BORDER_SUBTLE,
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  padding: nativeDefault.space.PX_12,
};
size = fn(2);
let result3 = size.fileFinishedImporting("modules/quests/native/QuestCard.tsx");

export const ESTIMATED_CARD_HEIGHT = 348;
export const QuestCard = noop.memo(function QuestCard(questContent) {
  function showQuestBottomSheet() {
    ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(17359, dependencyMap.paths), "QuestBottomSheet", {
      questId: quest.id,
      questContentPosition,
      sourceQuestContent,
    });
  }
  function handleViewRequirements() {
    const obj = captureAdUserAction;
    obj.captureAdUserAction({
      type: captureAdUserActionTypes.AdUserActionType.CLICK_INTERNAL,
      adCreativeType: AdCreativeType.AdCreativeType.QUEST,
      adCreativeId: quest.id,
      questContentCTA: AnalyticsTypes.QuestContentCTA.VIEW_REQUIREMENTS,
      surfaceId: QUEST_HOME_MOBILE,
      sourceQuestContent,
      impressionId: getQuestImpressionId(),
    });
    const obj2 = {
      type: captureAdUserActionTypes.AdUserActionType.CLICK_INTERNAL,
      adCreativeType: AdCreativeType.AdCreativeType.QUEST,
      adCreativeId: quest.id,
      questContentCTA: AnalyticsTypes.QuestContentCTA.VIEW_REQUIREMENTS,
      surfaceId: QUEST_HOME_MOBILE,
      sourceQuestContent,
      impressionId: getQuestImpressionId(),
    };
    ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(17359, dependencyMap.paths), "QuestBottomSheet", {
      questId: quest.id,
      questContentPosition,
      sourceQuestContent,
    });
  }
  ({ onLayout: closure_0, quest } = questContent);
  let QUEST_HOME_MOBILE = questContent.questContent;
  if (undefined === QUEST_HOME_MOBILE) {
    QUEST_HOME_MOBILE = require("QuestTypes").QuestContent.QUEST_HOME_MOBILE;
  }
  ({ questContentPosition: asyncGeneratorStep, sourceQuestContent } = questContent);
  const isRewardVisible = questContent.isRewardVisible;
  const tmp4 = _require;
  let tmp5 = QUEST_HOME_MOBILE;
  noop = require("getQuestLogger").getQuestLogger({ quest, location: QuestsExperimentLocations.QUEST_HOME_MOBILE });
  let obj = require("getQuestLogger");
  let obj2 = { quest, location: QuestsExperimentLocations.QUEST_HOME_MOBILE };
  const tmp3 = undefined === isRewardVisible || isRewardVisible;
  closure_6 = require("AnalyticsHooks").useTrackQuestContentClickedWithImpression();
  let obj3 = require("AnalyticsHooks");
  const questTaskDetails = require("hooks/QuestHooks").useQuestTaskDetails(quest);
  let obj4 = require("hooks/QuestHooks");
  const userStatus = quest.userStatus;
  let enrolledAt;
  if (userStatus != null) {
    enrolledAt = userStatus.enrolledAt;
  }
  const tmp10 = closure_16();
  const authStore = tmp10;
  let obj5 = require("hooks/QuestHooks");
  const tmp9 = null != enrolledAt;
  const isFocused = tmp4(tmp5[17]).useIsFocused();
  let tmp12 = !isFocused;
  if (isFocused) {
    tmp12 = !tmp3;
  }
  const diff = quest(tmp5[18])().width - 2 * hasWatchVideoOnMobileTasks;
  QuestStore = diff;
  let result = 0.2803030303030303 * diff;
  QuestsExperimentLocations = result;
  items = [quest, diff, result];
  const memo = noop.useMemo(() => {
    const questAsset = AssetUtils.getQuestAsset(quest, AssetUtils.QuestAssetType.HERO);
    const obj2 = {};
    const merged = Object.assign(questAsset);
    const obj3 = AssetUtils;
    if (questAsset.isAnimated) {
      const size = { assetUrl: questAsset.url, width: diff, height: result };
      let url = obj3.getScaledFirstFrameImageUrl(size);
      if (url == null) {
        url = questAsset.url;
      }
      obj2.url = url;
      let tmp5 = obj2;
    } else {
      const size1 = { assetUrl: questAsset.url, width: diff, height: result };
      obj2.url = obj3.getScaledImageUrl(size1);
      tmp5 = obj2;
    }
    return tmp5;
  }, items);
  const tmp14 = hasWatchVideoOnMobileTasks;
  const tmp4Result = tmp4(tmp5[17]);
  const questGameLogotypeAssetUrl = tmp4(tmp5[20]).useQuestGameLogotypeAssetUrl(quest);
  const tmp4Result42 = tmp4(tmp5[20]);
  ({ gradientEnd, gradientStart, gradientMid } = product());
  const tmp19 = product();
  let items1 = [quest.id];
  const tmp20 = sourceQuestContent(tmp4(tmp5[21]).useRecyclingState(null, items1), 2);
  const onPress = tmp20[0];
  closure_11 = tmp22;
  let items2 = [tmp20[1]];
  const callback = noop.useCallback(() => {
    closure_11(false);
  }, items2);
  let items3 = [onPress, quest.id, QUEST_HOME_MOBILE];
  const effect = noop.useEffect(() => {
    if (false === first) {
      const obj2 = { name: MetricEvents.MetricEvents.QUEST_CONTENT_RENDERING_FAILURE, tags: null };
      const _HermesInternal = HermesInternal;
      items = ["quest_id:" + quest.id, ,];
      const obj = MonitoringAgentDefault;
      const _HermesInternal2 = HermesInternal;
      items[1] = "quest_content:" + AnalyticsTypes.getQuestContentName(QUEST_HOME_MOBILE);
      items[2] = "reason:asset_loading_error";
      obj2.tags = items;
      obj.increment(obj2);
    }
  }, items3);
  const tmp4Result43 = tmp4(tmp5[21]);
  const items4 = [authStore];
  const stateFromStores = tmp4(tmp5[25]).useStateFromStores(items4, () => authStore.getCurrentUser());
  const tmp4Result44 = tmp4(tmp5[25]);
  const defaultRewardNameWithArticle = tmp4(tmp5[26]).getDefaultRewardNameWithArticle(quest.config, stateFromStores);
  const tmp4Result45 = tmp4(tmp5[26]);
  const items5 = [QuestStore];
  const stateFromStoresObject = tmp4(tmp5[25]).useStateFromStoresObject(items5, () => ({
    reward: QuestStore.getRewards(quest.id),
    isFetchingRewardCode: QuestStore.isFetchingRewardCode(quest.id),
    isClaimingReward: QuestStore.isClaimingReward(quest.id),
    isEnrolling: QuestStore.isEnrolling(quest.id),
    questEnrollmentBlockedUntil: QuestStore.questEnrollmentBlockedUntil,
  }));
  ({ isFetchingRewardCode, isClaimingReward, questEnrollmentBlockedUntil } = stateFromStoresObject);
  const tmp4Result46 = tmp4(tmp5[25]);
  const userStatus2 = quest.userStatus;
  let completedAt;
  if (userStatus2 != null) {
    completedAt = userStatus2.completedAt;
  }
  const questFormattedDate = tmp4(tmp5[16]).useQuestFormattedDate(completedAt, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const tmp4Result47 = tmp4(tmp5[16]);
  const hasWatchVideoTasksResult = tmp4(tmp5[27]).hasWatchVideoTasks(quest);
  PX_64 = hasWatchVideoTasksResult;
  const tmp4Result48 = tmp4(tmp5[27]);
  hasWatchVideoOnMobileTasks = tmp4(tmp5[20]).useHasWatchVideoOnMobileTasks(quest.config);
  const userStatus3 = quest.userStatus;
  let enrolledAt1;
  if (userStatus3 != null) {
    enrolledAt1 = userStatus3.enrolledAt;
  }
  const userStatus4 = quest.userStatus;
  let completedAt1;
  if (userStatus4 != null) {
    completedAt1 = userStatus4.completedAt;
  }
  let tmp102Result10 = null != completedAt1;
  const userStatus5 = quest.userStatus;
  let claimedAt;
  if (userStatus5 != null) {
    claimedAt = userStatus5.claimedAt;
  }
  closure_16 = tmp38;
  const tmp4Result49 = tmp4(tmp5[20]);
  const isQuestExpiredResult = tmp4(tmp5[28]).isQuestExpired(quest);
  const tmp4Result50 = tmp4(tmp5[28]);
  const isQuestExpiredButWithinThirtyDayLookback = tmp4(tmp5[29]).getIsQuestExpiredButWithinThirtyDayLookback(quest);
  const tmp4Result51 = tmp4(tmp5[29]);
  const tmp4Result52 = tmp4(tmp5[30]);
  const tmp41 = quest(tmp5[31])();
  const isThemeDarkResult = tmp4(tmp5[11]).isThemeDark(tmp41);
  const tmp4Result53 = tmp4(tmp5[11]);
  const result1 = tmp4(tmp5[26]).hasCollectiblesQuestReward(quest.config);
  const tmp4Result54 = tmp4(tmp5[26]);
  let skuId = null;
  if (result1) {
    skuId = null;
    if (tmp102Result10) {
      skuId = tmp4Result52.getDefaultReward(quest.config).skuId;
    }
  }
  const fetchCollectiblesProduct = tmp4(tmp5[32]).useFetchCollectiblesProduct(skuId);
  product = fetchCollectiblesProduct.product;
  const isFetching = fetchCollectiblesProduct.isFetching;
  const tmp4Result55 = tmp4(tmp5[32]);
  const items6 = [authStore];
  const currentUserHasVerifiedEmailOrPhone = tmp4(tmp5[25]).useStateFromStores(items6, () => {
    const currentUser = authStore.getCurrentUser();
    result = undefined;
    if (currentUser != null) {
      result = currentUser.hasVerifiedEmailOrPhone();
    }
    return result;
  });
  const tmp4Result56 = tmp4(tmp5[25]);
  const items7 = [authStore];
  const currentUserHasVerifiedEmail = tmp4(tmp5[25]).useStateFromStores(items7, () => {
    const currentUser = authStore.getCurrentUser();
    let verified;
    if (currentUser != null) {
      verified = currentUser.verified;
    }
    return verified;
  });
  const tmp4Result57 = tmp4(tmp5[25]);
  const mobileActivityQuest = tmp4(tmp5[20]).useMobileActivityQuest(quest);
  const isMobileActivityQuest = mobileActivityQuest.isMobileActivityQuest;
  const launchMobileActivity = mobileActivityQuest.launchMobileActivity;
  const tmp4Result58 = tmp4(tmp5[20]);
  const token = tmp4(tmp5[33]).useToken(quest(tmp5[9]).colors.BACKGROUND_BASE_LOWER);
  const tmp4Result59 = tmp4(tmp5[33]);
  const token1 = tmp4(tmp5[33]).useToken(quest(tmp5[9]).colors.BACKGROUND_BASE_LOW);
  const tmp4Result60 = tmp4(tmp5[33]);
  let tmp50 = null != questEnrollmentBlockedUntil;
  const token2 = tmp4(tmp5[33]).useToken(quest(tmp5[9]).colors.BACKGROUND_BASE_LOWEST);
  if (tmp50) {
    tmp50 = !tmp34;
  }
  if (tmp50) {
    tmp50 = !tmp102Result10;
  }
  if (tmp50) {
    tmp50 = !tmp38;
  }
  const tmp4Result61 = tmp4(tmp5[33]);
  const isQuestAccessSuspended = tmp4(tmp5[16]).useIsQuestAccessSuspended();
  let obj6 = {
    disabled: true,
    onPressDisabled() {
      closure_6({
        questId: quest.id,
        questContent: QUEST_HOME_MOBILE,
        questContentCTA: AnalyticsTypes.QuestContentCTA.QUEST_ACCESS_SUSPENDED,
        sourceQuestContent,
      });
      openQuestAccessSuspendedBottomSheetDefault();
    },
  };
  const tmp4Result62 = tmp4(tmp5[16]);
  const questFormattedDate1 = tmp4(tmp5[16]).useQuestFormattedDate(quest.config.expiresAt, {
    month: "numeric",
    day: "numeric",
  });
  const tmp4Result63 = tmp4(tmp5[16]);
  const getQuestImpressionId = tmp4(tmp5[35]).useGetQuestImpressionId();
  const items8 = [quest, QUEST_HOME_MOBILE, getQuestImpressionId, sourceQuestContent];
  const callback1 = obj7.useCallback(() => {
    const obj = QuestPlatformUtils;
    obj.openGameLinkDirectly(quest, {
      content: QUEST_HOME_MOBILE,
      ctaContent: AnalyticsTypes.QuestContentCTA.OPEN_GAME_LINK,
      impressionId: getQuestImpressionId(),
      sourceQuestContent,
    });
  }, items8);
  const tmp4Result64 = tmp4(tmp5[35]);
  const primaryCtaCopy = tmp4(tmp5[43]).usePrimaryCtaCopy({
    quest,
    application: mobileActivityQuest.questApplication,
    shortText: true,
  });
  const tmp4Result65 = tmp4(tmp5[43]);
  _require = undefined;
  const ctaLink = tmp4(tmp5[30]).getCtaLink(quest.config);
  if (null != product) {
    const styles2 = product.styles;
    let buttonColors;
    if (styles2 != null) {
      buttonColors = styles2.buttonColors;
    }
    if (buttonColors == null) {
      buttonColors = [];
    }
    let obj8 = { buttonColors, confettiColors: null, backgroundColors: null };
    const styles = product.styles;
    let confettiColors;
    if (styles != null) {
      confettiColors = styles.confettiColors;
    }
    if (confettiColors == null) {
      confettiColors = [];
    }
    obj8.confettiColors = confettiColors;
    const items9 = [quest(tmp5[44])(token1), quest(tmp5[44])(token), quest(tmp5[44])(token2)];
    obj8.backgroundColors = items9;
    product.styles = obj8;
  }
  let tmp102Result8 = "" !== ctaLink;
  if (null != claimedAt) {
    const MobileQuestRewardButtonToSecondaryButtonExperiment = tmp4(
      tmp5[45],
    ).MobileQuestRewardButtonToSecondaryButtonExperiment;
    let obj9 = { location: tmp6.QUEST_HOME_MOBILE };
    if (!MobileQuestRewardButtonToSecondaryButtonExperiment.getConfig(obj9).enabled) {
      let obj10 = { text: null, loading: null, onPress: null };
      const intl5 = tmp4(tmp5[46]).intl;
      obj10.text = intl5.string(tmp4(tmp5[46]).t.vTgCWx);
      obj10.loading = isFetching;
      obj10.onPress = function onPress() {
        const obj = captureAdUserAction;
        obj.captureAdUserAction({
          type: captureAdUserActionTypes.AdUserActionType.CLICK_INTERNAL,
          adCreativeType: AdCreativeType.AdCreativeType.QUEST,
          adCreativeId: quest.id,
          questContentCTA: AnalyticsTypes.QuestContentCTA.SHOW_REWARD,
          surfaceId: QUEST_HOME_MOBILE,
          sourceQuestContent,
          impressionId: getQuestImpressionId(),
        });
        const obj2 = {
          type: captureAdUserActionTypes.AdUserActionType.CLICK_INTERNAL,
          adCreativeType: AdCreativeType.AdCreativeType.QUEST,
          adCreativeId: quest.id,
          questContentCTA: AnalyticsTypes.QuestContentCTA.SHOW_REWARD,
          surfaceId: QUEST_HOME_MOBILE,
          sourceQuestContent,
          impressionId: getQuestImpressionId(),
        };
        QuestUtils.viewReward({
          product,
          quest,
          questContent: QUEST_HOME_MOBILE,
          questContentPosition,
          sourceQuestContent,
        });
      };
    }
    let obj11 = {
      text: quest.config.ctaConfig.buttonLabel,
      variant: "secondary",
      onPress() {
        callback1();
      },
    };
    obj10 = obj11;
  } else {
    if (tmp102Result10) {
      if (isQuestExpiredResult) {
        const intl6 = tmp4(tmp5[46]).intl;
        let obj12 = { questName: quest.config.messages.questName };
        const formatToPlainStringResult = intl6.formatToPlainString(tmp4(tmp5[46]).t.EAYZAr, obj12);
        const result2 = tmp4(tmp5[26]).hasVirtualCurrencyReward(quest.config);
        const tmp4Result67 = tmp4(tmp5[26]);
        const questOrbMultiplierEligibility = tmp4(tmp5[51]).useQuestOrbMultiplierEligibility();
        const tmp4Result68 = tmp4(tmp5[51]);
        let shouldShowBonusOrbsUX = tmp4(tmp5[16]).useShouldShowBonusOrbsUX(quest, questOrbMultiplierEligibility);
        let tmp84 = shouldShowBonusOrbsUX;
        if (shouldShowBonusOrbsUX) {
          tmp84 = questOrbMultiplierEligibility === tmp4(tmp5[52]).QuestOrbMultiplierEligibilityType.NITRO;
        }
        const userStatus6 = quest.userStatus;
        let orbQuantityClaimed;
        if (userStatus6 != null) {
          orbQuantityClaimed = userStatus6.orbQuantityClaimed;
        }
        if (orbQuantityClaimed == null) {
          orbQuantityClaimed = tmp4(tmp5[26]).getVirtualCurrencyRewardOrbQuantity(quest.config);
          const tmp4Result70 = tmp4(tmp5[26]);
        }
        const tmp4Result69 = tmp4(tmp5[16]);
        const questOrbRewardQuantityForUser = tmp4(tmp5[26]).getQuestOrbRewardQuantityForUser(
          quest.config,
          stateFromStores,
        );
        const tmp4Result71 = tmp4(tmp5[26]);
        const defaultRewardName = tmp4(tmp5[26]).getDefaultRewardName(quest.config, stateFromStores);
        const tmp4Result72 = tmp4(tmp5[26]);
        const fontScale = tmp4(tmp5[53]).useFontScale();
        const tmp4Result73 = tmp4(tmp5[53]);
        const scaledTextLineHeight = tmp4(tmp5[54]).useScaledTextLineHeight("body-md/semibold");
        const tmp4Result75 = tmp4(tmp5[43]);
        const _Math = Math;
        const questDescription = tmp4Result75.useQuestDescription(
          quest,
          sourceQuestContent,
          tmp6.QUEST_HOME_MOBILE,
          tmp4(tmp5[55]).GameProfileSources.QuestHome,
        );
        const result3 = 16 * Math.min(fontScale, 1.3);
        const items10 = [
          tmp38,
          result2,
          questOrbRewardQuantityForUser,
          orbQuantityClaimed,
          defaultRewardName,
          defaultRewardNameWithArticle,
          result3,
          scaledTextLineHeight,
          ,
          ,
        ];
        ({ orbWithAmountRow: arr13[8], rewardSubtitleRow: arr13[9], shrinkableText: arr13[10] } = tmp10);
        let tmp97 = isQuestExpiredResult;
        const memo1 = obj7.useMemo(() => {
          let num = 0;
          if (obj.isAndroid()) {
            num = 16 / scaledTextLineHeight;
          }
          result = result3 / 8;
          const obj2 = {
            variant: "body-md/semibold",
            color: "mobile-text-heading-primary",
            style: authStore.shrinkableText,
          };
          const size = { width: result3, height: result3, marginRight: result, marginTop: 0, transform: null };
          items = [{ translateY: num }];
          size.transform = items;
          if (closure_16) {
            if (result2) {
              const obj3 = { style: authStore.orbWithAmountRow, children: null };
              const obj4 = { size: "custom", color: "mobile-text-heading-primary", style: size };
              const items1 = [closure_2_11(OrbsIcon.OrbsIcon, obj4), ,];
              const obj5 = { style: null };
              const obj6 = { width: result };
              obj5.style = obj6;
              items1[1] = closure_2_11(timestampProducer, obj5);
              const obj7 = {};
              const merged = Object.assign(obj2);
              const intl4 = util.intl;
              let num4 = orbQuantityClaimed;
              if (orbQuantityClaimed == null) {
                num4 = 0;
              }
              const obj8 = { orbAmount: num4 };
              obj7.children = intl4.format(util.t["nLXlh+"], obj8);
              items1[2] = closure_2_11(Text_Text.Text, obj7);
              obj3.children = items1;
              let tmp15Result = application_id(timestampProducer, obj3);
            }
            return tmp15Result;
          }
          if (closure_16) {
            const obj9 = {};
            const merged1 = Object.assign(obj2);
            obj9.children = defaultRewardName;
            tmp15Result = closure_2_11(Text_Text.Text, obj9);
          } else if (result2) {
            const obj10 = { style: authStore.rewardSubtitleRow, children: null };
            const obj11 = {};
            const merged2 = Object.assign(obj2);
            const intl2 = util.intl;
            const obj12 = {
              rewardWithArticleHook() {
                return null;
              },
            };
            obj11.children = intl2.format(util.t["0IUT4Y"], obj12);
            const items2 = [closure_2_11(Text_Text.Text, obj11)];
            const obj13 = { style: authStore.orbWithAmountRow, children: null };
            const obj14 = { size: "custom", color: "mobile-text-heading-primary", style: size };
            const items3 = [closure_2_11(OrbsIcon.OrbsIcon, obj14), ,];
            const obj15 = { style: null };
            const obj16 = { width: result };
            obj15.style = obj16;
            items3[1] = closure_2_11(timestampProducer, obj15);
            const obj17 = {};
            const merged3 = Object.assign(obj2);
            const intl3 = util.intl;
            let num3 = questOrbRewardQuantityForUser;
            if (questOrbRewardQuantityForUser == null) {
              num3 = 0;
            }
            const obj18 = { orbAmount: num3 };
            obj17.children = intl3.format(util.t["nLXlh+"], obj18);
            items3[2] = closure_2_11(Text_Text.Text, obj17);
            obj13.children = items3;
            items2[1] = application_id(timestampProducer, obj13);
            obj10.children = items2;
            tmp15Result = application_id(timestampProducer, obj10);
          } else {
            const obj19 = {};
            const merged4 = Object.assign(obj2);
            const intl = util.intl;
            const obj20 = {
              rewardWithArticleHook() {
                return defaultRewardNameWithArticle;
              },
            };
            obj19.children = intl.format(util.t["0IUT4Y"], obj20);
            tmp15Result = closure_2_11(Text_Text.Text, obj19);
          }
          obj = PlatformUtils;
        }, items10);
        if (isQuestExpiredResult) {
          tmp97 = tmp102Result10;
        }
        if (tmp97) {
          tmp97 = !tmp38;
        }
        let formatToPlainStringResult1 = questDescription;
        if (tmp97) {
          const intl7 = tmp4(tmp5[46]).intl;
          let obj13 = { date: questFormattedDate };
          formatToPlainStringResult1 = intl7.formatToPlainString(tmp4(tmp5[46]).t["l1jCM/"], obj13);
        }
        const items11 = [quest.id, sourceQuestContent];
        const callback2 = obj7.useCallback(() => {
          const obj = {
            questId: quest.id,
            initialStep: VideoQuestModal.VideoQuestModalSteps.WATCH_VIDEO,
            sourceQuestContent,
          };
          openVideoQuestModalDefault(obj);
        }, items11);
        const items12 = [launchMobileActivity];
        const callback3 = obj7.useCallback(
          asyncGeneratorStep(async () => {
            if (v3 === 2) {
              v3 = 3;
              throw new TypeError("Generator functions may not be called on executing generators");
            } else if (tmp3 === 3) {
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
                v3 = 2;
                if (0 === c1) {
                  if (arg0 === 1) {
                    v3 = 3;
                    throw value;
                  } else if (arg0 === 2) {
                    v3 = 3;
                    const obj4 = { value, done: true };
                    return obj4;
                  } else {
                    result = v3(QUEST_HOME_MOBILE[47]).dismissOverlayScreens();
                    c1 = 1;
                    v3 = 1;
                    const obj5 = { value: launchMobileActivity(), done: false };
                    return obj5;
                  }
                } else if (arg0 === 1) {
                  v3 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  v3 = 3;
                  const obj = { value, done: true };
                  return obj;
                } else {
                  v3 = 3;
                  return { value: "IconComponent", done: "IconComponent" };
                }
              } catch (tmp9) {
                v3 = tmp;
                throw tmp9;
              }
            }
          }),
          items12,
        );
        let obj14 = { style: null, onLayout: null, children: null };
        const items13 = [tmp10.container];
        let obj15 = { marginHorizontal: tmp14 - questContent.containerPadding };
        items13[1] = obj15;
        obj14.style = items13;
        obj14.onLayout = function onLayout(arg0) {
          if (closure_0 != null) {
            tmp(arg0, quest.id);
          }
        };
        let obj16 = { visible: tmp84, glow: true, children: null };
        let obj17 = { style: null, children: null };
        const items14 = [tmp10.heroContainer];
        let obj18 = { minHeight: result, backgroundColor: gradientEnd };
        items14[1] = obj18;
        obj17.style = items14;
        const tmp4Result74 = tmp4(tmp5[54]);
        let obj19 = {
          source: null,
          style: null,
          onError: null,
          accessible: true,
          accessibilityRole: "image",
          accessibilityLabel: null,
        };
        let obj20 = { uri: memo.url };
        obj19.source = obj20;
        obj19.style = tmp10.heroImg;
        obj19.onError = callback;
        obj19.accessibilityLabel = quest.config.messages.questName;
        const items15 = [closure_11(quest(tmp5[62]), obj19), , ,];
        const obj21 = { style: tmp10.heroLinearGradientOverlay, start: null, end: null, colors: null };
        const tmp13Result = quest(tmp5[61]);
        obj21.start = tmp4(tmp5[64]).VerticalGradient.START;
        obj21.end = tmp4(tmp5[64]).VerticalGradient.END;
        const items16 = [gradientStart, gradientMid, gradientEnd];
        obj21.colors = items16;
        items15[1] = closure_11(quest(tmp5[63]), obj21);
        let preview = quest.preview;
        if (preview) {
          const obj22 = { style: tmp10.previewBadge, children: null };
          const obj23 = {
            variant: "body-xs/semibold",
            color: "text-overlay-light",
            style: tmp10.previewBadgeText,
            children: null,
          };
          const intl8 = tmp4(tmp5[46]).intl;
          obj23.children = intl8.string(tmp4(tmp5[46]).t.SKNnqq);
          obj22.children = tmp102(tmp4(tmp5[58]).Text, obj23);
          preview = tmp102(tmp105, obj22);
        }
        items15[2] = preview;
        const obj24 = { style: tmp10.heroFooterContainer, children: null };
        const obj25 = { style: tmp10.heroFooterLeftContainer, children: null };
        const obj26 = { style: tmp10.gameLogoContainer, align: "flex-start", justify: "flex-end", children: null };
        const obj27 = { assetUrl: questGameLogotypeAssetUrl, width: 120, maxHeight: PX_64, onError: callback };
        obj26.children = closure_11(quest(tmp5[66]), obj27);
        const items17 = [closure_11(tmp4(tmp5[65]).Stack, obj26)];
        const obj28 = { style: tmp10.promotedByRow, children: null };
        let str2 = "text-overlay-light";
        let str3 = "text-overlay-light";
        if (isThemeDarkResult) {
          str3 = "text-muted";
        }
        const obj29 = { variant: "body-xs/medium", color: str3, style: tmp10.shrinkableText, children: null };
        const intl9 = tmp4(tmp5[46]).intl;
        obj29.children = intl9.string(tmp4(tmp5[46]).t.VAbKhK);
        const items18 = [closure_11(tmp4(tmp5[58]).Text, obj29), ,];
        const obj30 = {
          source: null,
          style: null,
          accessible: true,
          accessibilityRole: "image",
          accessibilityLabel: null,
        };
        const tmp13Result3 = quest(tmp5[63]);
        obj30.source = quest(tmp5[67]);
        obj30.style = { height: 16, width: 16 };
        const intl10 = tmp4(tmp5[46]).intl;
        obj30.accessibilityLabel = intl10.string(tmp4(tmp5[46]).t.OfMjx9);
        items18[1] = closure_11(quest(tmp5[62]), obj30);
        const obj31 = {
          variant: "body-xs/medium",
          color: "text-overlay-light",
          style: tmp10.shrinkableText,
          children: quest.config.messages.gamePublisher,
        };
        items18[2] = closure_11(tmp4(tmp5[58]).Text, obj31);
        obj28.children = items18;
        items17[1] = defaultRewardNameWithArticle(closure_6, obj28);
        obj25.children = items17;
        const items19 = [defaultRewardNameWithArticle(closure_6, obj25)];
        let tmp102Result = !isQuestExpiredResult;
        if (!isQuestExpiredResult) {
          tmp102Result = !tmp38;
        }
        if (tmp102Result) {
          if (isThemeDarkResult) {
            str2 = "text-default";
          }
          const obj32 = { variant: "body-xs/medium", color: str2, style: tmp10.shrinkableText, children: null };
          const intl11 = tmp4(tmp5[46]).intl;
          const obj33 = { expiryDate: questFormattedDate1 };
          obj32.children = intl11.format(tmp4(tmp5[46]).t["7D8r4F"], obj33);
          tmp102Result = tmp102(tmp4(tmp5[58]).Text, obj32);
        }
        items19[1] = tmp102Result;
        obj24.children = items19;
        items15[3] = defaultRewardNameWithArticle(closure_6, obj24);
        obj17.children = items15;
        const items20 = [defaultRewardNameWithArticle(closure_6, obj17), ,];
        const obj34 = { style: tmp10.detailsWrapper, children: null };
        const obj35 = { style: tmp10.detailsContainer, children: null };
        const obj36 = { style: tmp10.rewardImgContainer, children: null };
        if (tmp9) {
          const obj37 = {
            quest,
            progress: obj5.useQuestCompletionDetails(quest).completedRatio,
            size: "sm",
            paused: tmp12,
          };
          let tmp102Result6 = tmp102(quest(tmp5[68]), obj37);
        } else {
          let size = { quest, height: 64, width: 64, paused: tmp12 };
          tmp102Result6 = tmp102(quest(tmp5[69]), size);
        }
        obj36.children = tmp102Result6;
        const items21 = [closure_11(closure_6, obj36)];
        const obj38 = { style: tmp10.detailsTextContainer, children: null };
        const obj39 = {
          variant: "body-sm/medium",
          color: "text-brand",
          style: tmp10.questName,
          accessibilityRole: "header",
          children: formatToPlainStringResult,
        };
        const items22 = [closure_11(tmp4(tmp5[58]).Text, obj39)];
        const obj40 = { style: tmp10.bodyContainer, children: null };
        const obj41 = { style: tmp10.subtitleRow, children: null };
        const items23 = [memo1];
        if (shouldShowBonusOrbsUX) {
          const obj42 = { questId: quest.config.id, orbMultiplierEligibility: questOrbMultiplierEligibility };
          shouldShowBonusOrbsUX = tmp102(tmp4(tmp5[70]).QuestOrbMultiplierPerkPill, obj42);
        }
        items23[1] = shouldShowBonusOrbsUX;
        obj41.children = items23;
        const items24 = [defaultRewardNameWithArticle(closure_6, obj41)];
        let tmp102Result7 = null != formatToPlainStringResult1;
        if (tmp102Result7) {
          const obj43 = { variant: "body-sm/medium", color: "text-muted", children: formatToPlainStringResult1 };
          tmp102Result7 = tmp102(tmp4(tmp5[58]).Text, obj43);
        }
        items24[1] = tmp102Result7;
        obj40.children = items24;
        items22[1] = defaultRewardNameWithArticle(closure_6, obj40);
        obj38.children = items22;
        items21[1] = defaultRewardNameWithArticle(closure_6, obj38);
        obj35.children = items21;
        obj34.children = defaultRewardNameWithArticle(closure_6, obj35);
        items20[1] = closure_11(closure_6, obj34);
        const obj44 = {
          direction: "horizontal",
          align: "center",
          spacing: quest(tmp5[9]).space.PX_8,
          style: tmp10.buttonContainers,
          children: null,
        };
        const obj45 = { children: null };
        if (tmp50) {
          const obj46 = { grow: true, onPress, variant: "secondary", disabled: true, text: null };
          const intl12 = tmp4(tmp5[46]).intl;
          obj46.text = intl12.string(tmp4(tmp5[46]).t.V293qn);
          const items25 = [tmp102(tmp4(tmp5[71]).Button, obj46)];
          const obj47 = {
            onPress: function showQuestEnrollmentBlockedBottomSheet() {
              ActionSheetActionCreatorsDefault.openLazy(
                asyncRequireImpl(17412, dependencyMap.paths),
                "QuestEnrollmentBlockedBottomSheet",
                { questId: quest.id, questEnrollmentBlockedUntil, sourceQuestContent },
              );
            },
            variant: "tertiary",
            text: null,
          };
          const intl13 = tmp4(tmp5[46]).intl;
          obj47.text = intl13.string(tmp4(tmp5[46]).t.vY9GgG);
          items25[1] = tmp102(tmp4(tmp5[71]).Button, obj47);
          obj45.children = items25;
          let tmp116 = obj45;
        } else {
          if (tmp102Result8) {
            tmp102Result8 = !tmp50;
          }
          if (tmp102Result8) {
            tmp102Result8 = !isQuestExpiredResult;
          }
          if (tmp102Result8) {
            tmp102Result8 = !tmp38;
          }
          if (tmp102Result8) {
            tmp102Result8 = !tmp102Result10;
          }
          if (tmp102Result8) {
            const obj48 = { style: tmp10.equalWidthContainer, children: null };
            const obj49 = {
              grow: true,
              variant: "secondary",
              text: tmp4(tmp5[30]).getExternalCtaLabel(quest),
              onPress: callback1,
            };
            obj48.children = tmp102(tmp4(tmp5[71]).Button, obj49);
            tmp102Result8 = tmp102(tmp105, obj48);
            const tmp4Result76 = tmp4(tmp5[30]);
          }
          const items26 = [tmp102Result8];
          const obj50 = { style: tmp10.equalWidthContainer, children: null };
          const obj51 = { grow: true };
          let merged = Object.assign(obj61);
          obj50.children = tmp102(tmp4(tmp5[71]).Button, obj51);
          items26[1] = tmp102(tmp105, obj50);
          obj45.children = items26;
          tmp116 = obj45;
        }
        const items27 = [defaultRewardNameWithArticle(questEnrollmentBlockedUntil, tmp116), , ,];
        let tmp102Result9 = tmp102Result10;
        if (tmp102Result10) {
          tmp102Result9 = hasWatchVideoTasksResult;
        }
        if (tmp102Result9) {
          tmp102Result9 = hasWatchVideoOnMobileTasks;
        }
        if (tmp102Result9) {
          const obj52 = { accessibilityLabel: null, icon: null, onPress: null, variant: "secondary" };
          const intl14 = tmp4(tmp5[46]).intl;
          obj52.accessibilityLabel = intl14.string(tmp4(tmp5[46]).t.YsCuyF);
          obj52.icon = quest(tmp5[74]);
          obj52.onPress = callback2;
          tmp102Result9 = tmp102(tmp4(tmp5[73]).IconButton, obj52);
        }
        items27[1] = tmp102Result9;
        if (tmp102Result10) {
          tmp102Result10 = isMobileActivityQuest;
        }
        if (tmp102Result10) {
          const obj53 = { accessibilityLabel: null, icon: null, onPress: null, variant: "secondary" };
          const intl15 = tmp4(tmp5[46]).intl;
          obj53.accessibilityLabel = intl15.string(tmp4(tmp5[46]).t.CkUzLd);
          obj53.icon = quest(tmp5[74]);
          obj53.onPress = callback3;
          tmp102Result10 = tmp102(tmp4(tmp5[73]).IconButton, obj53);
        }
        items27[2] = tmp102Result10;
        const obj54 = { quest, showShareLink: !isQuestExpiredResult, location: tmp6.QUESTS_CARD, sourceQuestContent };
        items27[3] = closure_11(quest(tmp5[75]), obj54);
        obj44.children = items27;
        items20[2] = defaultRewardNameWithArticle(tmp4(tmp5[65]).Stack, obj44);
        obj16.children = items20;
        obj14.children = defaultRewardNameWithArticle(tmp13Result, obj16);
        return closure_11(tmp4(tmp5[60]).Card, obj14);
      }
      const obj55 = { text: null, loading: null, onPress: null };
      let intl4 = tmp4(tmp5[46]).intl;
      obj55.text = intl4.string(tmp4(tmp5[46]).t.cfY4PE);
      if (!isClaimingReward) {
        isClaimingReward = isFetchingRewardCode;
      }
      if (!isClaimingReward) {
        isClaimingReward = isFetching;
      }
      obj55.loading = isClaimingReward;
      obj55.onPress = function onPress() {
        const obj = captureAdUserAction;
        obj.captureAdUserAction({
          type: captureAdUserActionTypes.AdUserActionType.CLICK_INTERNAL,
          adCreativeType: AdCreativeType.AdCreativeType.QUEST,
          adCreativeId: quest.id,
          questContentCTA: AnalyticsTypes.QuestContentCTA.CLAIM_REWARD,
          surfaceId: QUEST_HOME_MOBILE,
          sourceQuestContent,
          impressionId: getQuestImpressionId(),
        });
        const obj2 = {
          type: captureAdUserActionTypes.AdUserActionType.CLICK_INTERNAL,
          adCreativeType: AdCreativeType.AdCreativeType.QUEST,
          adCreativeId: quest.id,
          questContentCTA: AnalyticsTypes.QuestContentCTA.CLAIM_REWARD,
          surfaceId: QUEST_HOME_MOBILE,
          sourceQuestContent,
          impressionId: getQuestImpressionId(),
        };
        result = QuestUtils.handleRewardClaimThenView({
          product,
          quest,
          questContent: QUEST_HOME_MOBILE,
          questContentPosition,
          currentUserHasVerifiedEmailOrPhone,
          currentUserHasVerifiedEmail,
          sourceQuestContent,
        });
      };
      let tmp75 = null;
      if (isQuestAccessSuspended) {
        tmp75 = obj6;
      }
      let merged1 = Object.assign(tmp75);
      obj61 = obj55;
    }
    if (isQuestExpiredResult) {
      const obj56 = { text: null, loading: null, disabled: true, variant: "secondary", onPress: null };
      let intl3 = tmp4(tmp5[46]).intl;
      const obj57 = { expiryDate: questFormattedDate1 };
      obj56.text = intl3.formatToPlainString(tmp4(tmp5[46]).t["6p8BZx"], obj57);
      let tmp73 = isClaimingReward;
      if (!isClaimingReward) {
        tmp73 = isFetchingRewardCode;
      }
      if (!tmp73) {
        tmp73 = isFetching;
      }
      obj56.loading = tmp73;
      obj56.onPress = onPress;
      obj61 = obj56;
    } else {
      if (tmp34) {
        if (tmp4Result77.hasAchievementInPlatformTask(quest)) {
          const obj58 = { text: null, onPress: null };
          let intl2 = tmp4(tmp5[46]).intl;
          obj58.text = intl2.string(tmp4(tmp5[46]).t.bnuYkB);
          obj58.onPress = handleViewRequirements;
          obj61 = obj58;
        }
        tmp4Result77 = tmp4(tmp5[27]);
      }
      if (tmp34) {
        if (hasWatchVideoTasksResult) {
          const obj59 = {
            text: tmp4(tmp5[48]).getVideoQuestWatchCtaText(questTaskDetails),
            accessibilityLabel: null,
            disabled: false,
            onPress: null,
          };
          const tmp4Result78 = tmp4(tmp5[48]);
          obj59.accessibilityLabel = tmp4(tmp5[48]).getVideoQuestWatchCtaAccessibilityLabel(questTaskDetails);
          obj59.onPress = function onPress() {
            logger.log("Navigating to video quest bottom sheet");
            const obj = captureAdUserAction;
            obj.captureAdUserAction({
              type: captureAdUserActionTypes.AdUserActionType.CLICK_INTERNAL,
              adCreativeType: AdCreativeType.AdCreativeType.QUEST,
              adCreativeId: quest.id,
              questContentCTA: AnalyticsTypes.QuestContentCTA.WATCH_VIDEO,
              surfaceId: QUEST_HOME_MOBILE,
              sourceQuestContent,
              impressionId: getQuestImpressionId(),
            });
            if (hasWatchVideoOnMobileTasks) {
              const obj4 = { questId: quest.id, sourceQuestContent };
              openVideoQuestModalDefault(obj4);
            } else {
              const obj5 = { questId: quest.id, questContentPosition, sourceQuestContent };
              ActionSheetActionCreatorsDefault.openLazy(
                asyncRequireImpl(17359, dependencyMap.paths),
                "QuestBottomSheet",
                obj5,
              );
            }
            const obj2 = {
              type: captureAdUserActionTypes.AdUserActionType.CLICK_INTERNAL,
              adCreativeType: AdCreativeType.AdCreativeType.QUEST,
              adCreativeId: quest.id,
              questContentCTA: AnalyticsTypes.QuestContentCTA.WATCH_VIDEO,
              surfaceId: QUEST_HOME_MOBILE,
              sourceQuestContent,
              impressionId: getQuestImpressionId(),
            };
          };
          let tmp69 = null;
          if (isQuestAccessSuspended) {
            tmp69 = obj6;
          }
          let merged2 = Object.assign(tmp69);
          obj61 = obj59;
          const tmp4Result79 = tmp4(tmp5[48]);
        }
      }
      if (tmp34) {
        if (isMobileActivityQuest) {
          const obj60 = {
            text: primaryCtaCopy,
            icon: tmp4(tmp5[47]).getPrimaryCtaIcon(quest),
            disabled: false,
            onPress() {
              const obj = captureAdUserAction;
              obj.captureAdUserAction({
                type: captureAdUserActionTypes.AdUserActionType.CLICK_INTERNAL,
                adCreativeType: AdCreativeType.AdCreativeType.QUEST,
                adCreativeId: quest.id,
                questContentCTA: AnalyticsTypes.QuestContentCTA.LAUNCH_MOBILE_ACTIVITY,
                surfaceId: QUEST_HOME_MOBILE,
                sourceQuestContent,
                impressionId: getQuestImpressionId(),
              });
              callback3();
            },
          };
          let tmp65 = null;
          if (isQuestAccessSuspended) {
            tmp65 = obj6;
          }
          let merged3 = Object.assign(tmp65);
          obj61 = obj60;
          const tmp4Result80 = tmp4(tmp5[47]);
        }
      }
      if (tmp34) {
        if (!hasWatchVideoTasksResult) {
          if (!isMobileActivityQuest) {
            obj61 = { text: null, variant: "secondary", disabled: false, onPress: null };
            let intl = tmp4(tmp5[46]).intl;
            obj61.text = intl.string(tmp4(tmp5[46]).t.JiosAn);
            obj61.onPress = function onPress() {
              logger.log("Navigating to console connection action sheet");
              handleViewRequirements();
            };
          }
        }
      }
      const obj62 = {
        text: primaryCtaCopy,
        disabled: false,
        loading: stateFromStoresObject.isEnrolling,
        accessibilityLabel: null,
        icon: null,
        onPress: null,
      };
      let videoQuestWatchCtaAccessibilityLabel;
      if (hasWatchVideoTasksResult) {
        videoQuestWatchCtaAccessibilityLabel = tmp4(tmp5[48]).getVideoQuestWatchCtaAccessibilityLabel(questTaskDetails);
        const tmp4Result81 = tmp4(tmp5[48]);
      }
      obj62.accessibilityLabel = videoQuestWatchCtaAccessibilityLabel;
      let primaryCtaIcon;
      if (isMobileActivityQuest) {
        primaryCtaIcon = tmp4(tmp5[47]).getPrimaryCtaIcon(quest);
        const tmp4Result82 = tmp4(tmp5[47]);
      }
      obj62.icon = primaryCtaIcon;
      _require = asyncGeneratorStep(async () => {
        if (questContent === 2) {
          questContent = 3;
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
            questContent = 2;
            if (0 === id) {
              if (arg0 === 1) {
                questContent = 3;
                throw value;
              } else if (arg0 === 2) {
                questContent = 3;
                const obj3 = { value, done: true };
                return obj3;
              } else {
                logger.log("Enrolling in quest");
                tmp2(QUEST_HOME_MOBILE[50]);
                let obj4 = { questContent, questContentCTA: null, sourceQuestContent: null };
                if (!isMobileActivityQuest) {
                  if (!PX_64) {
                    let START_QUEST = tmp2(QUEST_HOME_MOBILE[24]).QuestContentCTA.ACCEPT_QUEST;
                  }
                  obj4.questContentCTA = START_QUEST;
                  obj4.sourceQuestContent = sourceQuestContent;
                  obj4 = tmp33(tmp35, obj4);
                  id = 1;
                  questContent = 1;
                }
                START_QUEST = tmp2(QUEST_HOME_MOBILE[24]).QuestContentCTA.START_QUEST;
              }
            } else if (arg0 === 1) {
              questContent = 3;
              throw value;
            } else if (arg0 === 2) {
              questContent = 3;
              const obj5 = { value, done: true };
              return obj5;
            } else {
              if (PX_64) {
                if (hasWatchVideoOnMobileTasks) {
                  const obj = { questId: id.id, sourceQuestContent };
                  quest(QUEST_HOME_MOBILE[49])(obj);
                  questContent = 3;
                }
                callback3();
              }
              if (!isMobileActivityQuest) {
                showQuestBottomSheet();
              }
            }
          } catch (tmp21) {
            questContent = tmp;
            throw tmp21;
          }
        }
      });
      obj62.onPress = function onPress() {
        const self = this;
        const apply = closure_0.apply;
        if (typeof apply === "unknown") {
          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
        } else {
          applyArgumentsResult = apply(self, arguments);
        }
        return applyArgumentsResult;
      };
      let tmp61 = null;
      if (isQuestAccessSuspended) {
        tmp61 = obj6;
      }
      let merged4 = Object.assign(tmp61);
      obj61 = obj62;
    }
  }
  const tmp4Result66 = tmp4(tmp5[30]);
});
