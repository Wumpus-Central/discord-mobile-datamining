// discord_app/modules/conjure/share/ConjureShareDemo.tsx
import utils_FunctionUtils from "../../../../discord_common/js/shared/utils/FunctionUtils.tsx";
import ConjureWorkerTickets from "../connection/ConjureWorkerTickets.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";

require = fn;
let closure_3 = async function _requestDemo(arg0) {
  if (c3 === 2) {
    c3 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp4 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj2 = { value, done: true };
      return obj2;
    } else {
      return { value: "JSON", done: "+95" };
    }
  } else {
    try {
      c3 = 2;
      if (0 === c2) {
        if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_1 = tmp2;
          closure_129_0 = undefined;
          let ticket;
          let baseUrl;
          c2 = 1;
          c3 = 1;
          const obj5 = { value: ConjureWorkerTickets.mintWorkerTicket(closure_0), done: false };
          return obj5;
        }
      } else if (1 === tmp5) {
        if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 3;
          const obj6 = { value, done: true };
          return obj6;
        } else {
          closure_129_0 = value;
          ticket = closure_129_0.ticket;
          baseUrl = closure_129_0.baseUrl;
          const _fetch = fetch;
          const _URLSearchParams = URLSearchParams;
          const obj7 = { ticket };
          const uRLSearchParams = new URLSearchParams(obj7);
          const _HermesInternal = HermesInternal;
          c2 = 2;
          c3 = 1;
          const obj8 = {
            value: fetch("" + baseUrl + "/agent/share-demo?" + uRLSearchParams, { method: "POST" }),
            done: false,
          };
          return obj8;
        }
      } else if (arg0 === 1) {
        c3 = 3;
        throw value;
      } else if (arg0 === 2) {
        c3 = 3;
        const obj = { value, done: true };
        return obj;
      } else {
        c3 = 3;
        return { value: "JSON", done: "+95" };
      }
    } catch (tmp9) {
      c3 = tmp;
      throw tmp9;
    }
  }
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/share/ConjureShareDemo.tsx");

export function prepareShareDemo(arg0) {
  utils_FunctionUtils.ignoreErrors(
    (function requestDemo() {
      const self = this;
      const apply = closure_1_3.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    })(arg0),
  );
}
