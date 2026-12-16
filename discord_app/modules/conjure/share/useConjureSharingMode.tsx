// discord_app/modules/conjure/share/useConjureSharingMode.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4451 from "../intl/ConjureUntranslated.messages.js";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";

const require = globalThis.__r;

require = fn;
function conjureSharingOptions(install_scope) {
  const intl = util.intl;
  const tmp5 = _modDef4451;
  if ("user" === install_scope) {
    let GLdC7b = tmp5.umob1Q;
    let tmp6 = importDefault;
  } else {
    GLdC7b = tmp5.GLdC7b;
    tmp6 = importDefault;
  }
  const obj = { value: "collaborators", label: intl.string(GLdC7b), description: null };
  const intl2 = util.intl;
  const tmp6Result = tmp6(4451);
  obj.description = intl2.string("user" === install_scope ? tmp6Result.mU6fzr : tmp6Result.Nvva0C);
  items = [obj, ,];
  const obj2 = { value: "link", label: null, description: null };
  const intl3 = util.intl;
  obj2.label = intl3.string(tmp6(4451)["ezD+PA"]);
  const intl4 = util.intl;
  obj2.description = intl4.string(tmp6(4451).EcB0kq);
  items[1] = obj2;
  const obj3 = { value: "public", label: null, description: null };
  const intl5 = util.intl;
  obj3.label = intl5.string(tmp6(4451).f9AcX6);
  const intl6 = util.intl;
  obj3.description = intl6.string(tmp6(4451).vA37l0);
  items[2] = obj3;
  return items;
}
let isProjectOwner = fn(5489).isProjectOwner;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/share/useConjureSharingMode.tsx");

export default function useConjureSharingMode(arg0) {
  _require = arg0;
  let obj = arg1;
  if (arg1 === undefined) {
    obj = {};
  }
  let flag = obj.loadShareLinks;
  if (flag === undefined) {
    flag = true;
  }
  let stateFromStores;
  c6 = undefined;
  items = [c6];
  const items1 = [arg0];
  stateFromStores = require("initialize").useStateFromStores(
    items,
    () => {
      let project = ConjureProjectStore.getProject(closure_0);
      if (project == null) {
        project = null;
      }
      return project;
    },
    items1,
  );
  const tmp4 = flag(stateFromStores[7])(arg0, flag);
  const shareLinksEnabled = tmp4.shareLinksEnabled;
  const setShareLinksEnabled = tmp4.setShareLinksEnabled;
  const reload = tmp4.reload;
  let obj2 = require("initialize");
  let obj3 = reload;
  [tmp6, c6] = setShareLinksEnabled(reload.useState(null), 2);
  const tmp7 = setShareLinksEnabled(reload.useState(false), 2);
  isProjectOwner = tmp7[1];
  _require = shareLinksEnabled(function* (arg0) {
    if (v32 === 2) {
      v32 = 3;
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
        v32 = 2;
        if (0 === v3) {
          if (arg0 === 1) {
            v32 = 3;
            throw value;
          } else if (arg0 === 2) {
            v32 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_2 = tmp3;
            closure_1 = tmp38;
            closure_129_0 = undefined;
            closure_129_1 = undefined;
            let conjureSharingChangeResult = null;
            if (null != closure_2) {
              conjureSharingChangeResult = closure_0(stateFromStores[8]).conjureSharingChange(tmp46, c3, closure_0);
              const obj4 = closure_0(stateFromStores[8]);
            }
            closure_129_0 = conjureSharingChangeResult;
            if (null != closure_2) {
              if (null != conjureSharingChangeResult) {
                const _Object = Object;
                if (0 !== Object.keys(conjureSharingChangeResult).length) {
                  _undefined(closure_0);
                  closure_1_7(false);
                  closure_129_1 = true;
                  c3 = 1;
                  v3 = 2;
                  v32 = 1;
                  const obj6 = {
                    value: closure_0(stateFromStores[9]).updateProjectSettings(tmp46.id, conjureSharingChangeResult),
                    done: false,
                  };
                  return obj6;
                }
              }
            }
            v32 = 3;
            return { value: true, done: true };
          }
        } else {
          if (1 === tmp7) {
            c3 = 0;
            closure_129_1 = false;
            closure_1_7(true);
            if (closure_1) {
              v3 = 3;
              v32 = 1;
              const obj7 = { value: v32(), done: false };
              return obj7;
            } else {
              _undefined(null);
              v32 = 3;
            }
          } else if (2 === tmp7) {
            if (arg0 === 1) {
              v32 = 3;
              throw value;
            } else if (arg0 !== 2) {
              if (null != closure_129_0.share_links_enabled) {
                v3(closure_129_0.share_links_enabled);
              }
              c3 = 0;
            }
          } else if (arg0 === 1) {
            v32 = 3;
            throw value;
          } else if (arg0 === 2) {
            v32 = 3;
            const obj = { value, done: true };
            return obj;
          }
          c3 = 0;
          v32 = 3;
          const obj8 = { value, done: true };
          return obj8;
        }
      } catch (tmp37) {
        if (tmp4 === c3) {
          v32 = tmp2;
          throw tmp37;
        } else {
          v3 = tmp;
        }
        tmp38 = c3;
      }
    }
  });
  const items2 = [stateFromStores, shareLinksEnabled, setShareLinksEnabled, flag, reload];
  let install_scope;
  const callback = reload.useCallback(function () {
    const self = this;
    const apply = closure_0.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  }, items2);
  if (stateFromStores != null) {
    install_scope = stateFromStores.install_scope;
  }
  const items3 = [install_scope];
  let tmp11 = null != stateFromStores;
  const memo = obj3.useMemo(() => conjureSharingOptions(install_scope), items3);
  if (tmp11) {
    tmp11 = isProjectOwner(stateFromStores);
  }
  let tmp13 = tmp6;
  if (tmp6 == null) {
    let conjureSharingModeResult = null;
    if (null != stateFromStores) {
      conjureSharingModeResult = tmp(tmp2[8]).conjureSharingMode(stateFromStores, shareLinksEnabled);
      const tmpResult = tmp(tmp2[8]);
    }
    tmp13 = conjureSharingModeResult;
  }
  let tmp15 = null;
  if (null != stateFromStores) {
    let tmp16 = tmp6;
    if (tmp6 == null) {
      let str = "collaborators";
      if (tmpResult2.isProjectPublic(stateFromStores)) {
        str = "public";
      }
      tmp16 = str;
      tmpResult2 = tmp(tmp2[10]);
    }
    let str2 = "collaborators";
    if ("public" === tmp16) {
      str2 = "public";
    }
    tmp15 = str2;
  }
  return {
    project: stateFromStores,
    isOwner: tmp11,
    options: memo,
    access: tmp15,
    mode: tmp13,
    canChange: null != stateFromStores && tmp11,
    changing: null != tmp6,
    loadFailed: tmp4.loadFailed,
    saveFailed: tmp7[0],
    reload,
    changeMode: callback,
  };
}
export { conjureSharingOptions };
