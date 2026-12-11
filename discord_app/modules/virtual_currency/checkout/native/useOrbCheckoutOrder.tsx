// discord_app/modules/virtual_currency/checkout/native/useOrbCheckoutOrder.tsx
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = fn;
const ItemPurchaseType = fn(5988).ItemPurchaseType;
const PaymentGateways = fn(1082).PaymentGateways;
const size = fn(2);
let result = size.fileFinishedImporting("modules/virtual_currency/checkout/native/useOrbCheckoutOrder.tsx");

export function useOrbCheckoutOrder(skuId) {
  skuId = skuId.skuId;
  c2 = undefined;
  _slicedToArray = undefined;
  noop = undefined;
  const order = _slicedToArray(noop.useState(null), 2);
  closure_1 = order[1];
  [tmp3, c2] = noop.useState(true);
  const createOrderError = _slicedToArray(noop.useState(null), 2);
  closure_3 = createOrderError[1];
  _slicedToArray = noop.useRef(false);
  noop = noop.useRef(null);
  closure_6 = noop.useRef(false);
  closure_7 = noop.useRef(false);
  const onSignFailure = noop.useCallback((current) => {
    closure_5.current = current;
    closure_1(current);
  }, []);
  items = [skuId, onSignFailure];
  const markCheckoutSucceeded = noop.useCallback(() => {
    closure_6.current = true;
  }, []);
  const effect = noop.useEffect(() => {
    closure_0 = async function _createOrbOrder() {
      if (c5 === 2) {
        c5 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp7 === 3) {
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
          c5 = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_1 = tmp4;
              skuId = tmp8;
              closure_128_0 = undefined;
              c3 = 2;
              const obj4 = { orderLineItems: null, paymentGateway: null, isGift: false };
              const obj7 = { sku_id: skuId, quantity: 1, purchase_type: constants.ONE_TIME };
              items = [obj7];
              obj4.orderLineItems = items;
              obj4.paymentGateway = constants2.VIRTUAL_CURRENCY;
              c4 = 3;
              c5 = 1;
              const obj8 = { value: skuId(6036).createOrder(obj4), done: false };
              return obj8;
            }
          } else if (1 === tmp8) {
            c3 = 0;
            tmp66(false);
            throw tmp66;
          } else if (2 === tmp8) {
            c3 = 1;
            closure_128_1 = tmp66;
            if (obj5.isExpectedHttpClientError(closure_128_1)) {
              if (closure_128_1 instanceof closure_2_1(5917)) {
                let tmp56 = closure_128_1;
              } else {
                tmp56 = new closure_2_1(5917)(closure_128_1);
              }
              c3(tmp56);
            } else {
              const _Error = Error;
              if (closure_128_1 instanceof Error) {
                let error = closure_128_1;
              } else {
                const _Error2 = Error;
                const _String = String;
                error = new Error(String(closure_128_1));
              }
              const obj9 = { tags: { source: "create_order" }, extra: null };
              const obj10 = { skuId, paymentGateway: null };
              const _String2 = String;
              obj10.paymentGateway = String(constants2.VIRTUAL_CURRENCY);
              obj9.extra = obj10;
              const result = skuId(5054).captureBillingException(error, obj9);
              const obj6 = skuId(5054);
            }
            obj5 = skuId(5054);
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            tmp66(false);
            c5 = 3;
            const obj11 = { value, done: true };
            return obj11;
          } else {
            closure_128_0 = value;
            if (!ref.current) {
              onSignFailure(closure_128_0);
              c3 = 1;
              c3 = 0;
              tmp66(false);
              c5 = 3;
            }
            const obj13 = { checkoutSucceeded: false, order: closure_128_0 };
            skuId(10556).discardDraftOrder(obj13);
            c3 = 0;
            tmp66(false);
            c5 = 3;
            const obj14 = { value: undefined, done: true };
            return obj14;
          }
        } catch (tmp66) {
          if (tmp5 === c3) {
            c5 = tmp3;
            throw tmp66;
          } else if (tmp2 === tmp68) {
            c4 = tmp2;
          } else {
            c4 = tmp;
          }
        }
      }
    };
    if (!ref.current) {
      tmp.current = true;
      (function createOrbOrder() {
        const self = this;
        const apply = closure_0.apply;
        if (typeof apply === "unknown") {
          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
        } else {
          applyArgumentsResult = apply(self, arguments);
        }
        return applyArgumentsResult;
      })();
    }
  }, items);
  const effect1 = noop.useEffect(() => {
    closure_7.current = false;
    return () => {
      closure_1_7.current = true;
      skuId(c2[6]).discardDraftOrder({ checkoutSucceeded: ref2.current, order: ref.current });
    };
  }, []);
  return {
    order: order[0],
    isCreatingOrder,
    createOrderError: createOrderError[0],
    onSignFailure,
    markCheckoutSucceeded,
  };
}
