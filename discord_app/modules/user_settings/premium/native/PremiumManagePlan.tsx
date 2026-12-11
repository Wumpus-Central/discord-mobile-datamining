// discord_app/modules/user_settings/premium/native/PremiumManagePlan.tsx
import LoggerDefault from "../../../debug/Logger.tsx";
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import ConstantsIOS from "../../../../ConstantsIOS.tsx";
import util from "../../../../intl/index.native.tsx";
import native from "../../../../design/void/native.tsx";
import useNavigation from "../../../../design/components/Navigator/native/useNavigation.native.tsx";
import useSafeAreaInsetsDefault from "../../../safe_area/useSafeAreaInsets.native.tsx";
import HelpdeskUtilsDefault from "../../../../utils/HelpdeskUtils.tsx";
import VisualEffectViewAnimatedDefault from "../../../visual_effect_view/native/VisualEffectViewAnimated.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import useMountEffectDefault from "../../../../hooks/useMountEffect.tsx";
import LinearGradientDefault from "../../../../../_runtime/05789_LinearGradient.js";
import actions_BillingActionCreators from "../../../billing/actions/BillingActionCreators.tsx";
import Card from "../../../../design/components/Card/native/Card.native.tsx";
import Pressables from "../../../../design/void/Pressables/native/Pressables.tsx";
import ArrowLargeLeftIcon from "../../../../design/components/Icon/native/redesign/generated/ArrowLargeLeftIcon.tsx";
import UserSettingsModalActionCreatorsDefault from "../../../../actions/UserSettingsModalActionCreators.tsx";
import UserSettingsUtils from "../../../../utils/UserSettingsUtils.tsx";
import useFractionalPremiumInfoDefault from "../../../billing/hooks/useFractionalPremiumInfo.tsx";
import _modDef8612 from "../../../../../_runtime/metro/08612__.js";
import PremiumFeaturesCardDefault from "PremiumFeaturesCard.tsx";
import PremiumSubscriptionDetails from "../../../premium/native/PremiumSubscriptionDetails.tsx";
import PremiumManagementUtils from "../../../premium/native/utils/PremiumManagementUtils.tsx";
import PremiumAccountCreditDefault from "../../../premium/native/PremiumAccountCredit.tsx";
import PremiumNitroHomeUtils from "utils/PremiumNitroHomeUtils.tsx";
import useFPDurationLeftDefault from "../../../billing/hooks/useFPDurationLeft.tsx";
import PremiumFeaturesTableDefault from "PremiumFeaturesTable.tsx";
import DuplicatePremiumSubscriptionsNoticeDefault from "../../../premium/native/DuplicatePremiumSubscriptionsNotice.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import UserStore from "../../../../stores/UserStore.tsx";
import BillingInfoStore from "../../../../stores/billing/BillingInfoStore.tsx";
import SubscriptionPlanStore from "../../../../stores/billing/SubscriptionPlanStore.tsx";
import SubscriptionStore from "../../../../stores/billing/SubscriptionStore.tsx";
import EntitlementStore from "../../../../stores/game_store/EntitlementStore.tsx";
import AppStateStore from "../../../../stores/native/AppStateStore.tsx";
import IAPStore from "../../../../stores/native/IAPStore.android.tsx";

require = fn;
function ManagePlanHeader() {
  const tmp = closure_32();
  closure_0 = useNavigation.useNavigation();
  const obj2 = { style: tmp.headerContainer, children: null };
  items = [
    closure_1_28(Pressables.PressableOpacity, {
      style: tmp.backButtonWrapper,
      onPress() {
        return closure_0.pop();
      },
      children: closure_1_28(ArrowLargeLeftIcon.ArrowLargeLeftIcon, { size: "md" }),
    }),
    ,
  ];
  const obj4 = { variant: "heading-md/semibold", accessibilityRole: "header", children: null };
  const intl = util.intl;
  obj4.children = intl.string(util.t["1bX7Tx"]);
  items[1] = closure_1_28(Text_Text.Text, obj4);
  items[2] = closure_1_28(metroImportDefault, { style: tmp.backButtonWrapper });
  obj2.children = items;
  return closure_1_29(metroImportDefault, obj2);
}
function SubscriptionAndBillingInfo(subscription) {
  subscription = subscription.subscription;
  ({ fractionalPremiumInfo, isPremiumGroup, premiumGroupRole } = subscription);
  let analyticsLocations;
  let stateFromStores2;
  let first1;
  noop = undefined;
  c8 = undefined;
  const tmp = closure_34();
  let tmp3 = stateFromStores2;
  analyticsLocations = analyticsLocations(stateFromStores2[25])().analyticsLocations;
  const tmp4 = subscription;
  let obj = subscription(stateFromStores2[26]);
  const first = first1(
    obj.useFetchSubscriptionInvoicePreview({
      subscriptionId: subscription.id,
      renewal: true,
      applyEntitlements: true,
      analyticsLocations,
      analyticsLocation: analyticsLocations(stateFromStores2[27]).PREMIUM_SUBSCRIPTION_DETAILS,
    }),
    1,
  )[0];
  let obj2 = {
    subscriptionId: subscription.id,
    renewal: true,
    applyEntitlements: true,
    analyticsLocations,
    analyticsLocation: analyticsLocations(stateFromStores2[27]).PREMIUM_SUBSCRIPTION_DETAILS,
  };
  let obj3 = subscription(stateFromStores2[26]);
  let obj4 = { subscriptionId: subscription.id, preventFetch: subscription.status !== constants2.PAST_DUE };
  items = [IAPStore];
  const stateFromStores = subscription(stateFromStores2[28]).useStateFromStores(items, () => {
    if (subscription.isOnPlatformMatchingExternalPaymentGateway) {
      if (null != subscription.paymentGatewayPlanId) {
        if ("" !== subscription.paymentGatewayPlanId) {
          return IAPStore.getProduct(subscription.paymentGatewayPlanId);
        }
      }
      const _Error = Error;
      const error = new Error("Subscription missing plan ID");
      throw error;
    } else {
      return null;
    }
  });
  let obj5 = subscription(stateFromStores2[28]);
  const items1 = [SubscriptionStore];
  const stateFromStores1 = subscription(stateFromStores2[28]).useStateFromStores(items1, () =>
    premiumTypeSubscription.getPremiumTypeSubscription(),
  );
  const obj6 = subscription(stateFromStores2[28]);
  const items2 = [BillingInfoStore];
  stateFromStores2 = subscription(stateFromStores2[28]).useStateFromStores(
    items2,
    () => BillingInfoStore.isSubscriptionFetching,
  );
  let tmp11 = null !== stateFromStores1 && stateFromStores1.hasActiveTrial;
  const obj7 = subscription(stateFromStores2[28]);
  asyncGeneratorStep = tmp4(tmp3[20]).useNavigation();
  const tmp4Result = tmp4(tmp3[20]);
  const tmp4Result9 = tmp4(tmp3[29]);
  const isThemeLightResult = tmp4(tmp3[30]).isThemeLight(tmp4Result9.useThemeContext().theme);
  const tmp5Result = first1(noop.useState(null), 2);
  first1 = tmp5Result[0];
  noop = tmp5Result[1];
  const tmp4Result10 = tmp4(tmp3[30]);
  const items3 = [AppStateStore];
  const stateFromStores3 = tmp4(tmp3[28]).useStateFromStores(items3, () => state.getState());
  const items4 = [first1, stateFromStores2, stateFromStores3];
  const effect = noop.useEffect(() => {
    let tmp2 = "opening_mobile_web" === first1;
    if (tmp2) {
      tmp2 = stateFromStores3 !== ConstantsIOS.AppStates.ACTIVE;
    }
    if (tmp2) {
      closure_5("in_mobile_web");
    }
    let tmp8 = "in_mobile_web" === first1;
    if (tmp8) {
      tmp8 = stateFromStores3 === ConstantsIOS.AppStates.ACTIVE;
    }
    if (tmp8) {
      const subscriptions = actions_BillingActionCreators.fetchSubscriptions();
      closure_5("start_fetching_update");
    }
    if (tmp17) {
      closure_5("fetching_update");
    }
    if (!tmp20) {
      closure_5(null);
    }
    tmp17 = "start_fetching_update" === first1 && stateFromStores2;
    tmp20 = "fetching_update" !== first1 || stateFromStores2;
  }, items4);
  let tmp17 = analyticsLocations(tmp3[33])(() => subscription(stateFromStores2[34]).getNewAnalyticsLoadId());
  const loadId = tmp17;
  const items5 = [subscription, first1, analyticsLocations, tmp17];
  const memo = noop.useMemo(() => {
    if ("start_fetching_update" !== first1) {
      if ("fetching_update" !== tmp) {
        const obj3 = {
          returnCtaAsComponent: true,
          loadId,
          shouldAllowExternalManagement: true,
          onSuccessCallback() {
            logger.log("Successfully opened mobile web Nitro Management page");
            const obj2 = { load_id, location_stack: null, custom_checkout_flow: null };
            items = [
              ...closure_1_1,
              analyticsLocations(stateFromStores2[27]).MOBILE_APP_MANAGE_PREMIUM_SUBSCRIPTION_CTA,
            ];
            obj2.location_stack = items;
            obj2.custom_checkout_flow = constants2.MOBILE_WEB_REDIRECT_CHECKOUT;
            analyticsLocations(stateFromStores2[36]).track(
              constants.MOBILE_OPEN_STANDALONE_MANAGE_SUBSCRIPTION_PAGE,
              obj2,
            );
            closure_1_5("opening_mobile_web");
          },
        };
        const externalManagementMessage = PremiumManagementUtils.getExternalManagementMessage(subscription, obj3);
        let tmp5 = null;
        if (null != externalManagementMessage) {
          let tmp3 = externalManagementMessage;
          if (!noop.isValidElement(externalManagementMessage)) {
            const obj = { variant: "body-sm/medium", color: "text-default", children: externalManagementMessage };
            tmp3 = closure_2_28(Text_Text.Text, obj);
          }
          tmp5 = tmp3;
        }
        return tmp5;
      }
    }
    return closure_2_28(React6, { size: "small" });
  }, items5);
  const tmp4Result11 = tmp4(tmp3[28]);
  [tmp20, c8] = first1(noop.useState(false), 2);
  const tmp5Result2 = first1(noop.useState(false), 2);
  const appleSubscriptionOwnership = tmp4(tmp3[37]).useAppleSubscriptionOwnership(subscription);
  const tmp4Result12 = tmp4(tmp3[37]);
  const billingInformationNative = tmp4(tmp3[38]).useBillingInformationNative(
    subscription,
    first,
    first1(obj3.useGetSubscriptionInvoice(obj4), 1)[0],
    false,
    { fractionalPremiumInfo },
  );
  if (null == first) {
    return null;
  } else {
    const planIdFromInvoice = tmp2(tmp3[39]).getPlanIdFromInvoice(subscription, first);
    const tmp2Result = tmp2(tmp3[39]);
    const statusFromInvoice = tmp2(tmp3[39]).getStatusFromInvoice(subscription, first);
    tmp2(tmp3[40])(null != closure_27[planIdFromInvoice], "missing subscription planInfo");
    const tmp2Result6 = tmp2(tmp3[39]);
    const obj9 = { subscription, planId: planIdFromInvoice, price: null, includePremiumGuilds: true };
    let formatRateResult = null;
    if (null != stateFromStores) {
      formatRateResult = tmp4(tmp3[41]).formatRate(stateFromStores.priceString, tmp52.interval, tmp52.intervalCount);
      const tmp4Result14 = tmp4(tmp3[41]);
    }
    obj9.price = formatRateResult;
    const planDescription = tmp2(tmp3[39]).getPlanDescription(obj9);
    if (statusFromInvoice !== constants2.CANCELED) {
      if (statusFromInvoice !== constants2.PAUSE_PENDING) {
        if (statusFromInvoice !== constants2.PAST_DUE) {
          if (null != subscription.renewalMutations) {
            const _Date = Date;
            const date = new Date(subscription.currentPeriodEnd);
            let result = date;
            if (!subscription.isPurchasedExternally) {
              result = tmp4(tmp3[39]).extendDateWithUnconsumedFractionalPremium(
                date,
                fractionalPremiumInfo.unactivatedUnits,
              );
              const tmp4Result15 = tmp4(tmp3[39]);
            }
            const obj10 = { style: tmp.container, children: null };
            const obj11 = { style: tmp.mutationWarningContainer, children: null };
            const items6 = [closure_28(tmp4(tmp3[52]).AnnouncementsWarningIcon, { size: "md" })];
            const obj12 = { style: tmp.mutationText, children: null };
            const intl7 = tmp4(tmp3[24]).intl;
            if (!subscription.hasExternalPlanChange) {
              if (!isNoneSubscription(subscription.renewalMutations.planId)) {
                let displayName = tmp2(tmp3[39]).getDisplayName(subscription.renewalMutations.planId);
                const tmp2Result8 = tmp2(tmp3[39]);
              }
              const obj13 = { variant: "heading-xs/medium", color: "text-default", children: null };
              const obj14 = { planName: displayName, date: result };
              obj13.children = intl7.format(tmp39, obj14);
              const items7 = [closure_28(tmp4(tmp3[23]).Text, obj13)];
              const obj15 = { subscription };
              items7[1] = closure_28(tmp2(tmp3[53]), obj15);
              obj12.children = items7;
              items6[1] = closure_29(tmp37, obj12);
              obj11.children = items6;
              const items8 = [closure_29(tmp37, obj11), ,];
              const obj16 = { premiumType: closure_26.TIER_2, hideButton: true, isPremiumGroup, premiumGroupRole };
              items8[1] = closure_28(tmp2(tmp3[54]), obj16);
              const obj17 = { style: tmp.extraInfoContainer, children: null };
              const obj18 = {
                variant: "body-sm/medium",
                color: "text-default",
                accessibilityRole: "header",
                children: null,
              };
              const intl8 = tmp4(tmp3[24]).intl;
              obj18.children = intl8.string(tmp4(tmp3[24]).t.YCrcPL);
              const items9 = [closure_28(tmp4(tmp3[23]).Text, obj18)];
              const obj19 = { style: tmp.extraInfoTextContainer, children: null };
              const obj20 = { variant: "body-sm/medium", color: "text-default", children: null };
              const intl9 = tmp4(tmp3[24]).intl;
              obj20.children = intl9.string(tmp4(tmp3[24]).t["MTG+3O"]);
              const items10 = [closure_28(tmp4(tmp3[23]).Text, obj20), ,];
              const obj21 = { variant: "body-sm/medium", color: "text-default", children: billingInformationNative };
              items10[1] = closure_28(tmp4(tmp3[23]).Text, obj21);
              items10[2] = null != memo && memo;
              obj19.children = items10;
              items9[1] = closure_29(tmp37, obj19);
              obj17.children = items9;
              items8[2] = closure_29(tmp37, obj17);
              obj10.children = items8;
              return closure_29(tmp37, obj10);
            }
            displayName = tmp4(tmp3[39]).getExternalPlanDisplayName(subscription.renewalMutations);
            const tmp4Result16 = tmp4(tmp3[39]);
          } else {
            const obj22 = { style: tmp.container, children: null };
            const obj23 = { style: tmp.pillAndCardContainer, children: null };
            if (tmp11) {
              const obj24 = {
                style: tmp.pillPosition,
                children: closure_28(tmp4(tmp3[55]).PremiumReferralTrialPill, {}),
              };
              tmp11 = closure_28(tmp55, obj24);
            }
            const items11 = [tmp11];
            const obj25 = {
              premiumType: closure_26.TIER_2,
              forFractionalPremium: fractionalPremiumInfo.fractionalState !== constants4.NONE,
              hideButton: true,
              isPremiumGroup,
              premiumGroupRole,
            };
            items11[1] = closure_28(tmp2(tmp3[54]), obj25);
            obj23.children = items11;
            const items12 = [closure_29(loadId, obj23)];
            const obj26 = { style: tmp.extraInfoContainer, children: null };
            const obj27 = { variant: "body-sm/medium", color: "text-default", children: null };
            const intl = tmp4(tmp3[24]).intl;
            obj27.children = intl.string(tmp4(tmp3[24]).t.YCrcPL);
            const items13 = [closure_28(tmp4(tmp3[23]).Text, obj27), , ,];
            if (appleSubscriptionOwnership.isMismatch()) {
              const obj28 = { accessibilityRole: "alert", style: tmp.appleAccountMismatchNotice, children: null };
              const obj29 = { size: "sm", color: tmp2(tmp3[19]).colors.ICON_FEEDBACK_WARNING };
              const items14 = [closure_28(tmp4(tmp3[56]).WarningIcon, obj29)];
              const obj30 = {
                variant: "body-sm/medium",
                color: "text-strong",
                style: tmp.appleAccountMismatchNoticeText,
                children: null,
              };
              const intl4 = tmp4(tmp3[24]).intl;
              obj30.children = intl4.string(tmp4(tmp3[24]).t.meauFg);
              items14[1] = closure_28(tmp4(tmp3[23]).Text, obj30);
              obj28.children = items14;
              let tmp54Result = closure_29(tmp55, obj28);
            } else {
              const obj31 = { style: tmp.extraInfoTextContainer, children: null };
              if (null != memo) {
                const intl3 = tmp4(tmp3[24]).intl;
                let stringResult = intl3.string(tmp4(tmp3[24]).t["MTG+3O"]);
              } else {
                const intl2 = tmp4(tmp3[24]).intl;
                const obj32 = {
                  onSwitchPlans() {
                    return PremiumSubscriptionDetails.handleManageSubscription(
                      subscription,
                      closure_3,
                      analyticsLocations,
                    );
                  },
                  onCancel() {
                    return PremiumSubscriptionDetails.onCancelClick(subscription, analyticsLocations);
                  },
                };
                stringResult = intl2.format(tmp4(tmp3[24]).t.fvk30i, obj32);
              }
              const obj33 = { variant: "body-sm/medium", color: "text-default", children: stringResult };
              const items15 = [closure_28(tmp4(tmp3[23]).Text, obj33), ,];
              const obj34 = { subscription };
              items15[1] = closure_28(tmp4(tmp3[51]).GoogleManagementLink, obj34);
              items15[2] = null != memo && memo;
              obj31.children = items15;
              tmp54Result = closure_29(tmp55, obj31);
            }
            items13[1] = tmp54Result;
            const obj35 = { variant: "body-sm/medium", color: "text-default", children: null };
            const intl5 = tmp4(tmp3[24]).intl;
            obj35.children = intl5.string(tmp4(tmp3[24]).t.Sb6wI1);
            items13[2] = closure_28(tmp4(tmp3[23]).Text, obj35);
            const obj36 = { style: null, children: null };
            const items16 = [tmp.extraInfoTextContainer, { gap: 4 }];
            obj36.style = items16;
            const obj37 = { variant: "body-md/semibold", color: "text-default", children: null };
            const intl6 = tmp4(tmp3[24]).intl;
            obj37.children = intl6.string(tmp4(tmp3[24]).t.KXQjfc);
            const items17 = [closure_28(tmp4(tmp3[23]).Text, obj37)];
            const obj38 = { variant: "body-sm/medium", color: "text-default", children: billingInformationNative };
            items17[1] = closure_28(tmp4(tmp3[23]).Text, obj38);
            obj36.children = items17;
            items13[3] = closure_29(loadId, obj36);
            obj26.children = items13;
            items12[1] = closure_29(loadId, obj26);
            obj22.children = items12;
            return closure_29(loadId, obj22);
          }
        }
      }
    }
    const obj39 = { style: tmp.container, children: null };
    const obj40 = { style: tmp.errorHeader, children: null };
    const obj41 = { style: tmp.headerBackground, children: null };
    const obj42 = { source: null, style: null };
    const tmp2Result7 = tmp2(tmp3[39]);
    obj42.source = tmp2(isThemeLightResult ? tmp3[43] : tmp3[44]);
    obj42.style = tmp.headerBackgroundImage;
    const items18 = [closure_28(tmp2(tmp3[42]), obj42), ,];
    const obj43 = { style: tmp.logoContainer, children: null };
    const obj44 = { source: null, style: null };
    const tmp2Result9 = tmp2(tmp3[42]);
    obj44.source = tmp2(tmp3[45]);
    obj44.style = tmp.wumpusImg;
    const items19 = [closure_28(tmp2(tmp3[42]), obj44)];
    if (isThemeLightResult) {
      let tier2LogoBlack = tmp4(tmp3[47]).PremiumImages.tier2LogoBlack;
    } else {
      tier2LogoBlack = tmp2(tmp3[48]);
    }
    const obj45 = { image: tier2LogoBlack, style: tmp.logoStyle };
    items19[1] = closure_28(tmp4(tmp3[46]).PremiumImage, obj45);
    obj43.children = items19;
    items18[1] = closure_29(loadId, obj43);
    const obj46 = { variant: "heading-xs/medium", color: "text-default", children: planDescription };
    items18[2] = closure_28(tmp4(tmp3[23]).Text, obj46);
    obj41.children = items18;
    const items20 = [closure_29(loadId, obj41)];
    let isOnPlatformMatchingExternalPaymentGateway = subscription.isOnPlatformMatchingExternalPaymentGateway;
    if (isOnPlatformMatchingExternalPaymentGateway) {
      const obj47 = { style: tmp.errorHeaderPrimaryButton, children: null };
      const obj48 = { size: "sm", variant: "secondary", text: null, onPress: null, loading: null, disabled: null };
      const intl10 = tmp4(tmp3[24]).intl;
      obj48.text = intl10.string(tmp4(tmp3[24]).t.lTCb0c);
      obj48.onPress = asyncGeneratorStep(async () => {
        if (c4 === 2) {
          c4 = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp6 === 3) {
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
            c4 = 2;
            if (0 === c1) {
              if (arg0 === 1) {
                c4 = 3;
                throw value;
              } else if (arg0 === 2) {
                c4 = 3;
                const obj4 = { value, done: true };
                return obj4;
              } else {
                _undefined(true);
                c3 = 1;
                c1 = 2;
                c4 = 1;
                const obj5 = { value: tmp3(tmp24[50]).onResubscribeClick(subscription), done: false };
                return obj5;
              }
            } else if (1 === tmp7) {
              c3 = 0;
              closure_128_8(false);
              throw tmp24;
            } else if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              closure_128_8(false);
              c4 = 3;
              const obj = { value, done: true };
              return obj;
            } else {
              c3 = 0;
              closure_128_8(false);
              c4 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            }
          } catch (tmp24) {
            if (tmp4 === c3) {
              c4 = tmp2;
              throw tmp24;
            } else {
              c1 = tmp;
            }
          }
        }
      });
      obj48.loading = tmp20;
      obj48.disabled = tmp20;
      obj47.children = closure_28(tmp4(tmp3[49]).Button, obj48);
      isOnPlatformMatchingExternalPaymentGateway = closure_28(tmp44, obj47);
    }
    items20[1] = isOnPlatformMatchingExternalPaymentGateway;
    obj40.children = items20;
    const items21 = [closure_29(loadId, obj40)];
    const obj49 = { style: tmp.extraInfoContainer, children: null };
    const obj50 = { variant: "body-sm/medium", color: "text-default", accessibilityRole: "header", children: null };
    const intl11 = tmp4(tmp3[24]).intl;
    obj50.children = intl11.string(tmp4(tmp3[24]).t.YCrcPL);
    const items22 = [closure_28(tmp4(tmp3[23]).Text, obj50)];
    const obj51 = { style: tmp.extraInfoTextContainer, children: null };
    const obj52 = { variant: "body-sm/medium", color: "text-default", children: null };
    const intl12 = tmp4(tmp3[24]).intl;
    obj52.children = intl12.string(tmp4(tmp3[24]).t["MTG+3O"]);
    const items23 = [closure_28(tmp4(tmp3[23]).Text, obj52), , ,];
    const obj53 = { variant: "body-sm/medium", color: "text-default", children: billingInformationNative };
    items23[1] = closure_28(tmp4(tmp3[23]).Text, obj53);
    const obj54 = { subscription };
    items23[2] = closure_28(tmp4(tmp3[51]).GoogleManagementLink, obj54);
    items23[3] = null != memo && memo;
    obj51.children = items23;
    items22[1] = closure_29(loadId, obj51);
    obj49.children = items22;
    items21[1] = closure_29(loadId, obj49);
    obj39.children = items21;
    return closure_29(loadId, obj39);
  }
  const obj8 = { fractionalPremiumInfo };
  const tmp4Result13 = tmp4(tmp3[38]);
}
function FractionalPremiumCredits(durationText) {
  ({ fractionalPremiumInfo, showPremiumFeaturesCard, hasUnactivatedUnits, unactivatedHoursString, activationDate } =
    durationText);
  const tmp = closure_34();
  const obj = { style: tmp.container, children: null };
  if (showPremiumFeaturesCard) {
    const obj2 = { premiumType: closure_1_26.TIER_2, forFractionalPremium: true, hideButton: true };
    showPremiumFeaturesCard = closure_1_28(PremiumFeaturesCardDefault, obj2);
  }
  items = [showPremiumFeaturesCard];
  const obj3 = { style: tmp.extraInfoContainer, children: null };
  const obj4 = { variant: "body-sm/medium", color: "text-default", children: null };
  const intl = util.intl;
  obj4.children = intl.string(util.t.Obre8v);
  const items1 = [closure_1_28(Text_Text.Text, obj4), ,];
  const obj5 = { variant: "body-md/semibold", color: "text-default", children: null };
  const intl2 = util.intl;
  const obj6 = { helpCenterLink: HelpdeskUtilsDefault.getArticleURL(constants.FRACTIONAL_PREMIUM_ABOUT) };
  obj5.children = intl2.format(util.t.AYGoBn, obj6);
  items1[1] = closure_1_28(Text_Text.Text, obj5);
  const obj8 = { style: tmp.fpRowStart, start: true, end: false, variant: "primary", children: null };
  const obj9 = { style: tmp.fpRowIcon, children: null };
  const obj10 = { style: null, start: null, end: null, colors: null, children: null };
  const obj11 = { padding: 6, borderRadius: null };
  obj11.borderRadius = nativeDefault.radii.sm;
  obj10.style = obj11;
  obj10.start = { x: 0, y: 0 };
  obj10.end = { x: 0, y: 1 };
  const items2 = [
    nativeDefault.unsafe_rawColors.GUILD_BOOSTING_BLUE,
    nativeDefault.unsafe_rawColors.GUILD_BOOSTING_PURPLE,
  ];
  obj10.colors = items2;
  const obj12 = { children: null };
  const tmp11 = LinearGradientDefault;
  obj12.children = closure_1_28(native.Icon, {
    color: nativeDefault.unsafe_rawColors.WHITE,
    source: _modDef8612,
    size: native.IconSizes.LARGE,
  });
  obj10.children = closure_1_28(metroImportDefault, obj12);
  obj9.children = closure_1_28(tmp11, obj10);
  const items3 = [closure_1_28(metroImportDefault, obj9)];
  const obj14 = { style: tmp.fpRowContent, children: null };
  const obj15 = { variant: "body-sm/semibold", style: tmp.fpUnitsTitle, children: null };
  const intl3 = util.intl;
  obj15.children = intl3.string(util.t.DFMPWS);
  const items4 = [closure_1_28(Text_Text.Text, obj15)];
  if (hasUnactivatedUnits) {
    if (fractionalPremiumInfo.fractionalState === constants4.NONE) {
      const obj16 = { variant: "body-sm/medium", children: unactivatedHoursString };
      let tmp8Result = closure_1_28(Text_Text.Text, obj16);
    }
    items4[1] = tmp8Result;
    obj14.children = items4;
    items3[1] = closure_1_29(metroImportDefault, obj14);
    obj8.children = items3;
    const items5 = [closure_1_29(Card.Card, obj8), ,];
    const obj17 = { style: tmp.dividerContainer, children: null };
    const obj18 = { style: tmp.divider };
    obj17.children = closure_1_28(metroImportDefault, obj18);
    items5[1] = closure_1_28(metroImportDefault, obj17);
    const obj19 = { start: false, end: true, style: tmp.fpRowEnd, variant: "secondary", children: null };
    const obj20 = { style: tmp.fpRowContent, children: null };
    if (hasUnactivatedUnits) {
      if (fractionalPremiumInfo.fractionalState === constants4.NONE) {
        const obj21 = { variant: "body-md/semibold", children: null };
        const intl6 = util.intl;
        obj21.children = intl6.string(util.t["hT6i/0"]);
        const items6 = [closure_1_28(Text_Text.Text, obj21)];
        let tmp8Result3 = undefined !== activationDate;
        if (tmp8Result3) {
          const obj22 = { variant: "body-xs/medium", color: "text-subtle", children: null };
          const intl7 = util.intl;
          const obj23 = { activateDate: activationDate };
          obj22.children = intl7.format(util.t["0Vwb/l"], obj23);
          tmp8Result3 = closure_1_28(Text_Text.Text, obj22);
        }
        const obj24 = { children: null };
        items6[1] = tmp8Result3;
        obj24.children = items6;
        let tmp8Result5 = closure_1_29(metroImportDefault, obj24);
      }
      const items7 = [tmp8Result5];
      if (hasUnactivatedUnits) {
        if (fractionalPremiumInfo.fractionalState === constants4.NONE) {
          const obj25 = { style: tmp.fpUnactivatedHoursPill, children: null };
          const obj26 = { variant: "body-sm/medium", style: tmp.fpTimeRemainingText, children: unactivatedHoursString };
          obj25.children = closure_1_28(Text_Text.Text, obj26);
          let tmp8Result4 = closure_1_28(metroImportDefault, obj25);
        }
        const obj27 = { children: null };
        items7[1] = tmp8Result4;
        obj20.children = items7;
        obj19.children = closure_1_29(metroImportDefault, obj20);
        items5[2] = closure_1_28(tmp14, obj19);
        obj27.children = items5;
        items1[2] = closure_1_29(metroImportDefault, obj27);
        obj3.children = items1;
        items[1] = closure_1_29(metroImportDefault, obj3);
        obj.children = items;
        return closure_1_29(metroImportDefault, obj);
      }
      const obj28 = { style: tmp.fpTimeRemainingPill, children: null };
      const obj29 = { variant: "body-sm/medium", style: tmp.fpTimeRemainingText, children: durationText.durationText };
      obj28.children = closure_1_28(Text_Text.Text, obj29);
      tmp8Result4 = closure_1_28(metroImportDefault, obj28);
    }
    const obj30 = { variant: "body-md/semibold", style: tmp.fpTimeRemaining, children: null };
    const intl5 = util.intl;
    obj30.children = intl5.string(util.t["3G0CTC"]);
    tmp8Result5 = closure_1_28(Text_Text.Text, obj30);
  }
  const obj31 = { variant: "body-sm/medium", style: tmp.fpUnitsStatusText, children: null };
  const intl4 = util.intl;
  obj31.children = intl4.string(util.t["B66Z+f"]);
  tmp8Result = closure_1_28(Text_Text.Text, obj31);
  const obj13 = { color: nativeDefault.unsafe_rawColors.WHITE, source: _modDef8612, size: native.IconSizes.LARGE };
}
get_ActivityIndicator = fn(17);
({
  StyleSheet: closure_6,
  View: metroImportDefault,
  ScrollView: closure_8,
  ActivityIndicator: closure_9,
} = get_ActivityIndicator);
const TABLE_DIVIDER_WIDTH = fn(6854).TABLE_DIVIDER_WIDTH;
const isNoneSubscription = fn(2177).isNoneSubscription;
const Constants = fn(1071);
({
  AnalyticEvents: closure_19,
  HelpdeskArticles: closure_20,
  SubscriptionStatusTypes: closure_21,
  UserSettingsSections: closure_22,
} = Constants);
const CustomCheckoutFlow = fn(5988).CustomCheckoutFlow;
const PremiumConstants = fn(1391);
({
  FractionalPremiumStates: closure_24,
  PREMIUM_SUBSCRIPTION_APPLICATION: closure_25,
  PremiumTypes: closure_26,
  SubscriptionPlanInfo: closure_27,
} = PremiumConstants);
const jsxProd = fn(21);
({ jsx: closure_28, jsxs: closure_29 } = jsxProd);
let closure_30 = new LoggerDefault("PremiumManagePlan");
let createStyles = fn(5242);
let obj2 = {
  background: null,
  container: null,
  contentContainer: null,
  topBlur: null,
  accountCredit: null,
  accountCreditList: null,
  featuresTable: null,
  subscriptionHeader: null,
  billingInfo: null,
};
const tmp6 = new LoggerDefault("PremiumManagePlan");
obj2.background = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW, height: "100%" };
let obj3 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW, height: "100%" };
obj2.container = { display: "flex", paddingHorizontal: nativeDefault.modules.mobile.TABLE_ROW_PADDING };
obj2.contentContainer = { marginTop: 24, display: "flex", gap: 12 };
obj2.topBlur = { position: "absolute", zIndex: 5, top: 0, left: 0, right: 0 };
obj2.accountCredit = { paddingHorizontal: 16 };
let obj4 = { display: "flex", paddingHorizontal: nativeDefault.modules.mobile.TABLE_ROW_PADDING };
obj2.accountCreditList = {
  borderRadius: nativeDefault.radii.sm,
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
};
obj2.featuresTable = { paddingTop: 16 };
obj2.subscriptionHeader = { marginTop: 20, width: "100%" };
obj2.billingInfo = { marginTop: 20, width: "100%" };
let closure_31 = createStyles.createStyles(obj2);
createStyles = fn(5242);
let obj7 = {
  headerContainer: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 8,
    justifyContent: "space-between",
  },
  backButtonWrapper: null,
};
let size = {
  width: 24,
  height: 24,
  borderRadius: nativeDefault.radii.lg,
  alignItems: "center",
  justifyContent: "center",
};
obj7.backButtonWrapper = size;
let closure_32 = createStyles.createStyles(obj7);
createStyles = fn(5242);
let closure_34 = createStyles.createStyles(() => {
  const obj = {
    container: { display: "flex", flexDirection: "column", gap: 12 },
    errorHeader: {
      backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
      borderRadius: nativeDefault.radii.lg,
      overflow: "hidden",
    },
    headerBackground: { padding: 16 },
    headerBackgroundImage: null,
    logoContainer: null,
    wumpusImg: null,
    logoStyle: null,
    errorHeaderPrimaryButton: null,
    extraInfoContainer: null,
    extraInfoTextContainer: null,
    mutationWarningContainer: null,
    mutationText: null,
    fpTimeRemaining: null,
    fpTimeRemainingPill: null,
    fpUnactivatedHoursPill: null,
    fpTimeRemainingText: null,
    fpUnitsTitle: null,
    fpUnitsStatusText: null,
    fpRowStart: null,
    fpRowIcon: null,
    fpRowContent: null,
    fpRowEnd: null,
    dividerContainer: null,
    divider: null,
    pillAndCardContainer: null,
    pillPosition: null,
    appleAccountMismatchNotice: null,
    appleAccountMismatchNoticeText: null,
  };
  const obj3 = {};
  const merged = Object.assign(absoluteFillObject.absoluteFillObject);
  obj3.width = undefined;
  obj3.height = undefined;
  obj.headerBackgroundImage = obj3;
  obj.logoContainer = { flexDirection: "row", alignItems: "center", marginBottom: 12 };
  obj.wumpusImg = { marginRight: 10, height: 36, width: 51 };
  obj.logoStyle = { height: 32, width: 78 };
  obj.errorHeaderPrimaryButton = { marginBottom: 16, marginHorizontal: 16 };
  obj.extraInfoContainer = { paddingTop: 16, paddingHorizontal: 16, display: "flex", gap: 8 };
  const obj2 = {
    backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
    borderRadius: nativeDefault.radii.lg,
    overflow: "hidden",
  };
  obj.extraInfoTextContainer = {
    padding: 16,
    borderRadius: nativeDefault.radii.sm,
    backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
    display: "flex",
    gap: 18,
  };
  const obj4 = {
    padding: 16,
    borderRadius: nativeDefault.radii.sm,
    backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
    display: "flex",
    gap: 18,
  };
  obj.mutationWarningContainer = {
    display: "flex",
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
    padding: 16,
    borderRadius: nativeDefault.radii.lg,
    backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
  };
  obj.mutationText = { flex: 1 };
  const obj5 = {
    display: "flex",
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
    padding: 16,
    borderRadius: nativeDefault.radii.lg,
    backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
  };
  obj.fpTimeRemaining = { color: nativeDefault.colors.TEXT_BRAND };
  const obj6 = { color: nativeDefault.colors.TEXT_BRAND };
  obj.fpTimeRemainingPill = {
    borderRadius: nativeDefault.radii.lg,
    backgroundColor: nativeDefault.colors.CONTROL_PRIMARY_BACKGROUND_ACTIVE,
    paddingVertical: 4,
    paddingHorizontal: 8,
  };
  const obj7 = {
    borderRadius: nativeDefault.radii.lg,
    backgroundColor: nativeDefault.colors.CONTROL_PRIMARY_BACKGROUND_ACTIVE,
    paddingVertical: 4,
    paddingHorizontal: 8,
  };
  obj.fpUnactivatedHoursPill = {
    borderRadius: nativeDefault.radii.lg,
    backgroundColor: nativeDefault.colors.BACKGROUND_MOD_STRONG,
    paddingVertical: 4,
    paddingHorizontal: 8,
  };
  const obj8 = {
    borderRadius: nativeDefault.radii.lg,
    backgroundColor: nativeDefault.colors.BACKGROUND_MOD_STRONG,
    paddingVertical: 4,
    paddingHorizontal: 8,
  };
  obj.fpTimeRemainingText = { color: nativeDefault.colors.WHITE };
  const obj9 = { color: nativeDefault.colors.WHITE };
  obj.fpUnitsTitle = { color: nativeDefault.colors.MOBILE_TEXT_HEADING_PRIMARY };
  const obj10 = { color: nativeDefault.colors.MOBILE_TEXT_HEADING_PRIMARY };
  obj.fpUnitsStatusText = { color: nativeDefault.colors.TEXT_BRAND, marginStart: 18, flexShrink: 1 };
  const obj11 = { color: nativeDefault.colors.TEXT_BRAND, marginStart: 18, flexShrink: 1 };
  obj.fpRowStart = {
    padding: nativeDefault.modules.mobile.TABLE_ROW_PADDING,
    minHeight: nativeDefault.modules.mobile.TABLE_ROW_HEIGHT,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
  };
  const obj12 = {
    padding: nativeDefault.modules.mobile.TABLE_ROW_PADDING,
    minHeight: nativeDefault.modules.mobile.TABLE_ROW_HEIGHT,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
  };
  obj.fpRowIcon = { marginEnd: nativeDefault.modules.mobile.TABLE_ROW_PADDING };
  obj.fpRowContent = {
    flexShrink: 1,
    flexGrow: 1,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  };
  const obj13 = { marginEnd: nativeDefault.modules.mobile.TABLE_ROW_PADDING };
  obj.fpRowEnd = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
  obj.dividerContainer = { height: TABLE_DIVIDER_WIDTH };
  const obj14 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
  obj.divider = { height: TABLE_DIVIDER_WIDTH, backgroundColor: nativeDefault.colors.BORDER_SUBTLE };
  obj.pillAndCardContainer = { position: "relative" };
  obj.pillPosition = { position: "absolute", top: -18, left: 5, zIndex: 99 };
  const obj15 = { height: TABLE_DIVIDER_WIDTH, backgroundColor: nativeDefault.colors.BORDER_SUBTLE };
  obj.appleAccountMismatchNotice = {
    alignSelf: "stretch",
    width: "100%",
    flexDirection: "row",
    alignItems: "flex-start",
    gap: nativeDefault.space.PX_8,
    padding: nativeDefault.space.PX_12,
    borderWidth: 1,
    borderColor: nativeDefault.colors.BORDER_FEEDBACK_WARNING,
    borderRadius: nativeDefault.radii.lg,
    backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_WARNING,
  };
  obj.appleAccountMismatchNoticeText = { flex: 1 };
  return obj;
});
size = fn(2);
let result = size.fileFinishedImporting("modules/user_settings/premium/native/PremiumManagePlan.tsx");

export default function PremiumManagePlan() {
  const tmp = closure_31();
  const rect = useSafeAreaInsetsDefault();
  const top = rect.top;
  const youBarSettingsOutsideSafeAreaTop = navigation(14096).useYouBarSettingsOutsideSafeAreaTop();
  let obj = navigation(14096);
  navigation = navigation(1506).useNavigation();
  items = [navigation];
  const layoutEffect = noop.useLayoutEffect(() => {
    navigation.setOptions({ headerShown: false });
  }, items);
  let obj2 = navigation(1506);
  const items1 = [SubscriptionPlanStore];
  const stateFromStores = navigation(504).useStateFromStores(items1, () =>
    SubscriptionPlanStore.isLoadedForPremiumSKUs(),
  );
  const obj4 = navigation(504);
  const items2 = [SubscriptionStore];
  const obj5 = navigation(504);
  [tmp10, tmp11] = navigation(504).useStateFromStoresArray(items2, () => {
    items = [SubscriptionStore.getPremiumTypeSubscription(), SubscriptionStore.hasFetchedSubscriptions()];
    return items;
  });
  const tmp9 = _slicedToArray(
    navigation(504).useStateFromStoresArray(items2, () => {
      items = [SubscriptionStore.getPremiumTypeSubscription(), SubscriptionStore.hasFetchedSubscriptions()];
      return items;
    }),
    2,
  );
  const items3 = [UserStore];
  const stateFromStores1 = navigation(504).useStateFromStores(items3, () => currentUser.getCurrentUser());
  const tmp12 = useFractionalPremiumInfoDefault({ forceFetch: true });
  useMountEffectDefault(() => {
    let isSubscriptionFetching = SubscriptionStore.hasFetchedSubscriptions();
    if (!isSubscriptionFetching) {
      isSubscriptionFetching = BillingInfoStore.isSubscriptionFetching;
    }
    if (!isSubscriptionFetching) {
      const subscriptions = navigation(5993).fetchSubscriptions();
      const obj = navigation(5993);
    }
    if (!tmp5) {
      const premiumSubscriptionPlans = navigation(7745).fetchPremiumSubscriptionPlans();
      const obj3 = navigation(7745);
    }
    tmp5 = SubscriptionPlanStore.isLoadedForPremiumSKUs() || SubscriptionPlanStore.isFetchingForPremiumSKUs();
  });
  const obj6 = navigation(504);
  let isInReverseTrial = navigation(8626).useIsInReverseTrial();
  const obj8 = navigation(8626);
  const tmp15Result = useFPDurationLeftDefault(tmp12.endsAt, navigation(14098).CountDownMessageTypes.SHORT_TIME);
  const unactivatedFractionalPremiumDurationString =
    navigation(2180).getUnactivatedFractionalPremiumDurationString(tmp12);
  if (null !== tmp10) {
    if (!tmp10.isPurchasedExternally) {
      const currentPeriodEnd = tmp10.currentPeriodEnd;
    }
  }
  let tmp29Result4 = tmp12.fractionalState !== constants4.NONE;
  if (tmp29Result4) {
    let tmp20 = isInReverseTrial;
    if (isInReverseTrial) {
      tmp20 = tmp12.unactivatedUnits.length <= 0;
    }
    tmp29Result4 = !tmp20;
  }
  if (!tmp29Result4) {
    tmp29Result4 = tmp17;
  }
  const obj9 = navigation(2180);
  importDefault = noop.useRef(false);
  const callback = noop.useCallback(
    (nativeEvent) =>
      PremiumNitroHomeUtils.trackIfScrolledToBottom({
        nativeEvent: nativeEvent.nativeEvent,
        trackedType: "your_nitro_plan",
        hasTrackedScrolledToBottom,
      }),
    [],
  );
  const tmp4Result = navigation(5302);
  const items4 = [EntitlementStore];
  let tmp23 = null != tmp10;
  const stateFromStores2 = navigation(504).useStateFromStores(
    items4,
    () => {
      forApplication = forApplication.getForApplication(closure_1_25);
      if (forApplication == null) {
        const _Set = Set;
        forApplication = new Set();
      }
      return forApplication;
    },
    [],
    tmp4(5108).areSetsEqual,
  );
  if (tmp23) {
    tmp23 = !tmp10.isBoostOnly;
  }
  if (tmp23) {
    tmp23 = stateFromStores;
  }
  if (tmp23) {
    tmp23 = tmp11;
  }
  let tmp27Result = null != tmp10 && tmp10.isBoostOnly && stateFromStores && tmp11;
  let premiumGroupRole;
  if (stateFromStores1 != null) {
    premiumGroupRole = stateFromStores1.premiumGroupRole;
  }
  let result;
  if (stateFromStores1 != null) {
    result = stateFromStores1.isPremiumWithPremiumGroup();
  }
  const obj7 = { style: tmp.background, children: null };
  const items5 = [tmp.topBlur];
  let num = 0;
  const tmp4Result2 = navigation(504);
  if (!youBarSettingsOutsideSafeAreaTop) {
    num = top;
  }
  items5[1] = { height: num };
  const items6 = [
    closure_28(VisualEffectViewAnimatedDefault, {
      blurAmount: 0.2,
      style: items5,
      blurTheme: tmp4Result.useThemeContext().theme,
    }),
  ];
  const items7 = [tmp.container];
  let num2 = 16;
  if (!youBarSettingsOutsideSafeAreaTop) {
    num2 = top;
  }
  const obj10 = {
    contentContainerStyle: items7,
    onScrollEndDrag: callback,
    onMomentumScrollEnd: callback,
    scrollEventThrottle: 0,
    children: null,
  };
  items7[1] = { paddingTop: num2, paddingBottom: rect.bottom };
  const items8 = [closure_28(ManagePlanHeader, {})];
  const obj11 = { style: tmp.contentContainer, children: null };
  const items9 = [closure_28(DuplicatePremiumSubscriptionsNoticeDefault, {}), , , , , , ,];
  let tmp29Result = tmp23;
  if (tmp23) {
    const obj12 = { subscription: tmp10, fractionalPremiumInfo: tmp12, isPremiumGroup: result, premiumGroupRole };
    tmp29Result = closure_28(SubscriptionAndBillingInfo, obj12);
  }
  items9[1] = tmp29Result;
  if (isInReverseTrial) {
    const obj13 = { premiumType: closure_26.TIER_2, forFractionalPremium: true, hideButton: true };
    isInReverseTrial = closure_28(tmp2(10123), obj13);
  }
  items9[2] = isInReverseTrial;
  let tmp29Result3 = result;
  if (result) {
    tmp29Result3 = !tmp23;
  }
  if (tmp29Result3) {
    const obj14 = {
      premiumType: closure_26.TIER_2,
      hideButton: true,
      hidePrice: true,
      isPremiumGroup: true,
      premiumGroupRole,
    };
    tmp29Result3 = closure_28(tmp2(10123), obj14);
  }
  items9[3] = tmp29Result3;
  if (tmp29Result4) {
    const obj15 = {
      fractionalPremiumInfo: tmp12,
      showPremiumFeaturesCard: tmp12.fractionalState === constants4.FP_ONLY,
      hasUnactivatedUnits: tmp17,
      unactivatedHoursString: unactivatedFractionalPremiumDurationString,
      activationDate: currentPeriodEnd,
      durationText: tmp15Result,
    };
    tmp29Result4 = closure_28(FractionalPremiumCredits, obj15);
  }
  items9[4] = tmp29Result4;
  if (tmp27Result) {
    const obj16 = { children: null };
    const obj17 = {
      style: tmp.subscriptionHeader,
      onClickManagePremiumGuild: function handleLearnMorePremiumGuild() {
        const routes = navigation.getState().routes;
        const found = routes.find((name) => name.name === constants.GUILD_BOOSTING);
        UserSettingsModalActionCreatorsDefault.setSection(constants3.GUILD_BOOSTING);
        const result = UserSettingsUtils.trackUserSettingsPaneViewed({ destinationPane: constants3.GUILD_BOOSTING });
        if (null != found) {
          navigation.navigate(constants3.GUILD_BOOSTING, undefined, { pop: true });
        } else {
          navigation.push(constants3.GUILD_BOOSTING);
        }
        const obj3 = { destinationPane: constants3.GUILD_BOOSTING };
      },
      subscription: tmp10,
    };
    const items10 = [closure_28(tmp2(10306), obj17)];
    const obj18 = { style: tmp.billingInfo, subscription: tmp10 };
    items10[1] = closure_28(tmp2(10346), obj18);
    obj16.children = items10;
    tmp27Result = closure_29(closure_7, obj16);
  }
  items9[5] = tmp27Result;
  const obj19 = {
    style: tmp.accountCredit,
    creditListContainerStyle: tmp.accountCreditList,
    currentSubscription: tmp10,
    entitlements: stateFromStores2,
    hasPremiumGroup: null,
  };
  let flag = result;
  const tmp2Result = VisualEffectViewAnimatedDefault;
  if (result == null) {
    flag = false;
  }
  obj19.hasPremiumGroup = flag;
  items9[6] = closure_28(PremiumAccountCreditDefault, obj19);
  const obj20 = {
    style: tmp.featuresTable,
    variant: "nitro_home",
    titleOverride: null,
    isFractionalOnly: null,
    isPremiumGroup: null,
    premiumGroupRole: null,
  };
  const tmp2Result3 = PremiumAccountCreditDefault;
  const intl = tmp4(1113).intl;
  obj20.titleOverride = intl.string(navigation(1113).t.QXx2gs);
  obj20.isFractionalOnly = tmp12.fractionalState === constants4.FP_ONLY;
  obj20.isPremiumGroup = result;
  obj20.premiumGroupRole = premiumGroupRole;
  items9[7] = closure_28(PremiumFeaturesTableDefault, obj20);
  obj11.children = items9;
  items8[1] = closure_29(closure_7, obj11);
  obj10.children = items8;
  items6[1] = closure_29(closure_8, obj10);
  obj7.children = items6;
  return closure_29(closure_7, obj7);
}
export const BACK_BUTTON_SIZE = 24;
