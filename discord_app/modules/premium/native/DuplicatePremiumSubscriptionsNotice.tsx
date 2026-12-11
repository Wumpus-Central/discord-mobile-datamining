// discord_app/modules/premium/native/DuplicatePremiumSubscriptionsNotice.tsx
import DuplicatePremiumSubscriptionsUtils from "../DuplicatePremiumSubscriptionsUtils.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../_runtime/metro/00019__.js";
import ApplePurchasesStore from "../../billing/native/ApplePurchasesStore.tsx";

const require = globalThis.__r;

require = fn;
let closure_8 = async function _openAppleSubscriptionManagement(arg0) {
  closure_2 = tmp3;
  closure_1 = tmp20;
  closure_129_0 = closure_0;
  await require("IAPUtils").manageSubscription();
  if (1 === tmp7) {
    c3 = 0;
    closure_130_1(closure_130_2[6]).openURL(
      closure_130_0(closure_130_2[7]).getExternalSubscriptionMethodUrl(
        closure_129_0.paymentGateway,
        "SUBSCRIPTION_MANAGEMENT",
      ),
    );
    c5 = 3;
    closure_130_0(closure_130_2[7]);
    closure_130_1(closure_130_2[6]);
  } else if (arg0 === 1) {
    c5 = 3;
    throw value;
  } else if (arg0 !== 2) {
    c3 = 0;
  }
  return value;
};
const HelpdeskArticles = fn(1071).HelpdeskArticles;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/premium/native/DuplicatePremiumSubscriptionsNotice.tsx");

export default function DuplicatePremiumSubscriptionsNotice() {
  const obj = { subscriptionFilter: null };
  const tmp = memo;
  const tmp3 = memo(stateFromStores[8]);
  obj.subscriptionFilter = require("DuplicatePremiumSubscriptionsUtils").isViewablePremiumSubscription;
  const tmp4Result = memo(stateFromStores[10])(obj);
  _require = tmp4Result;
  items = [tmp4Result];
  memo = noop.useMemo(() => DuplicatePremiumSubscriptionsUtils.getAppleSubscriptionsWithDuplicates(closure_0), items);
  const tmp4 = memo(stateFromStores[10]);
  const items1 = [ApplePurchasesStore];
  const items2 = [memo];
  stateFromStores = require("initialize").useStateFromStores(
    items1,
    () =>
      DuplicatePremiumSubscriptionsUtils.getAppleSubscriptionForManagement(memo, (prop) =>
        closure_1_5.hasOwnership(prop),
      ),
    items2,
  );
  let tmp13Result = null;
  const obj2 = require("initialize");
  const appleSubscriptionOwnership = require("useAppleSubscriptionOwnership").useAppleSubscriptionOwnership(
    stateFromStores,
  );
  const obj3 = require("useAppleSubscriptionOwnership");
  memo(stateFromStores[14])(
    null != stateFromStores,
    tmp3(memo(stateFromStores[9]).MOBILE_PREMIUM_DUPLICATE_SUBSCRIPTIONS_NOTICE).analyticsLocations,
  );
  if (null != stateFromStores) {
    const obj4 = { type: "critical", role: "none", title: null, message: null, action: null };
    const intl = tmp5(tmp2[16]).intl;
    obj4.title = intl.string(tmp5(tmp2[16]).t.jmqTOL);
    const intl2 = tmp5(tmp2[16]).intl;
    const obj5 = { helpCenterLink: tmp(tmp2[17]).getArticleURL(HelpdeskArticles.PREMIUM_DETAILS_CANCEL_SUB) };
    obj4.message = intl2.format(tmp5(tmp2[16]).t.zLZyT6, obj5);
    const tmpResult = tmp(tmp2[17]);
    let tmp15;
    if (tmp5Result.isIOS()) {
      if (!isMismatchResult) {
        const obj6 = { text: null, onPress: null };
        const intl3 = tmp5(tmp2[16]).intl;
        obj6.text = intl3.string(tmp5(tmp2[16]).t.cJ6rdY);
        obj6.onPress = function onPress() {
          return (function openAppleSubscriptionManagement() {
            const self = this;
            const apply = closure_1_8.apply;
            if (typeof apply === "unknown") {
              let applyArgumentsResult = HermesBuiltin.applyArguments(self);
            } else {
              applyArgumentsResult = apply(self, arguments);
            }
            return applyArgumentsResult;
          })(stateFromStores);
        };
        tmp15 = obj6;
      }
    }
    obj4.action = tmp15;
    tmp13Result = jsx(tmp5(tmp2[15]).InlineNotice, {
      type: "critical",
      role: "none",
      title: null,
      message: null,
      action: null,
    });
    tmp5Result = tmp5(tmp2[18]);
  }
  return tmp13Result;
}
