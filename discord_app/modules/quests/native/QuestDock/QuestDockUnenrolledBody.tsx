// discord_app/modules/quests/native/QuestDock/QuestDockUnenrolledBody.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import QuestTypes from "../../QuestTypes.tsx";
import PlayIcon from "../../../../design/components/Icon/native/redesign/generated/PlayIcon.tsx";
import QuestUtils from "../QuestUtils.native.tsx";
import AnalyticsTypes from "../../lib/analytics/AnalyticsTypes.tsx";
import QuestPlatformUtils from "../../utils/QuestPlatformUtils.tsx";
import QuestDockBlurredContentBackgroundDefault from "QuestDockBlurredContentBackground.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
function QuestDockHeroPlayButton() {
  const obj = { pointerEvents: "none", style: closure_8().playButtonWrapper, children: null };
  items = [
    timestampProducer(QuestDockBlurredContentBackgroundDefault, { blurTheme: "light" }),
    timestampProducer(PlayIcon.PlayIcon, { color: nativeDefault.colors.WHITE }),
  ];
  obj.children = items;
  return metroImportDefault(View, obj);
}
const View = fn(17).View;
const QuestsExperimentLocations = fn(6176).QuestsExperimentLocations;
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
const createStyles = fn(5310);
let obj = { playButtonWrapper: null };
let size = {
  alignItems: "center",
  justifyContent: "center",
  borderRadius: nativeDefault.radii.round,
  overflow: "hidden",
  width: 60,
  height: 60,
};
obj.playButtonWrapper = size;
let closure_8 = createStyles.createStyles(obj);
size = fn(2);
const result = size.fileFinishedImporting("modules/quests/native/QuestDock/QuestDockUnenrolledBody.tsx");

export default noop.memo(function QuestDockUnenrolledBody() {
  questDockQuest = questDockQuest(getQuestImpressionId[8]).useQuestDockQuest();
  const isRendered = noop.useContext(handleAcceptQuest(getQuestImpressionId[9])).isRendered;
  let obj = questDockQuest(getQuestImpressionId[8]);
  let isQuestDockExpanded = questDockQuest(getQuestImpressionId[10]).useIsQuestDockExpanded();
  const obj3 = questDockQuest(getQuestImpressionId[10]);
  const autoTrackExposure = questDockQuest(getQuestImpressionId[11]).useHasWatchVideoOnMobileTasks(
    questDockQuest.config,
  );
  const QuestBarStartQuestOnClickExperiment = questDockQuest(
    getQuestImpressionId[12],
  ).QuestBarStartQuestOnClickExperiment;
  const obj4 = questDockQuest(getQuestImpressionId[11]);
  const obj5 = { location: QuestsExperimentLocations.QUESTS_BAR_MOBILE };
  const questDockAcceptQuest = questDockQuest(getQuestImpressionId[13]).useQuestDockAcceptQuest();
  handleAcceptQuest = questDockAcceptQuest.handleAcceptQuest;
  items = [handleAcceptQuest];
  ({ isEnrolling, primaryCtaCopy } = questDockAcceptQuest);
  const callback = noop.useCallback(() => {
    handleAcceptQuest(AnalyticsTypes.QuestContentCTA.ACCEPT_QUEST);
  }, items);
  const obj6 = questDockQuest(getQuestImpressionId[13]);
  const questTaskDetails = questDockQuest(getQuestImpressionId[15]).useQuestTaskDetails(questDockQuest);
  const obj7 = questDockQuest(getQuestImpressionId[15]);
  getQuestImpressionId = questDockQuest(getQuestImpressionId[16]).useGetQuestImpressionId();
  const QuestMobileBarSecondaryCtaExperiment = questDockQuest(
    getQuestImpressionId[17],
  ).QuestMobileBarSecondaryCtaExperiment;
  const obj8 = questDockQuest(getQuestImpressionId[16]);
  const obj9 = { location: QuestsExperimentLocations.QUESTS_BAR_MOBILE };
  const questOrbMultiplierEligibility = questDockQuest(getQuestImpressionId[18]).useQuestOrbMultiplierEligibility();
  const obj10 = questDockQuest(getQuestImpressionId[18]);
  const shouldShowBonusOrbsUX = questDockQuest(getQuestImpressionId[15]).useShouldShowBonusOrbsUX(
    questDockQuest,
    questOrbMultiplierEligibility,
  );
  let tmp14 = shouldShowBonusOrbsUX;
  if (shouldShowBonusOrbsUX) {
    tmp14 = questOrbMultiplierEligibility === tmp(tmp2[19]).QuestOrbMultiplierEligibilityType.NITRO;
  }
  const obj11 = questDockQuest(getQuestImpressionId[15]);
  const tmpResult = questDockQuest(getQuestImpressionId[20]);
  const items1 = [questDockQuest];
  const questsInstructionsToWinReward = tmpResult.useQuestsInstructionsToWinReward({
    quest: questDockQuest,
    location: QuestsExperimentLocations.QUESTS_BAR_MOBILE,
    taskDetails: questTaskDetails,
    sourceQuestContent: questDockQuest(getQuestImpressionId[21]).QuestContent.QUEST_BAR_MOBILE,
  });
  const items2 = [questDockQuest, getQuestImpressionId];
  const callback1 = noop.useCallback(() => QuestUtils.getPrimaryCtaIcon(questDockQuest, true), items1);
  const callback2 = noop.useCallback(() => {
    const obj = QuestPlatformUtils;
    obj.openGameLinkDirectly(questDockQuest, {
      content: QuestTypes.QuestContent.QUEST_BAR_MOBILE,
      ctaContent: AnalyticsTypes.QuestContentCTA.OPEN_GAME_LINK,
      impressionId: getQuestImpressionId(),
      sourceQuestContent: QuestTypes.QuestContent.QUEST_BAR_MOBILE,
    });
  }, items2);
  let tmp18Result;
  const obj12 = {
    quest: questDockQuest,
    location: QuestsExperimentLocations.QUESTS_BAR_MOBILE,
    taskDetails: questTaskDetails,
    sourceQuestContent: questDockQuest(getQuestImpressionId[21]).QuestContent.QUEST_BAR_MOBILE,
  };
  if (QuestBarStartQuestOnClickExperiment.useConfig(obj5, { autoTrackExposure }).enabled) {
    if (autoTrackExposure) {
      tmp18Result = closure_6(QuestDockHeroPlayButton, {});
    }
  }
  const obj13 = {
    heroOverlay: tmp18Result,
    rewardTile: null,
    premiumRewardPerkPill: null,
    title: null,
    description: null,
    ctaText: null,
    onCtaPress: null,
    renderCtaIcon: null,
    ctaButtonVariant: "shiny",
    ctaLoading: null,
    showBonusOrbsGradient: null,
    secondaryCta: null,
  };
  let tmp22 = !isQuestDockExpanded;
  if (isQuestDockExpanded) {
    tmp22 = !isRendered;
  }
  const obj14 = { paused: tmp22, quest: questDockQuest, withAnimation: null };
  if (isQuestDockExpanded) {
    isQuestDockExpanded = isRendered;
  }
  obj14.withAnimation = isQuestDockExpanded;
  obj13.rewardTile = closure_6(questDockQuest(getQuestImpressionId[24]).QuestDockBodyQuestRewardTile, obj14);
  let tmp18Result3;
  if (shouldShowBonusOrbsUX) {
    const obj15 = { questId: questDockQuest.config.id, orbMultiplierEligibility: questOrbMultiplierEligibility };
    tmp18Result3 = closure_6(tmp(tmp2[25]).QuestOrbMultiplierPerkPill, obj15);
  }
  obj13.premiumRewardPerkPill = tmp18Result3;
  const intl = tmp(tmp2[26]).intl;
  obj13.title = intl.format(questDockQuest(getQuestImpressionId[26]).t.EQa7os, {
    questName: questDockQuest.config.messages.questName,
  });
  obj13.description = questsInstructionsToWinReward;
  obj13.ctaText = primaryCtaCopy;
  obj13.onCtaPress = callback;
  obj13.renderCtaIcon = callback1;
  obj13.ctaLoading = isEnrolling;
  obj13.showBonusOrbsGradient = tmp14;
  let tmp18Result4;
  if (QuestMobileBarSecondaryCtaExperiment.useConfig(obj9).enabled) {
    const obj17 = {
      variant: "secondary",
      size: "md",
      icon: tmp4(tmp2[28]),
      accessibilityLabel: tmp(tmp2[29]).getExternalCtaLabel(questDockQuest),
      onPress: callback2,
    };
    tmp18Result4 = closure_6(tmp(tmp2[27]).IconButton, obj17);
    const tmpResult2 = tmp(tmp2[29]);
  }
  obj13.secondaryCta = tmp18Result4;
  return closure_6(handleAcceptQuest(getQuestImpressionId[24]), obj13);
});
