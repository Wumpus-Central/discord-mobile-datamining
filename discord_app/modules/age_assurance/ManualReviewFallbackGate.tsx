// discord_app/modules/age_assurance/ManualReviewFallbackGate.tsx
import ManualAgeAssuranceFallbackExperiment from "ManualAgeAssuranceFallbackExperiment.tsx";
import AgeVerificationMethodsV2ActionCreators from "AgeVerificationMethodsV2ActionCreators.tsx";
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/age_assurance/ManualReviewFallbackGate.tsx");

export function shouldShowManualReviewFallback(AUTOMATED_UNDERAGE_APPEALS) {
  if (obj.isManualAgeAssuranceFallbackEnabled(AUTOMATED_UNDERAGE_APPEALS)) {
    if (null == cleanupPromise) {
      cleanupPromise = asyncGeneratorStep(async () => {
        if (c4 === 2) {
          c4 = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp6 === 3) {
          if (arg0 === 1) {
            throw value;
          } else if (arg0 === 2) {
            const obj3 = { value, done: true };
            return obj3;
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
                const obj4 = { value, done: true };
                return obj4;
              } else {
                closure_1 = tmp3;
                closure_0 = tmp7;
                closure_128_0 = undefined;
                c2 = 1;
                c3 = 2;
                c4 = 1;
                const obj6 = {
                  value: AgeVerificationMethodsV2ActionCreators.getAgeVerificationMethodsV2(),
                  done: false,
                };
                return obj6;
              }
            } else if (1 === tmp7) {
              c2 = 0;
              c4 = 3;
              return { value: false, done: true };
            } else {
              if (2 === tmp7) {
                if (arg0 === 1) {
                  c4 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c2 = 0;
                  c4 = 3;
                  const obj7 = { value, done: true };
                  return obj7;
                } else {
                  closure_128_0 = value;
                  if (null == closure_128_0.outageBannerMessage) {
                    c3 = 3;
                    c4 = 1;
                    const obj8 = {
                      value: closure_129_0(closure_129_1[3]).getAvailableMethodsV2(closure_128_0.methods),
                      done: false,
                    };
                    return obj8;
                  } else {
                    c2 = 0;
                    c4 = 3;
                  }
                }
              } else if (arg0 === 1) {
                c4 = 3;
                throw value;
              }
              c2 = 0;
              c4 = 3;
              const obj = { value, done: true };
              return obj;
            }
          } catch (tmp16) {
            if (tmp4 === c2) {
              c4 = tmp2;
              throw tmp16;
            } else {
              c3 = tmp;
            }
          }
        }
      })().finally(() => {
        c3 = null;
      });
      const promise = (async () => {
        if (c4 === 2) {
          c4 = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp6 === 3) {
          if (arg0 === 1) {
            throw value;
          } else if (arg0 === 2) {
            const obj3 = { value, done: true };
            return obj3;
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
                const obj4 = { value, done: true };
                return obj4;
              } else {
                closure_1 = tmp3;
                closure_0 = tmp7;
                closure_128_0 = undefined;
                c2 = 1;
                c3 = 2;
                c4 = 1;
                const obj6 = {
                  value: AgeVerificationMethodsV2ActionCreators.getAgeVerificationMethodsV2(),
                  done: false,
                };
                return obj6;
              }
            } else if (1 === tmp7) {
              c2 = 0;
              c4 = 3;
              return { value: false, done: true };
            } else {
              if (2 === tmp7) {
                if (arg0 === 1) {
                  c4 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c2 = 0;
                  c4 = 3;
                  const obj7 = { value, done: true };
                  return obj7;
                } else {
                  closure_128_0 = value;
                  if (null == closure_128_0.outageBannerMessage) {
                    c3 = 3;
                    c4 = 1;
                    const obj8 = {
                      value: closure_129_0(closure_129_1[3]).getAvailableMethodsV2(closure_128_0.methods),
                      done: false,
                    };
                    return obj8;
                  } else {
                    c2 = 0;
                    c4 = 3;
                  }
                }
              } else if (arg0 === 1) {
                c4 = 3;
                throw value;
              }
              c2 = 0;
              c4 = 3;
              const obj = { value, done: true };
              return obj;
            }
          } catch (tmp16) {
            if (tmp4 === c2) {
              c4 = tmp2;
              throw tmp16;
            } else {
              c3 = tmp;
            }
          }
        }
      })();
    }
  } else {
    return Promise.resolve(false);
  }
  obj = ManualAgeAssuranceFallbackExperiment;
}
