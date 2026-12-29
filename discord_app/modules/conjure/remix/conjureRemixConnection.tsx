// === Module 11025: conjureRemixConnection ===

// Module 11025 (conjureRemixConnection)
import DispatcherDefault from "Dispatcher" /* 572 */;
import conjureProjectSockets from "conjureProjectSockets" /* 7996 */;
import ConjureWorkerTickets from "ConjureWorkerTickets" /* 7997 */;
import _slicedToArray from "module_32" /* 32 */;
import asyncGeneratorStep from "asyncGeneratorStep" /* 5 */;

require = fn;
let closure_5 = async function _acceptRemix(arg0) {
  if (c7 === 2) {
    c7 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp5 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      let obj2 = { value, done: true };
      return obj2;
    } else {
      return { value: "JSON", done: null };
    }
  } else {
    try {
      c7 = 2;
      if (0 === c6) {
        if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c7 = 3;
          let obj3 = { value, done: true };
          return obj3;
        } else {
          closure_4 = tmp2;
          closure_3 = tmp6;
          closure_131_2 = undefined;
          closure_131_0 = closure_0;
          closure_131_1 = closure_1;
          let flag = closure_2;
          if (closure_2 === undefined) {
            flag = false;
          }
          closure_131_2 = flag;
          closure_131_3 = undefined;
          closure_131_4 = undefined;
          closure_131_5 = undefined;
          closure_131_6 = undefined;
          closure_131_7 = undefined;
          closure_131_8 = undefined;
          closure_131_9 = undefined;
          c6 = 1;
          c7 = 1;
          return { value: "formatToPlainString", done: true };
        }
      } else if (1 === tmp6) {
        if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c7 = 3;
          let obj4 = { value, done: true };
          return obj4;
        } else {
          items = [closure_131_0, closure_132_0(closure_132_2[3]).mintWorkerTicket(closure_131_1)];
          c6 = 2;
          c7 = 1;
          let obj6 = { value: Promise.all(items), done: false };
          return obj6;
        }
      } else if (2 === tmp6) {
        if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c7 = 3;
          const obj7 = { value, done: true };
          return obj7;
        } else {
          closure_131_4 = value;
          closure_131_5 = closure_132_3(closure_131_4, 2);
          closure_131_6 = closure_131_5[0];
          closure_131_7 = closure_131_5[1];
          const _URLSearchParams = URLSearchParams;
          const obj8 = { ticket: closure_131_6.ticket };
          const uRLSearchParams = new URLSearchParams(obj8);
          closure_131_8 = uRLSearchParams;
          closure_131_9 = 0;
          c5 = 1;
          const obj9 = {
            maxAttempts: 3,
            delayMs() {
                      let num = 0;
                      if (obj.isOnline()) {
                        num = 1000;
                      }
                      return num;
                    },
            onRetry() {
                      closure_9 = Date.now() + 1000;
                    },
            onlineTimeoutMs() {
                      return Math.max(0, closure_9 - Date.now());
                    },
            onUserChange: "ignore"
          };
          c6 = 4;
          c7 = 1;
          const obj10 = {
            value: closure_132_1(closure_132_2[4])(closure_132_4(async () => {
                      if (c2 === 2) {
                        c2 = 3;
                        throw new TypeError("Generator functions may not be called on executing generators");
                      } else if (tmp4 === 3) {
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
                              closure_0 = tmp2;
                              closure_128_0 = undefined;
                              let _fetch = fetch;
                              const _HermesInternal2 = HermesInternal;
                              let then = "" + baseUrl.baseUrl + "/agent/fork?" + closure_2_8;
                              let fn = { method: "POST", headers: { "content-type": "application/json" }, body: null };
                              let obj4 = { dest_ticket: ticket.ticket };
                              if (closure_2_2) {
                                let obj5 = { copy: true };
                              } else {
                                obj5 = {};
                              }
                              const merged = Object.assign(obj5);
                              obj4 = JSON.stringify(obj4);
                              fn.body = obj4;
                              _fetch = _fetch(then, fn);
                              then = _fetch.then;
                              fn = () => null;
                              then((status) => status.status, fn);
                              c1 = 1;
                              c2 = 1;
                            }
                          } else if (arg0 === 1) {
                            c2 = 3;
                            throw value;
                          } else if (arg0 === 2) {
                            c2 = 3;
                            const obj6 = { value, done: true };
                            return obj6;
                          } else {
                            closure_128_0 = value;
                            if (null != closure_128_0) {
                              if (closure_128_0 < 500) {
                                if (429 !== closure_128_0) {
                                  c2 = 3;
                                  const obj = { value: closure_128_0, done: true };
                                  return obj;
                                }
                              }
                            }
                            const _Error = Error;
                            const _HermesInternal = HermesInternal;
                            const error = new Error("Remix accept failed with status " + closure_128_0);
                            throw error;
                          }
                        } catch (tmp21) {
                          c2 = tmp;
                          throw tmp21;
                        }
                      }
                    }), obj9),
            done: false
          };
          return obj10;
        }
      } else if (3 === tmp6) {
        c5 = 0;
        c7 = 3;
        return { value: "unreachable", done: true };
      } else if (arg0 === 1) {
        c7 = 3;
        throw value;
      } else if (arg0 === 2) {
        c5 = 0;
        c7 = 3;
        const obj11 = { value, done: true };
        return obj11;
      } else {
        closure_131_3 = value;
        c5 = 0;
        let str = "accepted";
        if (closure_131_3 >= 300) {
          let str2 = "rejected";
          if (409 === closure_131_3) {
            str2 = "unreachable";
          }
          str = str2;
        }
        c7 = 3;
        let obj = { value: str, done: true };
        return obj;
      }
    } catch (tmp19) {
      if (tmp3 === c5) {
        c7 = tmp;
        throw tmp19;
      } else {
        c6 = tmp;
      }
    }
  }
};
let closure_6 = async function _mintUpstreamTicket(arg0) {
  closure_131_0 = closure_0;
  closure_131_1 = closure_1;
  await ConjureWorkerTickets.mintRemixTicket(closure_2);
  if (1 === tmp6) {
    c6 = 0;
    let status;
    if (tmp24 != null) {
      status = tmp24.status;
    }
    closure_131_3 = status;
    let str = "failed";
    if (403 === closure_131_3) {
      str = "forbidden";
    }
    const result = closure_131_0.sendUpstreamTicketAck(closure_131_1, undefined, str);
    c7 = 3;
  } else if (arg0 === 1) {
    c7 = 3;
    throw value;
  } else if (arg0 !== 2) {
    const ticket = value.ticket;
    const result1 = closure_131_0.sendUpstreamTicketAck(closure_131_1, ticket);
    c6 = 0;
  }
  return value;
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/remix/conjureRemixConnection.tsx");

export const remixFrameHandlers = {
  request_upstream_ticket(id, ws) {
    !(function mintUpstreamTicket() {
      const self = this;
      const apply = closure_1_6.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    })(ws.ws, id.id, id.project_id);
  },
  remix_state(pending, projectId) {
    DispatcherDefault.dispatch({ type: "CONJURE_REMIX_STATE_SET", projectId: projectId.projectId, pending: pending.pending, failed: pending.failed, stage: pending.stage, sourceLive: pending.source_live });
  }
};
export function acceptRemix() {
  const self = this;
  const apply = closure_5.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function sendRetryRemix(projectId) {
  return conjureProjectSockets.sendOnConjureSocket(projectId, "retry remix", (sendRetryRemix) => sendRetryRemix.sendRetryRemix());
}