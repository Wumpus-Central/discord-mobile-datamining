// discord_app/modules/payments/StripeNextAction.tsx
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";

const require = fn;
function handleStripeNextAction() {
  const self = this;
  const apply = closure_7.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_7 = async function _handleStripeNextAction(arg0) {
  if (c5 === 2) {
    c5 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp4 === 3) {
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
          closure_3 = tmp5;
          closure_2 = tmp2;
          closure_130_0 = undefined;
          closure_130_1 = undefined;
          closure_130_2 = undefined;
          ({ client_secret: closure_130_0, instructions_url: closure_130_1 } = closure_0);
          closure_130_2 = closure_1;
          closure_130_3 = undefined;
          let error;
          c4 = 1;
          c5 = 1;
          return { value: "format", done: null };
        }
      } else {
        if (1 === tmp5) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else if (null != closure_130_0) {
            c4 = 2;
            c5 = 1;
            const obj6 = { value: closure_131_0(closure_131_1[1]).getLoadedStripe(closure_130_2), done: false };
            return obj6;
          } else {
            (function openNextActionInstructions(arg0) {
              if (null == arg0) {
                if (typeof closure_1_3 === "function") {
                  const tmp8 = new arg0(
                    "Stripe next action context has no client secret or instructions url",
                    tmp3,
                    arg0,
                  );
                  tmp8.name = "NextActionInstructionsMissing";
                  throw tmp8;
                } else {
                  throw new TypeError("Trying to call a non-function");
                }
              } else {
                const _window = window;
                window.open(arg0);
              }
            })(closure_130_1);
          }
        } else if (2 === tmp5) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj7 = { value, done: true };
            return obj7;
          } else {
            closure_130_3 = value;
            const obj8 = { clientSecret: closure_130_0 };
            c4 = 3;
            c5 = 1;
            const obj9 = { value: closure_130_3.handleNextAction(obj8), done: false };
            return obj9;
          }
        } else if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          error = value.error;
          if (null != error) {
            throw new closure_131_5(error.message);
          }
        }
        c5 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      }
    } catch (tmp22) {
      c5 = tmp;
      throw tmp22;
    }
  }
};
let closure_8 = async function _reopenStripeNextAction(arg0, arg1) {
  let client_secret = arg0;
  closure_1 = arg1;
  c6 = 0;
  c7 = 0;
  c5 = 0;
  return (async (arg0, value) => {
    closure_3 = tmp3;
    if (null == client_secret.client_secret) {
      throw new prototype2();
    }
    await handleStripeNextAction(tmp16, tmp17);
    if (1 === tmp7) {
      c5 = 0;
      closure_130_0 = closure_4;
      const ClientBillingError = closure_131_0(closure_131_1[2]).ClientBillingError;
      ClientBillingError.report({ site: "order_signing_reopen_next_action" }, closure_130_0);
      c7 = 3;
    } else if (arg0 === 1) {
      c7 = 3;
      throw value;
    } else if (arg0 !== 2) {
      c5 = 0;
    }
    return value;
  })();
};
const prototype = function NextActionInstructionsMissingError() {
  const tmp2 = new tmp("Stripe next action context has no client secret or instructions url", new.target);
  tmp2.name = "NextActionInstructionsMissing";
  return tmp2;
}.prototype;
class prototype extends Error {}
const prototype2 = function NextActionClientSecretMissingError() {
  const tmp2 = new tmp("Stripe next action context has no client secret", new.target);
  tmp2.name = "NextActionClientSecretMissing";
  return tmp2;
}.prototype;
class prototype2 extends Error {}
const prototype3 = function StripeNextActionFailedError(arg0) {
  const tmp2 = new tmp(concat(arg0), concat);
  tmp2.name = "StripeNextActionFailed";
  return tmp2;
}.prototype;
class prototype3 extends Error {}
const size = fn(2);
const result = size.fileFinishedImporting("modules/payments/StripeNextAction.tsx");

export { handleStripeNextAction };
export function reopenStripeNextAction() {
  const self = this;
  const apply = closure_8.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
