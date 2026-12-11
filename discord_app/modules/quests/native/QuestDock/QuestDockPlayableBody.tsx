// discord_app/modules/quests/native/QuestDock/QuestDockPlayableBody.tsx
import QuestTypes from "../../QuestTypes.tsx";
import AdCreativeType from "../../../../../discord_common/js/shared/shared-constants/AdCreativeType.tsx";
import AnalyticsTypes from "../../lib/analytics/AnalyticsTypes.tsx";
import QuestPlatformUtils from "../../utils/QuestPlatformUtils.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const QuestDockMode = fn(6106).QuestDockMode;
const jsx = fn(21).jsx;
const size = fn(2);
let result = size.fileFinishedImporting("modules/quests/native/QuestDock/QuestDockPlayableBody.tsx");

export default noop.memo(function QuestDockPlayableBody() {
  const isRendered = noop.useContext(setRestingQuestDockMode(getQuestImpressionId[4])).isRendered;
  questDockPlayable = questDockPlayable(getQuestImpressionId[5]).useQuestDockPlayable();
  let obj = questDockPlayable(getQuestImpressionId[5]);
  let isQuestDockExpanded = questDockPlayable(getQuestImpressionId[6]).useIsQuestDockExpanded();
  setRestingQuestDockMode = noop.useContext(
    questDockPlayable(getQuestImpressionId[7]).QuestDockExternalCoordinationContext,
  ).setRestingQuestDockMode;
  let obj2 = questDockPlayable(getQuestImpressionId[6]);
  getQuestImpressionId = questDockPlayable(getQuestImpressionId[8]).useGetQuestImpressionId();
  const analyticsLocations = setRestingQuestDockMode(getQuestImpressionId[9])().analyticsLocations;
  items = [questDockPlayable, analyticsLocations, getQuestImpressionId, setRestingQuestDockMode];
  const items1 = [, ,];
  ({ id: arr2[0], cta: arr2[1] } = questDockPlayable);
  items1[2] = getQuestImpressionId;
  const callback = noop.useCallback(
    analyticsLocations(function* () {
      if (v3 === 2) {
        v3 = 3;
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
          v3 = 2;
          if (0 === v1) {
            if (arg0 === 1) {
              v3 = 3;
              throw value;
            } else if (arg0 === 2) {
              v3 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              const tmp11 = getQuestImpressionId();
              const obj4 = {
                type: v3(9835).AdUserActionType.CLICK_INTERNAL,
                adCreativeType: v3(6113).AdCreativeType.PLAYABLE,
                adCreativeId: questDockPlayable.id,
                questContentCTA: v3(9746).QuestContentCTA.LAUNCH_MOBILE_ACTIVITY,
                surfaceId: v3(6109).QuestContent.QUEST_BAR_MOBILE,
                sourceQuestContent: v3(6109).QuestContent.QUEST_BAR_MOBILE,
                impressionId: tmp11,
              };
              v3(9734).captureAdUserAction(obj4);
              setRestingQuestDockMode(constants.COLLAPSED);
              v1 = 1;
              v3 = 1;
              const obj6 = { value: v1(17336)(questDockPlayable, analyticsLocations, tmp11), done: false };
              return obj6;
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
        } catch (tmp5) {
          v3 = tmp;
          throw tmp5;
        }
      }
    }),
    items,
  );
  const callback1 = noop.useCallback(() => {
    const obj = QuestPlatformUtils;
    const obj2 = {
      adContentId: questDockPlayable.id,
      adCreativeType: AdCreativeType.AdCreativeType.PLAYABLE,
      cta: questDockPlayable.cta,
    };
    const result = obj.openAdGameLinkDirectly(obj2, {
      content: QuestTypes.QuestContent.QUEST_BAR_MOBILE,
      ctaContent: AnalyticsTypes.QuestContentCTA.OPEN_GAME_LINK,
      impressionId: getQuestImpressionId(),
      sourceQuestContent: QuestTypes.QuestContent.QUEST_BAR_MOBILE,
    });
  }, items1);
  let obj3 = questDockPlayable(getQuestImpressionId[8]);
  let obj4 = {
    assetUrl: setRestingQuestDockMode(getQuestImpressionId[18]),
    isAnimatedAsset: true,
    paused: null,
    withAnimation: null,
  };
  let tmp11 = !isQuestDockExpanded;
  if (isQuestDockExpanded) {
    tmp11 = !isRendered;
  }
  obj4.paused = tmp11;
  if (isQuestDockExpanded) {
    isQuestDockExpanded = isRendered;
  }
  const obj5 = {
    rewardTile: jsx(questDockPlayable(getQuestImpressionId[17]).QuestDockBodyRewardTile, {
      assetUrl: setRestingQuestDockMode(getQuestImpressionId[18]),
      isAnimatedAsset: true,
      paused: null,
      withAnimation: null,
    }),
    contentBadge: jsx(setRestingQuestDockMode(getQuestImpressionId[19]), {}),
    title: questDockPlayable.productName,
    description: null,
    ctaText: null,
    onCtaPress: null,
    ctaButtonVariant: "primary",
    secondaryCta: null,
  };
  obj4.withAnimation = isQuestDockExpanded;
  const intl = tmp3(tmp2[20]).intl;
  obj5.description = intl.string(questDockPlayable(getQuestImpressionId[20]).t.vGP84Q);
  const intl2 = tmp3(tmp2[20]).intl;
  obj5.ctaText = intl2.formatToPlainString(questDockPlayable(getQuestImpressionId[20]).t.dPT1o7, {
    seconds: questDockPlayable.rewardTimerSeconds,
  });
  obj5.onCtaPress = callback;
  let obj6 = { seconds: questDockPlayable.rewardTimerSeconds };
  const tmp10 = setRestingQuestDockMode(getQuestImpressionId[17]);
  obj5.secondaryCta = jsx(questDockPlayable(getQuestImpressionId[21]).IconButton, {
    variant: "secondary-overlay",
    size: "md",
    icon: setRestingQuestDockMode(getQuestImpressionId[22]),
    accessibilityLabel: questDockPlayable.cta.buttonLabel,
    onPress: callback1,
  });
  return (
    <tmp10
      rewardTile={jsx(questDockPlayable(getQuestImpressionId[17]).QuestDockBodyRewardTile, {
        assetUrl: setRestingQuestDockMode(getQuestImpressionId[18]),
        isAnimatedAsset: true,
        paused: null,
        withAnimation: null,
      })}
      contentBadge={jsx(setRestingQuestDockMode(getQuestImpressionId[19]), {})}
      title={questDockPlayable.productName}
      description={null}
      ctaText={null}
      onCtaPress={null}
      ctaButtonVariant="primary"
      secondaryCta={null}
    />
  );
});
