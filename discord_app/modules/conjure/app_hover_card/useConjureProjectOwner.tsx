// discord_app/modules/conjure/app_hover_card/useConjureProjectOwner.tsx
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import UserStore from "../../../stores/UserStore.tsx";

const require = globalThis.__r;

const require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/app_hover_card/useConjureProjectOwner.tsx");

export default function useConjureProjectOwner(owner_user_id, arg1) {
  _require = arg1;
  owner_user_id = undefined;
  if (owner_user_id != null) {
    owner_user_id = owner_user_id.owner_user_id;
  }
  if (owner_user_id == null) {
    owner_user_id = null;
  }
  [first, _slicedToArray] = stateFromStores.useState(null);
  items = [arg1, owner_user_id];
  const effect = stateFromStores.useEffect(() => {
    closure_1 = async function _requestOwner(arg0) {
      if (c4 === 2) {
        c4 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp4 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj3 = { value, done: true };
          return obj3;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          c4 = 2;
          if (0 === v1) {
            if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              closure_2 = tmp5;
              closure_1 = tmp2;
              closure_129_0 = closure_0;
              v1 = 1;
              c4 = 1;
              const obj5 = { value: closure_2_0(owner_user_id[4]).requestMessageAuthor(closure_0), done: false };
              return obj5;
            }
          } else if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            let tmp7 = closure_130_0;
            if (closure_130_0) {
              tmp7 = null == user.getUser(closure_129_0);
            }
            if (tmp7) {
              v1(closure_129_0);
            }
            c4 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp20) {
          c4 = tmp;
          throw tmp20;
        }
      }
    };
    if (c0) {
      if (null != closure_1) {
        c0 = true;
        (function requestOwner(arg0) {
          const self = this;
          const apply = closure_1.apply;
          if (typeof apply === "unknown") {
            let applyArgumentsResult = HermesBuiltin.applyArguments(self);
          } else {
            applyArgumentsResult = apply(self, arguments);
          }
          return applyArgumentsResult;
        })(tmp);
        return () => {
          c0 = false;
        };
      }
    }
  }, items);
  const items1 = [UserStore];
  const items2 = [owner_user_id];
  stateFromStores = require("initialize").useStateFromStores(
    items1,
    () => {
      let tmp2 = null;
      if (null != owner_user_id) {
        let user = UserStore.getUser(tmp);
        if (user == null) {
          user = null;
        }
        tmp2 = user;
      }
      return tmp2;
    },
    items2,
  );
  const items3 = [stateFromStores, owner_user_id, first];
  return stateFromStores.useMemo(() => {
    const obj = { owner: stateFromStores, isSettled: null };
    let tmp2 = null == owner_user_id;
    if (!tmp2) {
      tmp2 = null != stateFromStores;
    }
    if (!tmp2) {
      tmp2 = first === owner_user_id;
    }
    obj.isSettled = tmp2;
    return obj;
  }, items3);
}
