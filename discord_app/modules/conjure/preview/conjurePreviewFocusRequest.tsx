// === Module 15729: conjurePreviewFocusRequest ===

// Module 15729 (conjurePreviewFocusRequest)
import size from "module_2" /* 2 */;

function readCalls(calls) {
  calls = calls.calls;
  if ("cdp" !== calls.action) {
    calls = [];
  } else {
    const _Array = Array;
  }
  return calls;
}
let c0 = "Relay.setFocus";
let closure_1 = { method: "Runtime.evaluate", params: { expression: "document.hasFocus()", returnByValue: true } };
const result = size.fileFinishedImporting("modules/conjure/preview/conjurePreviewFocusRequest.tsx");

export function readPreviewFocusRequest(steps) {
  steps = steps.steps;
  const found = steps.flatMap(readCalls).find((method) => {
    method = undefined;
    if (method != null) {
      method = method.method;
    }
    return method === closure_1_0;
  });
  if (null == found) {
    const obj2 = { focused: null, request: steps };
    return obj2;
  } else {
    const steps1 = steps.steps;
    const params = found.params;
    let focused;
    const mapped = steps1.map((action) => {
      let tmp = action;
      if ("cdp" === action.action) {
        const obj = {};
        const merged = Object.assign(action);
        const calls = action.calls;
        if ("cdp" !== action.action) {
          items = [];
        } else {
          const _Array = Array;
          items = calls;
        }
        obj.calls = items.map((item) => {
          let tmp = item;
          let method;
          if (item != null) {
            method = tmp.method;
          }
          if (method === closure_1_0) {
            tmp = closure_1_1;
          }
          return tmp;
        });
        tmp = obj;
      }
      return tmp;
    });
    if (params != null) {
      focused = params.focused;
    }
    let obj = { focused: true === focused, request: null };
    const obj3 = {};
    let merged = Object.assign(steps);
    obj3.steps = mapped;
    obj.request = obj3;
    return obj;
  }
  const flatMapResult = steps.flatMap(readCalls);
}