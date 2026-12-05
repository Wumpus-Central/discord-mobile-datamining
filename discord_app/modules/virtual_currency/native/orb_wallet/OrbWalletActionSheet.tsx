// discord_app/modules/virtual_currency/native/orb_wallet/OrbWalletActionSheet.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import AnalyticsUtilsDefault from "../../../../utils/AnalyticsUtils.tsx";
import _modDef2414 from "../../messages/OrbWallet.messages.js";
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import AnalyticsLocationDefault from "../../../app_analytics/AnalyticsLocation.tsx";
import OrbChallengeActionCreators from "../../stores/OrbChallengeActionCreators.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import UserStore from "../../../../stores/UserStore.tsx";
import OrbChallengesStore from "../../stores/OrbChallengesStore.tsx";

require = fn;
function StatefulOrbChallengesCard(reopenWallet) {
  reopenWallet = reopenWallet.reopenWallet;
  let orbWalletAnalyticsPage;
  let tmp = closure_12();
  importDefault = tmp;
  orbWalletAnalyticsPage = reopenWallet(orbWalletAnalyticsPage[9]).useOrbWalletAnalyticsPage();
  const analyticsLocations = require("useAnalyticsLocations")().analyticsLocations;
  let obj = reopenWallet(orbWalletAnalyticsPage[9]);
  const fetchOrbChallenges = reopenWallet(orbWalletAnalyticsPage[11]).useFetchOrbChallenges({ shouldFetch: true });
  const challengesForOrbWallet = fetchOrbChallenges.challengesForOrbWallet;
  const refetch = fetchOrbChallenges.refetch;
  let obj2 = reopenWallet(orbWalletAnalyticsPage[11]);
  items = [refetch];
  const stateFromStores = reopenWallet(orbWalletAnalyticsPage[12]).useStateFromStores(items, () => {
    const currentUser = refetch.getCurrentUser();
    return null != currentUser && !currentUser.isClaimed();
  });
  let obj3 = reopenWallet(orbWalletAnalyticsPage[12]);
  const items1 = [stateFromStores];
  const orbChallengesDisplayError = reopenWallet(orbWalletAnalyticsPage[12]).useStateFromStoresObject(items1, () => ({
    orbChallengesDisplayError: stateFromStores.orbChallengesDisplayError,
  })).orbChallengesDisplayError;
  const obj4 = reopenWallet(orbWalletAnalyticsPage[12]);
  const openNitroCheckoutFromOrbWallet = reopenWallet(orbWalletAnalyticsPage[9]).useOpenNitroCheckoutFromOrbWallet(
    require("AnalyticsLocation").ORB_CHALLENGE_DISCOVERY_CLICK,
  );
  const items2 = [orbChallengesDisplayError, refetch, stateFromStores, tmp.tryAgainLink];
  const items3 = [stateFromStores];
  const memo = analyticsLocations.useMemo(() => {
    if (null != orbChallengesDisplayError) {
      if (orbChallengesDisplayError.errorType === orbChallengesDisplayError.CLAIM_CHALLENGE) {
        const intl3 = util.intl;
        let stringResult = intl3.string(_modDef2414.FYb5rH);
      } else {
        const intl2 = util.intl;
        const obj2 = {
          underlineHook(children) {
            return closure_2_10(reopenWallet(orbWalletAnalyticsPage[16]).Text, {
              variant: "body-sm/normal",
              color: "text-default",
              style: tryAgainLink.tryAgainLink,
              onPress() {
                return closure_1_5();
              },
              accessibilityRole: "button",
              children,
            });
          },
        };
        stringResult = intl2.format(_modDef2414.ggLzeg, obj2);
      }
      const obj3 = { type: "warning", message: stringResult, role: "status" };
    } else {
      let tmp2 = null;
      if (stateFromStores) {
        const obj = { type: "info", message: null, role: "status" };
        const intl = util.intl;
        obj.message = intl.string(util.t.qxk9zo);
        tmp2 = obj;
      }
      return tmp2;
    }
  }, items2);
  const items4 = [
    challengesForOrbWallet,
    analyticsLocations,
    orbWalletAnalyticsPage,
    openNitroCheckoutFromOrbWallet,
    reopenWallet,
  ];
  const callback = analyticsLocations.useCallback((arg0) => {
    if (stateFromStores) {
      let resolved = Promise.resolve();
    } else {
      resolved = OrbChallengeActionCreators.claimOrbChallenge(arg0);
    }
    return resolved;
  }, items3);
  const memo1 = analyticsLocations.useMemo(
    () =>
      challengesForOrbWallet.map((achievementDefinitionId) => {
        let tmp = null;
        if (null != achievementDefinitionId.achievementDefinitionId) {
          tmp = reopenWallet(pageType[9]).ORB_CHALLENGE_DISCOVERY_CLICKS[
            achievementDefinitionId.achievementDefinitionId
          ];
        }
        closure_0 = tmp;
        let tmp4 = achievementDefinitionId;
        if (null != tmp) {
          let obj = {};
          const merged = Object.assign(achievementDefinitionId);
          obj.onDiscoveryClick = function onDiscoveryClick() {
            const obj = reopenWallet(orbWalletAnalyticsPage[18]);
            obj.trackOrbsClick({
              pageType,
              sectionType: closure_1(orbWalletAnalyticsPage[13]).ORB_WALLET,
              ctaObject: closure_1(orbWalletAnalyticsPage[13]).ORB_CHALLENGE_DISCOVERY_CLICK,
            });
            closure_0({ analyticsLocations, openNitroCheckout, reopenWallet });
          };
          tmp4 = obj;
        }
        return tmp4;
      }),
    items4,
  );
  const obj6 = { title: null, isLoading: null, inlineNoticeProps: null, challenges: null, onClaim: null };
  let intl = reopenWallet(orbWalletAnalyticsPage[14]).intl;
  obj6.title = intl.string(require("../../messages/OrbWallet.messages.js").H6Ny8N);
  obj6.isLoading = !fetchOrbChallenges.hasFetchedChallenges;
  obj6.inlineNoticeProps = memo;
  obj6.challenges = memo1;
  obj6.onClaim = callback;
  return closure_10(reopenWallet(orbWalletAnalyticsPage[19]).OrbChallengesCard, obj6);
}
function OrbWalletContent(reopenWallet) {
  const analyticsPage = reopenWallet.analyticsPage;
  let tmp = closure_12();
  const balance = selectedCardType(analyticsLocations[22]).useFetchVirtualCurrencyBalance().balance;
  let obj = selectedCardType(analyticsLocations[22]);
  const tmp2 = selectedCardType;
  const tmp3 = analyticsLocations;
  const orbWalletPrimaryCard = selectedCardType(analyticsLocations[23]).useOrbWalletPrimaryCard(balance);
  selectedCardType = orbWalletPrimaryCard.selectedCardType;
  analyticsLocations = undefined;
  analyticsLocations = analyticsPage(analyticsLocations[10])().analyticsLocations;
  let obj2 = selectedCardType(analyticsLocations[23]);
  items = [OrbChallengesStore];
  const stateFromStoresObject = selectedCardType(analyticsLocations[12]).useStateFromStoresObject(items, () => ({
    challengesForOrbWallet: OrbChallengesStore.challengesForOrbWallet,
    hasFetchedChallenges: OrbChallengesStore.hasFetchedChallenges,
  }));
  const challengesForOrbWallet = stateFromStoresObject.challengesForOrbWallet;
  const hasFetchedChallenges = stateFromStoresObject.hasFetchedChallenges;
  challengesForOrbWallet.useRef(false);
  const items1 = [hasFetchedChallenges, challengesForOrbWallet, selectedCardType, analyticsLocations, analyticsPage];
  const effect = challengesForOrbWallet.useEffect(() => {
    let tmp = hasFetchedChallenges;
    if (hasFetchedChallenges) {
      tmp = !ref.current;
    }
    if (tmp) {
      ref.current = true;
      const obj2 = {
        location_stack: analyticsLocations,
        location_page: analyticsPage,
        location_section: AnalyticsLocationDefault.ORB_WALLET,
        location_object: AnalyticsLocationDefault.ORB_WALLET,
        wallet_primary_card_type: selectedCardType,
        wallet_visible_achievements: challengesForOrbWallet.map(
          (achievementIdentifier) => achievementIdentifier.achievementIdentifier,
        ),
        wallet_visible_completed_achievements: null,
      };
      const found = challengesForOrbWallet.filter(
        (achievementStatus) =>
          achievementStatus.achievementStatus ===
          selectedCardType(analyticsLocations[21]).UserAchievementStatus.COMPLETED,
      );
      obj2.wallet_visible_completed_achievements = found.map(
        (achievementIdentifier) => achievementIdentifier.achievementIdentifier,
      );
      AnalyticsUtilsDefault.track(AnalyticEvents.ORB_WALLET_VIEWED, obj2);
    }
  }, items1);
  const effect1 = challengesForOrbWallet.useEffect(() => {
    const result = selectedCardType(analyticsLocations[17]).ackOrbChallengesUnread();
  }, []);
  const obj4 = { style: tmp.container, children: null };
  const obj5 = { style: tmp.section, children: null };
  const obj3 = selectedCardType(analyticsLocations[12]);
  const items2 = [
    closure_10(selectedCardType(analyticsLocations[19]).OrbBalanceHeader, {
      orbBalance: balance,
      hideNitroUpsell:
        orbWalletPrimaryCard.visibleCardType ===
        selectedCardType(analyticsLocations[23]).OrbWalletPrimaryCardType.NITRO_UPSELL,
    }),
  ];
  const merged = Object.assign(orbWalletPrimaryCard);
  items2[1] = closure_10(selectedCardType(analyticsLocations[23]).OrbWalletPrimaryCard, {});
  obj5.children = items2;
  const items3 = [closure_11(hasFetchedChallenges, obj5), , , ,];
  let tmp10Result = null == orbWalletPrimaryCard.visibleCardType;
  if (tmp10Result) {
    const obj8 = { style: tmp.divider };
    tmp10Result = closure_10(tmp9, obj8);
  }
  items3[1] = tmp10Result;
  const obj6 = {
    orbBalance: balance,
    hideNitroUpsell:
      orbWalletPrimaryCard.visibleCardType ===
      selectedCardType(analyticsLocations[23]).OrbWalletPrimaryCardType.NITRO_UPSELL,
  };
  const obj7 = {};
  items3[2] = closure_10(hasFetchedChallenges, {
    style: tmp.section,
    children: closure_10(StatefulOrbChallengesCard, { reopenWallet: reopenWallet.reopenWallet }),
  });
  items3[3] = closure_10(hasFetchedChallenges, { style: tmp.divider });
  const obj10 = { style: tmp.divider };
  const obj9 = {
    style: tmp.section,
    children: closure_10(StatefulOrbChallengesCard, { reopenWallet: reopenWallet.reopenWallet }),
  };
  items3[4] = closure_10(hasFetchedChallenges, {
    style: tmp.section,
    children: closure_10(tmp2(tmp3[19]).OrbWalletFooter, {}),
  });
  obj4.children = items3;
  return closure_11(hasFetchedChallenges, obj4);
}
const View = fn(17).View;
let closure_7 = fn(15540).OrbChallengesDisplayErrorType;
let closure_8 = fn(16876).ORB_WALLET_ACTION_SHEET_KEY;
const AnalyticEvents = fn(1071).AnalyticEvents;
const jsxProd = fn(21);
({ jsx: closure_10, jsxs: closure_11 } = jsxProd);
const createStyles = fn(5186);
let obj2 = {
  container: { width: "100%", paddingBottom: nativeDefault.space.PX_16, gap: nativeDefault.space.PX_16 },
  section: null,
  tryAgainLink: null,
  divider: null,
};
let obj3 = { width: "100%", paddingBottom: nativeDefault.space.PX_16, gap: nativeDefault.space.PX_16 };
obj2.section = { paddingHorizontal: nativeDefault.space.PX_16, gap: nativeDefault.space.PX_16 };
obj2.tryAgainLink = { textDecorationLine: "underline" };
let obj4 = { paddingHorizontal: nativeDefault.space.PX_16, gap: nativeDefault.space.PX_16 };
obj2.divider = { height: 1, backgroundColor: nativeDefault.colors.BORDER_SUBTLE };
let closure_12 = createStyles.createStyles(obj2);
class OrbWalletActionSheet {
  constructor(arg0) {
    closure_0 = global;
    source = global.source;
    analyticsPage = global.analyticsPage;
    items = [];
    items[0] = global;
    ref = closure_3.useRef(null);
    items1 = [];
    items1[0] = source;
    callback = closure_3.useCallback(() => {
      ActionSheetActionCreatorsDefault.openLazy(() => Promise.resolve(closure_1_15), closure_8, closure_0);
    }, items);
    items2 = [];
    items2[0] = analyticsPage;
    memo = closure_3.useMemo(() => {
      if (typeof source === "string") {
        items = [tmp, AnalyticsLocationDefault.ORB_WALLET];
        let items1 = items;
      } else {
        items1 = [AnalyticsLocationDefault.ORB_WALLET];
      }
      return items1;
    }, items1);
    memo1 = closure_3.useMemo(() => ({ analyticsPage }), items2);
    obj = { theme: global.themeOverride, children: null };
    obj1 = { newLocations: memo, children: null };
    obj5 = { value: memo1, children: null };
    obj6 = { ref, startExpanded: true, children: jsx(OrbWalletContent, { analyticsPage, reopenWallet: callback }) };
    obj5.children = jsx(closure_0(analyticsPage[27]).BottomSheet, obj6);
    obj1.children = jsx(closure_0(analyticsPage[9]).OrbWalletAnalyticsContext.Provider, obj5);
    obj.children = jsx(closure_0(analyticsPage[26]).AnalyticsLocationsProvider, obj1);
    return jsx(closure_0(analyticsPage[25]).ThemeContextProvider, obj);
  }
}
const size = fn(2);
let result = size.fileFinishedImporting("modules/virtual_currency/native/orb_wallet/OrbWalletActionSheet.tsx");

export default OrbWalletActionSheet;
