// discord_app/modules/checkout/native/stores/NativeCheckoutStoreProvider.tsx
import SentryUtilsDefault from "../../../../utils/SentryUtils.native.tsx";
import AnalyticsUtilsDefault from "../../../../utils/AnalyticsUtils.tsx";
import v1 from "../../../../../_runtime/01271_v1.js";
import PaymentFlowStartedTriggerPoint from "../../../experiments/trigger_points/PaymentFlowStartedTriggerPoint.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
function NativeCheckoutStoreProvider(children) {
  ({ checkoutInitParameters: require, order } = children);
  ({
    paymentGateway: dependencyMap,
    orderRequired: asyncGeneratorStep,
    onOrderRetryCancellation: _slicedToArray,
    initialSubscriptionFacet: noop,
    checkoutAnalyticsFields: View,
    analyticsInitialStep: closure_7,
  } = children);
  const contextMetadata = order(6718)(() => {
    let id;
    if (order != null) {
      id = order.id;
    }
    if (id == null) {
      id = v1.v4();
    }
    const obj2 = SentryUtilsDefault;
    obj2.addBreadcrumb({ message: "Checkout session ID: " + id });
    const obj3 = { message: "Checkout session ID: " + id };
    return { loadId: id, startTime: Date.now() };
  });
  redux = order(6718)(() => {
    const obj = {};
    const merged = Object.assign(View);
    obj.load_id = contextMetadata.loadId;
    obj.payment_gateway = dependencyMap;
    return obj;
  });
  value = _slicedToArray(
    noop.useState(() =>
      metroImportDefault({
        order,
        checkoutInitParameters,
        contextMetadata,
        analyticsFields,
        paymentGateway: dependencyMap,
        orderRequired,
        onOrderRetryCancellation,
        initialSubscriptionFacet,
      }),
    ),
    1,
  )[0];
  order(5771)(() => {
    if (null != View) {
      const result = PaymentFlowStartedTriggerPoint.trackPaymentFlowStartedAnalyticsAndCTP(closure_9);
      const obj3 = {};
      const merged = Object.assign(closure_9);
      obj3.initial_step = initial_step;
      AnalyticsUtilsDefault.track(AnalyticEvents.PAYMENT_FLOW_LOADED, obj3);
      return () => {
        state = state.getState();
        ({ checkoutSucceeded, purchaseInFlight } = state);
        if (!checkoutSucceeded) {
          checkoutSucceeded = state.checkoutFailed;
        }
        if (!checkoutSucceeded) {
          checkoutSucceeded = purchaseInFlight;
        }
        if (!checkoutSucceeded) {
          order(1258).track(first.PAYMENT_FLOW_CANCELED, analyticsFields);
          const obj = order(1258);
        }
      };
    }
  });
  noop.useRef(null != order);
  items = [order, value];
  const effect = noop.useEffect(() => {
    let current = ref.current;
    if (!current) {
      current = null == order;
    }
    if (!current) {
      state = first.getState();
      state.setOrder(order);
      ref.current = true;
    }
  }, items);
  const items1 = [value];
  const effect1 = noop.useEffect(
    () => () => {
      state = state.getState();
      const orderRecord = state.orderRecord;
      if (null != orderRecord) {
        const obj2 = { checkoutSucceeded: tmp2, order: null };
        ({ id: obj3.id, status: obj3.status } = orderRecord);
        obj2.order = { id: null, status: null };
        checkoutInitParameters(10556).discardDraftOrder(obj2);
        const obj = checkoutInitParameters(10556);
        const obj5 = { id: null, status: null };
      }
    },
    items1,
  );
  return (
    <contextMetadata value={value}>
      <redux.Provider value={value}>{children.children}</redux.Provider>
    </contextMetadata>
  );
}
const View = fn(17).View;
const NativeCheckoutStore = fn(6026);
({
  createNativeStore: metroImportDefault,
  NativeCheckoutStoreContext: closure_8,
  NativeCheckoutStoreContextOrNull: closure_9,
} = NativeCheckoutStore);
const AnalyticEvents = fn(1071).AnalyticEvents;
const ItemPurchaseType = fn(5988).ItemPurchaseType;
const PaymentGateways = fn(1082).PaymentGateways;
const jsx = fn(21).jsx;
const createStyles = fn(5242);
let closure_14 = createStyles.createStyles({
  loadingSpinnerContainer: { display: "flex", alignItems: "center", justifyContent: "center", height: "100%" },
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/checkout/native/stores/NativeCheckoutStoreProvider.tsx");

export default function NativeCheckoutStoreProviderWrapper(isGift) {
  ({ skuIds, paymentGateway } = isGift);
  _require = paymentGateway;
  isGift = isGift.isGift;
  let onOrderCreated = isGift.onOrderCreated;
  const activeSubscription = isGift.activeSubscription;
  const defaultPlans = isGift.defaultPlans;
  const onOrderRetryCancellation = isGift.onOrderRetryCancellation;
  const initialSubscriptionFacet = isGift.initialSubscriptionFacet;
  let flag = isGift.headless;
  ({ orderRequired, children, initialExternalGatewayFacet } = isGift);
  if (flag === undefined) {
    flag = false;
  }
  c9 = undefined;
  let sku_id;
  let mobileStoreFront;
  let callback;
  let callback1;
  ({ checkoutAnalyticsFields, analyticsInitialStep } = isGift);
  const tmp3 = isGift(onOrderCreated[10])(orderRequired);
  closure_7 = tmp3;
  const tmp4 = isGift(onOrderCreated[10])(initialExternalGatewayFacet);
  closure_8 = tmp4;
  const tmp = isGift;
  const tmp5 = callback();
  [tmp7, c9] = defaultPlans(onOrderRetryCancellation.useState(null), 2);
  const tmp8 = defaultPlans(onOrderRetryCancellation.useState(tmp3), 2);
  closure_10 = tmp8[1];
  onOrderRetryCancellation.useRef(false);
  let first = null;
  const tmp6 = defaultPlans(onOrderRetryCancellation.useState(null), 2);
  if (skuIds.length > 0) {
    first = skuIds[0];
  }
  const tmp9Result = isGift(onOrderCreated[10])(first);
  sku_id = tmp9Result;
  if (null == tmp9Result) {
    if (null == defaultPlans) {
      if (tmp3) {
        const _Error = Error;
        throw Error("SkuIDs needs to a specified!");
      }
    }
  }
  let tmp9 = isGift(onOrderCreated[10]);
  mobileStoreFront = tmp(onOrderCreated[11]).useMobileStoreFront();
  const effect = obj.useEffect(() => {
    isGift(onOrderCreated[12]).dispatch({ type: "IAP_CHECKOUT_START" });
    return () => {
      isGift(onOrderCreated[12]).dispatch({ type: "IAP_CHECKOUT_END" });
    };
  }, []);
  activeSubscription(function* (paymentGateway) {
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
      if (paymentGateway === 1) {
        throw value;
      } else if (paymentGateway === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        c4 = 2;
        if (0 === c3) {
          if (paymentGateway === 1) {
            c4 = 3;
            throw value;
          } else if (paymentGateway === 2) {
            c4 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            onOrderCreated = tmp5;
            isGift = tmp2;
            closure_129_0 = undefined;
            closure_129_1 = undefined;
            ({ orderLineItems: closure_129_0, subscriptionFacet: closure_129_1 } = paymentGateway);
            closure_129_2 = undefined;
            c3 = 1;
            c4 = 1;
            return { value: "format", done: null };
          }
        } else if (1 === tmp5) {
          if (paymentGateway === 1) {
            c4 = 3;
            throw value;
          } else if (paymentGateway === 2) {
            c4 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            let country;
            const obj5 = {
              orderLineItems: closure_129_0,
              paymentGateway,
              isGift,
              subscriptionFacet: closure_129_1,
              externalGatewayFacet,
              countryCode: null,
            };
            if (country != null) {
              country = country.country;
            }
            obj5.countryCode = country;
            c3 = 2;
            c4 = 1;
            const obj7 = { value: paymentGateway(onOrderCreated[13]).createOrder(obj5), done: false };
            return obj7;
          }
        } else if (paymentGateway === 1) {
          c4 = 3;
          throw value;
        } else if (paymentGateway === 2) {
          c4 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          closure_129_2 = value;
          _undefined(closure_129_2);
          if (null != onOrderCreated) {
            onOrderCreated(closure_129_2);
          }
          closure_1_10(false);
          c4 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp23) {
        c4 = tmp;
        throw tmp23;
      }
    }
  });
  items = [paymentGateway, onOrderCreated, isGift, mobileStoreFront, tmp4];
  callback = obj.useCallback(function () {
    const self = this;
    const apply = closure_0.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  }, items);
  _require = activeSubscription(function* (arg0) {
    closure_2 = tmp3;
    closure_129_0 = closure_0;
    yield callback(closure_0);
    if (1 === tmp7) {
      c3 = 0;
      const result = closure_0(onOrderCreated[14]).showCheckoutOrderErrorModal(
        () => callback(closure_1_0),
        () => {
          closure_1_10(false);
          closure_1_5();
        },
      );
      c5 = 3;
      closure_0(onOrderCreated[14]);
    } else if (arg0 === 1) {
      c5 = 3;
      throw value;
    } else if (arg0 !== 2) {
      c3 = 0;
    }
    return value;
  });
  let items1 = [callback, onOrderRetryCancellation];
  callback1 = obj.useCallback(function () {
    const self = this;
    const apply = closure_0.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  }, items1);
  const items2 = [
    tmp9Result,
    tmp3,
    callback1,
    defaultPlans,
    mobileStoreFront,
    paymentGateway,
    activeSubscription,
    initialSubscriptionFacet,
  ];
  const effect1 = obj.useEffect(() => {
    if (!ref.current) {
      if (null != mobileStoreFront) {
        if (closure_7) {
          if (null != sku_id) {
            items = [];
            if (null != defaultPlans) {
              if (null != mobileStoreFront) {
                const push = items.push;
                const items1 = [];
                HermesBuiltin.arraySpread(
                  defaultPlans.map((skuId) => ({
                    sku_id: skuId.skuId,
                    subscription_plan_id: skuId.subscriptionPlanId,
                    quantity: skuId.quantity,
                    purchase_type: constants.SUBSCRIPTION,
                  })),
                  0,
                );
                HermesBuiltin.apply(items1, items);
                const obj2 = { subscription_preview: null };
                ({ currency: obj4.currency, country: obj4.country_code } = mobileStoreFront);
                obj2.subscription_preview = { currency: null, country_code: null };
                if (null != activeSubscription) {
                  obj2.subscription_id = activeSubscription.id;
                }
                let tmp9 = obj2;
                if (tmp13) {
                  obj2.subscription_preview.subscription_trial_id =
                    initialSubscriptionFacet.subscription_preview.subscription_trial_id;
                  tmp9 = obj2;
                }
                const obj3 = { currency: null, country_code: null };
                tmp13 =
                  null != initialSubscriptionFacet &&
                  null != initialSubscriptionFacet.subscription_preview.subscription_trial_id;
              }
            } else if (null != sku_id) {
              const obj = { sku_id, quantity: 1, purchase_type: ItemPurchaseType.ONE_TIME };
              items.push(obj);
            }
            tmp.current = true;
            const obj7 = { orderLineItems: items, subscriptionFacet: tmp9 };
            callback1(obj7);
          }
        }
      }
    }
  }, items2);
  if (tmp8[0]) {
    let tmp20 = null;
    if (!flag) {
      let obj2 = {
        style: tmp5.loadingSpinnerContainer,
        children: mobileStoreFront(require("ActivityIndicator/ActivityIndicator").ActivityIndicator, {
          animating: true,
          size: "large",
        }),
      };
      tmp20 = mobileStoreFront(initialSubscriptionFacet, obj2);
    }
    let tmp19 = tmp20;
  } else {
    let obj3 = {
      checkoutInitParameters: null,
      order: null,
      paymentGateway: null,
      onOrderRetryCancellation: null,
      orderRequired: null,
      initialSubscriptionFacet: null,
      checkoutAnalyticsFields: null,
      analyticsInitialStep: null,
      children: null,
    };
    let obj4 = { skuIds, isGift, activeSubscription, referralTrialOfferId: null };
    obj3.checkoutInitParameters = obj4;
    obj3.order = tmp7;
    obj3.paymentGateway = paymentGateway;
    obj3.onOrderRetryCancellation = onOrderRetryCancellation;
    obj3.orderRequired = tmp3;
    obj3.initialSubscriptionFacet = initialSubscriptionFacet;
    obj3.checkoutAnalyticsFields = checkoutAnalyticsFields;
    obj3.analyticsInitialStep = analyticsInitialStep;
    obj3.children = children;
    tmp19 = mobileStoreFront(callback1, obj3);
  }
  return tmp19;
}
