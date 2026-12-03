// discord_app/modules/slayer_storefront/native/SocialLayerStorefrontGiftModal.tsx
import AnalyticsUtilsDefault from "../../../utils/AnalyticsUtils.tsx";
import SocialLayerStorefrontNativeActionCreators from "SocialLayerStorefrontNativeActionCreators.tsx";
import SocialLayerStorefrontGiftProductDetailsDefault from "SocialLayerStorefrontGiftProductDetails.tsx";
import SocialLayerStorefrontGiftPurchaseSectionDefault from "SocialLayerStorefrontGiftPurchaseSection.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import SKUStore from "../../../stores/game_store/SKUStore.tsx";

require = fn;
const Constants = fn(1071);
({ AnalyticEvents: closure_4, PaymentGateways: hasOwnProperty } = Constants);
const jsx = fn(21).jsx;
const size = fn(2);
let result = size.fileFinishedImporting("modules/slayer_storefront/native/SocialLayerStorefrontGiftModal.tsx");

export default function SocialLayerStorefrontGiftModal(skuId) {
  skuId = skuId.skuId;
  ({ analyticsLocations, onGiftModalDismiss, giftingOrigin } = skuId);
  let stateFromStores;
  let analyticsLocations2;
  let SceneLoadingIndicator = skuId;
  let obj = stateFromStores;
  items = [analyticsLocations2];
  const items1 = [skuId];
  stateFromStores = skuId(stateFromStores[4]).useStateFromStores(items, () => SKUStore.get(skuId), items1);
  const items2 = [];
  let obj2 = skuId(stateFromStores[4]);
  const tmp = analyticsLocations2;
  const tmp4 = giftingOrigin(stateFromStores[5]);
  items2[HermesBuiltin.arraySpread(analyticsLocations, 0)] = giftingOrigin(
    stateFromStores[6],
  ).SLAYER_STOREFRONT_NATIVE_GIFT_MODAL;
  analyticsLocations2 = tmp4(items2).analyticsLocations;
  const arraySpreadResult = HermesBuiltin.arraySpread(analyticsLocations, 0);
  if (obj3.isIOS()) {
    let GOOGLE = constants.APPLE_ADVANCED_COMMERCE;
    let tmp7 = constants;
  } else {
    GOOGLE = constants.GOOGLE;
    tmp7 = constants;
  }
  const GiftACOMOrderExperiment = SceneLoadingIndicator(obj[8]).GiftACOMOrderExperiment;
  let enabled = GiftACOMOrderExperiment.useConfig({ location: "SocialLayerStorefrontGiftModal" }).enabled;
  const result = SceneLoadingIndicator(obj[9]);
  let isAndroidSlayerOTPOrdersEnabled = result.useIsAndroidSlayerOTPOrdersEnabled("SocialLayerStorefrontGiftModal");
  const tmp9 = giftingOrigin(obj[10])(stateFromStores, true);
  const result1 = SceneLoadingIndicator(obj[4]);
  const items3 = [tmp];
  const items4 = [skuId];
  const stateFromStores1 = result1.useStateFromStores(items3, () => SKUStore.isFetchingGoogleSkuIds(skuId), items4);
  const result2 = SceneLoadingIndicator(obj[11]);
  let result3 = result2.isGooglePlayBillingSupported();
  if (result3) {
    result3 = null == tmp9;
  }
  if (result3) {
    result3 = stateFromStores1;
  }
  if (GOOGLE !== tmp7.APPLE_ADVANCED_COMMERCE) {
    if (isAndroidSlayerOTPOrdersEnabled) {
      isAndroidSlayerOTPOrdersEnabled = null != tmp9;
    }
    enabled = isAndroidSlayerOTPOrdersEnabled;
  }
  giftingOrigin(obj[12])(() => {
    const obj2 = {
      location_stack: analyticsLocations2,
      type: SocialLayerStorefrontNativeActionCreators.SOCIAL_LAYER_STOREFRONT_GIFT_MODAL_KEY,
      sku_id: skuId,
      application_id: null,
    };
    let applicationId;
    if (stateFromStores != null) {
      applicationId = stateFromStores.applicationId;
    }
    obj2.application_id = applicationId;
    AnalyticsUtilsDefault.track(constants.OPEN_MODAL, obj2);
  });
  if (null == stateFromStores) {
    return null;
  } else {
    const result4 = SceneLoadingIndicator(obj[11]);
    if (!result4.isSocialLayerStorefrontGiftingSupported()) {
      const obj4 = { onDismiss: onGiftModalDismiss, title: null };
      const intl = SceneLoadingIndicator(obj[16]).intl;
      obj4.title = intl.string(SceneLoadingIndicator(obj[16]).t["JCFN/y"]);
      jsx(giftingOrigin(obj[15]), { onDismiss: onGiftModalDismiss, title: null });
      const tmp3Result = giftingOrigin(obj[15]);
    }
    if (result3) {
      SceneLoadingIndicator = SceneLoadingIndicator(obj[17]).SceneLoadingIndicator;
      obj = {};
      let tmp15Result2 = <SceneLoadingIndicator />;
    } else {
      const obj5 = { skuIDs: [], activeSubscription: null, children: null };
      const obj6 = {
        paymentGateway: GOOGLE,
        orderRequired: enabled,
        skuIds: null,
        isGift: true,
        activeSubscription: null,
        initialExternalGatewayFacet: null,
        onOrderRetryCancellation: null,
        checkoutAnalyticsFields: null,
        analyticsInitialStep: "gift_customization",
        children: null,
      };
      const items5 = [skuId];
      obj6.skuIds = items5;
      obj6.initialExternalGatewayFacet = tmp9;
      obj6.onOrderRetryCancellation = SceneLoadingIndicator(obj[14]).closeSocialLayerStorefrontGiftModal;
      const obj7 = {
        is_gift: true,
        location_stack: analyticsLocations2,
        payment_type: "sku",
        sku_id: skuId,
        sku_type: null,
        sku_product_line: null,
        application_id: null,
      };
      ({
        type: obj11.sku_type,
        productLine: obj11.sku_product_line,
        applicationId: obj11.application_id,
      } = stateFromStores);
      obj6.checkoutAnalyticsFields = obj7;
      const obj8 = {
        skuId,
        analyticsLocations: analyticsLocations2,
        lockedRecipientUser: skuId.lockedRecipientUser,
        onGiftModalDismiss,
        giftingOrigin,
        validateRecipient() {
          return Promise.resolve(true);
        },
        renderProductDetails() {
          return jsx(SocialLayerStorefrontGiftProductDetailsDefault, { sku: stateFromStores });
        },
        renderPurchaseSection(arg0) {
          ({ isPurchaseDisabled, giftOptions } = arg0);
          return jsx(SocialLayerStorefrontGiftPurchaseSectionDefault, {
            skuId,
            sku: stateFromStores,
            isPurchaseDisabled,
            giftOptions,
            giftingOrigin,
            analyticsLocations: analyticsLocations2,
          });
        },
      };
      obj6.children = jsx(giftingOrigin(obj[20]), {
        skuId,
        analyticsLocations: analyticsLocations2,
        lockedRecipientUser: skuId.lockedRecipientUser,
        onGiftModalDismiss,
        giftingOrigin,
        validateRecipient() {
          return Promise.resolve(true);
        },
        renderProductDetails() {
          return jsx(SocialLayerStorefrontGiftProductDetailsDefault, { sku: stateFromStores });
        },
        renderPurchaseSection(arg0) {
          ({ isPurchaseDisabled, giftOptions } = arg0);
          return jsx(SocialLayerStorefrontGiftPurchaseSectionDefault, {
            skuId,
            sku: stateFromStores,
            isPurchaseDisabled,
            giftOptions,
            giftingOrigin,
            analyticsLocations: analyticsLocations2,
          });
        },
      });
      obj5.children = jsx(
        giftingOrigin(obj[19]),
        {
          paymentGateway: GOOGLE,
          orderRequired: enabled,
          skuIds: null,
          isGift: true,
          activeSubscription: null,
          initialExternalGatewayFacet: null,
          onOrderRetryCancellation: null,
          checkoutAnalyticsFields: null,
          analyticsInitialStep: "gift_customization",
          children: null,
        },
        skuId,
      );
      tmp15Result2 = jsx(SceneLoadingIndicator(obj[18]).NativePaymentContextProvider, {
        skuIDs: [],
        activeSubscription: null,
        children: null,
      });
      const tmp3Result2 = giftingOrigin(obj[19]);
    }
  }
  obj3 = skuId(stateFromStores[7]);
}
