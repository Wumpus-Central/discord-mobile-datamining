// === Module 14135: usePremiumSubscriptions ===

// Module 14135 (usePremiumSubscriptions)
import noop from "module_19" /* 19 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import SubscriptionStore from "SubscriptionStore" /* 2185 */;

const require = fn;
const SubscriptionTypes = fn(1082).SubscriptionTypes;
const size = fn(2);
const result = size.fileFinishedImporting("modules/billing/hooks/usePremiumSubscriptions.tsx");

export default function usePremiumSubscriptions(subscriptionFilter) {
  subscriptionFilter = subscriptionFilter.subscriptionFilter;
  let stateFromStores;
  items = [SubscriptionStore];
  stateFromStores = subscriptionFilter(stateFromStores[4]).useStateFromStores(items, () => subscriptions.getSubscriptions(true));
  const items1 = [stateFromStores, subscriptionFilter];
  const memo = noop.useMemo(() => {
    if (null == stateFromStores) {
      items = [];
    } else {
      const _Object = Object;
      const values = Object.values(tmp);
      items = values.filter((type) => {
        let tmp = type.type === constants.PREMIUM;
        if (tmp) {
          tmp = type.userId === id.getId();
        }
        if (tmp) {
          let tmp5 = null != subscriptionFilter;
          if (tmp5) {
            tmp5 = !tmp3(type);
          }
          tmp = !tmp5;
        }
        return tmp;
      });
    }
    return items;
  }, items1);
  const sorted = memo.sort((paymentGateway, paymentGateway2) => {
    let num = paymentGateway.paymentGateway;
    if (num == null) {
      num = 0;
    }
    let num2 = paymentGateway2.paymentGateway;
    if (num2 == null) {
      num2 = 0;
    }
    let num3 = -1;
    if (num >= num2) {
      let num4 = 0;
      if (num > num2) {
        num4 = 1;
      }
      num3 = num4;
    }
    return num3;
  });
  return memo;
};