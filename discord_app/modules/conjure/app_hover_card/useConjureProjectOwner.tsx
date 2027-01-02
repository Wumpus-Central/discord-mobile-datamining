// discord_app/modules/conjure/app_hover_card/useConjureProjectOwner.tsx
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import UserStore from "../../../stores/UserStore.tsx";

const require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/app_hover_card/useConjureProjectOwner.tsx");

export default function useConjureProjectOwner(owner_user_id, arg1) {
  owner_user_id = undefined;
  if (owner_user_id != null) {
    owner_user_id = owner_user_id.owner_user_id;
  }
  if (owner_user_id == null) {
    owner_user_id = null;
  }
  const conjureOriginalOwnerId = stateFromStores(5553).getConjureOriginalOwnerId(owner_user_id);
  stateFromStores = owner_user_id;
  const tmp6 = _slicedToArray(noop.useState(null), 2);
  items = [arg1, owner_user_id];
  const effect = noop.useEffect(() => {
    closure_1 = async function _requestUser(arg0) {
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
          return { value: "Icon", done: null };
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
              closure_1 = tmp2;
              closure_129_0 = closure_0;
              c3 = 1;
              c4 = 1;
              const obj5 = { value: stateFromStores(closure_2_1[4]).requestMessageAuthor(closure_0), done: false };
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
              tmp5(closure_129_0);
            }
            c4 = 3;
            return { value: "Icon", done: null };
          }
        } catch (tmp20) {
          c4 = tmp;
          throw tmp20;
        }
      }
    };
    if (closure_1) {
      if (null != c0) {
        c0 = true;
        (function requestUser(arg0) {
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
  let obj = stateFromStores(5553);
  let tmp2 = stateFromStores;
  const tmp5 = _slicedToArray;
  const items1 = [UserStore];
  const items2 = [owner_user_id];
  stateFromStores = stateFromStores(504).useStateFromStores(
    items1,
    () => {
      let tmp2 = null;
      if (null != stateFromStores) {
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
  dependencyMap = tmp10;
  closure_129_0 = conjureOriginalOwnerId;
  closure_129_1 = arg1;
  const tmp5Result = tmp5(noop.useState(null), 2);
  closure_129_2 = tmp5Result[1];
  const items3 = [arg1, conjureOriginalOwnerId];
  const effect1 = noop.useEffect(() => {
    closure_1 = async function _requestUser(arg0) {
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
          return { value: "Icon", done: null };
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
              closure_1 = tmp2;
              closure_129_0 = closure_0;
              c3 = 1;
              c4 = 1;
              const obj5 = { value: stateFromStores(closure_2_1[4]).requestMessageAuthor(closure_0), done: false };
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
              tmp5(closure_129_0);
            }
            c4 = 3;
            return { value: "Icon", done: null };
          }
        } catch (tmp20) {
          c4 = tmp;
          throw tmp20;
        }
      }
    };
    if (closure_1) {
      if (null != c0) {
        c0 = true;
        (function requestUser(arg0) {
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
  }, items3);
  let obj3 = stateFromStores(504);
  const items4 = [UserStore];
  const items5 = [conjureOriginalOwnerId];
  const stateFromStores1 = tmp2(504).useStateFromStores(
    items4,
    () => {
      let tmp2 = null;
      if (null != stateFromStores) {
        let user = UserStore.getUser(tmp);
        if (user == null) {
          user = null;
        }
        tmp2 = user;
      }
      return tmp2;
    },
    items5,
  );
  _slicedToArray = tmp14;
  const items6 = [
    stateFromStores,
    stateFromStores1,
    null == owner_user_id || null != stateFromStores || tmp6[0] === owner_user_id,
    null == conjureOriginalOwnerId || null != stateFromStores1 || tmp5Result[0] === conjureOriginalOwnerId,
  ];
  return noop.useMemo(() => {
    const obj = { owner: stateFromStores, originalOwner: stateFromStores1, isSettled: null };
    let tmp = closure_1;
    if (closure_1) {
      tmp = closure_3;
    }
    obj.isSettled = tmp;
    return obj;
  }, items6);
}
