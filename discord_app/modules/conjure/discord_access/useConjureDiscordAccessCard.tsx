// discord_app/modules/conjure/discord_access/useConjureDiscordAccessCard.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4381 from "../intl/ConjureUntranslated.messages.js";
import shared from "../../../design/shared.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import ConjureChatStore from "../chat/ConjureChatStore.tsx";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";

const require = globalThis.__r;

require = fn;
function conjureDiscordAccessAnswer(messages, arg1, stateFromStores1) {
  closure_0 = arg1;
  const findIndexResult = messages.findIndex(
    (discordAccessRequest) => discordAccessRequest.discordAccessRequest === closure_0,
  );
  if (-1 === findIndexResult) {
    return null;
  } else {
    const intl = util.intl;
    const intl2 = util.intl;
    let flag = false;
    const stringResult = intl.string(_modDef4381.Mt9ElY);
    const substr = messages.slice(findIndexResult + 1);
    const iter = substr[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp5 = nextResult;
      if ("user" === nextResult.role) {
        flag = true;
        if (null != stateFromStores1) {
          if (tmp5.user_id === stateFromStores1) {
            let str = tmp5.content;
            let trimmed = str.trim();
            if (trimmed === stringResult) {
              iter.return();
              let str3 = "allowed";
              return "allowed";
            } else if (tmp11 === stringResult1) {
              iter.return();
              let str2 = "declined";
              return "declined";
            }
          }
        }
      } else {
        if (flag) {
          iter.return();
          break;
        }
        return null;
      }
      continue;
    }
    stringResult1 = intl2.string(_modDef4381.peWVwI);
  }
}
const isProjectOwner = fn(5425).isProjectOwner;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/discord_access/useConjureDiscordAccessCard.tsx");

export default function useConjureDiscordAccessCard(arg0, arg1, arg2, arg3) {
  _require = arg0;
  closure_1 = arg1;
  dependencyMap = arg3;
  items = [ConjureProjectStore];
  const items1 = [arg0];
  const stateFromStores = require("initialize").useStateFromStores(
    items,
    () => {
      const project = ConjureProjectStore.getProject(closure_0);
      let tmp2 = null != project;
      if (tmp2) {
        tmp2 = isProjectOwner(project);
      }
      return tmp2;
    },
    items1,
  );
  let obj = require("initialize");
  const items2 = [ConjureProjectStore];
  const items3 = [arg0];
  const stateFromStores1 = require("initialize").useStateFromStores(
    items2,
    () => {
      const project = ConjureProjectStore.getProject(closure_0);
      let owner_user_id;
      if (project != null) {
        owner_user_id = project.owner_user_id;
      }
      return owner_user_id;
    },
    items3,
  );
  let obj2 = require("initialize");
  const items4 = [ConjureChatStore];
  const items5 = [arg0, arg1, stateFromStores1];
  let stateFromStores2 = require("initialize").useStateFromStores(
    items4,
    () => conjureDiscordAccessAnswer(ConjureChatStore.getMessages(closure_0), closure_1, stateFromStores1),
    items5,
  );
  const tmp5 = _slicedToArray(noop.useState(null), 2);
  _slicedToArray = tmp5[1];
  if (stateFromStores2 == null) {
    stateFromStores2 = tmp5[0];
  }
  let tmp6 = arg2;
  noop = obj4.useRef(false);
  const obj3 = require("initialize");
  [tmp8, ConjureChatStore] = noop.useState(false);
  const tmp4Result = _slicedToArray(noop.useState(false), 2);
  [tmp10, ConjureProjectStore] = noop.useState(null);
  if (arg2) {
    tmp6 = null == stateFromStores2;
  }
  const items6 = [arg0, arg3];
  [][0] = arg3;
  const callback = obj4.useCallback(
    stateFromStores1(function* () {
      if (c4 === 2) {
        c4 = 3;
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
          c4 = 2;
          if (0 === c3) {
            if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              closure_0 = tmp7;
              closure_128_0 = undefined;
              if (null != closure_2) {
                if (!ref.current) {
                  ref.current = true;
                  ConjureChatStore(true);
                  ConjureProjectStore(null);
                  dependencyMap = 1;
                  c3 = 2;
                  c4 = 1;
                  const obj5 = { value: closure_0(7813).grantConjureDiscordAccess(closure_0), done: false };
                  return obj5;
                }
              }
              c4 = 3;
            }
          } else if (1 === tmp7) {
            dependencyMap = 0;
            closure_129_5.current = false;
            closure_129_6(false);
            const intl = closure_0(1113).intl;
            closure_128_0 = intl.string(tmp3(4381)["xSbZZ/"]);
            closure_129_7(closure_128_0);
            const AccessibilityAnnouncer = closure_0(5249).AccessibilityAnnouncer;
            AccessibilityAnnouncer.announce(closure_128_0, "assertive");
            c4 = 3;
            const obj6 = { value: undefined, done: true };
            return obj6;
          } else if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 !== 2) {
            dependencyMap = 0;
            closure_129_6(false);
            closure_129_4("allowed");
            const AccessibilityAnnouncer2 = closure_0(5249).AccessibilityAnnouncer;
            const intl2 = closure_0(1113).intl;
            AccessibilityAnnouncer2.announce(intl2.string(tmp3(4381)["3uwqln"]), "polite");
            const intl3 = closure_0(1113).intl;
            closure_129_2(intl3.string(tmp3(4381).Mt9ElY));
          }
          dependencyMap = 0;
          c4 = 3;
          const obj = { value, done: true };
          return obj;
        } catch (tmp33) {
          if (tmp4 === dependencyMap) {
            c4 = tmp2;
            throw tmp33;
          } else {
            c3 = tmp;
          }
        }
      }
    }),
    items6,
  );
  let obj5 = { answer: stateFromStores2, actions: null, ownerOnly: null, error: null };
  let tmp13 = null;
  if (tmp6) {
    tmp13 = null;
    if (stateFromStores) {
      tmp13 = null;
      if (null != arg3) {
        let obj6 = { allow: callback, decline: tmp12, pending: tmp8 };
        tmp13 = obj6;
      }
    }
  }
  obj5.actions = tmp13;
  let tmp14 = tmp6;
  if (tmp6) {
    tmp14 = !stateFromStores;
  }
  obj5.ownerOnly = tmp14;
  let tmp15 = null;
  if (tmp6) {
    tmp15 = tmp10;
  }
  obj5.error = tmp15;
  return obj5;
}
export { conjureDiscordAccessAnswer };
