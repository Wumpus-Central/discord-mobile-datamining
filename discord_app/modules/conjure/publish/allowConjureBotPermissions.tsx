// discord_app/modules/conjure/publish/allowConjureBotPermissions.tsx
import ConjureActionCreators from "../projects/ConjureActionCreators.tsx";
import conjureBotPermissions from "conjureBotPermissions.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import ConjurePreviewAddBotPromptStore from "../preview_add_bot_prompt/ConjurePreviewAddBotPromptStore.tsx";

require = fn;
let closure_6 = async function _allowConjureBotPermissions(arg0) {
  if (c7 === 2) {
    c7 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp4 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj4 = { value, done: true };
      return obj4;
    } else {
      return { value: "JSON", done: "JSON" };
    }
  } else {
    try {
      c7 = 2;
      if (0 === c6) {
        if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c7 = 3;
          const obj6 = { value, done: true };
          return obj6;
        } else {
          closure_4 = tmp2;
          c5 = 0;
          closure_133_0 = closure_0;
          closure_133_1 = closure_1;
          closure_133_2 = undefined;
          closure_133_3 = undefined;
          closure_133_4 = undefined;
          let _prompt;
          const tmp66 = conjureBotPermissions;
          set = tmp66;
          dependencyMap = tmp66.conjurePendingBotPermissions;
          c6 = 1;
          c7 = 1;
          const obj7 = { value: ConjureActionCreators.approveConjureBotPermissions(closure_0, closure_1), done: false };
          return obj7;
        }
      } else if (arg0 === 1) {
        c7 = 3;
        throw value;
      } else if (arg0 === 2) {
        c7 = 3;
        const obj8 = { value, done: true };
        return obj8;
      } else {
        closure_133_2 = dependencyMap(value);
        if (null == closure_133_2) {
          items = [];
        } else {
          items = closure_132_0(closure_132_2[3]).conjureBotPermissionNames(closure_133_2);
          const obj = closure_132_0(closure_132_2[3]);
        }
        set = new Set(items);
        closure_133_3 = set;
        const result = closure_132_0(closure_132_2[3]).conjureBotPermissionNames(closure_133_1);
        closure_133_4 = result.filter((item) => !set.has(item));
        if (0 !== closure_133_4.length) {
          _prompt = closure_132_5.getPrompt(closure_133_0);
          if (null == _prompt) {
            const intl = closure_132_0(closure_132_2[6]).intl;
            const obj9 = { permissions: closure_133_4.join(", ") };
            closure_132_4(closure_133_0, intl.formatToPlainString(closure_132_1(closure_132_2[7]).vdTDw0, obj9));
          } else {
            closure_132_0(closure_132_2[5]);
          }
          const obj5 = closure_132_0(closure_132_2[5]);
          const result1 = obj5.answerConjurePreviewAddBotPrompt(closure_133_0, _prompt.id, "added", closure_133_4);
        }
        c7 = 3;
        const obj2 = closure_132_0(closure_132_2[3]);
      }
    } catch (tmp46) {
      c7 = tmp;
      throw tmp46;
    }
  }
};
const sendUserMessage = fn(7799).sendUserMessage;
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/publish/allowConjureBotPermissions.tsx");

export default function allowConjureBotPermissions() {
  const self = this;
  const apply = closure_6.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
