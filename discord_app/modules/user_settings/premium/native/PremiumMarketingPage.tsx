// discord_app/modules/user_settings/premium/native/PremiumMarketingPage.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import AnalyticsUtilsDefault from "../../../../utils/AnalyticsUtils.tsx";
import useSafeAreaInsetsDefault from "../../../safe_area/useSafeAreaInsets.native.tsx";
import PremiumUtilsDefault from "../../../../utils/PremiumUtils.tsx";
import dismissible_content from "../../../../../discord_common/js/packages/protos/discord_protos/discord_users/v1/dismissible_content.tsx";
import DismissibleContentUtils from "../../../dismissible_content/DismissibleContentUtils.tsx";
import UserSettingsAccountUnverifiedHeaderDefault from "../../account/native/UserSettingsAccountUnverifiedHeader.tsx";
import useAnalyticsLocationsDefault from "../../../app_analytics/useAnalyticsLocations.tsx";
import AnalyticsLocationDefault from "../../../app_analytics/AnalyticsLocation.tsx";
import DismissibleContentUnsafeUtils from "../../../dismissible_content/DismissibleContentUnsafeUtils.tsx";
import PremiumFeaturesCardsDefault from "PremiumFeaturesCards.tsx";
import MarketingPageBannerTileDefault from "../../../premium/promotions/native/MarketingPageBannerTile.tsx";
import _modDef13567 from "../../../../../_runtime/metro/13567__.js";
import NitroMobileRefreshExperiment from "../../../premium/experiments/NitroMobileRefreshExperiment.tsx";
import PremiumMarketingFloatingSubscribeExperimentDefault from "PremiumMarketingFloatingSubscribeExperiment.tsx";
import usePremiumMarketingSectionImpressionDefault from "../../../premium/marketing/usePremiumMarketingSectionImpression.tsx";
import PlanSelectHeaderDefault from "../../../premium/plan_select_cards/native/PlanSelectHeader.tsx";
import premium_HeaderDefault from "Header.tsx";
import PlanSelectCardsDefault from "../../../premium/plan_select_cards/native/PlanSelectCards.tsx";
import PremiumMarketingFloatingSubscribeButtonDefault from "PremiumMarketingFloatingSubscribeButton.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import UserStore from "../../../../stores/UserStore.tsx";

require = fn;
function NitroMobileRefreshGate(children) {
  return closure_1_11(refs, {
    children: children.children(NitroMobileRefreshExperiment.useIsNitroMobileRefreshEnabled("PremiumMarketingPage")),
  });
}
get_ActivityIndicator = fn(17);
({ View: hasOwnProperty, ScrollView: closure_6 } = get_ActivityIndicator);
const AnalyticEvents = fn(1071).AnalyticEvents;
const ContentDismissActionType = fn(5146).ContentDismissActionType;
const jsxProd = fn(21);
({ Fragment: closure_10, jsx: closure_11, jsxs: closure_12 } = jsxProd);
const createStyles = fn(5299);
let obj2 = {
  container: { display: "flex" },
  scrollContainer: { flexDirection: "column", alignItems: "center", marginTop: 16 },
  arrowIcon: { tintColor: nativeDefault.colors.TEXT_DEFAULT },
  backButton: null,
  sectionWithTopMargin: { marginTop: 48 },
  sectionWithPadding: { paddingHorizontal: 12 },
  planSelectCardsSection: null,
  sectionWidth: null,
  accountCreditContainer: null,
  accountCreditContainerWithSpacing: null,
  themedBackground: null,
  backButtonBackground: null,
};
let obj4 = { transform: null, position: "absolute", left: 16 };
let items = [{ scaleX: -1 }];
obj4.transform = items;
obj2.backButton = obj4;
let obj3 = { tintColor: nativeDefault.colors.TEXT_DEFAULT };
obj2.planSelectCardsSection = { paddingHorizontal: nativeDefault.space.PX_16 };
obj2.sectionWidth = { maxWidth: 464 };
obj2.accountCreditContainer = { width: "100%" };
obj2.accountCreditContainerWithSpacing = { marginTop: 24, marginBottom: 20 };
let obj5 = { paddingHorizontal: nativeDefault.space.PX_16 };
obj2.themedBackground = { backgroundColor: fn(6170).DARK_PRIMARY_700_LIGHT_WHITE_500 };
let obj6 = { backgroundColor: fn(6170).DARK_PRIMARY_700_LIGHT_WHITE_500 };
obj2.backButtonBackground = { backgroundColor: fn(6170).TIER_0_MARKETING_PAGE_BACK_BUTTON_BG };
let closure_13 = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting("modules/user_settings/premium/native/PremiumMarketingPage.tsx");

export default function PremiumMarketingPage(userHasSubscription) {
  userHasSubscription = userHasSubscription.userHasSubscription;
  ({
    subscriptionDetails: importDefault,
    billingInfo: dependencyMap,
    accountCredit: _slicedToArray,
    applicationId: noop,
    onClose,
    premiumFeatureCardOrder: closure_5,
    entitlements,
    onPaymentSuccess: closure_6,
    onPaymentDismiss: UserStore,
    isFullScreenPresentation,
  } = userHasSubscription);
  if (isFullScreenPresentation === undefined) {
    isFullScreenPresentation = false;
  }
  c11 = undefined;
  c12 = undefined;
  let bottom;
  let showAfterLastCard;
  let enabled;
  closure_23 = undefined;
  closure_24 = undefined;
  let callback;
  let sharedValue;
  let onLayout;
  let onFirstCardLayout;
  let onLayout2;
  let promotionMarketingSurface;
  onClose = undefined;
  closure_32 = undefined;
  c33 = undefined;
  let flag;
  let surface;
  const commonTriggerPoint = userHasSubscription(14325).useCommonTriggerPoint(
    userHasSubscription(14326).OpenNitroTriggerPoint,
  );
  const tmp4 = bottom();
  closure_8 = tmp4;
  let obj = userHasSubscription(14325);
  const navigation = userHasSubscription(1508).useNavigation();
  const analyticsLocations = useAnalyticsLocationsDefault().analyticsLocations;
  let obj2 = userHasSubscription(1508);
  [c11, c12] = noop.useState(false);
  const tmp7 = _slicedToArray(noop.useState(false), 2);
  let top = userHasSubscription(14335).useYouBarSettingsCustomHeaderPaddingTop();
  const rect = useSafeAreaInsetsDefault();
  bottom = rect.bottom;
  if (isFullScreenPresentation) {
    top = rect.top;
  }
  let obj4 = userHasSubscription(14335);
  const config = PremiumMarketingFloatingSubscribeExperimentDefault.useConfig({ location: "PremiumMarketingPage" });
  enabled = config.enabled;
  showAfterLastCard = config.showAfterLastCard;
  let tmp9 = !userHasSubscription;
  if (!userHasSubscription) {
    tmp9 = enabled;
  }
  enabled = tmp9;
  noop.useRef(0);
  noop.useRef(0);
  noop.useRef(0);
  noop.useRef(0);
  noop.useRef(0);
  noop.useRef(0);
  const tmp6Result = PremiumMarketingFloatingSubscribeExperimentDefault;
  const tmp6Result1Result = usePremiumMarketingSectionImpressionDefault(
    AnalyticsLocationDefault.PREMIUM_MARKETING_TIER_CARD,
  );
  closure_23 = tmp6Result1Result;
  const tmp6Result4 = usePremiumMarketingSectionImpressionDefault;
  const tmp6Result2Result = usePremiumMarketingSectionImpressionDefault(
    AnalyticsLocationDefault.PREMIUM_MARKETING_PLAN_COMPARISON,
  );
  closure_24 = tmp6Result2Result;
  items = [tmp6Result1Result, tmp6Result2Result];
  callback = noop.useCallback((arg0) => {
    const current = ref.current;
    const current2 = ref3.current;
    let tmp2 = current2 > 0;
    if (tmp2) {
      tmp2 = arg0 >= current + 0.1 * (current2 - current);
    }
    closure_23(tmp2);
    const current3 = ref5.current;
    const current4 = ref6.current;
    let tmp5 = current4 > 0;
    if (tmp5) {
      tmp5 = arg0 >= current3 + 0.1 * (current4 - current3);
    }
    closure_24(tmp5);
  }, items);
  const tmp6Result5 = usePremiumMarketingSectionImpressionDefault;
  sharedValue = userHasSubscription(1661).useSharedValue(false);
  let items1 = [callback];
  onLayout = noop.useCallback((nativeEvent) => {
    const layout = nativeEvent.nativeEvent.layout;
    const y = layout.y;
    closure_17.current = y;
    closure_19.current = y + layout.height;
    callback(ref4.current);
  }, items1);
  onFirstCardLayout = noop.useCallback((nativeEvent) => {
    closure_18.current = nativeEvent.nativeEvent.layout.y + nativeEvent.nativeEvent.layout.height;
  }, []);
  let items2 = [callback];
  onLayout2 = noop.useCallback((nativeEvent) => {
    const layout = nativeEvent.nativeEvent.layout;
    const y = layout.y;
    closure_21.current = y;
    closure_22.current = y + layout.height;
    callback(ref4.current);
  }, items2);
  let items3 = [callback];
  let items4 = [navigation, userHasSubscription];
  const callback1 = noop.useCallback((nativeEvent) => {
    ref4.current = nativeEvent.nativeEvent.layout.height;
    callback(ref4.current);
  }, items3);
  const layoutEffect = noop.useLayoutEffect(() => {
    navigation.setOptions({ headerShown: userHasSubscription });
  }, items4);
  const tmpResult = userHasSubscription(1661);
  promotionMarketingSurface = userHasSubscription(10500).usePromotionMarketingSurface(
    tmp(9715).MarketingSurfaceType.PREMIUM_TAB,
  );
  let items5 = [promotionMarketingSurface];
  const effect = noop.useEffect(() => {
    let isDismissed = null == promotionMarketingSurface;
    if (!isDismissed) {
      isDismissed = DismissibleContentUnsafeUtils.UNSAFE_isSnowflakeBoundDismissibleContentDismissed(
        dismissible_content.DismissibleContent.PREMIUM_TAB_MARKETING_MOMENT_OFFER_BADGE,
        promotionMarketingSurface.promotionId,
      ).isDismissed;
    }
    if (!isDismissed) {
      const obj3 = { dismissAction: ContentDismissActionType.AUTO_DISMISS };
      const result = DismissibleContentUtils.markSnowflakeBoundDismissibleContentAsDismissed(
        dismissible_content.DismissibleContent.PREMIUM_TAB_MARKETING_MOMENT_OFFER_BADGE,
        promotionMarketingSurface.promotionId,
        obj3,
      );
    }
  }, items5);
  if (onClose == null) {
    onClose = () => navigation.pop();
  }
  let tmp20 = !userHasSubscription;
  if (!userHasSubscription) {
    const obj5 = { style: null, accessibilityLabel: null, source: null, size: null, iconStyle: null, onPress: null };
    let items6 = [,];
    ({ backButton: arr7[0], backButtonBackground: arr7[1] } = tmp4);
    obj5.style = items6;
    const intl = tmp(1114).intl;
    obj5.accessibilityLabel = intl.string(tmp(1114).t["13/7kX"]);
    obj5.source = _modDef13567;
    obj5.size = tmp(14345).CircularIconButton.Sizes.MEDIUM_32;
    obj5.iconStyle = tmp4.arrowIcon;
    obj5.onPress = function onPress() {
      return onClose();
    };
    tmp20 = c11(tmp(14345).CircularIconButton, obj5);
  }
  closure_32 = tmp20;
  let hasAccountCreditResult = null != entitlements;
  if (hasAccountCreditResult) {
    hasAccountCreditResult = PremiumUtilsDefault.hasAccountCredit(entitlements);
    const tmp6Result6 = PremiumUtilsDefault;
  }
  c33 = hasAccountCreditResult;
  const tmpResult6 = userHasSubscription(10500);
  let items7 = [UserStore];
  const stateFromStores = userHasSubscription(504).useStateFromStores(items7, () => onPaymentDismiss.getCurrentUser());
  flag = undefined;
  if (stateFromStores != null) {
    flag = stateFromStores.isFractionalPremiumWithNoStandardSub();
  }
  if (flag == null) {
    flag = false;
  }
  const tmpResult7 = userHasSubscription(504);
  surface = userHasSubscription(10500).usePromotionMarketingSurface(
    tmp(9715).MarketingSurfaceType.MARKETING_PAGE_BANNER,
  );
  const tmpResult8 = userHasSubscription(10500);
  const premiumTrialOffer = userHasSubscription(6120).usePremiumTrialOffer();
  const tmpResult9 = userHasSubscription(6120);
  let items8 = [, ,];
  ({ container: arr9[0], themedBackground: arr9[1] } = tmp4);
  let num = 0;
  const premiumDiscountOffer = userHasSubscription(8700).usePremiumDiscountOffer();
  if (!userHasSubscription) {
    num = top;
  }
  function renderScrollContent(arg0) {
    if (arg0) {
      const obj = { style: closure_8.sectionWidth, onBack: onClose };
      let tmp3 = closure_2_11(PlanSelectHeaderDefault, obj);
    } else {
      tmp3 = closure_32;
    }
    items = [tmp3, closure_1_1, dependencyMap, , , , , , ,];
    if (!c33) {
      items[3] = null;
      if (arg0) {
        items[4] = null;
        let tmp21 = null != surface;
        if (tmp21) {
          const obj2 = {
            style: null,
            bannerFields: null,
            analyticsPage: "Marketing Page Banner Tile",
            onPaymentSuccess: null,
            onPaymentDismiss: null,
            componentId: null,
            componentType: null,
            promotionId: null,
          };
          const items1 = [, ,];
          ({ sectionWithPadding: arr4[0], sectionWidth: arr4[1] } = closure_8);
          const obj3 = { marginBottom: nativeDefault.space.PX_24 };
          items1[2] = obj3;
          obj2.style = items1;
          obj2.bannerFields = surface.surface;
          obj2.onPaymentSuccess = onPaymentSuccess;
          obj2.onPaymentDismiss = onPaymentDismiss;
          ({ id: obj5.componentId, componentType: obj5.componentType, promotionId: obj5.promotionId } = surface);
          tmp21 = closure_2_11(MarketingPageBannerTileDefault, obj2);
        }
        items[5] = tmp21;
        if (arg0) {
          const obj4 = {
            style: null,
            order: null,
            applicationId: null,
            onPaymentSuccess: null,
            onPaymentDismiss: null,
            onLayout: null,
            onFirstCardLayout: null,
          };
          const items2 = [,];
          ({ planSelectCardsSection: arr6[0], sectionWidth: arr6[1] } = closure_8);
          obj4.style = items2;
          obj4.order = order;
          obj4.applicationId = applicationId;
          obj4.onPaymentSuccess = onPaymentSuccess;
          obj4.onPaymentDismiss = onPaymentDismiss;
          obj4.onLayout = onLayout;
          obj4.onFirstCardLayout = onFirstCardLayout;
          let tmp29Result = closure_2_11(PlanSelectCardsDefault, obj4);
          let tmp40 = closure_2_11;
          let tmp42 = importDefault;
          let tmp32 = closure_8;
        } else {
          const obj6 = {
            style: null,
            order: null,
            applicationId: null,
            onPaymentSuccess: null,
            onPaymentDismiss: null,
            onLayout: null,
            onFirstCardLayout: null,
          };
          tmp32 = closure_8;
          const items3 = [,];
          ({ sectionWithPadding: arr5[0], sectionWidth: arr5[1] } = closure_8);
          obj6.style = items3;
          obj6.order = order;
          obj6.applicationId = applicationId;
          obj6.onPaymentSuccess = onPaymentSuccess;
          obj6.onPaymentDismiss = onPaymentDismiss;
          obj6.onLayout = onLayout;
          obj6.onFirstCardLayout = onFirstCardLayout;
          tmp29Result = closure_2_11(PremiumFeaturesCardsDefault, obj6);
          tmp40 = closure_2_11;
          tmp42 = importDefault;
        }
        items[6] = tmp29Result;
        const obj7 = { style: null };
        const items4 = [,];
        ({ sectionWithTopMargin: arr7[0], sectionWidth: arr7[1] } = tmp32);
        obj7.style = items4;
        items[7] = tmp40(tmp42(14355), obj7);
        const obj8 = { style: null, isFractionalOnly: null, onLayout: null };
        const items5 = [, ,];
        ({ sectionWithTopMargin: arr8[0], sectionWithPadding: arr8[1], sectionWidth: arr8[2] } = tmp32);
        obj8.style = items5;
        obj8.isFractionalOnly = flag;
        obj8.onLayout = onLayout2;
        items[8] = tmp40(tmp42(14368), obj8);
        const items6 = [, , ,];
        ({ sectionWithTopMargin: arr9[0], sectionWithPadding: arr9[1], sectionWidth: arr9[2] } = tmp32);
        let tmp55 = null;
        if (enabled) {
          const obj9 = { marginBottom: null };
          const _Math = Math;
          obj9.marginBottom = Math.max(bottom, tmp42(575).space.PX_16) + 48;
          tmp55 = obj9;
        }
        const obj10 = { style: null, showSubscribeButton: null };
        items6[3] = tmp55;
        obj10.style = items6;
        let tmp59 = !userHasSubscription;
        if (!userHasSubscription) {
          tmp59 = !enabled;
        }
        const obj11 = { children: null };
        obj10.showSubscribeButton = tmp59;
        items[9] = tmp40(tmp42(14385), obj10);
        obj11.children = items;
        return application_id(refs, obj11);
      } else {
        if (userHasSubscription) {
          let sectionWithTopMargin = closure_8.sectionWithTopMargin;
        } else {
          sectionWithTopMargin = {};
        }
        const obj12 = { style: null };
        const items7 = [sectionWithTopMargin, closure_8.sectionWidth];
        obj12.style = items7;
        closure_2_11(premium_HeaderDefault, obj12);
      }
    } else {
      let items8 = [closure_8.accountCreditContainer];
      const obj13 = { style: null, children: null };
      items8[1] = userHasSubscription ? {} : closure_8.accountCreditContainerWithSpacing;
      obj13.style = items8;
      items8 = children;
      obj13.children = children;
      closure_2_11(hasOwnProperty, obj13);
    }
  }
  let obj6 = { style: items8, children: null };
  items8[2] = { paddingTop: num };
  const items9 = [c11(UserSettingsAccountUnverifiedHeaderDefault, {}), ,];
  let obj7 = {
    contentContainerStyle: tmp4.scrollContainer,
    onLayout: callback1,
    onScroll: function handleScroll(nativeEvent) {
      ({ layoutMeasurement, contentOffset } = nativeEvent.nativeEvent);
      let tmp2 = !c11;
      if (!c11) {
        tmp2 = layoutMeasurement.height + contentOffset.y >= tmp.height;
      }
      if (tmp2) {
        const obj2 = { location_stack: analyticsLocations };
        AnalyticsUtilsDefault.track(AnalyticEvents.PREMIUM_MARKETING_SURFACE_REACHED_BOTTOM, obj2);
        _undefined(true);
      }
      callback(layoutMeasurement.height + contentOffset.y);
      if (enabled) {
        if (showAfterLastCard) {
          let current = ref3.current;
        } else {
          current = ref.current + ref2.current;
        }
        let tmp16 = current > 0;
        if (tmp16) {
          tmp16 = contentOffset.y > current;
        }
        const result = sharedValue.set(tmp16);
      }
    },
    scrollEventThrottle: 0,
    showsVerticalScrollIndicator: false,
    children: null,
  };
  if (!userHasSubscription) {
    if (null == premiumTrialOffer) {
      if (null == premiumDiscountOffer) {
        let obj8 = { children: renderScrollContent };
        let renderScrollContentResult = tmp27(enabled, obj8);
      }
      obj7.children = renderScrollContentResult;
      items9[1] = tmp27(tmp28, obj7);
      let tmp27Result2 = null;
      if (tmp9) {
        let obj9 = {
          style: tmp4.sectionWidth,
          isVisible: sharedValue,
          backgroundColor: tmp4.themedBackground.backgroundColor,
        };
        tmp27Result2 = tmp27(PremiumMarketingFloatingSubscribeButtonDefault, obj9);
      }
      items9[2] = tmp27Result2;
      obj6.children = items9;
      return tmp25(order, obj6);
    }
  }
  renderScrollContentResult = renderScrollContent(false);
  tmp25 = c12;
  const tmpResult10 = userHasSubscription(8700);
}
