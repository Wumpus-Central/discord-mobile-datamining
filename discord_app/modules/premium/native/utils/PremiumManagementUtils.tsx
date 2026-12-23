// discord_app/modules/premium/native/utils/PremiumManagementUtils.tsx
import LoggerDefault from "../../../debug/Logger.tsx";
import jsxProd from "../../../../../_runtime/react/00021_jsxProd.js";
import Constants from "../../../../Constants.tsx";
import Constants2 from "../../../../../discord_common/js/shared/Constants.tsx";
import util from "../../../../intl/index.native.tsx";
import actions_AlertActionCreatorsDefault from "../../../../actions/native/AlertActionCreators.tsx";
import BillingStandaloneNativeUtils from "../../../payments/native/utils/BillingStandaloneNativeUtils.tsx";
import size from "../../../../../_runtime/metro/00002__.js";

const require = globalThis.__r;

function defaultMobileWebNitroManagementSuccessCallback() {
  return logger.log("Successfully opened mobile web Nitro Management page");
}
function defaultMobileWebNitroManagementFailureCallback(arg0) {
  logger.error("Failed to open mobile web Nitro Management page, error response: ", arg0);
  const obj2 = { title: null, body: null, hideActionSheet: true };
  const intl = util.intl;
  obj2.title = intl.string(util.t.NrBVjw);
  const intl2 = util.intl;
  obj2.body = intl2.string(util.t["gD+grx"]);
  actions_AlertActionCreatorsDefault.show(obj2);
}
const SubscriptionStatusTypes = Constants.SubscriptionStatusTypes;
let closure_4 = Constants2.PaymentGatewayToFriendlyName;
const jsx = jsxProd.jsx;
const logger = new LoggerDefault("PremiumManagementUtils");
const PremiumManagementMethod = {
  IN_APP: "manage_in_app",
  IN_EXTERNAL_MOBILE_PAYMENT_GATEWAY: "manage_in_external_mobile_payment_gateway",
  IN_WEB: "manage_in_web",
};
let result = size.fileFinishedImporting("modules/premium/native/utils/PremiumManagementUtils.tsx");

export const MobileWebDestinationTypes = { PREMIUM_MANAGEMENT: "premium_management" };
export { PremiumManagementMethod };
export function getPremiumManagementMethod(isOnPlatformMatchingExternalPaymentGateway) {
  if (null == isOnPlatformMatchingExternalPaymentGateway) {
    return null;
  } else if (isOnPlatformMatchingExternalPaymentGateway.isOnPlatformMatchingExternalPaymentGateway) {
    let IN_WEB = obj.IN_APP;
  } else {
    if (isOnPlatformMatchingExternalPaymentGateway.isPurchasedExternally) {
      if (null != isOnPlatformMatchingExternalPaymentGateway.paymentGateway) {
        IN_WEB = obj.IN_EXTERNAL_MOBILE_PAYMENT_GATEWAY;
      }
    }
    IN_WEB = obj.IN_WEB;
  }
}
export function getExternalManagementMessage(subscription, arg1) {
  let tmp = arg1;
  if (arg1 === undefined) {
    tmp = null;
  }
  _require = tmp;
  if (null == subscription) {
    if (null != null) {
      if (null !== obj.IN_APP) {
        if (obj8.isIOS()) {
          const intl2 = tmp15(1114).intl;
          let stringResult = intl2.string(tmp15(1114).t.ccGCTu);
        } else {
          const tmp15Result = tmp15(1634);
          const intl = tmp15(1114).intl;
          const string = intl.string;
          const t = tmp15(1114).t;
          if (isMetaQuestResult) {
            stringResult = string(t.OPUqI3);
          } else {
            stringResult = string(t.wuQpJD);
          }
          isMetaQuestResult = tmp15(1634).isMetaQuest();
        }
        if (null === tmp14.IN_EXTERNAL_MOBILE_PAYMENT_GATEWAY) {
          if (null != subscription) {
            if (null != subscription.paymentGateway) {
              const intl6 = tmp15(1114).intl;
              obj = { mobilePlatform: stringResult, externalPaymentGateway: closure_4[subscription.paymentGateway] };
              return intl6.formatToPlainString(tmp15(1114).t.cFZnqX, obj);
            }
          }
        }
        if (null === tmp14.IN_WEB) {
          if (null != tmp) {
            if (tmp.shouldAllowExternalManagement) {
              if (!tmp15Result3.isIOS()) {
                tmp15(1634);
              }
              let status;
              if (subscription != null) {
                status = subscription.status;
              }
              if (tmp.returnCtaAsComponent) {
                let obj2 = {
                  containerStyle: { justifyContent: "flex-start" },
                  onPress() {
                    if (null != _null) {
                      const obj = BillingStandaloneNativeUtils;
                      const obj2 = { loadId: _null.loadId };
                      const tmp4 =
                        null != _null.onSuccessCallback
                          ? _null.onSuccessCallback
                          : defaultMobileWebNitroManagementSuccessCallback;
                      const tmp5 =
                        null != _null.onFailureCallback
                          ? _null.onFailureCallback
                          : defaultMobileWebNitroManagementFailureCallback;
                      const result = obj.goToStandaloneNitroManagementFromMobileApp(
                        "premium_external_management",
                        obj2,
                        tmp4,
                        tmp5,
                      );
                    }
                  },
                  text: null,
                  variant: "body-sm/semibold",
                };
                const intl5 = tmp15(1114).intl;
                const t2 = tmp15(1114).t;
                obj2.text = intl5.string(tmp10 ? t2.tqSSSA : t2["olSp/D"]);
                jsx(tmp15(10552).LinkButton, {
                  containerStyle: { justifyContent: "flex-start" },
                  onPress() {
                    if (null != _null) {
                      const obj = BillingStandaloneNativeUtils;
                      const obj2 = { loadId: _null.loadId };
                      const tmp4 =
                        null != _null.onSuccessCallback
                          ? _null.onSuccessCallback
                          : defaultMobileWebNitroManagementSuccessCallback;
                      const tmp5 =
                        null != _null.onFailureCallback
                          ? _null.onFailureCallback
                          : defaultMobileWebNitroManagementFailureCallback;
                      const result = obj.goToStandaloneNitroManagementFromMobileApp(
                        "premium_external_management",
                        obj2,
                        tmp4,
                        tmp5,
                      );
                    }
                  },
                  text: null,
                  variant: "body-sm/semibold",
                });
              } else {
                function manageExternalNitroSubscription() {
                  if (null != _null) {
                    const obj = BillingStandaloneNativeUtils;
                    const obj2 = { loadId: _null.loadId };
                    const tmp4 =
                      null != _null.onSuccessCallback
                        ? _null.onSuccessCallback
                        : defaultMobileWebNitroManagementSuccessCallback;
                    const tmp5 =
                      null != _null.onFailureCallback
                        ? _null.onFailureCallback
                        : defaultMobileWebNitroManagementFailureCallback;
                    return obj.goToStandaloneNitroManagementFromMobileApp(
                      "premium_external_management",
                      obj2,
                      tmp4,
                      tmp5,
                    );
                  }
                }
                const intl4 = tmp15(1114).intl;
                const obj3 = { manageExternalNitroSubscription };
                return intl4.format(tmp15(1114).t.IERwUb, obj3);
              }
              tmp10 =
                status === SubscriptionStatusTypes.CANCELED ||
                status === SubscriptionStatusTypes.PAUSE_PENDING ||
                status === SubscriptionStatusTypes.PAST_DUE;
              tmp15Result3 = tmp15(1383);
            }
          }
          const intl3 = tmp15(1114).intl;
          const obj4 = { mobilePlatform: stringResult };
          return intl3.formatToPlainString(tmp15(1114).t.CnoyAN, obj4);
        } else {
          return null;
        }
        obj8 = require("PlatformUtils");
      }
    }
    return null;
  } else if (subscription.isOnPlatformMatchingExternalPaymentGateway) {
    let IN_WEB = obj.IN_APP;
  } else {
    if (subscription.isPurchasedExternally) {
      if (null != subscription.paymentGateway) {
        IN_WEB = obj.IN_EXTERNAL_MOBILE_PAYMENT_GATEWAY;
      }
    }
    IN_WEB = obj.IN_WEB;
  }
}
