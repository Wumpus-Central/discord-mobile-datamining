// discord_app/modules/age_assurance/AgeVerificationUtils.tsx
import initialize from "../../../discord_common/js/packages/flux/index.tsx";
import util from "../../intl/index.native.tsx";
import Server from "../../flow/Server.tsx";
import _modDef3603 from "AgeAssurance.messages.js";
import AgeGatedFeature from "../../../discord_common/js/shared/shared-constants/AgeGatedFeature.tsx";
import RegionalFeatureConfigUtils from "../regional_feature_config/RegionalFeatureConfigUtils.tsx";
import usePreviousDefault from "../../hooks/usePrevious.tsx";
import ReactiveCheckActionCreators from "ReactiveCheckActionCreators.tsx";
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../_runtime/metro/00019__.js";
import RegionalFeatureConfigStore from "../regional_feature_config/RegionalFeatureConfigStore.tsx";
import AuthenticationStore from "../../stores/AuthenticationStore.tsx";
import UserStore from "../../stores/UserStore.tsx";
import AgeVerificationStore from "AgeVerificationStore.tsx";

const require = globalThis.__r;

require = fn;
function useShouldCallReactiveCheck() {
  items = [UserStore];
  const stateFromStores = require("initialize").useStateFromStores(items, () => authStore.getCurrentUser());
  let prop;
  if (stateFromStores != null) {
    prop = stateFromStores.ageVerificationStatus;
  }
  let tmp5 = prop !== tmp(2123).AgeVerificationStatusUkAndAusOnly.UNVERIFIED;
  if (tmp5) {
    let prop1;
    if (stateFromStores != null) {
      prop1 = stateFromStores.ageVerificationStatus;
    }
    tmp5 = prop1 !== tmp(2123).AgeVerificationStatusUkAndAusOnly.CLIENT_ONLY_PENDING;
  }
  _require = tmp5;
  const obj = require("initialize");
  const isFeatureAgeGated = require("RegionalFeatureConfigUtils").useIsFeatureAgeGated(
    tmp(5900).AgeGatedFeature.REACTIVE_CHECK,
  );
  const tmpResult = require("RegionalFeatureConfigUtils");
  const items1 = [AgeVerificationStore];
  const items2 = [tmp5, isFeatureAgeGated];
  return require("initialize").useStateFromStores(
    items1,
    () => {
      let tmp = !closure_0;
      if (!closure_0) {
        let result = isFeatureAgeGated;
        if (isFeatureAgeGated) {
          result = AgeVerificationStore.shouldCallReactiveCheck();
        }
        tmp = result;
      }
      return tmp;
    },
    items2,
  );
}
function shouldCallReactiveCheck() {
  const currentUser = UserStore.getCurrentUser();
  let prop;
  if (currentUser != null) {
    prop = currentUser.ageVerificationStatus;
  }
  let tmp5 = prop !== Server.AgeVerificationStatusUkAndAusOnly.UNVERIFIED;
  if (tmp5) {
    let prop1;
    if (currentUser != null) {
      prop1 = currentUser.ageVerificationStatus;
    }
    tmp5 = prop1 !== Server.AgeVerificationStatusUkAndAusOnly.CLIENT_ONLY_PENDING;
  }
  let tmp7 = !tmp5;
  if (!tmp5) {
    let isFeatureAgeGatedResult = RegionalFeatureConfigStore.isFeatureAgeGated(
      AgeGatedFeature.AgeGatedFeature.REACTIVE_CHECK,
    );
    if (isFeatureAgeGatedResult) {
      isFeatureAgeGatedResult = AgeVerificationStore.shouldCallReactiveCheck();
    }
    tmp7 = isFeatureAgeGatedResult;
  }
  return tmp7;
}
let closure_15 = async function _maybePerformReactiveCheck() {
  if (c0 === 2) {
    c0 = 3;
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
      c0 = 2;
      if (0 === c1) {
        if (arg0 === 1) {
          c0 = 3;
          throw value;
        } else if (arg0 === 2) {
          c0 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else {
          let tmp5 = null;
          if (shouldCallReactiveCheck()) {
            c1 = 1;
            c0 = 1;
            const obj5 = { value: require("ReactiveCheckActionCreators").fetchReactiveCheckResult(), done: false };
            return obj5;
          }
        }
      } else if (arg0 === 1) {
        c0 = 3;
        throw value;
      } else {
        tmp5 = value;
        if (arg0 === 2) {
          c0 = 3;
          const obj = { value, done: true };
          return obj;
        }
      }
      c0 = 3;
      const obj6 = { value: tmp5, done: true };
      return obj6;
    } catch (tmp9) {
      c0 = tmp;
      throw tmp9;
    }
  }
};
fn(5897).FULLSCREEN_AGE_VERIFICATION_ENTRY_POINTS;
const AgeGateConstants = fn(1096);
({ AgeGateSource, REACTIVE_CHECK_AGE_GATE_SOURCES: closure_10 } = AgeGateConstants);
let items = [
  fn(5898).AgeVerificationModalEntryPoint.STAGE_CHANNEL_AGE_VERIFICATION_PROMPT,
  fn(5898).AgeVerificationModalEntryPoint.START_STAGE_PROMPT,
  fn(5898).AgeVerificationModalEntryPoint.STAGE_CHANNEL_RAISE_HAND,
];
const set = new Set(items);
let items1 = [, , , , ,];
({
  NSFW_SERVER: arr2[0],
  NSFW_SERVER_INVITE: arr2[1],
  NSFW_SERVER_INVITE_EMBED: arr2[2],
  LARGE_GUILD: arr2[3],
  JOIN_LARGE_GUILD_UNDERAGE: arr2[4],
  ACCESS_LARGE_GUILD_UNDERAGE: arr2[5],
} = AgeGateSource);
const set1 = new Set(items1);
const size = fn(2);
let result = size.fileFinishedImporting("modules/age_assurance/AgeVerificationUtils.tsx");

export function ageGateSourceHasLightboxBackdrop(arg0) {
  return set1.has(arg0);
}
export function needsAgeVerification() {
  const currentUser = UserStore.getCurrentUser();
  let prop;
  if (currentUser != null) {
    prop = currentUser.ageVerificationStatus;
  }
  return !(
    prop === Server.AgeVerificationStatusUkAndAusOnly.VERIFIED_ADULT ||
    prop === Server.AgeVerificationStatusUkAndAusOnly.INFERRED_ADULT
  );
}
export function useNeedsAgeVerification() {
  items = [UserStore];
  const stateFromStores = initialize.useStateFromStores(items, () => authStore.getCurrentUser());
  let prop;
  if (stateFromStores != null) {
    prop = stateFromStores.ageVerificationStatus;
  }
  return !(
    prop === Server.AgeVerificationStatusUkAndAusOnly.VERIFIED_ADULT ||
    prop === Server.AgeVerificationStatusUkAndAusOnly.INFERRED_ADULT
  );
}
export function isVerifiedTeen() {
  const currentUser = UserStore.getCurrentUser();
  let prop;
  if (currentUser != null) {
    prop = currentUser.ageVerificationStatus;
  }
  return (
    prop === Server.AgeVerificationStatusUkAndAusOnly.VERIFIED_TEEN ||
    prop === Server.AgeVerificationStatusUkAndAusOnly.INFERRED_TEEN
  );
}
export function useIsVerifiedTeen() {
  items = [UserStore];
  return initialize.useStateFromStores(items, () => {
    currentUser = currentUser.getCurrentUser();
    let prop;
    if (currentUser != null) {
      prop = currentUser.ageVerificationStatus;
    }
    return (
      prop === require("Server").AgeVerificationStatusUkAndAusOnly.VERIFIED_TEEN ||
      prop === require("Server").AgeVerificationStatusUkAndAusOnly.INFERRED_TEEN
    );
  });
}
export function isAdultStatus(prop) {
  return (
    prop === Server.AgeVerificationStatusUkAndAusOnly.VERIFIED_ADULT ||
    prop === Server.AgeVerificationStatusUkAndAusOnly.INFERRED_ADULT
  );
}
export function isVerifiedAdult() {
  const currentUser = UserStore.getCurrentUser();
  let prop;
  if (currentUser != null) {
    prop = currentUser.ageVerificationStatus;
  }
  return (
    prop === Server.AgeVerificationStatusUkAndAusOnly.VERIFIED_ADULT ||
    prop === Server.AgeVerificationStatusUkAndAusOnly.INFERRED_ADULT
  );
}
export function useIsVerifiedAdult() {
  items = [UserStore];
  const stateFromStores = initialize.useStateFromStores(items, () => authStore.getCurrentUser());
  let prop;
  if (stateFromStores != null) {
    prop = stateFromStores.ageVerificationStatus;
  }
  return (
    prop === Server.AgeVerificationStatusUkAndAusOnly.VERIFIED_ADULT ||
    prop === Server.AgeVerificationStatusUkAndAusOnly.INFERRED_ADULT
  );
}
export function isAssignedByDiscord() {
  const currentUser = UserStore.getCurrentUser();
  let prop;
  if (currentUser != null) {
    prop = currentUser.ageVerificationStatus;
  }
  return (
    prop === Server.AgeVerificationStatusUkAndAusOnly.INFERRED_ADULT ||
    prop === Server.AgeVerificationStatusUkAndAusOnly.INFERRED_TEEN
  );
}
export function useIsAssignedByDiscord() {
  items = [UserStore];
  return initialize.useStateFromStores(items, () => {
    currentUser = currentUser.getCurrentUser();
    let prop;
    if (currentUser != null) {
      prop = currentUser.ageVerificationStatus;
    }
    return (
      prop === require("Server").AgeVerificationStatusUkAndAusOnly.INFERRED_ADULT ||
      prop === require("Server").AgeVerificationStatusUkAndAusOnly.INFERRED_TEEN
    );
  });
}
export function useShowAssignedAgeGroupSettings() {
  items = [UserStore];
  const stateFromStores = initialize.useStateFromStores(items, () => {
    currentUser = currentUser.getCurrentUser();
    let prop;
    if (currentUser != null) {
      prop = currentUser.ageVerificationStatus;
    }
    return (
      prop === require("Server").AgeVerificationStatusUkAndAusOnly.INFERRED_ADULT ||
      prop === require("Server").AgeVerificationStatusUkAndAusOnly.INFERRED_TEEN
    );
  });
  return (
    RegionalFeatureConfigUtils.useIsFeatureAgeGated(AgeGatedFeature.AgeGatedFeature.REACTIVE_CHECK) && stateFromStores
  );
}
export function isAgeVerified() {
  const currentUser = UserStore.getCurrentUser();
  let prop;
  if (currentUser != null) {
    prop = currentUser.ageVerificationStatus;
  }
  let tmp5 = prop !== Server.AgeVerificationStatusUkAndAusOnly.UNVERIFIED;
  if (tmp5) {
    let prop1;
    if (currentUser != null) {
      prop1 = currentUser.ageVerificationStatus;
    }
    tmp5 = prop1 !== Server.AgeVerificationStatusUkAndAusOnly.CLIENT_ONLY_PENDING;
  }
  return tmp5;
}
export function useIsAgeVerified() {
  items = [UserStore];
  const stateFromStores = initialize.useStateFromStores(items, () => authStore.getCurrentUser());
  let prop;
  if (stateFromStores != null) {
    prop = stateFromStores.ageVerificationStatus;
  }
  let tmp5 = prop !== Server.AgeVerificationStatusUkAndAusOnly.UNVERIFIED;
  if (tmp5) {
    let prop1;
    if (stateFromStores != null) {
      prop1 = stateFromStores.ageVerificationStatus;
    }
    tmp5 = prop1 !== Server.AgeVerificationStatusUkAndAusOnly.CLIENT_ONLY_PENDING;
  }
  return tmp5;
}
export function useWatchAgeVerificationStatusChange(callback) {
  _require = callback;
  items = [UserStore];
  const stateFromStores = require("initialize").useStateFromStores(items, () => {
    currentUser = currentUser.getCurrentUser();
    let prop;
    if (currentUser != null) {
      prop = currentUser.ageVerificationStatus;
    }
    return prop;
  });
  const tmp2 = usePreviousDefault(stateFromStores);
  const obj = require("initialize");
  const items1 = [AuthenticationStore];
  const stateFromStores1 = require("initialize").useStateFromStores(
    items1,
    () => null != AuthenticationStore.getSuspendedUserToken(),
  );
  const obj2 = require("initialize");
  const items2 = [AuthenticationStore];
  let tmp5 = null != tmp2;
  const stateFromStores2 = require("initialize").useStateFromStores(items2, () =>
    AuthenticationStore.isAuthenticated(),
  );
  if (tmp5) {
    tmp5 = null != stateFromStores;
  }
  if (tmp5) {
    tmp5 = tmp2 !== stateFromStores;
  }
  importDefault = tmp5;
  let tmp6 = !stateFromStores1;
  if (!stateFromStores1) {
    tmp6 = !stateFromStores2;
  }
  dependencyMap = tmp6;
  const items3 = [callback, tmp5, tmp6];
  const effect = noop.useEffect(() => {
    let tmp = closure_1;
    if (!closure_1) {
      tmp = closure_2;
    }
    if (tmp) {
      closure_0();
    }
  }, items3);
}
export function useOnAgeGroupChange(current) {
  _require = current;
  items = [UserStore];
  const stateFromStores = require("initialize").useStateFromStores(items, () => authStore.getCurrentUser());
  let prop;
  if (stateFromStores != null) {
    prop = stateFromStores.ageVerificationStatus;
  }
  let tmp6 = prop !== tmp(2123).AgeVerificationStatusUkAndAusOnly.UNVERIFIED;
  if (tmp6) {
    let prop1;
    if (stateFromStores != null) {
      prop1 = stateFromStores.ageVerificationStatus;
    }
    tmp6 = prop1 !== tmp(2123).AgeVerificationStatusUkAndAusOnly.CLIENT_ONLY_PENDING;
  }
  const isAgeVerified = tmp6;
  let obj = require("initialize");
  const items1 = [UserStore];
  const stateFromStores1 = require("initialize").useStateFromStores(items1, () => authStore.getCurrentUser());
  let prop2;
  if (stateFromStores1 != null) {
    prop2 = stateFromStores1.ageVerificationStatus;
  }
  const tmp10 =
    prop2 === require("Server").AgeVerificationStatusUkAndAusOnly.VERIFIED_ADULT ||
    prop2 === require("Server").AgeVerificationStatusUkAndAusOnly.INFERRED_ADULT;
  dependencyMap = tmp10;
  const tmpResult = require("initialize");
  const items2 = [UserStore];
  const stateFromStores2 = require("initialize").useStateFromStores(items2, () => {
    const currentUser = authStore.getCurrentUser();
    let prop;
    if (currentUser != null) {
      prop = currentUser.ageVerificationStatus;
    }
    return prop === current(isVerifiedAdult[10]).AgeVerificationStatusUkAndAusOnly.CLIENT_ONLY_PENDING;
  });
  let tmp12 = null;
  if (!stateFromStores2) {
    const obj2 = { isAgeVerified: tmp6, isVerifiedAdult: tmp10 };
    tmp12 = obj2;
  }
  noop = noop.useRef(tmp12);
  noop.useRef(current);
  const items3 = [current];
  const effect = obj4.useEffect(() => {
    closure_5.current = current;
  }, items3);
  const items4 = [stateFromStores2, tmp6, tmp10];
  const effect1 = obj4.useEffect(() => {
    if (!stateFromStores2) {
      current = ref.current;
      const obj = { isAgeVerified, isVerifiedAdult };
      ref.current = obj;
      let tmp5 = null != current;
      if (tmp5) {
        tmp5 = tmp2 === current.isAgeVerified;
      }
      if (tmp5) {
        tmp5 = isVerifiedAdult === current.isVerifiedAdult;
      }
      if (!tmp5) {
        ref2.current();
      }
    }
  }, items4);
  const tmpResult2 = require("initialize");
}
export function isFullscreenAgeVerificationEntryPoint(arg0) {
  let hasItem = null != arg0;
  if (hasItem) {
    hasItem = set.has(arg0);
  }
  return hasItem;
}
export function getAgeVerificationGetStartedTitle(entryPoint, arg1) {
  let flag = arg1;
  if (arg1 === undefined) {
    flag = false;
  }
  const hasItem = set.has(entryPoint);
  const intl = util.intl;
  const string = intl.string;
  if (hasItem) {
    let stringResult = string(util.t.lSWVTM);
  } else if (flag) {
    stringResult = string(_modDef3603["/kgWIg"]);
  } else {
    stringResult = string(util.t.xYXsr6);
  }
  return stringResult;
}
export function getAgeVerificationGetStartedSubtitle(entryPoint, handleOnHelpUrlHook, arg2) {
  let flag = arg2;
  if (arg2 === undefined) {
    flag = false;
  }
  let flag2 = arg4;
  if (arg4 === undefined) {
    flag2 = false;
  }
  if (set.has(entryPoint)) {
    const intl6 = util.intl;
    let stringResult = intl6.string(util.t["S/xS/w"]);
  } else if (flag) {
    const intl5 = util.intl;
    stringResult = intl5.string(_modDef3603.h7qzoa);
  } else {
    if (flag2) {
      if (null != handleOnHelpUrlHook) {
        if (null != fn) {
          const intl4 = util.intl;
          const obj2 = { handleOnHelpUrlHook, handleOnTrustedProvidersHook: fn };
          stringResult = intl4.format(_modDef3603["+Ft5ch"], obj2);
        }
      }
    }
    if (flag2) {
      if (null != handleOnHelpUrlHook) {
        const intl3 = util.intl;
        const obj3 = { handleOnHelpUrlHook };
        stringResult = intl3.format(_modDef3603["22HSSI"], obj3);
      }
    }
    if (null != handleOnHelpUrlHook) {
      const intl2 = util.intl;
      const obj = { handleOnHelpUrlHook };
      stringResult = intl2.format(_modDef3603.RpMIT0, obj);
    } else {
      const intl = util.intl;
      stringResult = intl.string(util.t.HxS3oQ);
    }
  }
  return stringResult;
}
export { useShouldCallReactiveCheck };
export function useMaybePerformReactiveCheckForSource(arg0) {
  closure_0 = arg0;
  const tmp = useShouldCallReactiveCheck();
  closure_1 = tmp;
  items = [tmp, arg0];
  const effect = noop.useEffect(() => {
    let hasItem = closure_1;
    if (closure_1) {
      hasItem = set2.has(closure_0);
    }
    if (hasItem) {
      ReactiveCheckActionCreators.fetchReactiveCheckResult();
    }
  }, items);
}
export { shouldCallReactiveCheck };
export function maybePerformReactiveCheck() {
  const self = this;
  const apply = closure_15.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
