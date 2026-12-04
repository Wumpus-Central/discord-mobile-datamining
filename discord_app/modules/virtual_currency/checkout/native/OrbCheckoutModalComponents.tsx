// discord_app/modules/virtual_currency/checkout/native/OrbCheckoutModalComponents.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import shared from "../../../../design/shared.tsx";
import Stack_Stack from "../../../../design/components/Stack/native/Stack.native.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import components_Button_Button from "../../../../design/components/Button/native/Button.native.tsx";
import useThemeDefault from "../../../../hooks/useTheme.tsx";
import CircleErrorIcon from "../../../../design/components/Icon/native/redesign/generated/CircleErrorIcon.tsx";
import OrbCheckoutUtils from "../OrbCheckoutUtils.tsx";
import OrbsIcon from "../../../../design/components/Icon/native/redesign/generated/OrbsIcon.tsx";
import SKUPreviewDefault from "../../../skus/native/SKUPreview.tsx";
import CollectiblesShopCheckoutDetailsDefault from "../../../collectibles/native/CollectiblesShopCheckoutDetails.tsx";
import OrbCheckoutAmountTagDefault from "../../native/OrbCheckoutAmountTag.tsx";
import OrbCheckoutModalContext from "../OrbCheckoutModalContext.tsx";
import useVirtualCurrencyBalance from "../../hooks/useVirtualCurrencyBalance.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import CollectiblesCategoryStore from "../../../collectibles/CollectiblesCategoryStore.tsx";
import SKUStore from "../../../../stores/game_store/SKUStore.tsx";

require = fn;
function GenericOrbCheckoutPurchaseItem(arg0) {
  ({ sku, orbPriceAmount } = arg0);
  const tmp = closure_12();
  const intl = util.intl;
  let str = orbPriceAmount;
  if (orbPriceAmount == null) {
    str = "";
  }
  const obj = {
    style: null,
    accessible: true,
    accessibilityLabel: "" + sku.name + ", " + intl.formatToPlainString(util.t.W4DfeF, { orbAmount: str }),
    children: null,
  };
  items = [,];
  ({ rowDetailsContainer: arr[0], skuDetailsContainer: arr[1] } = tmp);
  obj.style = items;
  const obj2 = { sku, size: nativeDefault.space.PX_64 };
  const items1 = [refs(SKUPreviewDefault, obj2), ,];
  const obj3 = {
    style: tmp.skuDetails,
    children: refs(Text_Text.Text, { variant: "body-md/semibold", children: sku.name }),
  };
  items1[1] = refs(React4, obj3);
  items1[2] = refs(OrbCheckoutAmountTagDefault, { orbAmount: orbPriceAmount });
  obj.children = items1;
  return closure_1_11(React4, obj);
}
get_ActivityIndicator = fn(17);
({ View: closure_4, ActivityIndicator: hasOwnProperty } = get_ActivityIndicator);
const SKUProductLines = fn(1071).SKUProductLines;
const isFractionalPremiumSku = fn(1073).isFractionalPremiumSku;
const jsxProd = fn(21);
({ jsx: closure_10, jsxs: closure_11 } = jsxProd);
const createStyles = fn(5218);
let obj2 = {
  topRowWrapper: { width: "100%", marginBottom: 10 },
  rowWrapper: { width: "100%", marginVertical: 10 },
  rowDetailsContainer: {
    borderRadius: nativeDefault.radii.lg,
    backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
    padding: nativeDefault.space.PX_16,
  },
  orbPaymentSourceDetails: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  sectionTitle: null,
  spinner: null,
  skuDetailsContainer: null,
  skuDetails: null,
  errorCard: null,
};
let obj3 = {
  borderRadius: nativeDefault.radii.lg,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
  padding: nativeDefault.space.PX_16,
};
obj2.sectionTitle = { marginBottom: nativeDefault.space.PX_8 };
let obj4 = { marginBottom: nativeDefault.space.PX_8 };
obj2.spinner = { paddingVertical: nativeDefault.space.PX_16, alignItems: "center" };
let obj5 = { paddingVertical: nativeDefault.space.PX_16, alignItems: "center" };
obj2.skuDetailsContainer = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_16 };
obj2.skuDetails = { flex: 1 };
let obj6 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_16 };
obj2.errorCard = {
  borderRadius: nativeDefault.radii.sm,
  padding: nativeDefault.space.PX_12,
  backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_CRITICAL,
};
let closure_12 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/virtual_currency/checkout/native/OrbCheckoutModalComponents.tsx");

export function OrbCheckoutErrorCard(children) {
  const obj = { style: closure_12().errorCard, children: null };
  const obj2 = { direction: "horizontal", spacing: 8, align: "flex-start", children: null };
  items = [
    refs(CircleErrorIcon.CircleErrorIcon, { size: "sm", color: "mobile-text-heading-primary" }),
    refs(Text_Text.Text, { variant: "body-sm/medium", color: "mobile-text-heading-primary", children: children.error }),
  ];
  obj2.children = items;
  obj.children = closure_1_11(Stack_Stack.Stack, obj2);
  return refs(React4, obj);
}
export function OrbCheckoutOrderSummary(skuId) {
  skuId = skuId.skuId;
  const orbPriceAmount = skuId.orbPriceAmount;
  const tmp = closure_12();
  if (obj.useOrbCheckoutModalContext().isOrdersCheckout) {
    const tmp4 = orbPriceAmount;
  }
  obj = skuId(14642);
  items = [SKUStore];
  const items1 = [skuId];
  const stateFromStores = skuId(563).useStateFromStores(items, () => SKUStore.get(skuId), items1);
  const tmp2Result = skuId(563);
  const items2 = [CollectiblesCategoryStore];
  const items3 = [skuId];
  let productLine;
  const stateFromStores1 = skuId(563).useStateFromStores(
    items2,
    () => CollectiblesCategoryStore.getProduct(skuId),
    items3,
  );
  if (stateFromStores != null) {
    productLine = stateFromStores.productLine;
  }
  let tmp8 = productLine === SKUProductLines.COLLECTIBLES;
  if (!tmp8) {
    tmp8 = isFractionalPremiumSku(skuId);
  }
  const tmp2Result3 = skuId(563);
  const mobileCheckoutFlow = skuId(14645).getMobileCheckoutFlow({
    sku: stateFromStores,
    product: stateFromStores1,
    usesCollectiblesDetails: tmp8,
  });
  const obj2 = { style: tmp.topRowWrapper, children: null };
  const obj3 = {
    variant: "heading-xs/semibold",
    color: "mobile-text-heading-primary",
    style: tmp.sectionTitle,
    children: null,
  };
  const intl = tmp2(1113).intl;
  obj3.children = intl.string(skuId(1113).t.hws7bC);
  const items4 = [closure_10(skuId(5736).Heading, obj3)];
  const scenario = mobileCheckoutFlow.scenario;
  if ("collectibles" === scenario) {
    const obj4 = { product: mobileCheckoutFlow.product, useOrbPrice: true, orbPriceAmount: tmp4 };
    let tmp13Result = closure_10(CollectiblesShopCheckoutDetailsDefault, obj4);
  } else if ("commerce" === scenario) {
    const obj5 = { sku: mobileCheckoutFlow.sku, orbPriceAmount };
    tmp13Result = closure_10(GenericOrbCheckoutPurchaseItem, obj5);
  } else {
    tmp13Result = null;
    if ("loading" === scenario) {
      const obj6 = { style: null, children: null };
      const items5 = [,];
      ({ rowDetailsContainer: arr6[0], spinner: arr6[1] } = tmp);
      obj6.style = items5;
      obj6.children = closure_10(closure_5, { size: "small" });
      tmp13Result = closure_10(closure_4, obj6);
    }
  }
  items4[1] = tmp13Result;
  obj2.children = items4;
  return closure_11(closure_4, obj2);
}
export function OrbCheckoutPaymentSourceDetails(orbBalance) {
  orbBalance = orbBalance.orbBalance;
  const tmp = closure_12();
  if (null == orbBalance) {
    const intl2 = util.intl;
    let stringResult = intl2.string(util.t.cKwv4k);
    let tmp5 = require;
  } else {
    const intl = util.intl;
    const obj = { balance: orbBalance };
    stringResult = intl.formatToPlainString(util.t.zPaLL9, obj);
    tmp5 = require;
  }
  const obj2 = { style: tmp.rowWrapper, children: null };
  const obj3 = {
    variant: "heading-xs/semibold",
    color: "mobile-text-heading-primary",
    style: tmp.sectionTitle,
    children: null,
  };
  const intl3 = tmp5(1113).intl;
  obj3.children = intl3.string(tmp5(1113).t["zLch/S"]);
  items = [refs(tmp5(5736).Heading, obj3)];
  const obj4 = { style: null, accessible: true, accessibilityLabel: stringResult, children: null };
  const items1 = [,];
  ({ rowDetailsContainer: arr2[0], orbPaymentSourceDetails: arr2[1] } = tmp);
  obj4.style = items1;
  const obj5 = { variant: "body-md/medium", color: "mobile-text-heading-primary", children: null };
  const intl4 = tmp5(1113).intl;
  obj5.children = intl4.string(tmp5(1113).t.y0WGqP);
  const items2 = [refs(tmp5(5736).Text, obj5), refs(OrbCheckoutAmountTagDefault, { orbAmount: orbBalance })];
  obj4.children = items2;
  items[1] = closure_1_11(React4, obj4);
  obj2.children = items;
  return closure_1_11(React4, obj2);
}
export function OrbCheckoutLegalFinePrint() {
  skuId = skuId(14642).useOrbCheckoutModalContext().skuId;
  items = [skuId];
  const children = noop.useMemo(() => OrbCheckoutUtils.getOrbCheckoutDisclaimerMessage(skuId), items);
  return closure_10(skuId(5736).Text, { variant: "footnote/normal", color: "text-muted", children });
}
export function OrbCheckoutPurchaseButton(onPress) {
  const tmp2 = useThemeDefault();
  const orbCheckoutModalContext = OrbCheckoutModalContext.useOrbCheckoutModalContext();
  ({ isRedeeming, orbChargeAmount, isCreatingOrder, blockingConstraintReasonCode } = orbCheckoutModalContext);
  const virtualCurrencyBalance = useVirtualCurrencyBalance.useVirtualCurrencyBalance();
  if (!isRedeeming) {
    isRedeeming = isCreatingOrder;
  }
  let str = "primary";
  if (tmp3Result.isThemeDark(tmp2)) {
    str = "primary-overlay";
  }
  const obj3 = {
    variant: str,
    size: "lg",
    text: null,
    icon: null,
    iconPosition: "start",
    loading: null,
    onPress: null,
    disabled: null,
  };
  const intl = util.intl;
  obj3.text = intl.string(util.t["zLch/S"]);
  tmp3Result = shared;
  let str2 = "control-primary-text-default";
  if (tmp3Result2.isThemeDark(tmp2)) {
    str2 = "control-overlay-primary-text-default";
  }
  obj3.icon = refs(OrbsIcon.OrbsIcon, { size: "md", color: str2 });
  obj3.loading = isRedeeming;
  obj3.onPress = onPress.onPress;
  if (!isRedeeming) {
    isRedeeming = null == orbChargeAmount;
  }
  if (!isRedeeming) {
    isRedeeming = null == virtualCurrencyBalance;
  }
  if (!isRedeeming) {
    isRedeeming = virtualCurrencyBalance < orbChargeAmount;
  }
  if (!isRedeeming) {
    isRedeeming = null != blockingConstraintReasonCode;
  }
  obj3.disabled = isRedeeming;
  return refs(components_Button_Button.Button, obj3);
}
