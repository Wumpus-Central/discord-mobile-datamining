// discord_app/modules/conjure/share/native/conjureProjectLinkExpansion.tsx
import _objectWithoutProperties from "../../../../../_runtime/metro/00109__objectWithoutProperties.js";

function _toPropertyKey(obj) {
  let StringResult = obj;
  if (typeof obj === "object") {
    StringResult = obj;
    if (obj) {
      const _Symbol = Symbol;
      if (undefined !== obj[Symbol.toPrimitive]) {
        const call = tmp3.call;
        if (typeof call === "unknown") {
          let callResult = tmp3("string");
        } else {
          callResult = call(obj, "string");
        }
        StringResult = callResult;
        if (typeof callResult === "object") {
          const _TypeError = TypeError;
          const typeError = new TypeError("@@toPrimitive must return a primitive value.");
          throw typeError;
        }
      } else {
        const _String = String;
        StringResult = String(obj);
      }
    }
  }
  let text = StringResult;
  if (typeof StringResult !== "symbol") {
    text = `${tmp}`;
  }
  return text;
}
const module_560 = fn(560);
const obj3 = module_560.create(() => ({ expanded: {} }));
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/share/native/conjureProjectLinkExpansion.tsx");

export const useConjureProjectLinkExpansionStore = obj3;
export function isConjureProjectLinkDescriptionExpanded(id, applicationId) {
  const obj = obj3.getState().expanded[id];
  let hasItem;
  if (obj != null) {
    hasItem = obj.includes(applicationId);
  }
  return true === hasItem;
}
export function toggleConjureProjectLinkDescription(arg0, arg1) {
  closure_0 = arg0;
  closure_1 = arg1;
  obj3.setState((expanded) => {
    expanded = expanded.expanded;
    items = expanded[closure_0];
    if (undefined === items) {
      items = [];
    }
    const items1 = [closure_0];
    const tmp2 = _objectWithoutProperties(expanded, items1.map(_toPropertyKey));
    if (items.includes(closure_1)) {
      let found = items.filter((item) => item !== closure_1_1);
    } else {
      const items2 = [];
      items2[HermesBuiltin.arraySpread(items, 0)] = closure_1;
      found = items2;
    }
    let expanded2 = tmp2;
    if (found.length > 0) {
      const obj = {};
      const merged = Object.assign(tmp2);
      obj[closure_0] = found;
      expanded2 = obj;
    }
    return { expanded: expanded2 };
  });
}
