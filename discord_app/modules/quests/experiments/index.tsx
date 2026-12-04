// discord_app/modules/quests/experiments/index.tsx
import QuestOrbMultiplierHooks from "../hooks/QuestOrbMultiplierHooks.tsx";
import QuestOrbMultiplierUtils from "../utils/QuestOrbMultiplierUtils.tsx";
import QuestOrbsMultiplier from "../../../../discord_common/js/shared/shared-constants/QuestOrbsMultiplier.tsx";
import ApexExperiment_mod from "../../experiments/apex/index.tsx";
import size from "../../../../_runtime/metro/00002__.js";

let ApexExperiment = ApexExperiment_mod;
let obj = { name: "2025-11-video-end-card-v2", kind: "user", defaultConfig: { enabled: false }, variations: null };
let obj2 = { 1: null };
obj2[1] = { enabled: true };
obj.variations = obj2;
const apexExperiment = ApexExperiment.createApexExperiment(obj);
let ApexExperiment = ApexExperiment_mod;
const obj3 = {
  name: "2026-05-app-store-overlay-feature-gate",
  kind: "user",
  defaultConfig: { enabled: false },
  variations: null,
};
const obj4 = { 1: null };
obj4[1] = { enabled: true };
obj3.variations = obj4;
const apexExperiment1 = ApexExperiment.createApexExperiment(obj3);
let ApexExperiment = ApexExperiment_mod;
const obj5 = {
  name: "2026-07-custom-app-store-overlay",
  kind: "user",
  defaultConfig: { enabled: false },
  variations: null,
};
const obj6 = { 1: null };
obj6[1] = { enabled: true };
obj5.variations = obj6;
const apexExperiment2 = ApexExperiment.createApexExperiment(obj5);
let ApexExperiment = ApexExperiment_mod;
const obj7 = { name: "2026-07-ios-attribution", kind: "user", defaultConfig: { enabled: false }, variations: null };
const obj8 = { 1: null };
obj8[1] = { enabled: true };
obj7.variations = obj8;
const obj9 = {
  DEFAULT: 0,
  [0]: "DEFAULT",
  AUTO_ENABLE_CAPTIONS: 1,
  [1]: "AUTO_ENABLE_CAPTIONS",
  AUTO_UNMUTE: 2,
  [2]: "AUTO_UNMUTE",
};
const apexExperiment3 = ApexExperiment.createApexExperiment(obj7);
let ApexExperiment = ApexExperiment_mod;
const obj10 = {
  name: "2026-03-muted-video-quest-new-defaults",
  kind: "user",
  defaultConfig: { enabled: false, variant: obj9.DEFAULT },
  variations: {
    0: { enabled: false, variant: obj9.DEFAULT },
    1: { enabled: true, variant: obj9.AUTO_ENABLE_CAPTIONS },
    2: { enabled: true, variant: obj9.AUTO_UNMUTE },
  },
};
const apexExperiment4 = ApexExperiment.createApexExperiment(obj10);
let ApexExperiment = ApexExperiment_mod;
let closure_2 = ApexExperiment.createApexExperiment({
  name: "2026-04-quests-premium-orb-multiplier-marketing",
  kind: "user",
  defaultConfig: { enabled: false },
  variations: { 0: { enabled: false }, 1: { enabled: true } },
});
let ApexExperiment = ApexExperiment_mod;
const obj14 = {
  CONTROL: 0,
  [0]: "CONTROL",
  NEW_LAYOUT_WITH_SEARCH: 1,
  [1]: "NEW_LAYOUT_WITH_SEARCH",
  LARGE_MASK_MARGIN: 2,
  [2]: "LARGE_MASK_MARGIN",
  REMOVE_QUEST_TITLE_SUFFIX: 3,
  [3]: "REMOVE_QUEST_TITLE_SUFFIX",
  REPLACE_QUEST_NAME_WITH_GAME_PUBLISHER: 4,
  [4]: "REPLACE_QUEST_NAME_WITH_GAME_PUBLISHER",
};
const apexExperiment5 = ApexExperiment.createApexExperiment({
  name: "2026-09-mobile-quest-home-sort-priority",
  kind: "user",
  defaultConfig: { enabled: false },
  variations: { 0: { enabled: false }, 1: { enabled: true } },
});
let ApexExperiment = ApexExperiment_mod;
const obj15 = {
  name: "2026-06-quest-home-layout-visual-tweaks",
  kind: "user",
  defaultConfig: { enabled: false, variant: obj14.CONTROL },
  variations: {
    0: { enabled: false, variant: obj14.CONTROL },
    1: { enabled: true, variant: obj14.NEW_LAYOUT_WITH_SEARCH },
    2: { enabled: true, variant: obj14.LARGE_MASK_MARGIN },
    3: { enabled: true, variant: obj14.REMOVE_QUEST_TITLE_SUFFIX },
    4: { enabled: true, variant: obj14.REPLACE_QUEST_NAME_WITH_GAME_PUBLISHER },
  },
};
const apexExperiment6 = ApexExperiment.createApexExperiment(obj15);
let ApexExperiment = ApexExperiment_mod;
const obj17 = {
  name: "2026-09-quest-mobile-bar-secondary-cta",
  kind: "user",
  defaultConfig: { enabled: false },
  variations: null,
};
const obj18 = { 1: null };
obj18[1] = { enabled: true };
obj17.variations = obj18;
const obj19 = {
  DEFAULT: 0,
  [0]: "DEFAULT",
  ALL_TIERS: 1,
  [1]: "ALL_TIERS",
  TIER_1_VISUALS: 2,
  [2]: "TIER_1_VISUALS",
  TIER_2_VISUALS: 3,
  [3]: "TIER_2_VISUALS",
  TIER_3_VISUALS: 4,
  [4]: "TIER_3_VISUALS",
};
const apexExperiment7 = ApexExperiment.createApexExperiment(obj17);
let ApexExperiment = ApexExperiment_mod;
const obj20 = {
  name: "2026-09-new-orb-reward-visuals",
  kind: "user",
  defaultConfig: { variant: obj19.DEFAULT },
  variations: {
    0: { variant: obj19.DEFAULT },
    1: { variant: obj19.ALL_TIERS },
    2: { variant: obj19.TIER_2_VISUALS },
    3: { variant: obj19.TIER_3_VISUALS },
    4: { variant: obj19.TIER_1_VISUALS },
  },
};
const apexExperiment8 = ApexExperiment.createApexExperiment(obj20);
let ApexExperiment = ApexExperiment_mod;
const obj22 = {
  name: "2026-09-mobile-quest-reward-button-to-secondary-button",
  kind: "user",
  defaultConfig: { enabled: false },
  variations: null,
};
const obj23 = { 1: null };
obj23[1] = { enabled: true };
obj22.variations = obj23;
const apexExperiment9 = ApexExperiment.createApexExperiment(obj22);
let ApexExperiment = ApexExperiment_mod;
const obj24 = {
  name: "2026-10-clickable-hero-banner",
  kind: "user",
  defaultConfig: { enabled: false },
  variations: null,
};
const obj25 = { 1: null };
obj25[1] = { enabled: true };
obj24.variations = obj25;
const obj26 = {
  newLayoutWithSearch: false,
  iconOnlyCTA: false,
  badge: { duration: false, new: false, countdown: false },
  showGameLogo: true,
  showQuestTitle: true,
  compactReward: false,
  shorterHeight: false,
  gameIconReward: false,
  underlinedMultiplier: false,
};
const apexExperiment10 = ApexExperiment.createApexExperiment(obj24);
let ApexExperiment = ApexExperiment_mod;
const obj27 = { name: "2026-11-quest-home-tile-single-elements", kind: "user", defaultConfig: obj26, variations: null };
const obj28 = { 0: obj26, 1: null, 2: null, 3: null, 4: null, 5: null };
const obj29 = {};
const merged = Object.assign(obj26);
obj29.newLayoutWithSearch = true;
obj28[1] = obj29;
const obj30 = {};
const merged1 = Object.assign(obj26);
obj30.newLayoutWithSearch = true;
obj30.iconOnlyCTA = true;
obj28[2] = obj30;
const obj31 = {};
const merged2 = Object.assign(obj26);
obj31.newLayoutWithSearch = true;
obj31.badge = { duration: true, new: false, countdown: false };
obj28[3] = obj31;
const obj32 = {};
const merged3 = Object.assign(obj26);
obj32.newLayoutWithSearch = true;
obj32.badge = { duration: false, new: true, countdown: false };
obj28[4] = obj32;
const obj33 = {};
const merged4 = Object.assign(obj26);
obj33.newLayoutWithSearch = true;
obj33.badge = { duration: false, new: false, countdown: true };
obj28[5] = obj33;
obj27.variations = obj28;
const apexExperiment11 = ApexExperiment.createApexExperiment(obj27);
let ApexExperiment = ApexExperiment_mod;
const obj34 = {
  name: "2026-11-quest-home-tile-single-elements-pt-2",
  kind: "user",
  defaultConfig: obj26,
  variations: null,
};
const obj35 = { 0: obj26, 1: null, 2: null, 3: null, 4: null, 5: null };
const obj36 = {};
const merged5 = Object.assign(obj26);
obj36.newLayoutWithSearch = true;
obj35[1] = obj36;
const obj37 = {};
const merged6 = Object.assign(obj26);
obj37.newLayoutWithSearch = true;
obj37.showGameLogo = false;
obj35[2] = obj37;
const obj38 = {};
const merged7 = Object.assign(obj26);
obj38.newLayoutWithSearch = true;
obj38.showQuestTitle = false;
obj35[3] = obj38;
const obj39 = {};
const merged8 = Object.assign(obj26);
obj39.newLayoutWithSearch = true;
obj39.compactReward = true;
obj35[4] = obj39;
const obj40 = {};
const merged9 = Object.assign(obj26);
obj40.newLayoutWithSearch = true;
obj40.shorterHeight = true;
obj35[5] = obj40;
obj34.variations = obj35;
const apexExperiment12 = ApexExperiment.createApexExperiment(obj34);
let ApexExperiment = ApexExperiment_mod;
const obj41 = {
  name: "2026-11-quest-home-tile-single-elements-pt-3",
  kind: "user",
  defaultConfig: obj26,
  variations: null,
};
const obj42 = { 0: obj26, 1: null, 2: null, 3: null, 4: null };
const obj43 = {};
const merged10 = Object.assign(obj26);
obj43.newLayoutWithSearch = true;
obj42[1] = obj43;
const obj44 = {};
const merged11 = Object.assign(obj26);
obj44.newLayoutWithSearch = true;
obj44.gameIconReward = true;
obj42[2] = obj44;
const obj45 = {};
const merged12 = Object.assign(obj26);
obj45.newLayoutWithSearch = true;
obj45.badge = { duration: true, new: true, countdown: false };
obj42[3] = obj45;
const obj46 = {};
const merged13 = Object.assign(obj26);
obj46.newLayoutWithSearch = true;
obj46.underlinedMultiplier = true;
obj42[4] = obj46;
obj41.variations = obj42;
const apexExperiment13 = ApexExperiment.createApexExperiment(obj41);
const result = size.fileFinishedImporting("modules/quests/experiments/index.tsx");

export const VideoEndCardV2Experiment = apexExperiment;
export const AppStoreBottomSheetOverlayFeatureGate = apexExperiment1;
export const CustomAppStoreOverlayExperiment = apexExperiment2;
export const IosAttributionFeatureGate = apexExperiment3;
export const MutedVideoQuestNewDefaultsVariant = obj9;
export const MutedVideoQuestNewDefaultsExperiment = apexExperiment4;
export function useQuestOrbsMultiplierMarketing(location) {
  const questOrbMultiplierEligibility = QuestOrbMultiplierHooks.useQuestOrbMultiplierEligibility();
  const obj = { location };
  const tmp4 =
    questOrbMultiplierEligibility !== QuestOrbMultiplierUtils.QuestOrbMultiplierEligibilityType.INELIGIBLE &&
    questOrbMultiplierEligibility !== QuestOrbMultiplierUtils.QuestOrbMultiplierEligibilityType.XBOX_GAME_PASS &&
    closure_2.useConfig({ location }).enabled;
  return {
    shouldShowBonusOrbsUX:
      questOrbMultiplierEligibility !== QuestOrbMultiplierUtils.QuestOrbMultiplierEligibilityType.INELIGIBLE &&
      questOrbMultiplierEligibility !== QuestOrbMultiplierUtils.QuestOrbMultiplierEligibilityType.XBOX_GAME_PASS &&
      closure_2.useConfig({ location }).enabled,
    multiplier: QuestOrbsMultiplier.QuestOrbsMultiplier.PREMIUM_TIER_2_MULTIPLIER_PERCENTAGE_POINTS / 100,
  };
}
export const MobileQuestHomeSortPriorityExperiment = apexExperiment5;
export const QuestHomeLayoutVisualTweakVariant = obj14;
export const QuestHomeLayoutVisualTweaksExperiment = apexExperiment6;
export const QuestMobileBarSecondaryCtaExperiment = apexExperiment7;
export const QuestOrbTierVariant = obj19;
export const QuestOrbTierExperiment = apexExperiment8;
export const MobileQuestRewardButtonToSecondaryButtonExperiment = apexExperiment9;
export const ClickableHeroBannerExperiment = apexExperiment10;
export const QUEST_HOME_TILE_SINGLE_ELEMENTS_CONTROL = obj26;
export const QuestHomeTileSingleElementsExperiment = apexExperiment11;
export const QuestHomeTileSingleElementsPt2Experiment = apexExperiment12;
export const QuestHomeTileSingleElementsPt3Experiment = apexExperiment13;
