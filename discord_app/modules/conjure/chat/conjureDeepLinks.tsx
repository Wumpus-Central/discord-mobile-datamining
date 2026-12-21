// discord_app/modules/conjure/chat/conjureDeepLinks.tsx
import _modDef2076 from "../../../../_runtime/metro/02076__.js";
import ConjureLiveDestinationTypes from "../destinations/ConjureLiveDestinationTypes.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const regExp = new RegExp(
  "\\[((?:[^\\[\\]\\n]|\\[[^\\[\\]\\n]*\\])+)\\]\\((conjure:\\/\\/[^\\s)]+)\\)|<(conjure:\\/\\/[A-Za-z0-9][^\\s`>)]*)>|(conjure:\\/\\/[A-Za-z0-9](?:[^\\s<>()[\\]`\"']*[^\\s<>()[\\]`\"'.,!?;:])?)",
);
const regExp1 = new RegExp(
  "\\[((?:[^\\[\\]\\n]|\\[[^\\[\\]\\n]*\\])+)\\]\\((conjure:\\/\\/[^\\s)]+)\\)|<(conjure:\\/\\/[A-Za-z0-9][^\\s`>)]*)>|(conjure:\\/\\/[A-Za-z0-9](?:[^\\s<>()[\\]`\"']*[^\\s<>()[\\]`\"'.,!?;:])?)",
  "g",
);
const regExp2 = new RegExp(
  "^(?:" +
    "\\[((?:[^\\[\\]\\n]|\\[[^\\[\\]\\n]*\\])+)\\]\\((conjure:\\/\\/[^\\s)]+)\\)|<(conjure:\\/\\/[A-Za-z0-9][^\\s`>)]*)>|(conjure:\\/\\/[A-Za-z0-9](?:[^\\s<>()[\\]`\"']*[^\\s<>()[\\]`\"'.,!?;:])?)" +
    ")",
);
const result = size.fileFinishedImporting("modules/conjure/chat/conjureDeepLinks.tsx");

export function hasConjureDeepLinks(arr) {
  let hasItem = arr.includes(ConjureLiveDestinationTypes.CONJURE_DEEP_LINK_SCHEME);
  if (hasItem) {
    hasItem = regExp.test(arr);
  }
  return hasItem;
}
export function stripConjureDeepLinks(body) {
  let replaced = body;
  if (body.includes(ConjureLiveDestinationTypes.CONJURE_DEEP_LINK_SCHEME)) {
    replaced = body.replace(regExp1, (arg0, arg1, arg2, arg3, arg4) => {
      let trimmed = arg1;
      if (null == arg1) {
        let str = arg3;
        if (arg3 == null) {
          str = arg4;
        }
        if (str == null) {
          str = "";
        }
        let str3 = str.slice(ConjureLiveDestinationTypes.CONJURE_DEEP_LINK_SCHEME.length).split(/[/?#]/, 1)[0];
        if (str3 == null) {
          str3 = "";
        }
        const str2 = str.slice(ConjureLiveDestinationTypes.CONJURE_DEEP_LINK_SCHEME.length);
        trimmed = str3.replace(/[_-]+/g, " ").trim();
        const str5 = str3.replace(/[_-]+/g, " ");
      }
      return trimmed;
    });
  }
  return replaced;
}
export function createConjureDeepLinkRule(arg0) {
  closure_0 = arg0;
  return {
    order: _modDef2076.defaultRules.autolink.order - 0.5,
    requiredFirstCharacters: ["[", "<", "c"],
    match(arg0) {
      return regex.exec(arg0);
    },
    parse(arg0) {
      if (null != arg0[1]) {
        if (null != arg0[2]) {
          const obj2 = { label: arg0[1], target: closure_0(11058).parseConjureDeepLink(arg0[2]) };
          let obj = obj2;
          const obj3 = closure_0(11058);
        }
        return obj;
      }
      let str = arg0[3];
      if (str == null) {
        str = arg0[4];
      }
      if (str == null) {
        str = "";
      }
      let str3 = str.slice(closure_0(11058).CONJURE_DEEP_LINK_SCHEME.length).split(/[/?#]/, 1)[0];
      if (str3 == null) {
        str3 = "";
      }
      obj = { label: null, target: null };
      const str2 = str.slice(closure_0(11058).CONJURE_DEEP_LINK_SCHEME.length);
      obj.label = str3.replace(/[_-]+/g, " ").trim();
      const str4 = str3.replace(/[_-]+/g, " ");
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
