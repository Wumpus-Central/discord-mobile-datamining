// discord_app/modules/conjure/server_widgets/conjureServerWidgetConsent.tsx
import util from "../../../intl/index.native.tsx";
import URLUtilsDefault from "../../../utils/URLUtils.tsx";
import UserWidgetLimits from "../../../../discord_common/js/shared/shared-constants/UserWidgetLimits.tsx";
import WidgetActionCreatorsDefault from "../../user_profile/WidgetActionCreators.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import UserProfileStore from "../../user_profile/UserProfileStore.tsx";
import WidgetStore from "../../user_profile/WidgetStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";
import ConjureServerWidgetStore from "ConjureServerWidgetStore.tsx";

const require = globalThis.__r;

require = fn;
let closure_8 = async function _exchangeConsentCode() {
  c3 = 0;
  c4 = 0;
  return (async (arg0, value) => {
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
        if (0 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_2 = tmp2;
            closure_130_0 = undefined;
            const _fetch = fetch;
            const _HermesInternal2 = HermesInternal;
            const request = { method: "POST", headers: { "content-type": "application/json" }, body: null };
            const _JSON = JSON;
            const obj4 = { project_id, code };
            const combined = "" + require("conjureWorkerOrigin").getConjureWorkerOrigin() + "/agent/widget-consent";
            request.body = JSON.stringify(obj4);
            c3 = 1;
            c4 = 1;
            const obj6 = { value: fetch(combined, request), done: false };
            return obj6;
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          closure_130_0 = value;
          if (closure_130_0.ok) {
            c4 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          } else {
            const _Error = Error;
            const _HermesInternal = HermesInternal;
            const error = new Error("widget consent failed (" + closure_130_0.status + ")");
            throw error;
          }
        }
      } catch (tmp15) {
        c4 = tmp;
        throw tmp15;
      }
    }
  })();
};
function addConjureWidgetToProfile() {
  const self = this;
  const apply = closure_11.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_11 = async function _addConjureWidgetToProfile() {
  c3 = 0;
  c2 = 0;
  return (async (arg0) => {
    if (c2 === 2) {
      c2 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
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
        c2 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c2 = 3;
            throw value;
          } else if (arg0 === 2) {
            c2 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            const obj5 = { applicationId };
            const applicationWidget = new require("UserProfileApplicationWidgetTypes").ApplicationWidget(obj5);
            if (WidgetStore.hasPendingChanges()) {
              const pendingWidgets = WidgetStore.getPendingWidgets();
              closure_1 = pendingWidgets;
              if (pendingWidgets == null) {
                closure_1 = [];
              }
              let addWidgetToPendingResult = closure_1.some((getUniqueKey) => {
                const uniqueKey = getUniqueKey.getUniqueKey();
                return uniqueKey === applicationWidget.getUniqueKey();
              });
              if (!addWidgetToPendingResult) {
                addWidgetToPendingResult = require("WidgetUtils").addWidgetToPending(applicationWidget);
                const tmp26Result = require("WidgetUtils");
              }
              c2 = 3;
              const obj6 = { value: addWidgetToPendingResult, done: true };
              return obj6;
            } else if (
              (function isOwnProfileLoaded() {
                currentUser = currentUser.getCurrentUser();
                let id;
                if (currentUser != null) {
                  id = currentUser.id;
                }
                let tmp3 = null != id;
                if (tmp3) {
                  userProfile = userProfile.getUserProfile(id);
                  tmp3 = null != userProfile && null == userProfile.fetchError;
                  const tmp6 = null != userProfile && null == userProfile.fetchError;
                }
                return tmp3;
              })()
            ) {
              const savedWidgets = require("WidgetUtils").getSavedWidgets();
              const found = savedWidgets.filter((getUniqueKey) => {
                const uniqueKey = getUniqueKey.getUniqueKey();
                return uniqueKey !== applicationWidget.getUniqueKey();
              });
              const tmp26Result3 = require("WidgetUtils");
              const isWidgetLimitReachedResult = require("WidgetUtils").isWidgetLimitReached(found);
              let flag = !isWidgetLimitReachedResult;
              if (!isWidgetLimitReachedResult) {
                items = [applicationWidget];
                HermesBuiltin.arraySpread(found, 1);
                c3 = 1;
                c2 = 1;
                const obj7 = { value: WidgetActionCreatorsDefault.savePendingWidgets(items), done: false };
                return obj7;
              }
              const tmp26Result4 = require("WidgetUtils");
            } else {
              const _Error = Error;
              const error = new Error("The profile has not loaded");
              throw error;
            }
          }
        } else if (arg0 === 1) {
          c2 = 3;
          throw value;
        } else {
          flag = true;
          if (arg0 === 2) {
            c2 = 3;
            const obj = { value, done: true };
            return obj;
          }
        }
        c2 = 3;
        const obj8 = { value: flag, done: true };
        return obj8;
      } catch (tmp20) {
        c2 = tmp;
        throw tmp20;
      }
    }
  })();
};
function showWidgetLimitToast(fn) {
  const obj = { text: null, variant: "critical" };
  const intl = util.intl;
  obj.text = intl.formatToPlainString(util.t.PnKwcR, { maxWidgets: UserWidgetLimits.USER_WIDGETS_MAX_LENGTH });
  fn(obj);
}
let closure_13 = async function _addOwnConjureWidgetToProfile(arg0) {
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
          closure_3 = tmp3;
          closure_2 = tmp7;
          closure_130_0 = closure_1;
          closure_130_1 = false;
          c4 = 1;
          c5 = 2;
          c6 = 1;
          const obj4 = { value: addConjureWidgetToProfile(closure_0), done: false };
          return obj4;
        }
      } else if (1 === tmp7) {
        c4 = 0;
        const obj5 = { text: null, variant: "critical" };
        const intl = closure_131_0(closure_131_2[9]).intl;
        obj5.text = intl.string(closure_131_1(closure_131_2[11]).to9Sp4);
        closure_130_0(obj5);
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
        closure_130_1 = value;
        c4 = 0;
        if (!closure_130_1) {
          closure_131_12(closure_130_0);
        }
        c6 = 3;
        const obj = { value: closure_130_1, done: true };
        return obj;
      }
    } catch (tmp25) {
      if (tmp4 === c4) {
        c6 = tmp2;
        throw tmp25;
      } else {
        c5 = tmp;
      }
    }
  }
};
let closure_14 = async function _exchangeAndAdd(arg0) {
  if (c9 === 2) {
    c9 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp8 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj4 = { value, done: true };
      return obj4;
    } else {
      return { value: "IconComponent", done: "IconComponent" };
    }
  } else {
    try {
      c9 = 2;
      if (0 === c8) {
        if (arg0 === 1) {
          c9 = 3;
          throw value;
        } else if (arg0 === 2) {
          c9 = 3;
          const obj5 = { value, done: true };
          return obj5;
        } else {
          closure_5 = tmp4;
          closure_4 = tmp9;
          closure_132_3 = undefined;
          closure_132_4 = undefined;
          closure_132_0 = closure_0;
          closure_132_1 = closure_1;
          closure_132_2 = closure_2;
          ({ onTurnedOn: closure_132_3, showToast: closure_132_4 } = closure_3);
          closure_132_5 = undefined;
          c8 = 1;
          c9 = 1;
          return { value: "format", done: null };
        }
      } else if (1 === tmp9) {
        if (arg0 === 1) {
          c9 = 3;
          throw value;
        } else if (arg0 === 2) {
          c9 = 3;
          const obj6 = { value, done: true };
          return obj6;
        } else {
          closure_132_5 = false;
          c7 = 1;
          c8 = 3;
          c9 = 1;
          const obj7 = {
            value: (function exchangeConsentCode() {
              const self = this;
              const apply = closure_1_8.apply;
              if (typeof apply === "unknown") {
                let applyArgumentsResult = HermesBuiltin.applyArguments(self);
              } else {
                applyArgumentsResult = apply(self, arguments);
              }
              return applyArgumentsResult;
            })(closure_132_0, closure_132_2),
            done: false,
          };
          return obj7;
        }
      } else if (2 === tmp9) {
        c7 = 0;
        const obj8 = { text: null, variant: "critical" };
        const intl = closure_133_0(closure_133_2[9]).intl;
        obj8.text = intl.string(closure_133_1(closure_133_2[11]).to9Sp4);
        closure_132_4(obj8);
        c9 = 3;
        const obj9 = { value: undefined, done: true };
        return obj9;
      } else if (3 === tmp9) {
        if (arg0 === 1) {
          c9 = 3;
          throw value;
        } else if (arg0 === 2) {
          c7 = 0;
          c9 = 3;
          const obj10 = { value, done: true };
          return obj10;
        } else {
          c8 = 4;
          c9 = 1;
          const obj11 = { value: closure_133_10(closure_132_1), done: false };
          return obj11;
        }
      } else {
        if (4 === tmp9) {
          if (arg0 === 1) {
            c9 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 0;
            c9 = 3;
            const obj12 = { value, done: true };
            return obj12;
          } else {
            closure_132_5 = value;
            c7 = 0;
            if (closure_132_5) {
              c7 = 2;
              if (closure_132_3 != null) {
                closure_132_3();
              }
              c7 = 0;
            } else {
              closure_133_12(closure_132_4);
              c9 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            }
          }
        } else if (5 === tmp9) {
          c7 = 0;
          closure_132_6 = closure_6;
          closure_133_1(closure_133_2[12]).captureException(closure_132_6);
          const obj2 = closure_133_1(closure_133_2[12]);
        } else if (arg0 === 1) {
          c9 = 3;
          throw value;
        } else if (arg0 === 2) {
          c9 = 3;
          const obj = { value, done: true };
          return obj;
        }
        const result = closure_133_0(closure_133_2[13]).refreshApplicationWidget(closure_132_1);
        c8 = 6;
        c9 = 1;
        const obj3 = closure_133_0(closure_133_2[13]);
      }
    } catch (tmp48) {
      closure_6 = tmp48;
      if (tmp5 === c7) {
        c9 = tmp3;
        throw tmp48;
      } else if (tmp2 === tmp50) {
        c8 = tmp;
      } else {
        c8 = tmp6;
      }
    }
  }
};
let closure_15 = async function _finishTurnOn(arg0) {
  if (c9 === 2) {
    c9 = 3;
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
      c9 = 2;
      if (0 === c8) {
        if (arg0 === 1) {
          c9 = 3;
          throw value;
        } else if (arg0 === 2) {
          c9 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_5 = tmp3;
          closure_4 = tmp7;
          closure_132_0 = closure_1;
          if (set.has(closure_1)) {
            c9 = 3;
          } else {
            set.add(closure_1);
            c7 = 1;
            c8 = 2;
            c9 = 1;
            const obj4 = {
              value: (function exchangeAndAdd() {
                const self = this;
                const apply = closure_1_14.apply;
                if (typeof apply === "unknown") {
                  let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                } else {
                  applyArgumentsResult = apply(self, arguments);
                }
                return applyArgumentsResult;
              })(closure_0, closure_1, closure_2, closure_3),
              done: false,
            };
            return obj4;
          }
        }
      } else if (1 === tmp7) {
        c7 = 0;
        closure_133_9.delete(closure_132_0);
        throw closure_6;
      } else if (arg0 === 1) {
        c9 = 3;
        throw value;
      } else if (arg0 !== 2) {
        c7 = 0;
        closure_133_9.delete(closure_132_0);
      }
      c7 = 0;
      closure_133_9.delete(closure_132_0);
      c9 = 3;
      const obj = { value, done: true };
      return obj;
    } catch (tmp31) {
      closure_6 = tmp31;
      if (tmp4 === c7) {
        c9 = tmp2;
        throw tmp31;
      } else {
        c8 = tmp;
      }
    }
  }
};
const set = new Set();
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/server_widgets/conjureServerWidgetConsent.tsx");

export function isTurningOnConjureServerWidget(application_id) {
  return set.has(application_id);
}
export function isLoadedProfile(userProfile) {
  return null != userProfile && null == userProfile.fetchError;
}
export { addConjureWidgetToProfile };
export function addOwnConjureWidgetToProfile() {
  const self = this;
  const apply = closure_13.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function getConjureServerWidgetConsentRequest(clientId, arg1, arg2) {
  _require = clientId;
  closure_1 = arg1;
  let tmp = arg2;
  if (arg2 === undefined) {
    const project = ConjureServerWidgetStore.getProject(clientId);
    let id;
    if (project != null) {
      id = project.id;
    }
    tmp = id;
  }
  id = tmp;
  let tmp6 = null;
  if (null != tmp) {
    const obj = {
      clientId,
      scopes: null,
      responseType: "code",
      redirectUri: "https://127.0.0.1",
      integrationType: null,
      callback: null,
    };
    items = [
      require("OAuth2Scopes").OAuth2Scopes.IDENTIFY,
      require("OAuth2Scopes").OAuth2Scopes.APPLICATION_IDENTITIES_WRITE,
    ];
    obj.scopes = items;
    obj.integrationType = require("ApplicationIntegrationType").ApplicationIntegrationType.GUILD_INSTALL;
    obj.callback = function callback(location) {
      let str = location.location;
      if (str == null) {
        str = "";
      }
      const toURLSafeResult = URLUtilsDefault.toURLSafe(str);
      value = undefined;
      if (toURLSafeResult != null) {
        const searchParams = toURLSafeResult.searchParams;
        value = searchParams.get("code");
      }
      if (null != value) {
        (function finishTurnOn() {
          const self = this;
          const apply = closure_1_15.apply;
          if (typeof apply === "unknown") {
            let applyArgumentsResult = HermesBuiltin.applyArguments(self);
          } else {
            applyArgumentsResult = apply(self, arguments);
          }
          return applyArgumentsResult;
        })(id, closure_0, value, closure_1);
      }
      return true;
    };
    tmp6 = obj;
  }
  return tmp6;
}
