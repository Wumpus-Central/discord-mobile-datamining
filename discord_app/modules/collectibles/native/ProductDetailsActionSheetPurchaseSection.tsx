// discord_app/modules/collectibles/native/ProductDetailsActionSheetPurchaseSection.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import SentryUtilsDefault from "../../../utils/SentryUtils.native.tsx";
import PlatformUtils from "../../../utils/PlatformUtils.tsx";
import CollectiblesItemType from "../../../../discord_common/js/shared/shared-constants/CollectiblesItemType.tsx";
import asyncRequireImpl from "../../../../_runtime/02128_asyncRequireImpl.js";
import actions_AlertActionCreatorsDefault from "../../../actions/native/AlertActionCreators.tsx";
import ActionSheetActionCreatorsDefault from "../../action_sheet/native/ActionSheetActionCreators.tsx";
import Text_Text from "../../../design/components/Text/native/Text.tsx";
import ModalActionCreatorsDefault from "../../../actions/ModalActionCreators.tsx";
import ReleaseChannelUtils from "../../../utils/ReleaseChannelUtils.native.tsx";
import useAnalyticsLocationsDefault from "../../app_analytics/useAnalyticsLocations.tsx";
import OrbsIcon from "../../../design/components/Icon/native/redesign/generated/OrbsIcon.tsx";
import openGiftModal from "openGiftModal.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../a11y/AccessibilityStore.tsx";
import CollectiblesPurchaseStore from "../CollectiblesPurchaseStore.tsx";

require = fn;
function GiftButton(onTrackPress) {
  ({ product: require, analyticsLocations: importDefault, variant } = onTrackPress);
  if (variant === undefined) {
    variant = "primary";
  }
  onTrackPress = onTrackPress.onTrackPress;
  const tmp = closure_19();
  const shopGiftIconMarketing = require("useShopGiftIconMarketing").useShopGiftIconMarketing();
  const trinketAnimationUrl = shopGiftIconMarketing.trinketAnimationUrl;
  let gradient = null;
  if ("primary" === variant) {
    gradient = shopGiftIconMarketing.gradient;
  }
  let obj = require("useShopGiftIconMarketing");
  items = [AccessibilityStore];
  let obj2 = { style: tmp.giftButtonContainer, children: null };
  let tmp11Result = null != gradient;
  const stateFromStores = require("initialize").useStateFromStores(items, () => useReducedMotion.useReducedMotion);
  if (tmp11Result) {
    let obj3 = { style: tmp.gradientBackground, useAngle: true, angle: null, angleCenter: null, colors: null };
    let num = 360;
    if (0 !== gradient.angle) {
      num = gradient.angle;
    }
    obj3.angle = num;
    obj3.angleCenter = angleCenter;
    obj3.colors = gradient.colors;
    tmp11Result = closure_14(require("LinearGradient"), obj3);
    const tmp13 = require("LinearGradient");
  }
  const items1 = [tmp11Result, ,];
  let str = "icon-only";
  if (null == gradient) {
    str = variant;
  }
  const obj4 = { size: "lg", variant: str, icon: null, onPress: null, accessibilityLabel: null };
  colors = require("native").colors;
  if ("primary" === variant) {
    let TEXT_STRONG = colors.WHITE;
    let tmp17 = importDefault;
  } else {
    TEXT_STRONG = colors.TEXT_STRONG;
    tmp17 = importDefault;
  }
  obj4.icon = closure_14(require("GiftIcon").GiftIcon, { size: "md", color: TEXT_STRONG });
  obj4.onPress = function onPress() {
    if (onTrackPress != null) {
      tmp(constants.SEND_AS_GIFT);
    }
    ActionSheetActionCreatorsDefault.hideAllActionSheets();
    openGiftModal.openShopGiftModal({ skuId: skuId.skuId, analyticsLocations });
    const obj3 = { skuId: skuId.skuId, analyticsLocations };
  };
  const intl = require("util").intl;
  obj4.accessibilityLabel = intl.string(require("util").t.PEjaCx);
  items1[1] = closure_14(require("IconButton").IconButton, obj4);
  let tmp15Result = null != trinketAnimationUrl;
  if (tmp15Result) {
    const obj5 = { style: tmp.trinketAnimation, pointerEvents: "none", children: null };
    const obj6 = { source: null, style: null, resizeMode: "contain", enableAnimation: null, accessible: false };
    const obj7 = { uri: trinketAnimationUrl };
    obj6.source = obj7;
    obj6.style = tmp.trinketAnimationImage;
    obj6.enableAnimation = !stateFromStores;
    obj5.children = closure_14(tmp17(tmp3[20]), obj6);
    tmp15Result = closure_14(View, obj5);
  }
  items1[2] = tmp15Result;
  obj2.children = items1;
  return closure_15(View, obj2);
}
function VCButton(balance) {
  balance = balance.balance;
  const product = balance.product;
  importDefault = product;
  let flag = balance.hasShopDiscount;
  if (flag === undefined) {
    flag = false;
  }
  let flag2 = balance.shouldPrioritizeFiat;
  if (flag2 === undefined) {
    flag2 = false;
  }
  ({ onTrackPress: dependencyMap, stageCollectibleChangeForEditProfile } = balance);
  let color;
  let navigation;
  let analyticsLocations;
  closure_8 = undefined;
  const tmp = closure_19();
  noop = tmp;
  const virtualCurrencyData = balance(9751).useVirtualCurrencyData(product, flag);
  ({ price, canAfford } = virtualCurrencyData);
  let obj = balance(9751);
  let isPartiallyOwnedBundle = balance(9769).useProductDisableState(product.skuId).isDisabled;
  let obj2 = balance(9769);
  if (!isPartiallyOwnedBundle) {
    isPartiallyOwnedBundle = !canAfford;
  }
  if (!isPartiallyOwnedBundle) {
    isPartiallyOwnedBundle = obj3.useProductPurchaseState(product).isPartiallyOwnedBundle;
  }
  if (isPartiallyOwnedBundle) {
    let str = "secondary";
  } else {
    str = "primary";
  }
  obj3 = balance(9062);
  color = balance(5945).useButtonTextColorStyles(str);
  const tmp2Result = balance(5945);
  navigation = balance(1509).useNavigation();
  analyticsLocations = useAnalyticsLocationsDefault().analyticsLocations;
  items = [navigation, product, balance, analyticsLocations, stageCollectibleChangeForEditProfile];
  closure_8 = noop.useCallback(() => {
    ActionSheetActionCreatorsDefault.hideAllActionSheets();
    ModalActionCreatorsDefault.pushLazy(
      asyncRequireImpl(15275, dependencyMap.paths),
      {
        skuId: product.skuId,
        analyticsLocations,
        onCheckoutSuccess(arg0) {
          const collectiblesPurchases = balance(8523).fetchCollectiblesPurchases();
          const obj = balance(8523);
          product(5973).popWithKey(ORB_CHECKOUT_MODAL);
          if (product.skuId === constants.ORB_PROFILE_BADGE) {
            const obj3 = {
              modalKey,
              onPressViewBadge() {
                return navigation.navigate(constants3.YOU, { showOrbsBadgeCoachmark: true });
              },
              orbBalancePriorToPurchase,
            };
            product(5973).pushLazy(balance(2128)(15282, dependencyMap.paths), obj3, modalKey);
            const tmp4Result = product(5973);
          } else {
            const ALL = balance(1074).FractionalPremiumSKUsSets.ALL;
            if (ALL.has(product.skuId)) {
              const obj4 = {
                skuId: product.skuId,
                consumed: null,
                onPressExplorePerks: null,
                onPressViewCredits: null,
              };
              const first = arg0.entitlements[0];
              let flag;
              const tmp4Result3 = product(5834);
              if (first != null) {
                flag = first.consumed;
              }
              if (flag == null) {
                flag = false;
              }
              obj4.consumed = flag;
              obj4.onPressExplorePerks = function onPressExplorePerks() {
                navigation.navigate(constants2.PREMIUM);
                product(5834).hideActionSheet();
              };
              obj4.onPressViewCredits = function onPressViewCredits() {
                navigation.navigate(constants2.PREMIUM_MANAGE_PLAN);
                product(5834).hideActionSheet();
              };
              tmp4Result3.openLazy(
                balance(2128)(15283, dependencyMap.paths),
                "FractionalNitroCollectedActionSheet",
                obj4,
              );
              const tmp10 = balance(2128)(15283, dependencyMap.paths);
            } else {
              const obj5 = {
                product,
                useCategoryImage: true,
                showOrbBalancePill: true,
                orbBalancePriorToPurchase,
                stageCollectibleChangeForEditProfile,
              };
              product(10629).open(obj5);
              const tmp4Result4 = product(10629);
            }
          }
          const obj2 = product(5973);
        },
      },
      ORB_CHECKOUT_MODAL,
    );
  }, items);
  if (null == price) {
    return null;
  } else {
    const intl2 = tmp2(1114).intl;
    let obj4 = {
      orbPrice: price.amount,
      orbIconHook() {
        return gesture(OrbsIcon.OrbsIcon, { size: "sm", color: color.color }, "orbs-icon");
      },
    };
    const formatResult = intl2.format(tmp2(1114).t.JC15qj, obj4);
    const _Array = Array;
    let arr3 = formatResult;
    if (!Array.isArray(formatResult)) {
      const items1 = [formatResult];
      arr3 = items1;
    }
    let obj5 = { style: tmp.orbsButtonLabel, accessibilityLabel: null, children: null };
    const intl = tmp2(1114).intl;
    const obj6 = { orbPrice: price.amount };
    obj5.accessibilityLabel = intl.formatToPlainString(tmp2(1114).t.yi41qQ, obj6);
    obj5.children = arr3.map((children, index) => {
      if (typeof children === "string") {
        const obj = { style: null, variant: "body-md/semibold", color: "none", children: null };
        items = [orbsButtonText.orbsButtonText, closure_5];
        obj.style = items;
        obj.children = children;
        let tmp7 = gesture(Text_Text.Text, obj, index);
      } else {
        tmp7 = children;
      }
      return tmp7;
    });
    const obj7 = { style: tmp.buttonContainer, children: null };
    const obj8 = {
      loading: false,
      textElement: closure_14(color, obj5),
      onPress() {
        if (dependencyMap != null) {
          tmp(constants.BUY_WITH_ORBS);
        }
        closure_8();
      },
      disabled: isPartiallyOwnedBundle,
      size: "lg",
      variant: str,
      grow: true,
    };
    obj7.children = closure_14(tmp2(5940).BaseTextButton, obj8);
    return closure_14(color, obj7);
  }
  const tmp2Result2 = balance(1509);
}
function PurchaseDisclaimer(arg0) {
  ({ product, buyButtonLabel } = arg0);
  let children = product.type !== CollectiblesItemType.CollectiblesItemType.EXTERNAL_SKU;
  if (children) {
    const intl = util.intl;
    const obj = { buyButtonLabel, paidServiceTermURL: constants2.PAID_TERMS };
    children = intl.format(util.t.iIglwJ, obj);
  }
  return gesture(Text_Text.Text, { variant: "footnote/normal", color: "text-muted", children });
}
const View = fn(17).View;
const CollectiblesShopConstants = fn(1073);
({ EXTERNAL_PRODUCT_SKU_IDS: closure_8, ShopCtaEnum: closure_9 } = CollectiblesShopConstants);
const Constants = fn(1071);
({ MarketingURLs: closure_10, UserSettingsSections: closure_11 } = Constants);
const RootNavigatorScreen = fn(10636).RootNavigatorScreen;
const PremiumTypes = fn(1394).PremiumTypes;
const jsxProd = fn(21);
({ jsx: closure_14, jsxs: closure_15 } = jsxProd);
const ORB_BADGE_COLLECTED_MODAL = "ORB_BADGE_COLLECTED_MODAL";
const ORB_CHECKOUT_MODAL = "ORB_CHECKOUT_MODAL";
const angleCenter = { x: 0.5, y: 0.5 };
const createStyles = fn(5398);
let obj2 = {
  container: {
    backgroundColor: nativeDefault.colors.MOBILE_ACTIONSHEET_BACKGROUND,
    paddingHorizontal: nativeDefault.space.PX_16,
    paddingTop: nativeDefault.space.PX_8,
  },
  purchaseSection: null,
  buttonContainer: null,
  orbsButtonLabel: null,
  orbsButtonText: null,
  trinketAnimation: null,
  trinketAnimationImage: null,
  giftButtonContainer: null,
  gradientBackground: null,
};
let obj3 = {
  backgroundColor: nativeDefault.colors.MOBILE_ACTIONSHEET_BACKGROUND,
  paddingHorizontal: nativeDefault.space.PX_16,
  paddingTop: nativeDefault.space.PX_8,
};
obj2.purchaseSection = { gap: nativeDefault.space.PX_12 };
let obj4 = { gap: nativeDefault.space.PX_12 };
obj2.buttonContainer = { flexDirection: "row", gap: nativeDefault.space.PX_12 };
obj2.orbsButtonLabel = { flexDirection: "row", alignItems: "center" };
obj2.orbsButtonText = { flexShrink: 1 };
obj2.trinketAnimation = { position: "absolute", top: -8, left: -8, width: 64, height: 64 };
obj2.trinketAnimationImage = { flex: 1 };
obj2.giftButtonContainer = { alignSelf: "center" };
const rect = {
  position: "absolute",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  borderRadius: nativeDefault.modules.button.BORDER_RADIUS_LG,
};
obj2.gradientBackground = rect;
let closure_19 = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting("modules/collectibles/native/ProductDetailsActionSheetPurchaseSection.tsx");

export default function ProductDetailsActionSheetPurchaseSection(product) {
  product = product.product;
  require = product;
  ({ analyticsLocations, isBuying, onStartPurchase: importDefault, onTrackPress } = product);
  const stageCollectibleChangeForEditProfile = product.stageCollectibleChangeForEditProfile;
  c5 = undefined;
  c6 = undefined;
  let handleClaim;
  const tmp = closure_19();
  const currentUser = require("useCurrentUser").useCurrentUser();
  let obj = require("useCurrentUser");
  const productPurchaseState = require("useProductPurchaseState").useProductPurchaseState(product);
  ({ isPartiallyOwnedBundle, isPurchased } = productPurchaseState);
  let obj2 = require("useProductPurchaseState");
  items = [handleClaim];
  const items1 = [product];
  let obj3 = require("initialize");
  const isPremiumSubscriber = require("useIsPremiumSubscriber").useIsPremiumSubscriber(PremiumTypes.TIER_2);
  let obj4 = require("useIsPremiumSubscriber");
  const canUseShopDiscountsResult = require("PremiumUtils").canUseShopDiscounts(currentUser);
  let obj5 = require("PremiumUtils");
  const result = require("CollectiblesUtils").isPremiumCollectiblesProduct(product);
  const obj6 = require("CollectiblesUtils");
  const result1 = require("CollectiblesUtils").isFreeCollectiblesProduct(product);
  const obj7 = require("CollectiblesUtils");
  const result2 = require("CollectiblesProductUtils").isOrbsExclusiveProduct(product);
  const obj8 = require("CollectiblesProductUtils");
  const balance = require("../../virtual_currency/hooks/index.tsx").useFetchVirtualCurrencyBalance().balance;
  const obj9 = require("../../virtual_currency/hooks/index.tsx");
  const nativePaymentsConnected = require("NativePaymentHooks").useNativeIAPPayments().nativePaymentsConnected;
  const obj10 = require("NativePaymentHooks");
  closure_4 = require("ShopStandalonePdpMobileExperiment").useIsShopStandalonePdpMobileEnabled(
    "product_details_action_sheet",
  );
  const obj11 = require("ShopStandalonePdpMobileExperiment");
  let canAfford = require("useVirtualCurrencyData").useVirtualCurrencyData(
    product,
    canUseShopDiscountsResult,
  ).canAfford;
  const obj12 = require("useVirtualCurrencyData");
  const discountPromotionPurchaseCtaText =
    require("CollectiblesPromotionDiscountCtaUtils").useDiscountPromotionPurchaseCtaText(product);
  const obj13 = require("CollectiblesPromotionDiscountCtaUtils");
  const isFiatExclusiveTargetedOfferPromotion =
    require("useTargetedOfferPromotion").useIsFiatExclusiveTargetedOfferPromotion(product);
  if (canAfford) {
    canAfford = !isFiatExclusiveTargetedOfferPromotion;
  }
  const obj14 = require("useTargetedOfferPromotion");
  const handleUseNow = require("useHandleUseNow").useHandleUseNow({
    product,
    analyticsLocations,
    stageCollectibleChangeForEditProfile,
  });
  ({ handleUseNow: c5, handleEditProfile: c6, isApplying, canUseNow } = handleUseNow);
  const tmp2Result = require("useHandleUseNow");
  handleClaim = require("useHandleClaim").useHandleClaim({ product, stageCollectibleChangeForEditProfile }).handleClaim;
  const tmp2Result3 = require("useHandleClaim");
  let canGiftProduct = require("useCanGiftProduct").useCanGiftProduct(product);
  let PX_16 = require("useSafeAreaInsets")().bottom;
  const items2 = [tmp.container];
  if (PX_16 == null) {
    PX_16 = require("native").space.PX_16;
  }
  const obj15 = { style: items2, children: null };
  items2[1] = { paddingBottom: PX_16 };
  if (isPurchased) {
    let tmp33Result = product.type !== tmp2(onTrackPress[38]).CollectiblesItemType.EXTERNAL_SKU;
    if (tmp33Result) {
      const obj16 = { style: tmp.buttonContainer, children: null };
      if (canUseNow) {
        const obj17 = { loading: isApplying, text: null, onPress: null, size: "lg", grow: true };
        const intl9 = tmp2(onTrackPress[19]).intl;
        obj17.text = intl9.string(tmp2(onTrackPress[19]).t.MAS7uK);
        obj17.onPress = function onPress() {
          if (onTrackPress != null) {
            tmp(constants.USE_NOW);
          }
          _undefined();
        };
        let obj18 = obj17;
      } else {
        obj18 = { text: null, onPress: null, size: "lg", grow: true };
        const intl8 = tmp2(onTrackPress[19]).intl;
        obj18.text = intl8.string(tmp2(onTrackPress[19]).t["2p2aYz"]);
        obj18.onPress = function onPress() {
          if (onTrackPress != null) {
            tmp(constants.EDIT_PROFILE);
          }
          _undefined2();
        };
      }
      const items3 = [closure_14(tmp2(onTrackPress[53]).Button, obj18)];
      if (canGiftProduct) {
        const obj19 = { product, analyticsLocations, onTrackPress };
        canGiftProduct = closure_14(GiftButton, obj19);
      }
      items3[1] = canGiftProduct;
      obj16.children = items3;
      tmp33Result = closure_15(tmp17, obj16);
    }
    let tmp22Result1 = tmp33Result;
  } else {
    if (result) {
      if (!isPremiumSubscriber) {
        if (!result1) {
          const obj20 = { onTrackPress };
          tmp22Result1 = closure_14(tmp2(onTrackPress[54]).UnlockWithNitroButton, obj20);
        }
      }
    }
    if (!result1) {
      if (null != discountPromotionPurchaseCtaText) {
        const obj21 = { style: tmp.purchaseSection, children: null };
        let tmp16Result5 = canAfford;
        if (canAfford) {
          const obj22 = {
            product,
            hasShopDiscount: canUseShopDiscountsResult,
            balance,
            onTrackPress,
            stageCollectibleChangeForEditProfile,
          };
          tmp16Result5 = closure_14(VCButton, obj22);
        }
        const items4 = [tmp16Result5, , ,];
        let tmp22Result = !result2;
        if (!result2) {
          const obj23 = { style: tmp.buttonContainer, children: null };
          const obj24 = {
            loading: isBuying,
            text: discountPromotionPurchaseCtaText,
            onPress() {
              if (onTrackPress != null) {
                tmp(constants.BUY_WITH_FIAT);
              }
              if (closure_4) {
                if (!nativePaymentsConnected) {
                  const obj2 = PlatformUtils;
                  const text = `collectibles mobile shop failed to connect to native payments isIOS: ${obj2.isIOS()}`;
                  const obj3 = { tags: { source: "standalone_pdp" } };
                  SentryUtilsDefault.captureMessage(
                    `${`collectibles mobile shop failed to connect to native payments isIOS: ${obj2.isIOS()}`} isStable: ${ReleaseChannelUtils.isStable}`,
                    obj3,
                  );
                  const obj5 = { title: null, body: null, hideActionSheet: false };
                  const intl = util.intl;
                  obj5.title = intl.string(util.t.zrhHH3);
                  const intl2 = util.intl;
                  obj5.body = intl2.string(util.t.PjfUXe);
                  actions_AlertActionCreatorsDefault.show(obj5);
                }
              }
              closure_1_1();
            },
            disabled: null,
            variant: null,
            size: "lg",
            grow: true,
          };
          if (!isPartiallyOwnedBundle) {
            isPartiallyOwnedBundle = isBuying;
          }
          obj24.disabled = isPartiallyOwnedBundle;
          let str = "primary";
          let str2 = "primary";
          if (canAfford) {
            str2 = "secondary";
          }
          obj24.variant = str2;
          const items5 = [closure_14(tmp2(onTrackPress[53]).Button, obj24)];
          let tmp16Result6 = canGiftProduct;
          if (canGiftProduct) {
            const obj25 = { product, analyticsLocations, variant: null, onTrackPress: null };
            if (canAfford) {
              str = "secondary";
            }
            obj25.variant = str;
            obj25.onTrackPress = onTrackPress;
            tmp16Result6 = closure_14(GiftButton, obj25);
          }
          items5[1] = tmp16Result6;
          obj23.children = items5;
          tmp22Result = closure_15(tmp17, obj23);
        }
        items4[1] = tmp22Result;
        let tmp16Result7 = !canAfford;
        if (!canAfford) {
          const obj26 = {
            product,
            hasShopDiscount: canUseShopDiscountsResult,
            balance,
            shouldPrioritizeFiat: isFiatExclusiveTargetedOfferPromotion,
            onTrackPress,
            stageCollectibleChangeForEditProfile,
          };
          tmp16Result7 = closure_14(VCButton, obj26);
        }
        items4[2] = tmp16Result7;
        let tmp16Result8 = !result2;
        if (!result2) {
          const obj27 = { product, buyButtonLabel: discountPromotionPurchaseCtaText };
          tmp16Result8 = closure_14(PurchaseDisclaimer, obj27);
        }
        items4[3] = tmp16Result8;
        obj21.children = items4;
        tmp22Result1 = closure_15(tmp17, obj21);
      } else if (product.type === tmp2(onTrackPress[38]).CollectiblesItemType.BUNDLE) {
        const intl6 = tmp2(onTrackPress[19]).intl;
        let stringResult = intl6.string(tmp2(onTrackPress[19]).t.V1AWw0);
      } else if (product.type === tmp2(onTrackPress[38]).CollectiblesItemType.PROFILE_EFFECT) {
        const intl5 = tmp2(onTrackPress[19]).intl;
        stringResult = intl5.string(tmp2(onTrackPress[19]).t.kAeDcK);
      } else if (product.type === tmp2(onTrackPress[38]).CollectiblesItemType.NAMEPLATE) {
        const intl4 = tmp2(onTrackPress[19]).intl;
        stringResult = intl4.string(tmp2(onTrackPress[19]).t.H3vhqU);
      } else if (product.type === tmp2(onTrackPress[38]).CollectiblesItemType.AVATAR_DECORATION) {
        const intl3 = tmp2(onTrackPress[19]).intl;
        stringResult = intl3.string(tmp2(onTrackPress[19]).t.AQ0Veg);
      } else if (product.type === tmp2(onTrackPress[38]).CollectiblesItemType.PROFILE_FRAME) {
        let intl2 = tmp2(onTrackPress[19]).intl;
        stringResult = intl2.string(tmp2(onTrackPress[19]).t.BlSW1e);
      } else {
        let intl = tmp2(onTrackPress[19]).intl;
        stringResult = intl.string(tmp2(onTrackPress[19]).t.AQ0Veg);
      }
    }
    const obj28 = { text: null, loading: null, onPress: null, size: "lg", grow: true };
    const intl7 = tmp2(onTrackPress[19]).intl;
    obj28.text = intl7.string(tmp2(onTrackPress[19]).t.zp6caO);
    obj28.loading = nativePaymentsConnected(
      obj3.useStateFromStoresArray(
        items,
        () => {
          items = [CollectiblesPurchaseStore.isClaiming === product.skuId];
          return items;
        },
        items1,
      ),
      1,
    )[0];
    obj28.onPress = function onPress() {
      if (onTrackPress != null) {
        tmp(constants.ADD_TO_COLLECTION);
      }
      handleClaim();
    };
    tmp22Result1 = closure_14(tmp2(onTrackPress[53]).Button, obj28);
  }
  obj15.children = tmp22Result1;
  return closure_14(c5, obj15);
}
