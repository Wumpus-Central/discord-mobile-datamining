// discord_app/modules/conjure/server_widgets/useConjureAddWidgetToProfile.tsx
import utils_FunctionUtils from "../../../../discord_common/js/shared/utils/FunctionUtils.tsx";
import conjureServerWidgetConsent from "conjureServerWidgetConsent.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import UserProfileStore from "../../user_profile/UserProfileStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";

require = fn;
function useConjureWidgetAdd(arg0) {
  _require = arg0;
  noop = async function _add() {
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
        if (0 === c1) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_0 = tmp3;
            if (!ref.current) {
              if (stateFromStores1) {
                ref.current = true;
                _slicedToArray(true);
                c3 = 1;
                c1 = 2;
                c4 = 1;
                const obj4 = { value: _require(), done: false };
                return obj4;
              }
            }
            c4 = 3;
          }
        } else if (1 === tmp7) {
          c3 = 0;
          closure_128_2.current = false;
          closure_128_3(false);
          throw closure_2;
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 !== 2) {
          c3 = 0;
          closure_128_2.current = false;
          closure_128_3(false);
        }
        c3 = 0;
        closure_128_2.current = false;
        closure_128_3(false);
        c4 = 3;
        const obj = { value, done: true };
        return obj;
      } catch (tmp28) {
        closure_2 = tmp28;
        if (tmp4 === c3) {
          c4 = tmp2;
          throw tmp28;
        } else {
          c1 = tmp;
        }
      }
    }
  };
  items = [UserStore];
  const stateFromStores = require("initialize").useStateFromStores(items, () => {
    currentUser = currentUser.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    return id;
  });
  closure_129_0 = stateFromStores;
  let obj = require("initialize");
  const items1 = [UserProfileStore];
  const items2 = [stateFromStores];
  stateFromStores1 = require("initialize").useStateFromStores(
    items1,
    () => {
      let isLoadedProfileResult = null != closure_0;
      if (isLoadedProfileResult) {
        isLoadedProfileResult = conjureServerWidgetConsent.isLoadedProfile(UserProfileStore.getUserProfile(tmp));
      }
      return isLoadedProfileResult;
    },
    items2,
  );
  closure_2 = noop.useRef(false);
  const tmp3 = _slicedToArray(noop.useState(false), 2);
  _slicedToArray = tmp3[1];
  return {
    adding: tmp3[0],
    disabled: !stateFromStores1,
    add() {
      utils_FunctionUtils.ignoreErrors(
        (function add() {
          const self = this;
          const apply = closure_1_4.apply;
          if (typeof apply === "unknown") {
            let applyArgumentsResult = HermesBuiltin.applyArguments(self);
          } else {
            applyArgumentsResult = apply(self, arguments);
          }
          return applyArgumentsResult;
        })(),
      );
    },
  };
}
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/server_widgets/useConjureAddWidgetToProfile.tsx");

export default function useConjureAddWidgetToProfile(project, openOwnProfileWidgets, arg2) {
  closure_0 = project;
  closure_1 = openOwnProfileWidgets;
  asyncGeneratorStep = arg2;
  return useConjureWidgetAdd(
    asyncGeneratorStep(async () => {
      if (c3 === 2) {
        c3 = 3;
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
          c3 = 2;
          if (0 === c2) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              dependencyMap = tmp5;
              closure_128_0 = undefined;
              application_id = tmp2.application_id;
              closure_128_0 = application_id;
              if (!obj9.isTurningOnConjureServerWidget(application_id)) {
                if ("guild" !== tmp2.install_scope) {
                  c2 = 2;
                  c3 = 1;
                  const obj4 = {
                    value: tmp2(15875).addOwnConjureWidgetToProfile(application_id, showToast.showToast),
                    done: false,
                  };
                  return obj4;
                } else {
                  const promise = new Promise((arg0) => c2.turnOnServerWidget(closure_1_0, closure_1, id.id, arg0));
                  c2 = 1;
                  c3 = 1;
                  const obj6 = { value: promise, done: false };
                  return obj6;
                }
              }
              obj9 = tmp2(15875);
            }
          } else {
            if (1 === tmp5) {
              if (arg0 === 1) {
                c3 = 3;
                throw value;
              } else if (arg0 === 2) {
                c3 = 3;
                const obj7 = { value, done: true };
                return obj7;
              }
            } else if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 !== 2) {
              if (value) {
                const result = tmp2(10833).setConjureCopyWidgetOffered(closure_128_0, false);
                closure_129_1();
                const obj = tmp2(10833);
              }
            }
            c3 = 3;
            const obj8 = { value, done: true };
            return obj8;
          }
          c3 = 3;
        } catch (tmp22) {
          c3 = tmp;
          throw tmp22;
        }
      }
    }),
  );
}
export { useConjureWidgetAdd };
