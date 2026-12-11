// discord_app/modules/parent_tools/FamilyCenterModalRequestRouting.tsx
import FamilyCenterActionCreatorsDefault from "FamilyCenterActionCreators.tsx";
import FamilyCenterUtils from "FamilyCenterUtils.tsx";
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";

require = fn;
function getConnectionPrereqTarget(teen_identity) {
  if ("ready" in teen_identity) {
    const obj2 = { section: frozen.REQUEST, params: null };
    const obj3 = { teenIdentity: teen_identity.teen_identity };
    obj2.params = obj3;
    let tmp = obj2;
  } else if ("invalid_link_code" in teen_identity) {
    const obj4 = { section: frozen.INVALID_CODE };
    tmp = obj4;
  } else if ("already_connected" in teen_identity) {
    const obj5 = { section: frozen.ERROR, params: null };
    const obj6 = { failureCode: FamilyCenterFailureCode.ALREADY_CONNECTED };
    obj5.params = obj6;
    tmp = obj5;
  } else if ("verified_teen_blocked" in teen_identity) {
    const obj7 = { section: frozen.MUST_BE_ADULT };
    tmp = obj7;
  } else if ("requires_adult_verification" in teen_identity) {
    obj = { section: frozen.CONFIRM_AGE, params: null };
    const obj8 = { teenIdentity: teen_identity.teen_identity };
    obj.params = obj8;
    tmp = obj;
  } else {
    tmp = obj;
  }
  return tmp;
}
function getRequestErrorTarget(code) {
  if (code.code === React4) {
    const obj2 = { section: frozen.INVALID_CODE };
    obj = obj2;
  } else {
    obj = { section: frozen.ERROR, params: null };
    const obj4 = { failureCode: FamilyCenterUtils.getFailureCodeForAPIError(code) };
    obj.params = obj4;
  }
  return obj;
}
let closure_10 = async function _resolveConnectionPrereqTarget(arg0) {
  if (c8 === 2) {
    c8 = 3;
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
      c8 = 2;
      if (0 === c7) {
        if (arg0 === 1) {
          c8 = 3;
          throw value;
        } else if (arg0 === 2) {
          c8 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_4 = tmp3;
          closure_3 = tmp7;
          c5 = 1;
          dependencyMap = getConnectionPrereqTarget;
          c7 = 2;
          c8 = 1;
          const obj5 = {
            value: FamilyCenterActionCreatorsDefault.getConnectionPrerequisites(closure_0, closure_1),
            done: false,
          };
          return obj5;
        }
      } else if (1 === tmp7) {
        c5 = 0;
        closure_131_0 = closure_6;
        const aPIError = new closure_132_0(closure_132_2[4]).APIError(closure_131_0);
        c8 = 3;
        const obj6 = { value: closure_132_9(aPIError), done: true };
        return obj6;
      } else if (arg0 === 1) {
        c8 = 3;
        throw value;
      } else if (arg0 === 2) {
        c5 = 0;
        c8 = 3;
        const obj7 = { value, done: true };
        return obj7;
      } else {
        c5 = 0;
        c8 = 3;
        obj = { value: dependencyMap(value), done: true };
        return obj;
      }
    } catch (tmp26) {
      closure_6 = tmp26;
      if (tmp4 === c5) {
        c8 = tmp2;
        throw tmp26;
      } else {
        c7 = tmp;
      }
    }
  }
};
const FamilyCenterConstants = fn(8342);
({ FAMILY_CENTER_INVALID_LINK_CODE_ERROR_CODE: closure_4, FamilyCenterFailureCode } = FamilyCenterConstants);
const frozen = Object.freeze({
  PREREQ_LOADING: "PREREQ_LOADING",
  CONFIRM_AGE: "CONFIRM_AGE",
  VERIFYING: "VERIFYING",
  REQUEST: "REQUEST",
  SENT: "SENT",
  ERROR: "ERROR",
  INVALID_CODE: "INVALID_CODE",
  MUST_BE_ADULT: "MUST_BE_ADULT",
});
let obj = { section: frozen.ERROR, params: { failureCode: FamilyCenterFailureCode.GENERIC_ERROR } };
const size = fn(2);
const result = size.fileFinishedImporting("modules/parent_tools/FamilyCenterModalRequestRouting.tsx");

export const FamilyCenterModalRequestSections = frozen;
export { getConnectionPrereqTarget };
export { getRequestErrorTarget };
export function resolveConnectionPrereqTarget() {
  const self = this;
  const apply = closure_10.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
