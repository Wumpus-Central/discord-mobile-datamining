// === Module 12562: AutomatedUnderageAppealModalActionCreators ===

// Module 12562 (AutomatedUnderageAppealModalActionCreators)
import DispatcherDefault from "Dispatcher" /* 572 */;
import SafetyHubActionCreators from "SafetyHubActionCreators" /* 12560 */;
import asyncGeneratorStep from "asyncGeneratorStep" /* 5 */;

require = fn;
const AGE_CHECK_POLL_DELAY_MS = fn(8040).AGE_CHECK_POLL_DELAY_MS;
let closure_5 = fn(5897).AGE_VERIFICATION_GET_STARTED_MODAL_KEY;
const jsx = fn(21).jsx;
const size = fn(2);
let result = size.fileFinishedImporting("modules/safety_hub/AutomatedUnderageAppealModalActionCreators.native.tsx");

export default {
  openV2(classificationId, onClose) {
    DispatcherDefault.dispatch({ type: "SAFETY_HUB_AUTOMATED_UNDERAGE_APPEAL_MODAL_OPEN" });
    importDefault = Math.floor(Date.now() / 1000);
    (async () => {
      if (v3 === 2) {
        v3 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          let obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          v3 = 2;
          if (0 === dependencyMap) {
            if (arg0 === 1) {
              v3 = 3;
              throw value;
            } else if (arg0 === 2) {
              v3 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              closure_1 = tmp4;
              onClose = tmp4;
              dependencyMap = 1;
              v3 = 1;
              const obj6 = { value: onClose(8064).shouldShowManualReviewFallback(onClose(5898).AgeVerificationModalEntryPoint.AUTOMATED_UNDERAGE_APPEALS), done: false };
              return obj6;
            }
          } else if (arg0 === 1) {
            v3 = 3;
            throw value;
          } else if (arg0 === 2) {
            v3 = 3;
            const obj7 = { value, done: true };
            return obj7;
          } else {
            if (value) {
              const result = closure_1(8034).showManualReviewFallbackModal(onClose(5898).AgeVerificationModalEntryPoint.AUTOMATED_UNDERAGE_APPEALS, closure_129_0);
              const obj3 = closure_1(8034);
            } else {
              const obj8 = { onClose: closure_129_0 };
              closure_1(5809).pushLazy(v3(async () => {
                await tmp2(paths[11])(paths[10], paths.paths);
                closure_128_0 = value.default;
                return () => closure_3_6(closure_1_0, {
                  entryPoint: closure_3_0(dependencyMap[7]).AgeVerificationModalEntryPoint.AUTOMATED_UNDERAGE_APPEALS,
                  onClose() {
                    let tmp;
                    if (closure_1_0 != null) {
                      tmp = closure_1_0();
                    }
                    return tmp;
                  },
                  onComplete() {
                    closure_0 = closure_1_1;
                    closure_2_0(12560).resetAgeCheckStatus();
                    const obj = closure_2_0(12560);
                    closure_2_1(572).dispatch({ type: "SAFETY_HUB_EXPRESSIVE_MODAL_V2_VERIFICATION_SUBMITTED" });
                    const obj2 = closure_2_1(572);
                    closure_2_1(572).dispatch({ type: "SAFETY_HUB_AUTOMATED_UNDERAGE_APPEAL_START_POLL" });
                    const timerId = setTimeout(/* F146899 */ function() { ... }, closure_2_4);
                  }
                });
              }), obj8, closure_1_5);
              let obj = closure_1(5809);
            }
            v3 = 3;
          }
        } catch (tmp24) {
          v3 = tmp;
          throw tmp24;
        }
      }
    })();
  },
  close() {
    DispatcherDefault.dispatch({ type: "SAFETY_HUB_AUTOMATED_UNDERAGE_APPEAL_MODAL_CLOSE" });
  },
  success() {
    DispatcherDefault.dispatch({ type: "SAFETY_HUB_AUTOMATED_UNDERAGE_APPEAL_SUBMIT_SUCCESS" });
  },
  start_verification_check() {
    DispatcherDefault.dispatch({ type: "SAFETY_HUB_AUTOMATED_UNDERAGE_APPEAL_START_POLL" });
    const timerId = setTimeout(() => SafetyHubActionCreators.checkSuspendedUserAgeVerification(), AGE_CHECK_POLL_DELAY_MS);
  }
};