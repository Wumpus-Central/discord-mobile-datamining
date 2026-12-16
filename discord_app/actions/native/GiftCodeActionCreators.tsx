// discord_app/actions/native/GiftCodeActionCreators.tsx
import asyncRequireImpl from "../../../_runtime/02126_asyncRequireImpl.js";
import ModalActionCreatorsDefault from "../ModalActionCreators.tsx";
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";

require = fn;
function redeemGiftCode() {
  const self = this;
  const apply = closure_7.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_7 = async function _redeemGiftCode(arg0) {
  let onRedeemed = arg0;
  c5 = 0;
  c6 = 0;
  c4 = 0;
  let iter = (async (arg0) => {
    if (c6 === 2) {
      c6 = 3;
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
        c6 = 2;
        if (0 === c5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_2 = tmp3;
            closure_1 = tmp7;
            closure_129_0 = undefined;
            closure_129_1 = undefined;
            onRedeemed = undefined;
            ({ code: closure_129_0, options } = onRedeemed);
            if (options === undefined) {
              options = closure_2_6;
            }
            closure_129_1 = options;
            onRedeemed = onRedeemed.onRedeemed;
            let channelId;
            closure_129_4 = undefined;
            let paymentSource;
            closure_129_6 = undefined;
            closure_129_7 = undefined;
            closure_129_8 = undefined;
            c5 = 1;
            c6 = 1;
            return { value: "format", done: true };
          }
        } else if (1 === tmp7) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            if (obj18.getIsPaymentsBlocked()) {
              closure_130_1(closure_130_2[3])();
              c6 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            } else {
              channelId = closure_129_1.channelId;
              let tmp36 = null;
              if (undefined !== channelId) {
                tmp36 = channelId;
              }
              closure_129_4 = tmp36;
              paymentSource = closure_129_1.paymentSource;
              let tmp41 = null;
              if (undefined !== paymentSource) {
                tmp41 = paymentSource;
              }
              closure_129_6 = tmp41;
              const obj8 = { type: "GIFT_CODE_REDEEM", code: closure_129_0 };
              closure_130_1(closure_130_2[4]).dispatch(obj8);
              c4 = 1;
              const HTTP = closure_130_0(closure_130_2[5]).HTTP;
              const request = {
                url: closure_130_4.GIFT_CODE_REDEEM(closure_129_0),
                body: null,
                oldFormErrors: true,
                rejectWithError: false,
              };
              const obj9 = { channel_id: closure_129_4, payment_source_id: null };
              let id;
              if (closure_129_6 != null) {
                id = closure_129_6.id;
              }
              obj9.payment_source_id = id;
              request.body = obj9;
              c5 = 3;
              c6 = 1;
              const obj10 = { value: HTTP.post(request), done: false };
              return obj10;
            }
            obj18 = closure_130_0(closure_130_2[2]);
          }
        } else if (2 === tmp7) {
          c4 = 0;
          closure_129_9 = closure_3;
          const billingError = new closure_130_0(closure_130_2[7]).BillingError(closure_129_9);
          closure_129_8 = billingError;
          const obj11 = { type: "GIFT_CODE_REDEEM_FAILURE", code: closure_129_0, error: closure_129_8 };
          closure_130_1(closure_130_2[4]).dispatch(obj11);
          const obj4 = closure_130_1(closure_130_2[4]);
          closure_130_1(closure_130_2[6]).track(closure_130_5.OPEN_MODAL, { type: "gift_accept", location: null });
          throw closure_129_8;
        } else if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 0;
          c6 = 3;
          const obj12 = { value, done: true };
          return obj12;
        } else {
          closure_129_7 = value;
          const obj13 = { type: "GIFT_CODE_REDEEM_SUCCESS", code: closure_129_0 };
          closure_130_1(closure_130_2[4]).dispatch(obj13);
          const obj15 = closure_130_1(closure_130_2[4]);
          closure_130_1(closure_130_2[6]).track(closure_130_5.OPEN_MODAL, { type: "gift_accept" });
          if (onRedeemed != null) {
            onRedeemed();
          }
          const obj = { code: closure_129_0, entitlement: closure_129_7 };
          c4 = 0;
          c6 = 3;
          const obj14 = { value: obj, done: true };
          return obj14;
        }
      } catch (tmp62) {
        closure_3 = tmp62;
        if (tmp4 === c4) {
          c6 = tmp2;
          throw tmp62;
        } else {
          c5 = tmp;
        }
      }
    }
  })();
  iter.next();
  return iter;
};
function openGiftCodeRedeemModal(c0, fromServer) {
  ModalActionCreatorsDefault.pushLazy(
    asyncRequireImpl(11929, dependencyMap.paths),
    { code: _require, giftCodeDebugOverride: fromServer },
    "GIFT_CODE_REDEEM_MODAL_KEY",
  );
}
const Constants = fn(1071);
({ Endpoints: closure_4, AnalyticEvents: hasOwnProperty } = Constants);
let closure_6 = Object.freeze({});
const size = fn(2);
const result = size.fileFinishedImporting("actions/native/GiftCodeActionCreators.tsx");

export default { redeemGiftCode, openGiftCodeRedeemModal };
export { redeemGiftCode };
export { openGiftCodeRedeemModal };
