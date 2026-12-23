// discord_app/modules/user_settings/premium/native/UserSettingsPremium.tsx
import AnalyticsUtilsDefault from "../../../../utils/AnalyticsUtils.tsx";
import useSafeAreaInsetsDefault from "../../../safe_area/useSafeAreaInsets.native.tsx";
import useMountEffectDefault from "../../../../hooks/useMountEffect.tsx";
import UserSettingsModalActionCreatorsDefault from "../../../../actions/UserSettingsModalActionCreators.tsx";
import UserSettingsUtils from "../../../../utils/UserSettingsUtils.tsx";
import useAnalyticsLocationsDefault from "../../../app_analytics/useAnalyticsLocations.tsx";
import AnalyticsLocationDefault from "../../../app_analytics/AnalyticsLocation.tsx";
import UserOfferActionCreators from "../../../premium/UserOfferActionCreators.tsx";
import useStoreConnectionErrorAlertDefault from "../../../premium/native/useStoreConnectionErrorAlert.tsx";
import BillingActionCreatorsDefault from "../../../../actions/native/BillingActionCreators.tsx";
import BlockedPaymentsCountryDisplayDefault from "../../../billing/native/BlockedPaymentsCountryDisplay.tsx";
import UserTrialActionCreatorsDefault from "../../../premium/UserTrialActionCreators.android.tsx";
import PremiumSubscriptionDetailsDefault from "../../../premium/native/PremiumSubscriptionDetails.tsx";
import PremiumBillingInfoDefault from "../../../premium/native/PremiumBillingInfo.tsx";
import PremiumAccountCreditDefault from "../../../premium/native/PremiumAccountCredit.tsx";
import PremiumNitroHomeDefault from "PremiumNitroHome.tsx";
import PremiumMarketingPageDefault from "PremiumMarketingPage.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import UserStore from "../../../../stores/UserStore.tsx";
import SubscriptionPlanStore from "../../../../stores/billing/SubscriptionPlanStore.tsx";
import SubscriptionStore from "../../../../stores/billing/SubscriptionStore.tsx";
import EntitlementStore from "../../../../stores/game_store/EntitlementStore.tsx";
import AppStateStore from "../../../../stores/native/AppStateStore.tsx";
import IAPStore from "../../../../stores/native/IAPStore.android.tsx";

require = fn;
get_ActivityIndicator = fn(17);
({ ActivityIndicator: hasOwnProperty, View: closure_6, ScrollView: metroImportDefault } = get_ActivityIndicator);
const Constants = fn(1071);
({
  AnalyticEvents: closure_14,
  AppStates: closure_15,
  UserSettingsSections: closure_16,
  USER_SETTINGS_CONTAINER_HORIZONTAL_PADDING,
} = Constants);
const PremiumConstants = fn(1394);
({ PremiumTypes: closure_17, PREMIUM_SUBSCRIPTION_APPLICATION: closure_18 } = PremiumConstants);
const jsx = fn(21).jsx;
const PlatformUtils = fn(1383);
if (PlatformUtils.isAndroid()) {
  let useAndroidAndLegacyIOSPremiumDiscountOffer = fn(10449).usePremiumDiscountOffer;
} else {
  useAndroidAndLegacyIOSPremiumDiscountOffer = fn(8802).useAndroidAndLegacyIOSPremiumDiscountOffer;
}
const createStyles = fn(5396);
let closure_21 = createStyles.createStyles({
  root: { flex: 1 },
  container: { paddingVertical: 24, paddingHorizontal: USER_SETTINGS_CONTAINER_HORIZONTAL_PADDING },
  subscriptionHeader: { marginTop: 20, width: "100%" },
  billingInfo: { marginTop: 20, width: "100%" },
  accountCredit: { marginTop: 20, paddingHorizontal: USER_SETTINGS_CONTAINER_HORIZONTAL_PADDING, width: "100%" },
  loadingSpinnerContainer: { display: "flex", alignItems: "center", justifyContent: "center", height: "100%" },
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/user_settings/premium/native/UserSettingsPremium.tsx");

export default function UserSettingsPremium(applicationId) {
  applicationId = applicationId.applicationId;
  ({
    activitySessionId: importDefault,
    channelId: dependencyMap,
    guildId: _slicedToArray,
    onClose,
    premiumFeatureCardOrder,
    isFullScreenPresentation,
  } = applicationId);
  ({ isFromTextSection, onPaymentSuccess, onPaymentDismiss } = applicationId);
  if (isFullScreenPresentation === undefined) {
    isFullScreenPresentation = false;
  }
  let analyticsLocations;
  state = undefined;
  let stateFromStores;
  let ref;
  let callback;
  let premiumTrialOffer;
  closure_11 = undefined;
  state2 = undefined;
  const tmp = closure_21();
  useStoreConnectionErrorAlertDefault();
  const settingNavigationRoute = applicationId(7527).useSettingNavigationRoute();
  let params = settingNavigationRoute.params;
  let analyticsLocations1;
  let obj = applicationId(7527);
  if (params != null) {
    analyticsLocations1 = params.analyticsLocations;
  }
  if (analyticsLocations1 == null) {
    analyticsLocations1 = [];
  }
  items = [...analyticsLocations1];
  if (isFromTextSection) {
    const items1 = [AnalyticsLocationDefault.TEXT_AND_IMAGES];
    let items2 = items1;
  } else {
    items2 = [];
  }
  const tmp7 = useAnalyticsLocationsDefault;
  items[HermesBuiltin.arraySpread(items2, tmp8)] = AnalyticsLocationDefault.PREMIUM_MARKETING;
  analyticsLocations = tmp7(items).analyticsLocations;
  useMountEffectDefault(() => {
    const params = settingNavigationRoute.params;
    let analyticsLocation;
    if (params != null) {
      analyticsLocation = params.analyticsLocation;
    }
    let section;
    if (analyticsLocation != null) {
      section = analyticsLocation.section;
    }
    if (null != section) {
      const obj2 = { source_section: section };
      let obj = obj2;
    } else {
      obj = {};
    }
    const merged = Object.assign(obj);
    AnalyticsUtilsDefault.track(constants.PREMIUM_MARKETING_PAGE_VIEWED, {
      application_id: applicationId,
      location_stack: analyticsLocations,
      activity_session_id,
      channel_id,
      guild_id,
    });
  });
  const arraySpreadResult = HermesBuiltin.arraySpread(items2, tmp8);
  const items3 = [premiumTrialOffer];
  const tmp5Result = applicationId(504);
  [tmp12, tmp13] = applicationId(504).useStateFromStoresArray(items3, () => {
    items = [premiumTrialOffer.getPremiumTypeSubscription(), premiumTrialOffer.hasFetchedSubscriptions()];
    return items;
  });
  const tmp11 = _slicedToArray(
    applicationId(504).useStateFromStoresArray(items3, () => {
      items = [premiumTrialOffer.getPremiumTypeSubscription(), premiumTrialOffer.hasFetchedSubscriptions()];
      return items;
    }),
    2,
  );
  state = applicationId(1509).useNavigation();
  const tmp5Result13 = applicationId(1509);
  const items4 = [state2];
  stateFromStores = applicationId(504).useStateFromStores(items4, () => state2.getState());
  ref = settingNavigationRoute.useRef(stateFromStores);
  const obj5 = settingNavigationRoute;
  const tmp5Result14 = applicationId(504);
  const items5 = [closure_11];
  const stateFromStores1 = applicationId(504).useStateFromStores(items5, () => {
    items = [closure_1_18];
    return closure_11.hasFetchedForApplicationIds(items);
  });
  const tmp5Result15 = applicationId(504);
  const items6 = [closure_11];
  const stateFromStores2 = applicationId(504).useStateFromStores(
    items6,
    () => {
      let forApplication = closure_11.getForApplication(closure_1_18);
      if (forApplication == null) {
        const _Set = Set;
        forApplication = new Set();
      }
      return forApplication;
    },
    [],
    tmp5(5263).areSetsEqual,
  );
  const tmp5Result16 = applicationId(504);
  const items7 = [callback];
  let stateFromStores3 = applicationId(504).useStateFromStores(items7, () => callback.isLoadedForPremiumSKUs());
  const tmp5Result17 = applicationId(504);
  const items8 = [IAPStore];
  const stateFromStores4 = applicationId(504).useStateFromStores(items8, () =>
    product.getProduct(applicationId(channel_id[26]).ProductIds.PREMIUM_TIER_2_MONTHLY),
  );
  const tmp5Result18 = applicationId(504);
  const items9 = [ref];
  const stateFromStores5 = applicationId(504).useStateFromStores(items9, () => {
    const currentUser = ref.getCurrentUser();
    let flag;
    if (currentUser != null) {
      flag = currentUser.isPremiumWithPremiumGroup();
    }
    if (flag == null) {
      flag = false;
    }
    return flag;
  });
  const tmp5Result19 = applicationId(504);
  const isPaymentsBlocked = applicationId(10453).useIsPaymentsBlocked();
  callback = settingNavigationRoute.useCallback(() => {
    activity_session_id(channel_id[28]).init();
    const obj = activity_session_id(channel_id[28]);
    const userEntitlementsForApplication = applicationId(channel_id[29]).fetchUserEntitlementsForApplication(
      closure_1_18,
    );
    const obj2 = applicationId(channel_id[29]);
    items = [applicationId(channel_id[26]).ProductIds.PREMIUM_TIER_2_MONTHLY];
    applicationId(channel_id[30]).ensureSkusLoaded(items);
  }, []);
  const items10 = [callback];
  const effect = settingNavigationRoute.useEffect(() => {
    callback();
  }, items10);
  const items11 = [stateFromStores];
  const effect1 = settingNavigationRoute.useEffect(() => {
    let tmp3 = stateFromStores === constants2.ACTIVE;
    if (tmp3) {
      tmp3 = ref.current === tmp2.BACKGROUND;
    }
    if (tmp3) {
      BillingActionCreatorsDefault.init();
    }
    ref.current = stateFromStores;
  }, items11);
  const tmp5Result20 = applicationId(10453);
  premiumTrialOffer = applicationId(6216).usePremiumTrialOffer();
  const tmp25 = useAndroidAndLegacyIOSPremiumDiscountOffer();
  closure_11 = tmp25;
  const tmp5Result21 = applicationId(6216);
  const premiumTrialOfferPremiumType = applicationId(6215).usePremiumTrialOfferPremiumType();
  const items12 = [premiumTrialOffer, tmp25];
  const effect2 = settingNavigationRoute.useEffect(() => {
    if (null != premiumTrialOffer) {
      const result = UserTrialActionCreatorsDefault.acknowledgeUserTrialOffer(tmp);
    }
    if (null != closure_11) {
      UserOfferActionCreators.acknowledgeUserOffer(undefined, tmp5);
    }
  }, items12);
  let tmp33Result6 = null != tmp12 && stateFromStores3 && tmp13;
  const tmp5Result22 = applicationId(6215);
  const hasTier2Premium = applicationId(2183).useHasTier2Premium();
  let tmp30 = hasTier2Premium;
  if (hasTier2Premium) {
    tmp30 = null == premiumFeatureCardOrder;
  }
  let tmp31 = !tmp30;
  if (!tmp30) {
    tmp31 = null == tmp12;
  }
  if (tmp31) {
    tmp31 = null == stateFromStores4;
  }
  if (!tmp31) {
    tmp31 = !stateFromStores3;
  }
  if (!tmp31) {
    tmp31 = !tmp13;
  }
  if (!tmp31) {
    tmp31 = !stateFromStores1;
  }
  state2 = tmp31;
  const items13 = [tmp31];
  const effect3 = obj5.useEffect(() => {
    if (closure_12) {
      const _setTimeout = setTimeout;
      const timeout = setTimeout(() => {
        const error = new Error("Premium settings screen load timed out");
        const obj2 = { tags: null };
        const obj3 = {
          source: "UserSettingsPremium",
          iap_product_missing: String(null == product.getProduct(closure_0(10451).ProductIds.PREMIUM_TIER_2_MONTHLY)),
          has_fetched_subscription_plans: String(loadedForPremiumSKUs.isLoadedForPremiumSKUs()),
          has_fetched_subscriptions: String(premiumTrialOffer.hasFetchedSubscriptions()),
          has_fetched_entitlements: null,
        };
        items = [closure_1_18];
        obj3.has_fetched_entitlements = String(closure_1_11.hasFetchedForApplicationIds(items));
        obj2.tags = obj3;
        const result = closure_0(5212).captureBillingException(error, obj2);
      }, 10000);
      return () => clearTimeout(closure_0);
    }
  }, items13);
  if (tmp31) {
    let obj2 = { style: tmp.loadingSpinnerContainer, children: <analyticsLocations animating size="large" /> };
    let tmp33Result = (
      <state style={tmp.loadingSpinnerContainer}>
        <analyticsLocations animating size="large" />
      </state>
    );
  } else if (isPaymentsBlocked) {
    let obj3 = { style: tmp.container, children: jsx(BlockedPaymentsCountryDisplayDefault, {}) };
    tmp33Result = (
      <stateFromStores style={tmp.container}>{jsx(BlockedPaymentsCountryDisplayDefault, {})}</stateFromStores>
    );
  } else {
    const items14 = [tmp.root];
    let num = 0;
    if (tmp5Result24.isAndroid()) {
      num = useSafeAreaInsetsDefault().bottom;
    }
    const obj4 = { style: null, children: null };
    const obj6 = { marginBottom: num };
    items14[1] = obj6;
    obj4.style = items14;
    const obj7 = { value: analyticsLocations, children: null };
    if (hasTier2Premium) {
      if (null == premiumFeatureCardOrder) {
        const obj8 = { onClose };
        let tmp33Result4 = jsx(PremiumNitroHomeDefault, { onClose });
      }
      obj7.children = tmp33Result4;
      obj4.children = <tmp35 {...obj7} />;
      tmp33Result = <tmp34 {...obj4} />;
    }
    let TIER_2_LEADING = premiumFeatureCardOrder;
    if (null != premiumFeatureCardOrder) {
      const obj9 = {
        applicationId,
        userHasSubscription: tmp33Result6,
        subscriptionDetails: null,
        billingInfo: null,
        accountCredit: null,
        onClose: null,
        premiumFeatureCardOrder: null,
        entitlements: null,
        onPaymentSuccess: null,
        onPaymentDismiss: null,
        isFullScreenPresentation: null,
      };
      let tmp33Result5 = tmp33Result6;
      if (tmp33Result6) {
        function handleLearnMorePremiumGuild() {
          const routes = state.getState().routes;
          const found = routes.find((name) => name.name === constants.GUILD_BOOSTING);
          UserSettingsModalActionCreatorsDefault.setSection(constants3.GUILD_BOOSTING);
          const result = UserSettingsUtils.trackUserSettingsPaneViewed({ destinationPane: constants3.GUILD_BOOSTING });
          if (null != found) {
            state.navigate(constants3.GUILD_BOOSTING, undefined, { pop: true });
          } else {
            state.push(constants3.GUILD_BOOSTING);
          }
          const obj3 = { destinationPane: constants3.GUILD_BOOSTING };
        }
        const obj10 = {
          style: tmp.subscriptionHeader,
          onClickManagePremiumGuild: handleLearnMorePremiumGuild,
          subscription: tmp12,
        };
        tmp33Result5 = jsx(PremiumSubscriptionDetailsDefault, {
          style: tmp.subscriptionHeader,
          onClickManagePremiumGuild: handleLearnMorePremiumGuild,
          subscription: tmp12,
        });
      }
      obj9.subscriptionDetails = tmp33Result5;
      if (tmp33Result6) {
        const obj11 = { style: tmp.billingInfo, subscription: tmp12 };
        tmp33Result6 = jsx(PremiumBillingInfoDefault, { style: tmp.billingInfo, subscription: tmp12 });
      }
      obj9.billingInfo = tmp33Result6;
      if (stateFromStores3) {
        const obj12 = {
          style: tmp.accountCredit,
          currentSubscription: tmp12,
          entitlements: stateFromStores2,
          hasPremiumGroup: stateFromStores5,
        };
        stateFromStores3 = jsx(PremiumAccountCreditDefault, {
          style: tmp.accountCredit,
          currentSubscription: tmp12,
          entitlements: stateFromStores2,
          hasPremiumGroup: stateFromStores5,
        });
      }
      obj9.accountCredit = stateFromStores3;
      obj9.onClose = onClose;
      if (TIER_2_LEADING == null) {
        TIER_2_LEADING = tmp5(10322).PremiumFeatureCardOrder.TIER_2_LEADING;
      }
      obj9.premiumFeatureCardOrder = TIER_2_LEADING;
      obj9.entitlements = stateFromStores2;
      obj9.onPaymentSuccess = onPaymentSuccess;
      obj9.onPaymentDismiss = onPaymentDismiss;
      obj9.isFullScreenPresentation = isFullScreenPresentation;
      tmp33Result4 = jsx(PremiumMarketingPageDefault, {
        applicationId,
        userHasSubscription: tmp33Result6,
        subscriptionDetails: null,
        billingInfo: null,
        accountCredit: null,
        onClose: null,
        premiumFeatureCardOrder: null,
        entitlements: null,
        onPaymentSuccess: null,
        onPaymentDismiss: null,
        isFullScreenPresentation: null,
      });
      const tmp2Result = PremiumMarketingPageDefault;
    } else if (premiumTrialOfferPremiumType === TIER_0.TIER_0) {
      premiumFeatureCardOrder = tmp5(10322).PremiumFeatureCardOrder.TIER_0_LEADING;
    } else if (premiumTrialOfferPremiumType === tmp36.TIER_2) {
      premiumFeatureCardOrder = tmp5(10322).PremiumFeatureCardOrder.TIER_2_LEADING;
    }
    tmp5Result24 = tmp5(1383);
  }
  return tmp33Result;
}
