// discord_app/modules/quests/native/QuestDock/QuestDockUnenrolledBackground.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import AnalyticsTypes from "../../lib/analytics/AnalyticsTypes.tsx";
import QuestDockVideoBackgroundDefault from "QuestDockVideoBackground.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const QuestsExperimentLocations = fn(6170).QuestsExperimentLocations;
const expandedHeight = fn(17315).QUEST_DOCK_LANDSCAPE_MEDIA_EXPANDED_HEIGHT;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/quests/native/QuestDock/QuestDockUnenrolledBackground.tsx");

export default noop.memo(function QuestDockUnenrolledBackground() {
  const questDockQuest = handleAcceptQuest(17349).useQuestDockQuest();
  const obj = handleAcceptQuest(17349);
  const tmp = handleAcceptQuest;
  const questDockHeroAsset = handleAcceptQuest(17309).useQuestDockHeroAsset(questDockQuest);
  ({ videoAsset, staticUrl } = questDockHeroAsset);
  const obj2 = handleAcceptQuest(17309);
  const token = handleAcceptQuest(5817).useToken(nativeDefault.colors.BACKGROUND_SURFACE_HIGH);
  const obj3 = handleAcceptQuest(5817);
  const hasWatchVideoOnMobileTasks = handleAcceptQuest(17309).useHasWatchVideoOnMobileTasks(questDockQuest.config);
  const QuestBarStartQuestOnClickExperiment = handleAcceptQuest(17434).QuestBarStartQuestOnClickExperiment;
  let isEnrolling =
    QuestBarStartQuestOnClickExperiment.useConfig(
      { location: QuestsExperimentLocations.QUESTS_BAR_MOBILE },
      { autoTrackExposure: hasWatchVideoOnMobileTasks },
    ).enabled && hasWatchVideoOnMobileTasks;
  const obj4 = handleAcceptQuest(17309);
  const obj5 = { location: QuestsExperimentLocations.QUESTS_BAR_MOBILE };
  const questDockAcceptQuest = tmp(17435).useQuestDockAcceptQuest();
  handleAcceptQuest = questDockAcceptQuest.handleAcceptQuest;
  items = [handleAcceptQuest];
  const callback = noop.useCallback(() => {
    handleAcceptQuest(AnalyticsTypes.QuestContentCTA.QUEST_BAR_HERO);
  }, items);
  const obj6 = {
    expandedHeight,
    imageUrl: staticUrl,
    videoUrl: null,
    videoMimetype: null,
    gradientBaseColor: null,
    onPress: null,
    disabled: null,
  };
  let url;
  const tmpResult = tmp(17435);
  if (videoAsset != null) {
    url = videoAsset.url;
  }
  obj6.videoUrl = url;
  let mimetype;
  if (videoAsset != null) {
    mimetype = videoAsset.mimetype;
  }
  if (mimetype == null) {
    mimetype = null;
  }
  obj6.videoMimetype = mimetype;
  obj6.gradientBaseColor = token;
  let tmp14;
  if (isEnrolling) {
    tmp14 = callback;
  }
  obj6.onPress = tmp14;
  if (isEnrolling) {
    isEnrolling = questDockAcceptQuest.isEnrolling;
  }
  obj6.disabled = isEnrolling;
  return jsx(QuestDockVideoBackgroundDefault, {
    expandedHeight,
    imageUrl: staticUrl,
    videoUrl: null,
    videoMimetype: null,
    gradientBaseColor: null,
    onPress: null,
    disabled: null,
  });
});
