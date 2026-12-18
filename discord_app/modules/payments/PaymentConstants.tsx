// discord_app/modules/payments/PaymentConstants.tsx
import size from "../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/payments/PaymentConstants.tsx");

export const CustomCheckoutFlow = {
  MOBILE_WEB_REDIRECT_CHECKOUT: "mobile_web_redirect_checkout",
  META_QUEST_WEB_REDIRECT_CHECKOUT: "meta_quest_web_redirect_checkout",
  DEV_STORYBOOK_CHECKOUT: "dev_storybook_checkout",
};
export const MobileWebRedirectCheckoutDeepLinkActions = {
  PREMIUM_CHECKOUT_SUCCESS: "premium_checkout_success",
  PREMIUM_SUBSCRIPTION_UPDATE: "premium_subscription_update",
  GUILD_BOOST_CHECKOUT_SUCCESS: "guild_boost_checkout_success",
  DEFAULT: "default",
};
export const MobileWebRedirectCheckoutDeepLinkQueryKeys = {
  FLOW_TYPE: "flow_type",
  DEEP_LINK_ACTION: "deep_link_action",
  GUILD_ID: "guild_id",
};
export const EUR_TO_HRK_CONVERSION_RATE = 7.5345;
export const OrderStatus = {
  UNSPECIFIED: 0,
  [0]: "UNSPECIFIED",
  DRAFT: 1,
  [1]: "DRAFT",
  SIGNED: 2,
  [2]: "SIGNED",
  DISCARDED: 3,
  [3]: "DISCARDED",
  SIGNING_IN_PROGRESS: 4,
  [4]: "SIGNING_IN_PROGRESS",
  SIGNING_FAILED: 5,
  [5]: "SIGNING_FAILED",
};
export const ItemPurchaseType = {
  UNSPECIFIED: 0,
  [0]: "UNSPECIFIED",
  ONE_TIME: 1,
  [1]: "ONE_TIME",
  SUBSCRIPTION: 2,
  [2]: "SUBSCRIPTION",
};
export const PricingOption = { FIAT: 1, [1]: "FIAT", ORBS: 2, [2]: "ORBS", SPLIT_FIAT_ORBS: 3, [3]: "SPLIT_FIAT_ORBS" };
export const OrderSummaryLineType = {
  ITEM: 1,
  [1]: "ITEM",
  DISCOUNT: 2,
  [2]: "DISCOUNT",
  TAX: 3,
  [3]: "TAX",
  GIFT_CARD_ADJUSTMENT: 4,
  [4]: "GIFT_CARD_ADJUSTMENT",
  ORBS_ADJUSTMENT: 5,
  [5]: "ORBS_ADJUSTMENT",
};
export const OrderClientErrorCode = {
  SMITE_TOKEN_AUTHORIZATION_REQUIRED: 1003,
  [1003]: "SMITE_TOKEN_AUTHORIZATION_REQUIRED",
  UNKNOWN_ERROR_CODE: 9999,
  [9999]: "UNKNOWN_ERROR_CODE",
};
