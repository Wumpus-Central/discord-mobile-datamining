// discord_app/modules/conjure/remix/useConjureCopyWidgetSetup.tsx
import DispatcherDefault from "../../../Dispatcher.tsx";
import ConjureProjectTypes from "../projects/ConjureProjectTypes.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../_runtime/metro/00019__.js";
import AuthenticationStore from "../../../stores/AuthenticationStore.tsx";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";
import ConjureRemixStore from "ConjureRemixStore.tsx";

const require = globalThis.__r;

require = fn;
function setConjureCopyWidgetOffered(applicationId, offered) {
  DispatcherDefault.dispatch({ type: "CONJURE_COPY_WIDGET_OFFER_SET", applicationId, offered });
}
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/remix/useConjureCopyWidgetSetup.tsx");

export default function useConjureCopyWidgetSetup(projectId, arg1, close, openOwnProfileWidgets) {
  const _require = projectId;
  closure_1 = arg1;
  dependencyMap = close;
  closure_3 = openOwnProfileWidgets;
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
  const effect = stateFromStores.useEffect(() => {
    let tmp = closure_1;
    if (closure_1) {
      tmp = stateFromStores;
    }
    if (tmp) {
      dependencyMap();
    }
  }, items4);
  const items5 = [arg1, stateFromStores1, close, openOwnProfileWidgets];
  const effect1 = stateFromStores.useEffect(() => {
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
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_1 = tmp2;
              closure_129_0 = closure_0;
              let id;
              id = stateFromStores1.getId();
              const obj5 = projectId(5361);
              v1 = 1;
              c4 = 1;
              const obj4 = {
                value: obj5.ignoreErrors(projectId(10834).fetchWidgetConfigs(closure_0, { force: true })),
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
            let tmp7 = closure_130_0;
            if (!closure_130_0) {
              tmp7 = stateFromStores1.getId() !== id;
            }
            if (!tmp7) {
              setConjureCopyWidgetOffered(closure_129_0, true);
              tmp5();
              v1();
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
    if (closure_1) {
      if (null != stateFromStores1) {
        c0 = false;
        projectId(5361).ignoreErrors(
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
export { setConjureCopyWidgetOffered };
