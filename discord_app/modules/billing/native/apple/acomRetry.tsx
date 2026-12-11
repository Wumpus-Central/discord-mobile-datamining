// discord_app/modules/billing/native/apple/acomRetry.tsx
import networkAwareRetryDefault from "../../../network/networkAwareRetry.tsx";
import ErrorUtilsAll from "../../../../utils/ErrorUtils.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";

function parseACOMErrorCode(message) {
  const underlyingIOSError = ErrorUtilsAll.getUnderlyingIOSError(message);
  let match = null;
  if (null != underlyingIOSError) {
    match = re5.exec(underlyingIOSError);
  }
  if (null != match) {
    const _Number2 = Number;
    return Number(match[1]);
  } else {
    const _Error = Error;
    let match1 = null;
    if (message instanceof Error) {
      match1 = re5.exec(message.message);
    }
    let NumberResult = null;
    if (null != match1) {
      const _Number = Number;
      NumberResult = Number(match1[1]);
    }
    return NumberResult;
  }
}
let closure_4 = {
  REPEATED_REQUEST_REFERENCE_ID: 4000097,
  [4000097]: "REPEATED_REQUEST_REFERENCE_ID",
  RATE_LIMIT_EXCEEDED: 4290000,
  [4290000]: "RATE_LIMIT_EXCEEDED",
  GENERAL_INTERNAL_RETRYABLE: 5000001,
  [5000001]: "GENERAL_INTERNAL_RETRYABLE",
};
const re5 = /code:\s*(\d{7})(?!\d)/;
const size = fn(2);
const result = size.fileFinishedImporting("modules/billing/native/apple/acomRetry.tsx");

export { parseACOMErrorCode };
export function retryACOMRequest(arg0) {
  importDefault = arg0;
  closure_1 = Date.now() + 60000;
  const range = {
    maxAttempts: 3,
    min: 500,
    max: 4000,
    isRetryable(message) {
      const underlyingIOSError = ErrorUtilsAll.getUnderlyingIOSError(message);
      let match = null;
      if (null != underlyingIOSError) {
        match = re5.exec(underlyingIOSError);
      }
      if (null != match) {
        const _Number2 = Number;
        let NumberResult = Number(match[1]);
      } else {
        const _Error = Error;
        let match1 = null;
        if (message instanceof Error) {
          match1 = re5.exec(message.message);
        }
        NumberResult = null;
        if (null != match1) {
          const _Number = Number;
          NumberResult = Number(match1[1]);
        }
      }
      let tmp9 =
        NumberResult === constants.GENERAL_INTERNAL_RETRYABLE || NumberResult === constants.RATE_LIMIT_EXCEEDED;
      if (tmp9) {
        const _Date = Date;
        tmp9 = Date.now() < closure_1;
      }
      return tmp9;
    },
    onlineTimeoutMs() {
      return closure_1 - Date.now();
    },
    onUserChange: "throwLastError",
  };
  return networkAwareRetryDefault(
    asyncGeneratorStep(async () => {
      if (v3 === 2) {
        v3 = 3;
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
          v3 = 2;
          if (0 === c5) {
            if (arg0 === 1) {
              v3 = 3;
              throw value;
            } else if (arg0 === 2) {
              v3 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_2 = tmp3;
              closure_1 = tmp7;
              c3 = 1;
              const obj4 = { kind: "completed" };
              c5 = 2;
              v3 = 1;
              const obj5 = { value: obj4(), done: false };
              return obj5;
            }
          } else if (1 === tmp7) {
            c3 = 0;
            closure_129_0 = tmp22;
            if (v3(closure_129_0) === tmp22.REPEATED_REQUEST_REFERENCE_ID) {
              const obj6 = { kind: "already_applied", error: closure_129_0 };
              v3 = 3;
              const obj7 = { value: obj6, done: true };
              return obj7;
            } else {
              throw closure_129_0;
            }
          } else if (arg0 === 1) {
            v3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            v3 = 3;
            const obj8 = { value, done: true };
            return obj8;
          } else {
            obj4.value = value;
            c3 = 0;
            v3 = 3;
            const obj = { value: obj4, done: true };
            return obj;
          }
        } catch (tmp22) {
          if (tmp4 === c3) {
            v3 = tmp2;
            throw tmp22;
          } else {
            c5 = tmp;
          }
        }
      }
    }),
    range,
  );
}
