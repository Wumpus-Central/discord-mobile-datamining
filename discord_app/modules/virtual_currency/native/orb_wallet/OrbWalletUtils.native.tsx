// discord_app/modules/virtual_currency/native/orb_wallet/OrbWalletUtils.native.tsx
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import openPremiumPlanSelectionActionSheetDefault from "../../../premium/native/openPremiumPlanSelectionActionSheet.tsx";
import QuestContent from "../../../../../discord_common/js/shared/shared-constants/QuestContent.tsx";
import AnalyticsLocationDefault from "../../../app_analytics/AnalyticsLocation.tsx";
import CollectiblesActionCreators from "../../../collectibles/CollectiblesActionCreators.tsx";
import QuestUtils from "../../../quests/native/QuestUtils.native.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const QuestHomeSection = fn(9716).QuestHomeSection;
const constants = fn(1073).CollectiblesMobileShopScreen;
const PremiumTypes = fn(1391).PremiumTypes;
const context = noop.createContext({ analyticsPage: AnalyticsLocationDefault.ORB_WALLET });
const size = fn(2);
let result = size.fileFinishedImporting("modules/virtual_currency/native/orb_wallet/OrbWalletUtils.native.tsx");

export const OrbWalletAnalyticsContext = context;
export function useOrbWalletAnalyticsPage() {
  return noop.useContext(context).analyticsPage;
}
export function useOpenNitroCheckoutFromOrbWallet(ORB_CHALLENGE_DISCOVERY_CLICK) {
  const objectType = ORB_CHALLENGE_DISCOVERY_CLICK;
  const analyticsPage = noop.useContext(context).analyticsPage;
  analyticsLocations = analyticsPage(analyticsLocations[5])(ORB_CHALLENGE_DISCOVERY_CLICK).analyticsLocations;
  items = [analyticsPage, analyticsLocations, ORB_CHALLENGE_DISCOVERY_CLICK];
  return noop.useCallback(() => {
    const obj = { analyticsLocation: null, analyticsLocations: null, premiumType: null };
    const obj2 = { page: analyticsPage, section: AnalyticsLocationDefault.ORB_WALLET, objectType };
    obj.analyticsLocation = obj2;
    obj.analyticsLocations = analyticsLocations;
    obj.premiumType = PremiumTypes.TIER_2;
    openPremiumPlanSelectionActionSheetDefault(obj, "stack");
  }, items);
}
export function navigateToShopFromOrbWallet(analyticsLocations) {
  analyticsLocations = analyticsLocations.analyticsLocations;
  if (analyticsLocations === undefined) {
    analyticsLocations = [];
  }
  let ORBS = analyticsLocations.screen;
  if (ORBS === undefined) {
    ORBS = constants.ORBS;
  }
  ActionSheetActionCreatorsDefault.hideActionSheet();
  const obj2 = CollectiblesActionCreators;
  const result = obj2.openCollectiblesShopMobile({ analyticsLocations, analyticsSource: AnalyticsLocationDefault.ORBS_BALANCE_MENU, screen: ORBS, onNavigateAway: analyticsLocations.onNavigateAway });
  const obj3 = { analyticsLocations, analyticsSource: AnalyticsLocationDefault.ORBS_BALANCE_MENU, screen: ORBS, onNavigateAway: analyticsLocations.onNavigateAway };
}
export function navigateToOrbsArcadeFromOrbWallet() {
  ActionSheetActionCreatorsDefault.hideActionSheet();
  const obj2 = QuestUtils;
  obj2.openQuestHome({ mergeExistingRoutes: true, fromContent: QuestContent.QuestContent.ORBS_BALANCE_MENU, scrollToSection: QuestHomeSection.ORBS_ARCADE });
}
export const ORB_CHALLENGE_DISCOVERY_CLICKS = {
  (analyticsLocations) => {
    analyticsLocations = analyticsLocations.analyticsLocations;
    let ORBS = constants.SHOP_ALL;
    if (analyticsLocations === undefined) {
      analyticsLocations = [];
    }
    if (ORBS === undefined) {
      ORBS = constants.ORBS;
    }
    ActionSheetActionCreatorsDefault.hideActionSheet();
    const obj2 = CollectiblesActionCreators;
    const result = obj2.openCollectiblesShopMobile({ analyticsLocations, analyticsSource: AnalyticsLocationDefault.ORBS_BALANCE_MENU, screen: ORBS, onNavigateAway: analyticsLocations.reopenWallet });
    const obj3 = { analyticsLocations, analyticsSource: AnalyticsLocationDefault.ORBS_BALANCE_MENU, screen: ORBS, onNavigateAway: analyticsLocations.reopenWallet };
  },
  (analyticsLocations) => {
    analyticsLocations = analyticsLocations.analyticsLocations;
    let ORBS = constants.SHOP_ALL;
    if (analyticsLocations === undefined) {
      analyticsLocations = [];
    }
    if (ORBS === undefined) {
      ORBS = constants.ORBS;
    }
    ActionSheetActionCreatorsDefault.hideActionSheet();
    const obj2 = CollectiblesActionCreators;
    const result = obj2.openCollectiblesShopMobile({ analyticsLocations, analyticsSource: AnalyticsLocationDefault.ORBS_BALANCE_MENU, screen: ORBS, onNavigateAway: analyticsLocations.reopenWallet });
    const obj3 = { analyticsLocations, analyticsSource: AnalyticsLocationDefault.ORBS_BALANCE_MENU, screen: ORBS, onNavigateAway: analyticsLocations.reopenWallet };
  },
  (openNitroCheckout) => {
    openNitroCheckout.openNitroCheckout();
  }
};