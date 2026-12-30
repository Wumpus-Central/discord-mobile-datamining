// === Module 7987: conjureAgentHiddenMessages ===

// Module 7987 (conjureAgentHiddenMessages)
import _objectWithoutProperties from "_objectWithoutProperties" /* 109 */;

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
let c2 = "!!";
let closure_3 = { enabledByProject: {}, upsellDismissed: false };
const React = fn(5996).createZustandStore(() => closure_3);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/chat/conjureAgentHiddenMessages.tsx");

export const CONJURE_AGENT_HIDDEN_PREFIX = "!!";
export function isConjureAgentHiddenMessage(content) {
  return content.trimStart().startsWith(c2);
}
export function withConjureAgentHiddenPrefix(conjureTypedMentions) {
  let tmp2 = conjureTypedMentions;
  if (!trimStartResult.startsWith(c2)) {
    let combined = c2;
    if ("" !== conjureTypedMentions.trim()) {
      const _HermesInternal = HermesInternal;
      combined = "" + c2 + " " + conjureTypedMentions;
    }
    tmp2 = combined;
  }
  return tmp2;
}
export function useConjureAgentHiddenMode(projectId) {
  closure_0 = projectId;
  return React.useState((arg0) => true === arg0.enabledByProject[closure_0]);
}
export function setConjureAgentHiddenMode(projectId, arg1) {
  const enabledByProject = React.getState().enabledByProject;
  if (true === enabledByProject[projectId] !== arg1) {
    if (arg1) {
      const obj2 = { enabledByProject: null };
      const obj3 = {};
      const merged = Object.assign(enabledByProject);
      obj3[projectId] = true;
      obj2.enabledByProject = obj3;
      React.setState(obj2);
    } else {
      items = [projectId];
      const obj4 = { enabledByProject: _objectWithoutProperties(enabledByProject, items.map(_toPropertyKey)) };
      React.setState(obj4);
    }
  }
}
export function useConjureAgentHiddenUpsellDismissed() {
  return React.useState((upsellDismissed) => upsellDismissed.upsellDismissed);
}
export function dismissConjureAgentHiddenUpsell() {
  if (!React.getState().upsellDismissed) {
    React.setState({ upsellDismissed: true });
  }
}
export function resetConjureAgentHiddenMode() {
  React.setState(closure_3);
}