// discord_common/js/packages/backoff/retryAsync.tsx
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";

function throwIfAborted(aborted) {
  aborted = undefined;
  if (aborted != null) {
    aborted = aborted.aborted;
  }
  if (true === aborted) {
    if (undefined !== aborted.reason) {
      let reason = aborted.reason;
    } else {
      const _Error = Error;
      const error = new Error("The operation was aborted");
      reason = error;
      error.name = "AbortError";
    }
    throw reason;
  }
}
function startUnlessAborted(aborted, fn) {
  throwIfAborted(aborted);
  try {
    return fn();
  } catch (tmp6) {
    tmp2(tmp3);
    throw tmp6;
  }
}
function callUnlessAborted(aborted, fn) {
  aborted = undefined;
  if (aborted != null) {
    aborted = aborted.aborted;
  }
  if (true === aborted) {
    if (undefined !== aborted.reason) {
      let reason = aborted.reason;
    } else {
      const _Error = Error;
      const error = new Error("The operation was aborted");
      reason = error;
      error.name = "AbortError";
    }
    throw reason;
  } else {
    return tmp;
  }
  tmp = startUnlessAborted(aborted, fn);
}
function abortable(arg0, arg1) {
  let promise = arg0;
  let aborted = arg1;
  if (null != arg1) {
    promise = new Promise((arg0, fn) => {
      aborted = fn;
      function onAbort() {
        if (undefined !== closure_1.reason) {
          let reason = closure_1.reason;
        } else {
          const _Error = Error;
          const error = new Error("The operation was aborted");
          reason = error;
          error.name = "AbortError";
        }
        return closure_1(reason);
      }
      arg0.then((result) => {
        const removed = closure_1.removeEventListener("abort", onAbort);
        closure_0(result);
      }, (arg0) => {
        const removed = closure_1.removeEventListener("abort", onAbort);
        closure_1(arg0);
      });
      if (aborted.aborted) {
        if (undefined !== obj.reason) {
          let reason = obj.reason;
        } else {
          let _Error = Error;
          let error = new Error("The operation was aborted");
          reason = error;
          error.name = "AbortError";
        }
        fn(reason);
      } else {
        const listener = obj.addEventListener("abort", onAbort, { once: true });
      }
    });
  }
  return promise;
}
let closure_7 = async function _retryAsync(arg0, arg1) {
  closure_0 = arg0;
  let maxAttempts = arg1;
  c9 = 0;
  c10 = 0;
  c7 = 0;
  return (async (arg0, value) => {
    if (c10 === 2) {
      c10 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp5 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        let obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: "JSON" };
      }
    } else {
      try {
        c10 = 2;
        if (0 === c9) {
          if (arg0 === 1) {
            c10 = 3;
            throw value;
          } else if (arg0 === 2) {
            c10 = 3;
            let obj3 = { value, done: true };
            return obj3;
          } else {
            closure_6 = tmp6;
            closure_134_0 = closure_0;
            closure_134_1 = undefined;
            closure_134_2 = undefined;
            closure_134_3 = undefined;
            closure_134_4 = undefined;
            closure_134_5 = undefined;
            closure_134_6 = undefined;
            closure_134_7 = undefined;
            closure_134_8 = undefined;
            closure_134_9 = undefined;
            closure_134_10 = undefined;
            maxAttempts = maxAttempts.maxAttempts;
            closure_134_1 = maxAttempts;
            ({ isRetryable: closure_134_2, retryAfterMs: closure_134_3, onRetry: closure_134_4, beforeRetry: closure_134_5, signal: closure_134_6 } = maxAttempts);
            if (maxAttempts >= 1) {
              closure_134_8 = (function getDelaySchedule(delayMs) {
                if (null != delayMs.delayMs) {
                  return delayMs.delayMs;
                } else {
                  const tmp5 = new closure_1_0(maxAttempts[1])(delayMs.min, delayMs.max, delayMs.jitter);
                  closure_0 = tmp5;
                  return () => closure_0.fail();
                }
              })(tmp54);
              closure_134_9 = async function _loop(arg0) {
                if (c7 === 2) {
                  c7 = 3;
                  throw new TypeError("Generator functions may not be called on executing generators");
                } else if (tmp6 === 3) {
                  if (arg0 === 1) {
                    throw value;
                  } else if (arg0 === 2) {
                    const obj2 = { value, done: true };
                    return obj2;
                  } else {
                    return { value: "JSON", done: "JSON" };
                  }
                } else {
                  try {
                    c7 = 2;
                    if (0 === v4) {
                      if (arg0 === 1) {
                        c7 = 3;
                        throw value;
                      } else if (arg0 === 2) {
                        c7 = 3;
                        const obj3 = { value, done: true };
                        return obj3;
                      } else {
                        closure_2 = tmp7;
                        closure_130_0 = attempt;
                        closure_130_1 = undefined;
                        closure_130_2 = undefined;
                        closure_130_3 = undefined;
                        closure_130_4 = undefined;
                        tmp3(closure_2_6);
                        let v0 = 1;
                        value = {};
                        v4 = 2;
                        c7 = 1;
                        const obj4 = { value: v4(Promise.resolve(closure_2_0(attempt)), closure_2_6), done: false };
                        return obj4;
                      }
                    } else if (1 === tmp7) {
                      v0 = 0;
                      closure_130_5 = tmp54;
                      let tmp21 = null == closure_131_2;
                      if (!tmp21) {
                        tmp21 = tmp54(closure_131_6, () => closure_2(closure_1_5, attempt));
                      }
                      closure_130_1 = tmp21;
                      tmp3(closure_131_6);
                      if (closure_130_1) {
                        if (closure_130_0 < closure_131_1) {
                          closure_130_2 = tmp54(closure_131_6, () => closure_2_8(attempt));
                          closure_130_3 = tmp54(closure_131_6, () => {
                            let tmpResult;
                            if (closure_3 != null) {
                              tmpResult = tmp(closure_1_5);
                            }
                            return tmpResult;
                          });
                          if (null != closure_130_3) {
                            const _Number = Number;
                            if (Number.isFinite(closure_130_3)) {
                              closure_130_4 = tmp42;
                              tmp54(closure_131_6, () => {
                                let tmpResult;
                                if (c4 != null) {
                                  const obj = { attempt, delayMs };
                                  tmpResult = tmp(closure_1_5, obj);
                                }
                                return tmpResult;
                              });
                              (function wait(arg0, arg1) {
                                closure_0 = arg0;
                                let aborted = arg1;
                                return new Promise(null == arg1 ? ((arg0) => setTimeout(arg0, closure_0)) : ((arg0, fn) => {
                                  closure_0 = arg0;
                                  aborted = fn;
                                  if (aborted.aborted) {
                                    if (undefined !== obj.reason) {
                                      let reason = obj.reason;
                                    } else {
                                      let _Error = Error;
                                      let error = new Error("The operation was aborted");
                                      reason = error;
                                      error.name = "AbortError";
                                    }
                                    fn(reason);
                                  } else {
                                    function onAbort() { ... }
                                    const _setTimeout = setTimeout;
                                    const timeout = setTimeout(/* F145642 */ function() { ... }, closure_0);
                                    const listener = obj.addEventListener("abort", onAbort, { once: true });
                                  }
                                }));
                              })(closure_130_4, closure_131_6);
                              v4 = 3;
                              c7 = 1;
                            }
                            tmp42 = closure_130_3;
                          }
                          tmp42 = closure_130_2;
                        }
                      }
                      throw closure_130_5;
                    } else if (2 === tmp7) {
                      if (arg0 === 1) {
                        c7 = 3;
                        throw value;
                      } else if (arg0 === 2) {
                        v0 = 0;
                        c7 = 3;
                        const obj5 = { value, done: true };
                        return obj5;
                      } else {
                        value.v = value;
                        v0 = 0;
                        c7 = 3;
                        const obj6 = { value, done: true };
                        return obj6;
                      }
                    } else {
                      if (3 === tmp7) {
                        if (arg0 === 1) {
                          c7 = 3;
                          throw value;
                        } else if (arg0 === 2) {
                          c7 = 3;
                          const obj7 = { value, done: true };
                          return obj7;
                        } else if (null != closure_131_5) {
                          v4 = 4;
                          c7 = 1;
                          const obj8 = { value: v4(Promise.resolve(v0(closure_131_6, () => closure_5(closure_1_5, attempt))), closure_131_6), done: false };
                          return obj8;
                        }
                      } else if (arg0 === 1) {
                        c7 = 3;
                        throw value;
                      } else if (arg0 === 2) {
                        c7 = 3;
                        let obj = { value, done: true };
                        return obj;
                      }
                      c7 = 3;
                      return { value: "JSON", done: "JSON" };
                    }
                  } catch (tmp54) {
                    if (tmp4 === v0) {
                      c7 = tmp2;
                      throw tmp54;
                    } else {
                      v4 = tmp;
                    }
                  }
                }
              };
              closure_134_10 = 1;
              iter3 = closure_134_9(closure_134_10)[tmp51.iterator]();
              HermesBuiltin.ensureObject("iterator is not an object");
              next = iter3.next;
              closure_2 = undefined;
              const tmp32 = closure_134_9(closure_134_10);
            } else {
              let _Error = Error;
              const _HermesInternal = HermesInternal;
              let error = new Error("retryAsync maxAttempts must be at least 1, got " + maxAttempts);
              throw error;
            }
          }
        } else {
          if (1 === tmp6) {
            c7 = 1;
            if (arg0 === 1) {
              c10 = 3;
              throw value;
            } else {
              closure_2 = value;
              if (arg0 === 2) {
                closure_2 = value;
                c7 = 0;
                const method = HermesBuiltin.getMethod("return");
                if (method === undefined) {
                  c10 = 3;
                  let obj4 = { value, done: true };
                  return obj4;
                } else {
                  const iter2 = method(closure_2);
                  HermesBuiltin.ensureObject("iterator.return() did not return an object");
                  if (iter2.done) {
                    c10 = 3;
                    let obj = { value: iter2.value, done: true };
                    return obj;
                  } else {
                    c9 = 1;
                    c10 = 1;
                    return iter2;
                  }
                }
              } else {
                c7 = 0;
                const tmp18 = value;
              }
            }
          } else {
            c7 = 0;
            const method1 = HermesBuiltin.getMethod("throw");
            if (method1 === undefined) {
              const method2 = HermesBuiltin.getMethod("return");
              if (method2 !== undefined) {
                HermesBuiltin.ensureObject("iterator.return() did not return an object");
              }
              throw new TypeError("yield* delegate must have a .throw() method");
            } else {
              const iter = method1(tmp8);
              HermesBuiltin.ensureObject("iterator.throw() did not return an object");
              if (iter.done) {
                iter4 = iter;
              } else {
                c9 = 1;
                c10 = 1;
                return iter;
              }
            }
            tmp8 = closure_8;
          }
          value = iter4.value;
          closure_134_7 = value;
          if (value) {
            c10 = 3;
            let obj5 = { value: closure_134_7.v, done: true };
            return obj5;
          } else {
            closure_134_10 = closure_134_10 + 1;
          }
        }
        iter4 = next(tmp18);
        HermesBuiltin.ensureObject("iterator.next() did not return an object");
        if (!iter4.done) {
          c9 = 1;
          c10 = 1;
          return iter4;
        }
      } catch (tmp44) {
        closure_8 = tmp44;
        if (tmp3 === c7) {
          c10 = tmp2;
          throw tmp44;
        } else {
          c9 = tmp;
        }
      }
    }
  })();
};
const size = fn(2);
const result = size.fileFinishedImporting("../discord_common/js/packages/backoff/retryAsync.tsx");

export default function retryAsync() {
  const self = this;
  const apply = closure_7.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
};