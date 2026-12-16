// discord_app/modules/conjure/model_settings/useConjureLandingModelCatalog.tsx
import HTTPUtils from "../../../../discord_common/js/packages/http-utils/HTTPUtils.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../_runtime/metro/00019__.js";
import UserStore from "../../../stores/UserStore.tsx";
import ConjureModelSettingsStore from "ConjureModelSettingsStore.tsx";
import Dispatcher from "../../../Dispatcher.tsx";

require = fn;
let closure_11 = async function _loadConjureLandingModelCatalog(arg0) {
  if (c6 === 2) {
    c6 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp7 === 3) {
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
      c6 = 2;
      if (0 === c5) {
        if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_2 = tmp4;
          closure_1 = tmp8;
          closure_129_0 = closure_0;
          let body;
          c4 = 2;
          const HTTP = HTTPUtils.HTTP;
          const obj4 = { url: constants.CONJURE_MODEL_SETTINGS, rejectWithError: true };
          c5 = 3;
          c6 = 1;
          const obj5 = { value: HTTP.get(obj4), done: false };
          return obj5;
        }
      } else if (1 === tmp8) {
        c4 = 0;
        if (closure_130_10 === closure_129_0) {
          closure_130_9 = null;
        }
        throw closure_3;
      } else {
        if (2 === tmp8) {
          c4 = 1;
        } else if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 0;
          if (closure_130_10 === closure_129_0) {
            closure_130_9 = null;
          }
          c6 = 3;
          const obj6 = { value, done: true };
          return obj6;
        } else {
          body = value.body;
          if (closure_130_10 !== closure_129_0) {
            c4 = 0;
            if (closure_130_10 === closure_129_0) {
              closure_130_9 = null;
            }
            c6 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          } else {
            const obj7 = { type: "CONJURE_MODEL_CATALOG_SET", catalog: body };
            closure_130_1(closure_130_2[6]).dispatch(obj7);
            c4 = 1;
            obj = closure_130_1(closure_130_2[6]);
          }
        }
        c4 = 0;
        if (closure_130_10 === closure_129_0) {
          closure_130_9 = null;
        }
        c6 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      }
    } catch (tmp37) {
      closure_3 = tmp37;
      if (tmp5 === c4) {
        c6 = tmp3;
        throw tmp37;
      } else if (tmp2 === tmp39) {
        c5 = tmp2;
      } else {
        c5 = tmp;
      }
    }
  }
};
const Endpoints = fn(1071).Endpoints;
let obj = { tiers: fn(19336).CONJURE_LANDING_TIER_SEATS, choices: null };
const ConjureLandingModelChoices = fn(19336);
obj.choices = ConjureLandingModelChoices.landingModelChoices();
let closure_9 = null;
let closure_10 = 0;
const subscription = Dispatcher.subscribe("LOGOUT", () => {
  closure_10 = closure_10 + 1;
  closure_9 = null;
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/model_settings/useConjureLandingModelCatalog.tsx");

export default function useConjureLandingModelCatalog() {
  obj = stateFromStores(504);
  items = [UserStore];
  stateFromStores = obj.useStateFromStores(items, () => {
    currentUser = currentUser.getCurrentUser();
    let isStaffResult;
    if (currentUser != null) {
      isStaffResult = currentUser.isStaff();
    }
    let tmp2 = true === isStaffResult;
    if (!tmp2) {
      let isStaffPersonalResult;
      if (currentUser != null) {
        isStaffPersonalResult = currentUser.isStaffPersonal();
      }
      tmp2 = true === isStaffPersonalResult;
    }
    return tmp2;
  });
  const items1 = [ConjureModelSettingsStore];
  let stateFromStores1 = stateFromStores(504).useStateFromStores(items1, () => landingCatalog.getLandingCatalog());
  const items2 = [stateFromStores, stateFromStores1];
  const effect = noop.useEffect(() => {
    let tmp = stateFromStores;
    if (stateFromStores) {
      tmp = null == stateFromStores1;
    }
    if (tmp) {
      let tmp6 = null == ConjureModelSettingsStore.getLandingCatalog();
      if (tmp6) {
        tmp6 = null == closure_9;
      }
      if (tmp6) {
        closure_9 = (function loadConjureLandingModelCatalog() {
          const self = this;
          const apply = closure_1_11.apply;
          if (typeof apply === "unknown") {
            let applyArgumentsResult = HermesBuiltin.applyArguments(self);
          } else {
            applyArgumentsResult = apply(self, arguments);
          }
          return applyArgumentsResult;
        })(closure_10);
      }
    }
  }, items2);
  if (!stateFromStores) {
    stateFromStores1 = obj;
  }
  return stateFromStores1;
}
