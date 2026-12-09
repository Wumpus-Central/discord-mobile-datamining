// discord_app/modules/conjure/remix/useConjureCopyWidgetSetup.tsx
import ConjureProjectTypes from "../projects/ConjureProjectTypes.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../_runtime/metro/00019__.js";
import UserProfileStore from "../../user_profile/UserProfileStore.tsx";
import AuthenticationStore from "../../../stores/AuthenticationStore.tsx";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";
import ConjureRemixStore from "ConjureRemixStore.tsx";

const require = globalThis.__r;

require = fn;
let closure_8 = async function _isOnOwnProfile(arg0) {
  if (c6 === 2) {
    c6 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp6 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj2 = { value, done: true };
      return obj2;
    } else {
      return { value: "JSON", done: null };
    }
  } else {
    try {
      c6 = 2;
      if (0 === c5) {
        if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else {
          closure_3 = tmp3;
          closure_2 = tmp7;
          closure_130_0 = closure_0;
          closure_130_1 = undefined;
          id = id.getId();
          closure_130_1 = id;
          c4 = 1;
          c5 = 2;
          c6 = 1;
          const obj5 = { value: require("UserActionCreators").fetchProfile(id), done: false };
          return obj5;
        }
      } else if (1 === tmp7) {
        c4 = 0;
        c6 = 3;
        return { value: false, done: true };
      } else if (arg0 === 1) {
        c6 = 3;
        throw value;
      } else if (arg0 === 2) {
        c4 = 0;
        c6 = 3;
        const obj6 = { value, done: true };
        return obj6;
      } else {
        c4 = 0;
        const userProfile = closure_131_4.getUserProfile(closure_130_1);
        let widgets;
        if (userProfile != null) {
          widgets = userProfile.widgets;
        }
        dependencyMap = widgets;
        if (widgets == null) {
          dependencyMap = [];
        }
        c6 = 3;
        const obj = {
          value: dependencyMap.some((item) => closure_0(closure_1[8]).isApplicationWidgetWithId(item, closure_1_0)),
          done: true,
        };
        return obj;
      }
    } catch (tmp21) {
      if (tmp4 === c4) {
        c6 = tmp2;
        throw tmp21;
      } else {
        c5 = tmp;
      }
    }
  }
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/remix/useConjureCopyWidgetSetup.tsx");

export default function useConjureCopyWidgetSetup(projectId, arg1, close, openOwnProfileWidgets) {
  const _require = projectId;
  dependencyMap = arg1;
  noop = openOwnProfileWidgets;
  items = [ConjureRemixStore];
  const items1 = [projectId];
  const stateFromStores = require("initialize").useStateFromStores(
    items,
    () => null != ConjureRemixStore.getFailure(closure_0),
    items1,
  );
  let obj = require("initialize");
  const items2 = [ConjureProjectStore];
  const items3 = [projectId];
  const stateFromStores1 = require("initialize").useStateFromStores(
    items2,
    () => {
      const project = ConjureProjectStore.getProject(closure_0);
      let flag;
      if (project != null) {
        supported_surfaces = project.supported_surfaces;
        if (supported_surfaces != null) {
          flag = supported_surfaces.includes(ConjureProjectTypes.ConjureSupportedSurface.PROFILE_WIDGET);
        }
      }
      if (flag == null) {
        flag = false;
      }
      let tmp4;
      if (flag) {
        application_id = undefined;
        if (project != null) {
          application_id = project.application_id;
        }
        tmp4 = application_id;
      }
      return tmp4;
    },
    items3,
  );
  const items4 = [arg1, stateFromStores, close];
  const effect = noop.useEffect(() => {
    let tmp = closure_1;
    if (closure_1) {
      tmp = stateFromStores;
    }
    if (tmp) {
      close();
    }
  }, items4);
  const items5 = [arg1, stateFromStores1, close, openOwnProfileWidgets];
  const effect1 = noop.useEffect(() => {
    closure_1 = async function _finish(arg0) {
      if (c4 === 2) {
        c4 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp4 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "JSON", done: null };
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
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_1 = tmp2;
              closure_129_0 = undefined;
              v1 = 1;
              c4 = 1;
              const obj4 = {
                value: (function isOnOwnProfile() {
                  const self = this;
                  const apply = closure_1_8.apply;
                  if (typeof apply === "unknown") {
                    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                  } else {
                    applyArgumentsResult = apply(self, arguments);
                  }
                  return applyArgumentsResult;
                })(closure_0),
                done: false,
              };
              return obj4;
            }
          } else if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            closure_129_0 = value;
            if (!closure_130_0) {
              tmp5();
              if (closure_129_0) {
                v1();
              }
            }
            c4 = 3;
            return { value: "JSON", done: null };
          }
        } catch (tmp16) {
          c4 = tmp;
          throw tmp16;
        }
      }
    };
    if (closure_1) {
      if (null != stateFromStores1) {
        c0 = false;
        projectId(closure_1[10]).ignoreErrors(
          (function finish(arg0) {
            const self = this;
            const apply = closure_1.apply;
            if (typeof apply === "unknown") {
              let applyArgumentsResult = HermesBuiltin.applyArguments(self);
            } else {
              applyArgumentsResult = apply(self, arguments);
            }
            return applyArgumentsResult;
          })(tmp),
        );
        return () => {
          c0 = true;
        };
      }
    }
  }, items5);
}
export function hasProfileWidget(c0) {
  let flag;
  if (supported_surfaces != null) {
    supported_surfaces = supported_surfaces.supported_surfaces;
    if (supported_surfaces != null) {
      flag = supported_surfaces.includes(ConjureProjectTypes.ConjureSupportedSurface.PROFILE_WIDGET);
    }
  }
  if (flag == null) {
    flag = false;
  }
  return flag;
}
