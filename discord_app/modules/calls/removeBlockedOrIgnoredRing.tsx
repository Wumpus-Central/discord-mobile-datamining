// === Module 15844: removeBlockedOrIgnoredRing ===

// Module 15844 (removeBlockedOrIgnoredRing)
import _objectWithoutProperties from "_objectWithoutProperties" /* 109 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import RelationshipStore from "RelationshipStore" /* 5252 */;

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
const size = fn(2);
const result = size.fileFinishedImporting("modules/calls/removeBlockedOrIgnoredRing.tsx");

export function removeBlockedOrIgnoredRing(ongoing_rings) {
  const id = AuthenticationStore.getId();
  let tmp3 = ongoing_rings;
  if (null != ongoing_rings[id]) {
    tmp3 = ongoing_rings;
    if (RelationshipStore.isBlockedOrIgnored(tmp2)) {
      items = [id];
      tmp3 = _objectWithoutProperties(ongoing_rings, items.map(_toPropertyKey));
    }
  }
  return tmp3;
}