// === Module 10343: UndoPendingPlanChangeButton ===

// Module 10343 (UndoPendingPlanChangeButton)
import nativeDefault from "native" /* 575 */;
import v1 from "v1" /* 1271 */;
import BillingActionCreators from "BillingActionCreators" /* 10253 */;
import _slicedToArray from "module_32" /* 32 */;
import asyncGeneratorStep from "asyncGeneratorStep" /* 5 */;
import noop from "module_19" /* 19 */;

require = fn;
let closure_10 = async function _undoPendingPlanChange(arg0) {
  closure_2 = tmp4;
  ({ id: obj13.subscriptionId, items } = closure_0);
  await BillingActionCreators.modifyGenericSubscription({ requestIdentifier: v1.v4(), subscriptionId: null, items: items.map((planId) => ({ planId: planId.planId, quantity: planId.quantity })) });
  if (1 === tmp8) {
    c4 = 2;
    const subscriptions = closure_130_0(closure_130_2[13]).fetchSubscriptions();
    c5 = 4;
    c6 = 1;
    closure_130_0(closure_130_2[13]);
  } else {
    if (2 === tmp8) {
      c4 = 0;
      closure_129_0 = closure_3;
      const result = closure_130_0(closure_130_2[14]).captureBillingException(closure_129_0, { tags: { source: "acomUndoPendingPlanChangeFetchSubscriptions" } });
      c6 = 3;
      closure_130_0(closure_130_2[14]);
    } else if (3 === tmp8) {
      if (arg0 === 1) {
        c6 = 3;
        throw value;
      } else if (arg0 !== 2) {
        let isPaymentsBlocked = value.failureReason !== closure_130_0(closure_130_2[8]).SubscriptionPurchaseFailureReason.CANNOT_MAKE_REQUEST;
        if (!isPaymentsBlocked) {
          isPaymentsBlocked = closure_130_0(closure_130_2[10]).getIsPaymentsBlocked();
          closure_130_0(closure_130_2[10]);
        }
        if (!isPaymentsBlocked) {
          const obj11 = { title: null, body: null, isDismissable: true };
          const intl = closure_130_0(closure_130_2[12]).intl;
          obj11.title = intl.string(closure_130_0(closure_130_2[12]).t.zrhHH3);
          const intl2 = closure_130_0(closure_130_2[12]).intl;
          obj11.body = intl2.string(closure_130_0(closure_130_2[12]).t.PjfUXe);
          closure_130_1(closure_130_2[11]).show(obj11);
          closure_130_1(closure_130_2[11]);
        }
        c4 = 0;
      }
    } else if (arg0 === 1) {
      c6 = 3;
      throw value;
    } else if (arg0 !== 2) {
      c4 = 0;
    }
    c4 = 0;
    c6 = 3;
    return { value, done: true };
  }
  return value;
};
const View = fn(17).View;
const SubscriptionStatusTypes = fn(1071).SubscriptionStatusTypes;
const jsx = fn(21).jsx;
const createStyles = fn(5242);
let obj2 = { container: { alignSelf: "flex-start", marginTop: nativeDefault.space.PX_8 } };
let closure_9 = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting("modules/premium/native/UndoPendingPlanChangeButton.tsx");

export default function UndoPendingPlanChangeButton(subscription) {
  subscription = subscription.subscription;
  c1 = undefined;
  dependencyMap = async function _handleUndo() {
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp6 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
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
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_0 = tmp3;
            importDefault(true);
            c3 = 1;
            c1 = 2;
            c4 = 1;
            const obj4 = {
              value: (function undoPendingPlanChange() {
                        const self = this;
                        const apply = closure_1_10.apply;
                        if (typeof apply === "unknown") {
                          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                        } else {
                          applyArgumentsResult = apply(self, arguments);
                        }
                        return applyArgumentsResult;
                      })(subscription),
              done: false
            };
            return obj4;
          }
        } else if (1 === tmp7) {
          c3 = 0;
          closure_128_1(false);
          throw closure_2;
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 0;
          closure_128_1(false);
          c4 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          c3 = 0;
          closure_128_1(false);
          c4 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp22) {
        closure_2 = tmp22;
        if (tmp4 === c3) {
          c4 = tmp2;
          throw tmp22;
        } else {
          c1 = tmp;
        }
      }
    }
  };
  const tmp = closure_9();
  [tmp3, c1] = noop.useState(false);
  const tmp2 = _slicedToArray(noop.useState(false), 2);
  const appleSubscriptionOwnership = subscription(10338).useAppleSubscriptionOwnership(subscription);
  if (subscription.isACOM) {
    if (null != subscription.renewalMutations) {
      if (subscription.isOnPlatformMatchingExternalPaymentGateway) {
        if (subscription.status !== SubscriptionStatusTypes.BILLING_RETRY) {
          if (!tmp7) {
            let obj2 = { style: tmp.container, children: null };
            let obj3 = {
              onPress: function handleUndo() {
                          const self = this;
                          const apply = closure_2.apply;
                          if (typeof apply === "unknown") {
                            let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                          } else {
                            applyArgumentsResult = apply(self, arguments);
                          }
                          return applyArgumentsResult;
                        },
              variant: "secondary",
              text: null,
              size: "sm",
              disabled: null,
              loading: null
            };
            const intl = tmp4(1113).intl;
            obj3.text = intl.string(tmp4(1113).t.KyUKhT);
            obj3.disabled = tmp3;
            obj3.loading = tmp3;
            obj2.children = jsx(tmp4(5776).Button, {
              onPress: function handleUndo() {
                          const self = this;
                          const apply = closure_2.apply;
                          if (typeof apply === "unknown") {
                            let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                          } else {
                            applyArgumentsResult = apply(self, arguments);
                          }
                          return applyArgumentsResult;
                        },
              variant: "secondary",
              text: null,
              size: "sm",
              disabled: null,
              loading: null
            });
            return <View style={tmp.container}>{null}</View>;
          }
        }
      }
    }
  }
  return null;
};