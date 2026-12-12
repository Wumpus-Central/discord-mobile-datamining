// discord_app/modules/conjure/chat/conjureDeepLinks.tsx
import _modDef2074 from "../../../../_runtime/metro/02074__.js";
import ConjureLiveDestinationTypes from "../destinations/ConjureLiveDestinationTypes.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const regExp = new RegExp("\\[([^\\]]+)\\]\\((conjure:\\/\\/[^\\s)]+)\\)");
const regExp1 = new RegExp("^" + "\\[([^\\]]+)\\]\\((conjure:\\/\\/[^\\s)]+)\\)");
const result = size.fileFinishedImporting("modules/conjure/chat/conjureDeepLinks.tsx");

export function hasConjureDeepLinks(arr) {
  let hasItem = arr.includes(ConjureLiveDestinationTypes.CONJURE_DEEP_LINK_SCHEME);
  if (hasItem) {
    hasItem = regExp.test(arr);
  }
  return hasItem;
}
export function createConjureDeepLinkRule(arg0) {
  closure_0 = arg0;
  return {
    order: _modDef2074.defaultRules.link.order - 0.5,
    requiredFirstCharacters: ["["],
    match(arg0) {
      return regex.exec(arg0);
    },
    parse(label) {
      const obj = { label: label[1], target: closure_0(dependencyMap[0]).parseConjureDeepLink(label[2]) };
      return obj;
    },
    react(arg0, arg1, formatInline) {
      ({ label, target } = arg0);
      let tmp = label;
      if (null != target) {
        tmp = label;
        if (true !== formatInline.formatInline) {
          tmp = label;
          if (false !== formatInline.allowLinks) {
            tmp = closure_0(target, label, formatInline.key);
          }
        }
      }
      return tmp;
    },
  };
}
