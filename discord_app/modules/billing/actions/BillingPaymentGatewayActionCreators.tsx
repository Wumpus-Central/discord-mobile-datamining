// discord_app/modules/billing/actions/BillingPaymentGatewayActionCreators.tsx
import LoggerDefault from "../../debug/Logger.tsx";
import _modDef38 from "../../../../_runtime/metro/00038__.js";
import DispatcherDefault from "../../../Dispatcher.tsx";
import util from "../../../intl/index.native.tsx";
import BillingSharedActionCreators from "BillingSharedActionCreators.tsx";
import _mod6075 from "../../../../_runtime/metro/06075__.js";
import StripeUtilsAll from "../../../utils/StripeUtils.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";

require = fn;
function dispatchPaymentElementsConfirmationError(message, arg1) {
  let captureException = arg1;
  if (arg1 === undefined) {
    captureException = true;
  }
  let selectedElementType = arg2;
  if (arg2 === undefined) {
    selectedElementType = null;
  }
  let defaultErrorMessage = arg3;
  if (arg3 === undefined) {
    const intl = util.intl;
    defaultErrorMessage = intl.string(util.t.khEaRI);
  }
  return BillingSharedActionCreators.failBillingConfirmation("payment_method_confirmation", message, {
    captureException,
    defaultErrorMessage,
    selectedElementType,
    tags: { flow: "payment_elements" },
  });
}
let closure_13 = async function _createCardToken(arg0, arg1) {
  closure_0 = arg0;
  let element = arg1;
  c4 = 0;
  c5 = 0;
  return (async (arg0, value) => {
    if (c5 === 2) {
      c5 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj4 = { value, done: true };
        return obj4;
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
            const obj5 = { value, done: true };
            return obj5;
          } else {
            c3 = 0;
            closure_2 = tmp2;
            closure_130_0 = undefined;
            let token;
            let error;
            if (null != closure_0) {
              if (null != element) {
                element = element.getElement(_mod6075.CardNumberElement);
                if (null == element) {
                  throw BillingSharedActionCreators.failBillingConfirmation(
                    "payment_method_confirmation",
                    "Unable to load card elements from Stripe",
                  );
                } else {
                  c4 = 1;
                  c5 = 1;
                  const obj8 = { value: closure_0.createToken(element), done: false };
                  return obj8;
                }
              }
            }
            throw BillingSharedActionCreators.failBillingConfirmation(
              "payment_method_confirmation",
              "Stripe or elements not loaded",
            );
          }
        } else if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 3;
          const obj9 = { value, done: true };
          return obj9;
        } else {
          closure_130_0 = value;
          token = closure_130_0.token;
          error = closure_130_0.error;
          if (null != error) {
            throw closure_131_0(closure_131_3[5]).failBillingConfirmation("payment_method_confirmation", error);
          } else if (null == token) {
            throw closure_131_0(closure_131_3[5]).failBillingConfirmation(
              "payment_method_confirmation",
              "token not available with successful stripe call",
            );
          } else {
            c5 = 3;
            const obj = { value: token.id, done: true };
            return obj;
          }
        }
      } catch (tmp22) {
        c5 = tmp;
        throw tmp22;
      }
    }
  })();
};
let closure_14 = async function _confirmEPS() {
  closure_4 = tmp2;
  closure_132_0 = closure_0;
  closure_132_1 = closure_1;
  closure_132_2 = closure_2;
  closure_132_3 = closure_3;
  if (null == closure_0) {
    throw BillingSharedActionCreators.failBillingConfirmation("payment_method_confirmation", "Stripe not loaded");
  }
  if (null == tmp61) {
    throw BillingSharedActionCreators.failBillingConfirmation("payment_method_confirmation", "Bank required for EPS");
  }
  ({ email: closure_132_4, name } = closure_2);
  closure_132_5 = name;
  ({
    line1: closure_132_6,
    line2: closure_132_7,
    city: closure_132_8,
    state: closure_132_9,
    postalCode: closure_132_10,
    country: closure_132_11,
  } = closure_2);
  if (null == name) {
    throw BillingSharedActionCreators.failBillingConfirmation("payment_method_confirmation", "Name required for EPS");
  }
  DispatcherDefault.dispatch({ type: "BILLING_PAYMENT_SOURCE_CREATE_START" });
  await BillingSharedActionCreators.validatePaymentSourceBillingAddress(closure_2);
  closure_132_12 = value;
  const obj13 = {
    type: "eps",
    eps: { bank: closure_132_1 },
    billing_details: {
      address: {
        line1: closure_132_6,
        line2: closure_132_7,
        city: closure_132_8,
        state: closure_132_9,
        postal_code: closure_132_10,
        country: closure_132_11,
      },
      name: closure_132_5,
      email: closure_132_4,
    },
  };
  await closure_132_0.createPaymentMethod(obj13);
  closure_132_13 = value;
  const paymentMethod = closure_132_13.paymentMethod;
  const error = closure_132_13.error;
  if (null != error) {
    throw closure_133_0(closure_133_3[5]).failBillingConfirmation("payment_method_confirmation", error);
  }
  if (null == paymentMethod) {
    throw closure_133_0(closure_133_3[5]).failBillingConfirmation(
      "payment_method_confirmation",
      "paymentMethod not available with successful stripe call",
    );
  }
  return closure_133_0(closure_133_3[5]).createPaymentSource(closure_133_6.STRIPE, paymentMethod.id, closure_132_2, {
    billingAddressToken: closure_132_12,
    analyticsLocation: closure_132_3,
    bank: closure_132_1,
  });
};
let closure_15 = async function _confirmPrzelewy(arg0, arg1, arg2, arg3) {
  closure_0 = arg0;
  closure_1 = arg1;
  let user = arg2;
  closure_3 = arg3;
  c6 = 0;
  c7 = 0;
  return (async (arg0, value, arg2, arg3) => {
    closure_4 = tmp2;
    closure_132_0 = closure_0;
    closure_132_1 = closure_1;
    closure_132_2 = user;
    closure_132_3 = closure_3;
    if (null == closure_0) {
      throw BillingSharedActionCreators.failBillingConfirmation("payment_method_confirmation", "Stripe not loaded");
    }
    const email = user.email;
    closure_132_4 = email;
    ({
      name: closure_132_5,
      line1: closure_132_6,
      line2: closure_132_7,
      city: closure_132_8,
      state: closure_132_9,
      postalCode: closure_132_10,
      country: closure_132_11,
    } = user);
    if (null == email) {
      throw BillingSharedActionCreators.failBillingConfirmation(
        "payment_method_confirmation",
        "Email required for Przelewy24",
      );
    }
    DispatcherDefault.dispatch({ type: "BILLING_PAYMENT_SOURCE_CREATE_START" });
    await BillingSharedActionCreators.validatePaymentSourceBillingAddress(user);
    closure_132_12 = value;
    const p24Bank = closure_132_1.p24Bank;
    const obj12 = {
      type: "p24",
      p24: { bank: p24Bank },
      billing_details: {
        address: {
          line1: closure_132_6,
          line2: closure_132_7,
          city: closure_132_8,
          state: closure_132_9,
          postal_code: closure_132_10,
          country: closure_132_11,
        },
        name: closure_132_5,
        email: closure_132_4,
      },
    };
    await closure_132_0.createPaymentMethod(obj12);
    closure_132_14 = value;
    const paymentMethod = closure_132_14.paymentMethod;
    const error = closure_132_14.error;
    if (null != error) {
      throw closure_133_0(closure_133_3[5]).failBillingConfirmation("payment_method_confirmation", error);
    }
    if (null == paymentMethod) {
      throw closure_133_0(closure_133_3[5]).failBillingConfirmation(
        "payment_method_confirmation",
        "paymentMethod not available with successful stripe call",
      );
    }
    return closure_133_0(closure_133_3[5]).createPaymentSource(closure_133_6.STRIPE, paymentMethod.id, closure_132_2, {
      billingAddressToken: closure_132_12,
      analyticsLocation: closure_132_3,
      bank: p24Bank,
    });
  })();
};
function validateSetupIntentResponse(payment_method, error, created) {
  if (null != error) {
    throw created(error);
  } else if (null == payment_method) {
    throw created("SetupIntent not created");
  } else if (null == payment_method.payment_method) {
    throw created("setupIntent.payment_method not available with successful stripe call");
  } else {
    _modDef38(typeof payment_method.payment_method === "string", "setupIntent.payment_method expanded not supported");
    const obj = { setupIntent: payment_method, error };
    return obj;
  }
}
function assertPaymentElementMounted(getElement, arg1) {
  if (null == getElement.getElement("payment")) {
    let tmp = arg1;
    if (arg1 === undefined) {
      tmp = null;
    }
    const intl = util.intl;
    const stringResult = intl.string(util.t.khEaRI);
    const obj2 = {
      captureException: false,
      defaultErrorMessage: stringResult,
      selectedElementType: tmp,
      tags: { flow: "payment_elements" },
    };
    const result = BillingSharedActionCreators.failBillingConfirmation(
      "payment_method_confirmation",
      "Payment Element unmounted before confirmation",
      obj2,
    );
    DispatcherDefault.dispatch({ type: "NEW_PAYMENT_SOURCE_CLEAR_ERROR" });
    throw result;
  }
}
function submitElementsForPaymentElement() {
  const self = this;
  const apply = closure_19.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_19 = async function _submitElementsForPaymentElement(arg0) {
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
          closure_130_1 = undefined;
          closure_130_0 = closure_0;
          let tmp25 = closure_1;
          if (closure_1 === undefined) {
            tmp25 = null;
          }
          closure_130_1 = tmp25;
          closure_130_2 = undefined;
          c4 = 1;
          c5 = 1;
          return { value: "format", done: true };
        }
      } else if (1 === tmp5) {
        if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else if (null == closure_130_0) {
          throw closure_131_12("Stripe Elements not loaded", true, closure_130_1);
        } else {
          c4 = 2;
          c5 = 1;
          const obj5 = { value: closure_130_0.submit(), done: false };
          return obj5;
        }
      } else if (arg0 === 1) {
        c5 = 3;
        throw value;
      } else if (arg0 === 2) {
        c5 = 3;
        const obj6 = { value, done: true };
        return obj6;
      } else {
        closure_130_2 = value;
        closure_131_11.info("Stripe Elements submit response: ", closure_130_2);
        if (null != closure_130_2.error) {
          closure_131_11.error("Stripe Elements submit error: ", closure_130_2.error);
          throw closure_131_12(closure_130_2.error, true, closure_130_1);
        } else {
          c5 = 3;
          const obj = { value: closure_130_2, done: true };
          return obj;
        }
      }
    } catch (tmp26) {
      c5 = tmp;
      throw tmp26;
    }
  }
};
function createStripePaymentMethodWithElements() {
  const self = this;
  const apply = closure_22.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_22 = async function _createStripePaymentMethodWithElements(arg0) {
  if (c6 === 2) {
    c6 = 3;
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
          closure_4 = tmp5;
          closure_3 = tmp2;
          closure_131_2 = undefined;
          closure_131_0 = closure_0;
          closure_131_1 = closure_1;
          let tmp32 = closure_2;
          if (closure_2 === undefined) {
            tmp32 = null;
          }
          closure_131_2 = tmp32;
          closure_131_3 = undefined;
          let paymentMethod;
          let error;
          c5 = 1;
          c6 = 1;
          return { value: "format", done: true };
        }
      } else if (1 === tmp5) {
        if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else {
          const obj5 = { elements: closure_131_1 };
          c5 = 2;
          c6 = 1;
          const obj6 = { value: closure_131_0.createPaymentMethod(obj5), done: false };
          return obj6;
        }
      } else if (arg0 === 1) {
        c6 = 3;
        throw value;
      } else if (arg0 === 2) {
        c6 = 3;
        const obj7 = { value, done: true };
        return obj7;
      } else {
        closure_131_3 = value;
        paymentMethod = closure_131_3.paymentMethod;
        error = closure_131_3.error;
        if (null != error) {
          closure_132_11.error("Stripe createPaymentMethod error: ", error);
          throw closure_132_12(error, true, closure_131_2);
        } else if (null == paymentMethod) {
          const obj8 = { paymentMethod, error };
          closure_132_11.warn("Stripe createPaymentMethod failed to return payment method: ", obj8);
          throw closure_132_12("paymentMethod not available with successful stripe call", true, closure_131_2);
        } else {
          closure_132_20.hasCreatedPaymentMethod = true;
          const obj = { paymentMethod, error };
          c6 = 3;
          const obj9 = { value: obj, done: true };
          return obj9;
        }
      }
    } catch (tmp33) {
      c6 = tmp;
      throw tmp33;
    }
  }
};
let closure_23 = async function _submitElementsAndCreateStripePaymentMethod() {
  closure_2 = tmp2;
  closure_130_0 = closure_0;
  closure_130_1 = closure_1;
  if (null == closure_0) {
    throw dispatchPaymentElementsConfirmationError("Stripe not loaded", true);
  }
  if (null == closure_1) {
    throw dispatchPaymentElementsConfirmationError("Stripe Elements not loaded", true);
  }
  await submitElementsForPaymentElement(closure_1, constants.PAYMENT_REQUEST);
  await closure_131_21(closure_130_0, closure_130_1, closure_131_10.PAYMENT_REQUEST);
  closure_130_2 = value;
  return { paymentMethod: closure_130_2.paymentMethod, error: closure_130_2.error };
};
let closure_24 = async function _createExpressCheckoutPaymentMethod(arg0) {
  if (c4 === 2) {
    c4 = 3;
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
      c4 = 2;
      if (0 === c3) {
        if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_2 = tmp5;
          closure_1 = tmp2;
          closure_129_0 = undefined;
          closure_129_1 = undefined;
          closure_129_2 = undefined;
          ({
            stripePaymentMethodId: closure_129_0,
            billingAddress: closure_129_1,
            analyticsLocation: closure_129_2,
          } = closure_0);
          closure_129_3 = undefined;
          c3 = 1;
          c4 = 1;
          return { value: "format", done: true };
        }
      } else if (1 === tmp5) {
        if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else {
          c3 = 2;
          c4 = 1;
          const obj6 = {
            value: closure_130_0(closure_130_3[5]).validatePaymentSourceBillingAddress(closure_129_1),
            done: false,
          };
          return obj6;
        }
      } else if (arg0 === 1) {
        c4 = 3;
        throw value;
      } else if (arg0 === 2) {
        c4 = 3;
        const obj7 = { value, done: true };
        return obj7;
      } else {
        closure_129_3 = value;
        const obj = closure_130_0(closure_130_3[5]);
        const obj8 = { billingAddressToken: closure_129_3, analyticsLocation: closure_129_2 };
        c4 = 3;
        const obj9 = {
          value: obj.createPaymentSource(closure_130_6.STRIPE, closure_129_0, closure_129_1, obj8),
          done: true,
        };
        return obj9;
      }
    } catch (tmp23) {
      c4 = tmp;
      throw tmp23;
    }
  }
};
let closure_26 = async function _confirmPaymentElementSource() {
  dependencyMap = [...arguments];
  c10 = 0;
  c11 = 0;
  c9 = 0;
  let iter = (async (arg0) => {
    if (c11 === 2) {
      c11 = 3;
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
        c11 = 2;
        switch (c10) {
          case 0:
            if (arg0 === 1) {
              c11 = 3;
              throw value;
            } else if (arg0 === 2) {
              c11 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_7 = tmp4;
              closure_6 = tmp8;
              closure_134_0 = undefined;
              closure_134_1 = undefined;
              closure_134_2 = undefined;
              closure_134_3 = undefined;
              closure_134_4 = undefined;
              closure_134_5 = undefined;
              closure_134_6 = undefined;
              closure_2 = dependencyMap;
              const iter2 = dependencyMap[Symbol.iterator]();
              closure_2 = dependencyMap;
              closure_1 = iter2;
              dependencyMap = undefined;
              closure_4 = undefined;
              closure_1 = iter2;
              let tmp110 = iter2 === undefined;
              dependencyMap = tmp110;
              if (!tmp110) {
                closure_4 = iter2.next();
              }
              closure_134_0 = closure_4;
              closure_4 = undefined;
              let iter = tmp177;
              if (!tmp110) {
                closure_1 = iter3;
                dependencyMap = tmp109;
                tmp110 = tmp109;
                iter = iter3;
                if (iter3 !== undefined) {
                  closure_4 = iter3.next();
                  tmp110 = tmp109;
                  iter = iter3;
                }
              }
              closure_134_1 = closure_4;
              c9 = 0;
              closure_4 = undefined;
              if (!tmp110) {
                closure_1 = iter;
                dependencyMap = tmp114;
                if (iter !== undefined) {
                  closure_4 = iter.next();
                }
              }
              c9 = 2;
              ({
                billingAddress: closure_134_2,
                paymentSourceType: closure_134_3,
                lastConfirmedSetupIntentRef: closure_134_4,
                createSetupIntent: closure_134_5,
              } = closure_4);
              c9 = 0;
              closure_4 = undefined;
              let tmp116 = dependencyMap;
              if (!dependencyMap) {
                dependencyMap = tmp119;
                tmp116 = tmp119;
                if (closure_1 !== undefined) {
                  closure_4 = closure_1.next();
                  tmp116 = tmp119;
                }
              }
              closure_134_6 = closure_4;
              if (!tmp116) {
                closure_1.return();
              }
              closure_134_7 = undefined;
              closure_134_8 = undefined;
              let payment_method;
              closure_134_10 = undefined;
              let current;
              let error;
              let client_secret;
              let setupIntent;
              let paymentMethod;
              let billing_details;
              c10 = 3;
              c11 = 1;
              return { value: "format", done: true };
            }
            break;
          case 1:
            c9 = 0;
            closure_5 = closure_8;
            if (!dependencyMap) {
              closure_1.return();
            }
            throw closure_5;
          case 2:
            c9 = 0;
            closure_5 = closure_8;
            break;
          case 3:
            if (arg0 === 1) {
              c11 = 3;
              throw value;
            } else if (arg0 === 2) {
              c11 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else if (null == closure_134_0) {
              throw closure_135_12("Stripe not loaded", true);
            } else if (null == closure_134_1) {
              throw closure_135_12("Stripe Elements not loaded", true);
            } else {
              closure_135_1(closure_135_3[7]).dispatch({ type: "BILLING_PAYMENT_SOURCE_CREATE_START" });
              const obj20 = closure_135_1(closure_135_3[7]);
              c10 = 4;
              c11 = 1;
              const obj5 = {
                value: closure_135_0(closure_135_3[5]).validatePaymentSourceBillingAddress(closure_134_2),
                done: false,
              };
              return obj5;
            }
            break;
          case 4:
            if (arg0 === 1) {
              c11 = 3;
              throw value;
            } else if (arg0 === 2) {
              c11 = 3;
              const obj6 = { value, done: true };
              return obj6;
            } else {
              closure_134_7 = value;
              closure_135_17(closure_134_1, closure_134_3);
              if (closure_134_3 !== closure_135_10.PAYMENT_REQUEST) {
                c10 = 5;
                c11 = 1;
                const obj7 = { value: closure_135_18(closure_134_1, closure_134_3), done: false };
                return obj7;
              } else {
                payment_method = null;
                if (closure_135_25.has(closure_134_3)) {
                  current = closure_134_4.current;
                  if (null != current) {
                    const obj8 = { setupIntent: current, error: "isArray" };
                    closure_134_10 = obj8;
                    error = closure_134_10.error;
                    if (
                      !(function shouldRecreateSetupIntentForPaymentElement(code) {
                        let tmp = null != code;
                        if (tmp) {
                          tmp = "setup_intent_unexpected_state" === code.code;
                        }
                        if (tmp) {
                          tmp = null != code.setup_intent;
                        }
                        if (tmp) {
                          let tmp2 = "succeeded" === code.setup_intent.status;
                          if (!tmp2) {
                            tmp2 = "canceled" === code.setup_intent.status;
                          }
                          tmp = tmp2;
                        }
                        return tmp;
                      })(error)
                    ) {
                      setupIntent = closure_135_16(closure_134_10.setupIntent, closure_134_10.error, (message) => {
                        let selectedElementType = dependencyMap;
                        if (dependencyMap === undefined) {
                          selectedElementType = null;
                        }
                        const intl = closure_0(1114).intl;
                        const defaultErrorMessage = intl.string(closure_0(1114).t.khEaRI);
                        return closure_0(6063).failBillingConfirmation("payment_method_confirmation", message, {
                          captureException: true,
                          defaultErrorMessage,
                          selectedElementType,
                          tags: { flow: "payment_elements" },
                        });
                      }).setupIntent;
                      closure_134_4.current = setupIntent;
                      payment_method = setupIntent.payment_method;
                      const obj25 = closure_135_0(closure_135_3[5]);
                      const obj9 = {
                        billingAddressToken: closure_134_7,
                        analyticsLocation: closure_134_6,
                        pix: closure_134_8,
                      };
                      const paymentSource = obj25.createPaymentSource(
                        closure_135_6.STRIPE,
                        payment_method,
                        closure_134_2,
                        obj9,
                      );
                      c11 = 3;
                      throw closure_135_12("Missing PIX tax_id from Payment Element", true, closure_134_3);
                    } else {
                      const obj10 = {
                        code: error.code,
                        setupIntentStatus: error.setup_intent.status,
                        paymentSourceType: closure_134_3,
                      };
                      closure_135_11.info("Recreating SetupIntent after confirmSetup error:", obj10);
                      c10 = 9;
                      c11 = 1;
                      const obj11 = { value: closure_134_5(), done: false };
                      return obj11;
                    }
                  } else {
                    let hasCreatedPaymentMethod = closure_134_3 === closure_135_10.CARD;
                    if (hasCreatedPaymentMethod) {
                      hasCreatedPaymentMethod = closure_135_20.hasCreatedPaymentMethod;
                    }
                    if (hasCreatedPaymentMethod) {
                      c10 = 7;
                      c11 = 1;
                      const obj12 = { value: closure_135_21(closure_134_0, closure_134_1, closure_134_3), done: false };
                      return obj12;
                    } else {
                      closure_135_17(closure_134_1, closure_134_3);
                      const obj13 = { redirect: "if_required", elements: closure_134_1 };
                      c10 = 8;
                      c11 = 1;
                      const obj14 = { value: closure_134_0.confirmSetup(obj13), done: false };
                      return obj14;
                    }
                  }
                } else {
                  closure_135_17(closure_134_1, closure_134_3);
                  c10 = 6;
                  c11 = 1;
                  const obj15 = { value: closure_135_21(closure_134_0, closure_134_1, closure_134_3), done: false };
                  return obj15;
                }
              }
            }
            break;
          case 5:
            if (arg0 === 1) {
              c11 = 3;
              throw value;
            } else if (arg0 === 2) {
              c11 = 3;
              const obj16 = { value, done: true };
              return obj16;
            }
            break;
          case 6:
            if (arg0 === 1) {
              c11 = 3;
              throw value;
            } else if (arg0 === 2) {
              c11 = 3;
              const obj17 = { value, done: true };
              return obj17;
            } else {
              paymentMethod = value.paymentMethod;
              payment_method = paymentMethod.id;
              if (closure_134_3 === closure_135_10.PIX) {
                billing_details = paymentMethod.billing_details;
                let tax_id;
                if (billing_details != null) {
                  tax_id = billing_details.tax_id;
                }
                if (null != tax_id) {
                  if ("" !== billing_details.tax_id) {
                    const obj18 = { taxId: billing_details.tax_id };
                    closure_134_8 = obj18;
                  }
                }
              }
            }
            break;
          case 7:
            if (arg0 === 1) {
              c11 = 3;
              throw value;
            } else if (arg0 === 2) {
              c11 = 3;
              const obj19 = { value, done: true };
              return obj19;
            }
            break;
          case 8:
            if (arg0 === 1) {
              c11 = 3;
              throw value;
            } else if (arg0 === 2) {
              c11 = 3;
              const obj22 = { value, done: true };
              return obj22;
            } else {
              closure_134_10 = value;
            }
            break;
          case 9:
            if (arg0 === 1) {
              c11 = 3;
              throw value;
            } else if (arg0 === 2) {
              c11 = 3;
              const obj23 = { value, done: true };
              return obj23;
            } else {
              client_secret = value.client_secret;
              closure_135_17(closure_134_1, closure_134_3);
              c10 = 10;
              c11 = 1;
              const obj24 = { value: closure_135_18(closure_134_1, closure_134_3), done: false };
              return obj24;
            }
            break;
          case 10:
            if (arg0 === 1) {
              c11 = 3;
              throw value;
            } else if (arg0 === 2) {
              c11 = 3;
              const obj26 = { value, done: true };
              return obj26;
            } else {
              closure_135_17(closure_134_1, closure_134_3);
              const obj = { redirect: "if_required", clientSecret: client_secret, elements: closure_134_1 };
              c10 = 11;
              c11 = 1;
              const obj27 = { value: closure_134_0.confirmSetup(obj), done: false };
              return obj27;
            }
            break;
          default:
            if (arg0 === 1) {
              c11 = 3;
              throw value;
            } else if (arg0 === 2) {
              c11 = 3;
              const obj28 = { value, done: true };
              return obj28;
            } else {
              closure_134_10 = value;
            }
        }
      } catch (tmp143) {
        closure_8 = tmp143;
        if (tmp5 === c9) {
          c11 = tmp3;
          throw tmp143;
        } else if (tmp2 === tmp145) {
          c10 = tmp2;
        } else {
          c10 = tmp;
        }
      }
    }
  })();
  iter.next();
  return iter;
};
let closure_27 = async function _confirmCardPaymentSource(arg0) {
  if (c6 === 2) {
    c6 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp5 === 3) {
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
          closure_2 = tmp2;
          closure_1 = tmp6;
          closure_129_0 = undefined;
          closure_129_1 = undefined;
          closure_129_2 = undefined;
          closure_129_3 = undefined;
          closure_129_4 = undefined;
          closure_129_5 = undefined;
          ({
            stripe: closure_129_0,
            billingAddress: closure_129_1,
            analyticsLocation: closure_129_2,
            onCardConfirmed: closure_129_3,
            token: closure_129_4,
            confirmedPaymentMethodId: closure_129_5,
          } = closure_0);
          closure_129_6 = undefined;
          closure_129_7 = undefined;
          let client_secret;
          closure_129_9 = undefined;
          closure_129_10 = undefined;
          c5 = 1;
          c6 = 1;
          return { value: "format", done: true };
        }
      } else if (1 === tmp6) {
        if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 3;
          const obj6 = { value, done: true };
          return obj6;
        } else {
          if (null != closure_129_0) {
            if (null != closure_129_4) {
              closure_130_1(closure_130_3[7]).dispatch({ type: "BILLING_PAYMENT_SOURCE_CREATE_START" });
              const obj10 = closure_130_1(closure_130_3[7]);
              c5 = 2;
              c6 = 1;
              const obj8 = {
                value: closure_130_0(closure_130_3[5]).validatePaymentSourceBillingAddress(closure_129_1),
                done: false,
              };
              return obj8;
            }
          }
          throw closure_130_0(closure_130_3[5]).failBillingConfirmation(
            "payment_method_confirmation",
            "Stripe or token not loaded",
          );
        }
      } else {
        if (2 === tmp6) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj9 = { value, done: true };
            return obj9;
          } else {
            closure_129_6 = value;
            closure_129_7 = closure_129_5;
            if (null == closure_129_7) {
              client_secret = null;
              c4 = 1;
              c5 = 5;
              c6 = 1;
              const obj12 = { value: closure_130_0(closure_130_3[9]).createStripeSetupIntent(), done: false };
              return obj12;
            } else {
              const obj5 = closure_130_0(closure_130_3[5]);
              const obj14 = { billingAddressToken: closure_129_6, analyticsLocation: closure_129_2 };
              const paymentSource = obj5.createPaymentSource(closure_130_6.STRIPE, closure_129_7, closure_129_1, obj14);
              c6 = 3;
            }
          }
        } else if (3 === tmp6) {
          c4 = 0;
          closure_129_11 = closure_3;
          throw closure_130_0(closure_130_3[5]).failBillingConfirmation("payment_method_confirmation", closure_129_11);
        } else if (4 === tmp6) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 !== 2) {
            closure_129_10 = value;
            const payment_method = closure_130_16(closure_129_10.setupIntent, closure_129_10.error, (message) =>
              closure_1_0(closure_1_3[5]).failBillingConfirmation("payment_method_confirmation", message),
            ).setupIntent.payment_method;
            closure_129_7 = payment_method;
            closure_129_3(payment_method);
          }
        } else if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 0;
          c6 = 3;
          const obj15 = { value, done: true };
          return obj15;
        } else {
          client_secret = value.client_secret;
          c4 = 0;
          closure_129_9 = closure_130_2(closure_130_3[10]).parseBillingAddressInfoToStripeBillingDetails(closure_129_1);
          const obj16 = { payment_method: null };
          const obj18 = { card: null, billing_details: null };
          const obj19 = { token: closure_129_4 };
          obj18.card = obj19;
          obj18.billing_details = closure_129_9;
          obj16.payment_method = obj18;
          c5 = 4;
          c6 = 1;
          const obj = { value: closure_129_0.confirmCardSetup(client_secret, obj16), done: false };
          return obj;
        }
        c6 = 3;
        const obj20 = { value, done: true };
        return obj20;
      }
    } catch (tmp50) {
      closure_3 = tmp50;
      if (tmp3 === c4) {
        c6 = tmp;
        throw tmp50;
      } else {
        c5 = tmp;
      }
    }
  }
};
let closure_28 = async function _createStripePaymentSource() {
  closure_4 = tmp2;
  closure_132_0 = closure_0;
  closure_132_1 = closure_1;
  closure_132_2 = closure_2;
  closure_132_3 = closure_3;
  if (null == closure_0) {
    throw BillingSharedActionCreators.failBillingConfirmation("payment_method_confirmation", "Stripe not loaded");
  }
  await BillingSharedActionCreators.validatePaymentSourceBillingAddress(tmp67);
  closure_132_4 = value;
  const name = closure_132_1.name;
  const line1 = closure_132_1.line1;
  const line2 = closure_132_1.line2;
  const city = closure_132_1.city;
  state = closure_132_1.state;
  const postalCode = closure_132_1.postalCode;
  const country = closure_132_1.country;
  closure_132_12 = closure_133_9.get(closure_132_2);
  closure_133_1(closure_133_3[8])(null != closure_132_12, "unsupported payment method type");
  const obj8 = {
    type: closure_132_12,
    billing_details: { address: { line1, line2, city, state, postal_code: postalCode, country }, name },
  };
  await closure_132_0.createPaymentMethod(obj8);
  closure_132_13 = value;
  const paymentMethod = closure_132_13.paymentMethod;
  const error = closure_132_13.error;
  if (null != error) {
    throw closure_133_0(closure_133_3[5]).failBillingConfirmation("payment_method_confirmation", error);
  }
  if (null == paymentMethod) {
    throw closure_133_0(closure_133_3[5]).failBillingConfirmation(
      "payment_method_confirmation",
      "stripePaymentMethod not available with successful stripe call",
    );
  }
  return closure_133_0(closure_133_3[5]).createPaymentSource(closure_133_6.STRIPE, paymentMethod.id, closure_132_1, {
    billingAddressToken: closure_132_4,
    analyticsLocation: closure_132_3,
  });
};
let closure_29 = async function _createAdyenPrepaidPaymentSource() {
  closure_4 = tmp5;
  closure_3 = tmp2;
  closure_131_0 = closure_0;
  closure_131_1 = closure_1;
  closure_131_2 = closure_2;
  await BillingSharedActionCreators.validatePaymentSourceBillingAddress(closure_0);
  closure_131_3 = value;
  closure_131_4 = { type: closure_132_8.get(closure_131_1) };
  {
    type: closure_132_8.get(closure_131_1);
  }
  const ADYEN = closure_132_6.ADYEN;
  const _JSON = JSON;
  return closure_132_0(closure_132_3[5]).createPaymentSource(ADYEN, JSON.stringify(closure_131_4), closure_131_0, {
    billingAddressToken: closure_131_3,
    analyticsLocation: closure_131_2,
  });
};
let closure_30 = async function _createAdyenVaultablePaymentSource(arg0) {
  if (c13 === 2) {
    c13 = 3;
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
      c13 = 2;
      if (0 === c12) {
        if (arg0 === 1) {
          c13 = 3;
          throw value;
        } else if (arg0 === 2) {
          c13 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_9 = tmp2;
          closure_8 = tmp7;
          closure_136_4 = undefined;
          closure_136_0 = closure_0;
          closure_136_1 = closure_1;
          closure_136_2 = closure_2;
          closure_136_3 = closure_3;
          let flag = closure_4;
          if (closure_4 === undefined) {
            flag = false;
          }
          closure_136_4 = flag;
          closure_136_5 = undefined;
          closure_136_6 = undefined;
          closure_136_7 = undefined;
          closure_136_8 = undefined;
          let adyen_redirect_url;
          c12 = 1;
          c13 = 1;
          return { value: "format", done: true };
        }
      } else if (1 === tmp7) {
        if (arg0 === 1) {
          c13 = 3;
          throw value;
        } else if (arg0 === 2) {
          c13 = 3;
          const obj6 = { value, done: true };
          return obj6;
        } else {
          c12 = 2;
          c13 = 1;
          const obj7 = {
            value: closure_137_0(closure_137_3[5]).validatePaymentSourceBillingAddress(closure_136_0),
            done: false,
          };
          return obj7;
        }
      } else if (2 === tmp7) {
        if (arg0 === 1) {
          c13 = 3;
          throw value;
        } else if (arg0 === 2) {
          c13 = 3;
          const obj8 = { value, done: true };
          return obj8;
        } else {
          closure_136_5 = value;
          const obj10 = { type: closure_137_8.get(closure_136_1) };
          let paymentMethod;
          if (closure_136_3 != null) {
            paymentMethod = closure_136_3.paymentMethod;
          }
          closure_5 = paymentMethod;
          if (paymentMethod == null) {
            closure_5 = {};
          }
          const merged = Object.assign(closure_5);
          closure_136_6 = obj10;
          c12 = 3;
          c13 = 1;
          const obj11 = { value: closure_137_0(closure_137_3[5]).popupBridgeState(closure_136_1), done: false };
          return obj11;
        }
      } else if (3 === tmp7) {
        if (arg0 === 1) {
          c13 = 3;
          throw value;
        } else if (arg0 === 2) {
          c13 = 3;
          const obj13 = { value, done: true };
          return obj13;
        } else {
          closure_136_7 = value;
          c6 = closure_136_7;
          const aPIBaseURL = closure_137_0(closure_137_3[11]).getAPIBaseURL();
          if (closure_136_7 == null) {
            c6 = "";
          }
          closure_136_8 =
            aPIBaseURL + closure_137_5.BILLING_POPUP_BRIDGE_CALLBACK_REDIRECT_PREFIX(closure_136_1, c6, "success");
          c10 = 1;
          value = {};
          const obj5 = closure_137_0(closure_137_3[5]);
          const ADYEN = closure_137_6.ADYEN;
          const _JSON = JSON;
          const obj14 = {
            billingAddressToken: closure_136_5,
            analyticsLocation: closure_136_2,
            returnUrl: closure_136_8,
          };
          c12 = 5;
          c13 = 1;
          const obj15 = {
            value: obj5.createPaymentSource(ADYEN, JSON.stringify(closure_136_6), closure_136_0, obj14, closure_136_4),
            done: false,
          };
          return obj15;
        }
      } else if (4 === tmp7) {
        c10 = 0;
        closure_136_10 = closure_11;
        if (closure_136_10.code !== closure_137_0(closure_137_3[12]).ErrorCodes.CONFIRMATION_REQUIRED) {
          throw closure_136_10;
        } else {
          adyen_redirect_url = closure_136_10.fields.adyen_redirect_url;
          if (null == adyen_redirect_url) {
            throw closure_137_0(closure_137_3[5]).failBillingConfirmation(
              "payment_method_confirmation",
              "redirect url cannot be null on a redirect for adyen.",
            );
          } else {
            (function performRedirect(adyen_redirect_url) {
              window.open(adyen_redirect_url);
            })(adyen_redirect_url);
            c13 = 3;
            const obj16 = { value: { redirectConfirmation: true }, done: true };
            return obj16;
          }
        }
      } else if (arg0 === 1) {
        c13 = 3;
        throw value;
      } else if (arg0 === 2) {
        c10 = 0;
        c13 = 3;
        const obj18 = { value, done: true };
        return obj18;
      } else {
        value.paymentSource = value;
        value.redirectConfirmation = false;
        c10 = 0;
        c13 = 3;
        const obj = { value, done: true };
        return obj;
      }
    } catch (tmp62) {
      closure_11 = tmp62;
      if (tmp3 === c10) {
        c13 = tmp;
        throw tmp62;
      } else {
        c12 = tmp4;
      }
    }
  }
};
function createStripePaymentSourceToken() {
  const self = this;
  const apply = closure_32.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_32 = async function _createStripePaymentSourceToken(arg0) {
  let type = arg0;
  c4 = 0;
  c5 = 0;
  return (async (arg0) => {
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
            closure_130_0 = type;
            closure_130_1 = undefined;
            let billingAddress;
            let email;
            let name;
            let line1;
            let line2;
            let city;
            state = undefined;
            let postalCode;
            let country2;
            closure_130_11 = undefined;
            closure_130_12 = undefined;
            let paymentMethod2;
            let error;
            if (set.has(type.type)) {
              c5 = 3;
              return { value: null, done: true };
            } else {
              c4 = 1;
              c5 = 1;
              const obj4 = { value: StripeUtilsAll.getStripe(), done: false };
              return obj4;
            }
          }
        } else if (1 === tmp5) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            closure_130_1 = value;
            let tmp84 = null;
            if (null == closure_130_1) {
              const billingError = new closure_131_0(closure_131_3[13]).BillingError(
                "Stripe not loaded",
                closure_131_0(closure_131_3[13]).BillingError.ErrorCodes.UNKNOWN,
              );
              throw billingError;
            } else {
              billingAddress = closure_130_0.billingAddress;
              email = billingAddress.email;
              name = billingAddress.name;
              line1 = billingAddress.line1;
              line2 = billingAddress.line2;
              city = billingAddress.city;
              state = billingAddress.state;
              postalCode = billingAddress.postalCode;
              country2 = billingAddress.country;
              const obj6 = { billing_details: null };
              const obj7 = { address: null, name: null };
              const obj9 = { line1, line2, city, state, postal_code: postalCode, country: country2 };
              obj7.address = obj9;
              obj7.name = name;
              obj6.billing_details = obj7;
              closure_130_11 = obj6;
              type = closure_130_0.type;
              if (closure_131_10.GIROPAY === type) {
                closure_130_11.type = "giropay";
              } else if (closure_131_10.SOFORT === type) {
                closure_130_11.type = "sofort";
                country = country2;
                if (country2 == tmp84) {
                  country = "";
                }
                const obj10 = { country };
                closure_130_11.sofort = obj10;
                closure_130_11.billing_details.email = email;
              } else if (closure_131_10.BANCONTACT === type) {
                closure_130_11.type = "bancontact";
              } else {
                if (closure_131_10.IDEAL === type) {
                  closure_130_11.type = "ideal";
                  const obj11 = { bank: closure_130_0.bank };
                  closure_130_11.ideal = obj11;
                } else if (closure_131_10.PRZELEWY24 === type) {
                  if (tmp84 == closure_130_0.bank) {
                    const billingError1 = new closure_131_0(closure_131_3[13]).BillingError(
                      "p24 missing bank information",
                      closure_131_0(closure_131_3[13]).BillingError.ErrorCodes.UNKNOWN_PAYMENT_SOURCE,
                    );
                    throw billingError1;
                  } else {
                    closure_130_11.type = "p24";
                    const obj12 = { bank: closure_130_0.bank };
                    closure_130_11.p24 = obj12;
                    closure_130_11.billing_details.email = closure_130_0.email;
                  }
                } else if (closure_131_10.EPS !== type) {
                  if (closure_131_10.PIX === type) {
                    closure_130_11.type = "pix";
                    closure_130_11.billing_details.email = closure_130_0.email;
                    const pixMetadata = closure_130_0.pixMetadata;
                    let taxId;
                    if (pixMetadata != tmp84) {
                      taxId = pixMetadata.taxId;
                    }
                    closure_130_11.billing_details.tax_id = taxId;
                  }
                }
                if (tmp84 == closure_130_0.bank) {
                  const billingError2 = new closure_131_0(closure_131_3[13]).BillingError(
                    "EPS missing bank information",
                    closure_131_0(closure_131_3[13]).BillingError.ErrorCodes.UNKNOWN_PAYMENT_SOURCE,
                  );
                  throw billingError2;
                } else {
                  closure_130_11.type = "eps";
                  const obj13 = { bank: closure_130_0.bank };
                  closure_130_11.eps = obj13;
                }
              }
              closure_131_1(closure_131_3[8])(tmp84 != closure_130_11.type, "unsupported payment method type");
              tmp84 = closure_130_1;
              const paymentMethod = closure_130_1.createPaymentMethod(closure_130_11);
              c4 = 2;
              c5 = 1;
            }
          }
        } else if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 3;
          const obj14 = { value, done: true };
          return obj14;
        } else {
          closure_130_12 = value;
          paymentMethod2 = closure_130_12.paymentMethod;
          error = closure_130_12.error;
          if (null == error) {
            if (null != paymentMethod2) {
              c5 = 3;
              const obj = { value: paymentMethod2.id, done: true };
              return obj;
            }
          }
          let code;
          if (error != null) {
            code = error.code;
          }
          let message;
          if (error != null) {
            message = error.message;
          }
          const _HermesInternal = HermesInternal;
          const combined = "Unable to create payment source token: code: " + code + " message: " + message;
          const billingError3 = new closure_131_0(closure_131_3[13]).BillingError(
            combined,
            closure_131_0(closure_131_3[13]).BillingError.ErrorCodes.UNKNOWN,
          );
          throw billingError3;
        }
      } catch (tmp98) {
        c5 = tmp;
        throw tmp98;
      }
    }
  })();
};
let closure_33 = async function _paymentIntentSucceeded() {
  closure_1 = tmp2;
  if (null == closure_0) {
    throw BillingSharedActionCreators.failBillingConfirmation(
      "payment_confirmation",
      "payment intent id cannot be null.",
    );
  }
  await StripeUtilsAll.fetchStripePaymentIntentInfo(tmp54);
  closure_129_0 = value;
  const clientSecret = closure_129_0.clientSecret;
  const merchantAccountId = closure_129_0.merchantAccountId;
  await closure_130_2(closure_130_3[10]).getStripe(merchantAccountId);
  closure_129_3 = value;
  if (null == closure_129_3) {
    throw closure_130_0(closure_130_3[5]).failBillingConfirmation("payment_confirmation", "Stripe has not loaded.");
  }
  await closure_129_3.retrievePaymentIntent(clientSecret);
  closure_129_4 = value;
  const paymentIntent = closure_129_4.paymentIntent;
  const error = closure_129_4.error;
  if (null != error) {
    throw closure_130_0(closure_130_3[5]).failBillingConfirmation("payment_confirmation", error);
  }
  if (null == paymentIntent) {
    throw closure_130_0(closure_130_3[5]).failBillingConfirmation(
      "payment_confirmation",
      "paymentIntent not available with successful stripe call",
    );
  }
  if (null != paymentIntent.last_payment_error) {
    const _HermesInternal = HermesInternal;
    throw closure_130_0(closure_130_3[5]).failBillingConfirmation(
      "payment_confirmation",
      "unable to retrieve payment intent " + paymentIntent.last_payment_error,
    );
  }
  return true;
};
let Constants = fn(1071);
({ Endpoints: hasOwnProperty, PaymentGateways: closure_6, VAULTABLE_PAYMENT_SOURCES: metroImportDefault } = Constants);
Constants = fn(1082);
({ ADYEN_PAYMENT_SOURCES: closure_8, STRIPE_PAYMENT_SOURCES: closure_9, PaymentSourceTypes } = Constants);
let closure_11 = new LoggerDefault("BillingPaymentGatewayActionCreators.tsx");
let closure_20 = { hasCreatedPaymentMethod: false };
const items = [,];
({ CARD: arr[0], PAYMENT_REQUEST: arr[1] } = PaymentSourceTypes);
const set = new Set(items);
const size = fn(2);
let result = size.fileFinishedImporting("modules/billing/actions/BillingPaymentGatewayActionCreators.tsx");

export function createAdyenPaymentSourceToken(type) {
  let json = null;
  if (!set.has(type.type)) {
    value = map.get(type.type);
    if (value == null) {
      value = null;
    }
    const obj = { type: value };
    json = JSON.stringify(obj);
  }
  return json;
}
export { dispatchPaymentElementsConfirmationError };
export function createCardToken() {
  const self = this;
  const apply = closure_13.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function confirmEPS() {
  const self = this;
  const apply = closure_14.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function confirmPrzelewy24() {
  const self = this;
  const apply = closure_15.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export { submitElementsForPaymentElement };
export function submitElementsAndCreateStripePaymentMethod() {
  const self = this;
  const apply = closure_23.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function createExpressCheckoutPaymentMethod() {
  const self = this;
  const apply = closure_24.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function confirmPaymentElementSource() {
  const self = this;
  const apply = closure_26.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function confirmCardPaymentSource() {
  const self = this;
  const apply = closure_27.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function createBraintreePaymentSource(id, arg1, analyticsLocation) {
  return BillingSharedActionCreators.createPaymentSource(constants.BRAINTREE, id, arg1, { analyticsLocation });
}
export function createStripePaymentSource() {
  const self = this;
  const apply = closure_28.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function createAdyenPrepaidPaymentSource() {
  const self = this;
  const apply = closure_29.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function createAdyenVaultablePaymentSource() {
  const self = this;
  const apply = closure_30.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export { createStripePaymentSourceToken };
export function createPaymentSourceToken(paymentSource) {
  let obj = paymentSource;
  if (set.has(paymentSource.type)) {
    return null;
  } else if (map.has(obj.type)) {
    let json = null;
    if (!set.has(obj.type)) {
      value = map.get(obj.type);
      if (value == null) {
        value = null;
      }
      obj = { type: value };
      json = JSON.stringify(obj);
    }
  } else {
    const tmp2 = createStripePaymentSourceToken(obj);
  }
}
export function paymentIntentSucceeded() {
  const self = this;
  const apply = closure_33.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
