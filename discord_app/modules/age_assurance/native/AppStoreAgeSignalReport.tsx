// discord_app/modules/age_assurance/native/AppStoreAgeSignalReport.tsx
import PlatformUtils from "../../../utils/PlatformUtils.tsx";
import AppStoreAgeSignalSupport from "AppStoreAgeSignalSupport.tsx";
import AppStoreAgeAssurance from "AppStoreAgeAssurance.android.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import UserStore from "../../../stores/UserStore.tsx";
import AppStateStore from "../../../stores/native/AppStateStore.tsx";

require = fn;
let closure_10 = async function _collectAgeSignal() {
  if (c5 === 2) {
    c5 = 3;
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
      c5 = 2;
      if (0 === c4) {
        if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else {
          closure_1 = tmp3;
          closure_0 = tmp7;
          c3 = 1;
          const obj5 = { firstAgeGate: AppStoreAgeSignalSupport.MIN_AGE_GATE, secondAgeGate: AppStoreAgeSignalSupport.ADULT_AGE_GATE };
          c4 = 2;
          c5 = 1;
          const obj6 = { value: AppStoreAgeAssurance.default.getAgeSignals(obj5), done: false };
          return obj6;
        }
      } else if (1 === tmp7) {
        c3 = 0;
        closure_128_0 = closure_2;
        const obj7 = { tags: { source: "parental_consent_manager", step: "collect_age_signal" } };
        closure_129_1(closure_129_2[6]).captureException(closure_128_0, obj7);
        c5 = 3;
        return { value: null, done: true };
      } else if (arg0 === 1) {
        c5 = 3;
        throw value;
      } else if (arg0 === 2) {
        c3 = 0;
        c5 = 3;
        const obj8 = { value, done: true };
        return obj8;
      } else {
        c3 = 0;
        c5 = 3;
        const obj = { value, done: true };
        return obj;
      }
    } catch (tmp16) {
      closure_2 = tmp16;
      if (tmp4 === c3) {
        c5 = tmp2;
        throw tmp16;
      } else {
        c4 = tmp;
      }
    }
  }
};
let closure_11 = async function _performAgeCheck() {
  if (c5 === 2) {
    c5 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp7 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj3 = { value, done: true };
      return obj3;
    } else {
      return { value: "JSON", done: null };
    }
  } else {
    try {
      c5 = 2;
      if (0 === c4) {
        if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 3;
          const obj5 = { value, done: true };
          return obj5;
        } else {
          closure_1 = tmp4;
          closure_0 = tmp8;
          closure_128_0 = undefined;
          closure_128_2 = undefined;
          closure_128_3 = undefined;
          closure_128_4 = undefined;
          closure_128_5 = undefined;
          closure_128_1 = "failed";
          c3 = 2;
          c4 = 3;
          c5 = 1;
          const obj7 = {
            value: (function collectAgeSignal() {
                      const self = this;
                      const apply = closure_1_10.apply;
                      if (typeof apply === "unknown") {
                        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                      } else {
                        applyArgumentsResult = apply(self, arguments);
                      }
                      return applyArgumentsResult;
                    })(),
            done: false
          };
          return obj7;
        }
      } else if (1 === tmp8) {
        c3 = 0;
        const result = closure_129_0(closure_129_2[11]).trackAgeSignalReported("app_start", closure_128_1, closure_128_0);
        throw closure_2;
      } else {
        if (2 === tmp8) {
          c3 = 1;
          closure_128_6 = closure_2;
          const obj9 = { tags: { source: "parental_consent_manager", step: "perform_age_check" } };
          closure_129_1(closure_129_2[6]).captureException(closure_128_6, obj9);
          c3 = 0;
          const obj26 = closure_129_1(closure_129_2[6]);
          const result1 = closure_129_0(closure_129_2[11]).trackAgeSignalReported("app_start", closure_128_1, closure_128_0);
          c5 = 3;
          const obj28 = closure_129_0(closure_129_2[11]);
        } else if (3 === tmp8) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            const result2 = closure_129_0(closure_129_2[11]).trackAgeSignalReported("app_start", closure_128_1, closure_128_0);
            c5 = 3;
            const obj11 = { value, done: true };
            return obj11;
          } else {
            closure_128_2 = value;
            if (null == closure_128_2) {
              c3 = 0;
              const result3 = closure_129_0(closure_129_2[11]).trackAgeSignalReported("app_start", closure_128_1, closure_128_0);
              c5 = 3;
              return { value: "JSON", done: null };
            } else {
              if (!(function hasAgeSignalToSubmit(ageLower) {
                let tmp = null != ageLower.ageLower || null != ageLower.ageUpper;
                if ("android" === ageLower.platform) {
                  let tmp2 = null != ageLower.googleInstallId;
                  if (tmp2) {
                    tmp2 = "" !== ageLower.googleInstallId;
                  }
                  let tmp3 = "SHARED" === ageLower.googleAgeSignalsStatus;
                  if (tmp3) {
                    if (!tmp) {
                      tmp = tmp2;
                    }
                    tmp3 = tmp;
                  }
                  return tmp3;
                } else {
                  return tmp;
                }
              })(closure_128_2)) {
                if (obj16.isAppStoreAgeSignalLocalSkipEnabled("AppStoreAgeSignalReport.performAgeCheck")) {
                  closure_128_1 = "local_skip";
                  c3 = 0;
                  const result4 = closure_129_0(closure_129_2[11]).trackAgeSignalReported("app_start", closure_128_1, closure_128_0);
                  c5 = 3;
                  return { value: "JSON", done: null };
                }
                obj16 = closure_129_0(closure_129_2[7]);
              }
              if (obj18.isAgeSignalCached(closure_128_2)) {
                closure_128_1 = "cache_hit";
                c3 = 0;
                const result5 = closure_129_0(closure_129_2[11]).trackAgeSignalReported("app_start", closure_128_1, closure_128_0);
                c5 = 3;
                return { value: "JSON", done: null };
              } else {
                const result6 = closure_129_0(closure_129_2[9]).warmAgeSignalAttestation();
                const obj19 = closure_129_0(closure_129_2[9]);
                c4 = 4;
                c5 = 1;
                const obj13 = { value: closure_129_0(closure_129_2[9]).getAgeSignalChallenge(), done: false };
                return obj13;
              }
              obj18 = closure_129_0(closure_129_2[8]);
            }
          }
        } else if (4 === tmp8) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            const result7 = closure_129_0(closure_129_2[11]).trackAgeSignalReported("app_start", closure_128_1, closure_128_0);
            c5 = 3;
            const obj15 = { value, done: true };
            return obj15;
          } else {
            closure_128_3 = value;
            c4 = 5;
            c5 = 1;
            const obj21 = { value: closure_129_0(closure_129_2[9]).getAgeSignalIntegrityToken(closure_128_3, closure_128_2), done: false };
            return obj21;
          }
        } else if (5 === tmp8) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            const result8 = closure_129_0(closure_129_2[11]).trackAgeSignalReported("app_start", closure_128_1, closure_128_0);
            c5 = 3;
            const obj25 = { value, done: true };
            return obj25;
          } else {
            closure_128_4 = value;
            c4 = 6;
            c5 = 1;
            const obj27 = { value: closure_129_0(closure_129_2[9]).getAppStoreAgeSignalAssertion(closure_128_2), done: false };
            return obj27;
          }
        } else if (6 === tmp8) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            const result9 = closure_129_0(closure_129_2[11]).trackAgeSignalReported("app_start", closure_128_1, closure_128_0);
            c5 = 3;
            const obj30 = { value, done: true };
            return obj30;
          } else {
            closure_128_5 = value;
            const obj4 = closure_129_0(closure_129_2[10]);
            c4 = 7;
            c5 = 1;
            const obj31 = { value: obj4.submitAgeSignal(closure_128_2, closure_128_4, "app_start", closure_128_5), done: false };
            return obj31;
          }
        } else if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 !== 2) {
          closure_128_0 = value;
          closure_128_1 = "submitted";
          const result10 = closure_129_0(closure_129_2[8]).recordAgeSignalSubmitted(closure_128_2, closure_128_0);
          c3 = 1;
          const obj = closure_129_0(closure_129_2[8]);
        }
        c3 = 0;
        const result11 = closure_129_0(closure_129_2[11]).trackAgeSignalReported("app_start", closure_128_1, closure_128_0);
        c5 = 3;
        const obj32 = { value, done: true };
        return obj32;
      }
    } catch (tmp129) {
      closure_2 = tmp129;
      if (tmp5 === c3) {
        c5 = tmp3;
        throw tmp129;
      } else if (tmp2 === tmp131) {
        c4 = tmp2;
      } else {
        c4 = tmp;
      }
    }
  }
};
function mustWaitForForeground() {
  let isAndroidResult = PlatformUtils.isAndroid();
  if (isAndroidResult) {
    isAndroidResult = AppStateStore.getState() !== AppStates.ACTIVE;
  }
  return isAndroidResult;
}
const AppStates = fn(1071).AppStates;
let closure_7 = null;
let c8 = null;
let c9 = 0;
const size = fn(2);
let result = size.fileFinishedImporting("modules/age_assurance/native/AppStoreAgeSignalReport.tsx");

export function isAppStoreAgeSignalColdLaunch() {
  return 1 === c9;
}
export function isAppStoreAgeSignalLaunchPending() {
  return 0 === c9;
}
export function queueAppStoreAgeSignalSubmit(submitUserInitiatedAgeSignal) {
  closure_0 = submitUserInitiatedAgeSignal;
  asyncGeneratorStep = async function _settle(arg0) {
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
        return { value: "JSON", done: null };
      }
    } else {
      try {
        c2 = 2;
        if (0 === c1) {
          if (arg0 === 1) {
            c2 = 3;
            throw value;
          } else if (arg0 === 2) {
            c2 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_0 = tmp4;
            items = [dependencyMap];
            c1 = 1;
            c2 = 1;
            const obj4 = { value: Promise.allSettled(items), done: false };
            return obj4;
          }
        } else if (arg0 === 1) {
          c2 = 3;
          throw value;
        } else if (arg0 === 2) {
          c2 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          if (c8 === closure_128_4) {
            c8 = null;
          }
          c2 = 3;
          return { value: "JSON", done: null };
        }
      } catch (tmp11) {
        c2 = tmp;
        throw tmp11;
      }
    }
  };
  closure_1 = closure_8;
  const tmp = (async () => {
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
        return { value: "JSON", done: null };
      }
    } else {
      try {
        c2 = 2;
        if (0 === c1) {
          if (arg0 === 1) {
            c2 = 3;
            throw value;
          } else if (arg0 === 2) {
            c2 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_0 = tmp4;
            if (null != closure_1) {
              c1 = 1;
              c2 = 1;
              const obj4 = { value: tmp5, done: false };
              return obj4;
            }
          }
        } else if (1 === tmp4) {
          if (arg0 === 1) {
            c2 = 3;
            throw value;
          } else if (arg0 === 2) {
            c2 = 3;
            const obj5 = { value, done: true };
            return obj5;
          }
        } else if (arg0 === 1) {
          c2 = 3;
          throw value;
        } else if (arg0 === 2) {
          c2 = 3;
          const obj6 = { value, done: true };
          return obj6;
        } else {
          c2 = 3;
          const obj = { value, done: true };
          return obj;
        }
        c1 = 2;
        c2 = 1;
        const obj7 = { value: closure_128_0(), done: false };
        return obj7;
      } catch (tmp9) {
        c2 = tmp;
        throw tmp9;
      }
    }
  })();
  closure_2 = tmp;
  const tmp2 = (function settle() {
    const self = this;
    const apply = closure_3.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  })();
  closure_4 = tmp2;
  closure_8 = tmp2;
  return tmp;
}
export function beginAppStoreAgeSignalReport() {
  const sum = c9 + 1;
  c9 = sum;
  closure_7 = { connection: sum, until: "post_connection_open" };
}
export function startPendingAppStoreAgeSignalReport() {
  let until;
  if (obj2 != null) {
    until = tmp.until;
  }
  if ("post_connection_open" === until) {
    obj2 = null;
    const connection = tmp.connection;
    let tmp6 = null != UserStore.getCurrentUser();
    if (tmp6) {
      let result = connection(_run[5]).isAppStoreAgeSignalSupported();
      if (result) {
        result = tmp3(tmp4[12]).shouldCollectAppStoreSignal();
        const tmp3Result = tmp3(tmp4[12]);
      }
      tmp6 = result;
      const obj = connection(_run[5]);
      tmp3 = connection;
      tmp4 = _run;
    }
    if (tmp6) {
      let isAndroidResult = connection(_run[13]).isAndroid();
      if (isAndroidResult) {
        isAndroidResult = AppStateStore.getState() !== AppStates.ACTIVE;
      }
      if (isAndroidResult) {
        obj2 = { connection, until: "foreground" };
      } else {
        _run = async function _run() {
          if (c5 === 2) {
            c5 = 3;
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
              c5 = 2;
              if (0 === c4) {
                if (arg0 === 1) {
                  c5 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c5 = 3;
                  const obj3 = { value, done: true };
                  return obj3;
                } else {
                  closure_1 = tmp3;
                  closure_0 = tmp3;
                  c3 = 1;
                  if (null != importDefault) {
                    c4 = 2;
                    c5 = 1;
                    const obj4 = { value: tmp29, done: false };
                    return obj4;
                  }
                }
              } else if (1 === tmp7) {
                c3 = 0;
                if (c8 === closure_129_3) {
                  c8 = null;
                }
                throw closure_2;
              } else if (2 === tmp7) {
                if (arg0 === 1) {
                  c5 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c3 = 0;
                  if (c8 === closure_129_3) {
                    c8 = null;
                  }
                  c5 = 3;
                  const obj5 = { value, done: true };
                  return obj5;
                } else if (closure_129_0 !== closure_1_9) {
                  c3 = 0;
                  if (c8 === closure_129_3) {
                    c8 = null;
                  }
                  c5 = 3;
                  return { value: "JSON", done: null };
                } else if (mustWaitForForeground()) {
                  { connection: null, until: "foreground" }.connection = closure_129_0;
                  c3 = 0;
                  if (c8 === closure_129_3) {
                    c8 = null;
                  }
                  c5 = 3;
                  const obj7 = { value: undefined, done: true };
                  return obj7;
                }
              } else if (arg0 === 1) {
                c5 = 3;
                throw value;
              } else if (arg0 === 2) {
                c3 = 0;
                if (c8 === closure_129_3) {
                  c8 = null;
                }
                c5 = 3;
                const obj = { value, done: true };
                return obj;
              } else {
                c3 = 0;
                if (c8 === closure_129_3) {
                  c8 = null;
                }
                c5 = 3;
                return { value: "JSON", done: null };
              }
              c4 = 3;
              c5 = 1;
              const obj8 = {
                value: (function performAgeCheck() {
                      const self = this;
                      const apply = closure_1_11.apply;
                      if (typeof apply === "unknown") {
                        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                      } else {
                        applyArgumentsResult = apply(self, arguments);
                      }
                      return applyArgumentsResult;
                    })(),
                done: false
              };
              return obj8;
            } catch (tmp31) {
              closure_2 = tmp31;
              if (tmp4 === c3) {
                c5 = tmp2;
                throw tmp31;
              } else {
                c4 = tmp;
              }
            }
          }
        };
        closure_1 = closure_8;
        const tmp13 = (function run() {
          const self = this;
          const apply = closure_2.apply;
          if (typeof apply === "unknown") {
            let applyArgumentsResult = HermesBuiltin.applyArguments(self);
          } else {
            applyArgumentsResult = apply(self, arguments);
          }
          return applyArgumentsResult;
        })();
        closure_3 = tmp13;
        closure_8 = tmp13;
      }
      const obj3 = connection(_run[13]);
    }
  }
}
export function resumeAppStoreAgeSignalReport() {
  let until;
  if (c7 != null) {
    until = tmp.until;
  }
  if ("foreground" === until) {
    c7 = null;
    let tmp6 = null != UserStore.getCurrentUser();
    if (tmp6) {
      let result = connection(8246).isAppStoreAgeSignalSupported();
      if (result) {
        result = tmp3(6065).shouldCollectAppStoreSignal();
        const tmp3Result = tmp3(6065);
      }
      tmp6 = result;
      let obj = connection(8246);
      tmp3 = connection;
    }
    if (tmp6) {
      connection = tmp.connection;
      dependencyMap = async function _run() {
        if (c5 === 2) {
          c5 = 3;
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
            c5 = 2;
            if (0 === c4) {
              if (arg0 === 1) {
                c5 = 3;
                throw value;
              } else if (arg0 === 2) {
                c5 = 3;
                const obj3 = { value, done: true };
                return obj3;
              } else {
                closure_1 = tmp3;
                closure_0 = tmp3;
                c3 = 1;
                if (null != importDefault) {
                  c4 = 2;
                  c5 = 1;
                  const obj4 = { value: tmp29, done: false };
                  return obj4;
                }
              }
            } else if (1 === tmp7) {
              c3 = 0;
              if (c8 === closure_129_3) {
                c8 = null;
              }
              throw closure_2;
            } else if (2 === tmp7) {
              if (arg0 === 1) {
                c5 = 3;
                throw value;
              } else if (arg0 === 2) {
                c3 = 0;
                if (c8 === closure_129_3) {
                  c8 = null;
                }
                c5 = 3;
                const obj5 = { value, done: true };
                return obj5;
              } else if (closure_129_0 !== closure_1_9) {
                c3 = 0;
                if (c8 === closure_129_3) {
                  c8 = null;
                }
                c5 = 3;
                return { value: "JSON", done: null };
              } else if (mustWaitForForeground()) {
                { connection: null, until: "foreground" }.connection = closure_129_0;
                c3 = 0;
                if (c8 === closure_129_3) {
                  c8 = null;
                }
                c5 = 3;
                const obj7 = { value: undefined, done: true };
                return obj7;
              }
            } else if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              if (c8 === closure_129_3) {
                c8 = null;
              }
              c5 = 3;
              const obj = { value, done: true };
              return obj;
            } else {
              c3 = 0;
              if (c8 === closure_129_3) {
                c8 = null;
              }
              c5 = 3;
              return { value: "JSON", done: null };
            }
            c4 = 3;
            c5 = 1;
            const obj8 = {
              value: (function performAgeCheck() {
                    const self = this;
                    const apply = closure_1_11.apply;
                    if (typeof apply === "unknown") {
                      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                    } else {
                      applyArgumentsResult = apply(self, arguments);
                    }
                    return applyArgumentsResult;
                  })(),
              done: false
            };
            return obj8;
          } catch (tmp31) {
            closure_2 = tmp31;
            if (tmp4 === c3) {
              c5 = tmp2;
              throw tmp31;
            } else {
              c4 = tmp;
            }
          }
        }
      };
      closure_1 = closure_8;
      const tmp8 = (function run() {
        const self = this;
        const apply = closure_2.apply;
        if (typeof apply === "unknown") {
          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
        } else {
          applyArgumentsResult = apply(self, arguments);
        }
        return applyArgumentsResult;
      })();
      closure_3 = tmp8;
      closure_8 = tmp8;
    }
  }
}