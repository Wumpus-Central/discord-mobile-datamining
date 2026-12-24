// === Module 11325: conjureSendToProject ===

// Module 11325 (conjureSendToProject)
import ConjureWorkerTickets from "ConjureWorkerTickets" /* 7996 */;
import asyncGeneratorStep from "asyncGeneratorStep" /* 5 */;

require = fn;
function sendMessageOnShortLivedSocket() {
  const self = this;
  const apply = closure_4.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_4 = async function _sendMessageOnShortLivedSocket(arg0) {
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
      return { value: "JSON", done: null };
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
          const ticket = tmp3;
          closure_3 = tmp7;
          closure_131_0 = closure_1;
          closure_131_1 = closure_2;
          closure_131_2 = undefined;
          closure_131_3 = undefined;
          let ticket2;
          let baseUrl;
          closure_131_6 = undefined;
          c7 = 1;
          c8 = 1;
          const obj5 = { value: ConjureWorkerTickets.mintWorkerTicket(closure_0), done: false };
          return obj5;
        }
      } else if (1 === tmp7) {
        if (arg0 === 1) {
          c8 = 3;
          throw value;
        } else if (arg0 === 2) {
          c8 = 3;
          const obj6 = { value, done: true };
          return obj6;
        } else {
          closure_131_3 = value;
          ticket2 = closure_131_3.ticket;
          baseUrl = closure_131_3.baseUrl;
          const conjureWebSocket = new closure_132_0(closure_132_1[2]).ConjureWebSocket();
          closure_131_6 = conjureWebSocket;
          c6 = 1;
          const promise = new Promise((arg0, arg1) => {
            closure_0 = arg0;
            closure_1 = arg1;
            const timeout = setTimeout(() => {
              const error = new Error("Timed out sending the message");
              return closure_1(error);
            }, 20000);
            closure_6.open({
              url,
              ticket,
              onEvent(type) {
                if ("hello" === type.type) {
                  const tmp17 = closure_2_1(type);
                  if (null == tmp17) {
                    closure_0();
                  } else {
                    try {
                      closure_2_6.sendUserMessage(tmp17, closure_2_0);
                    } catch (tmp22) {
                      closure_1(tmp22);
                    }
                  }
                } else {
                  if ("user_message" === type.type) {
                    if (type.nonce === closure_2_0) {
                      closure_0();
                    }
                  }
                  let tmp3 = "step" === type.type;
                  if (tmp3) {
                    tmp3 = "turn_result" === type.kind;
                  }
                  if (tmp3) {
                    tmp3 = "error" === type.result;
                  }
                  if (tmp3) {
                    tmp3 = null == type.turn_id;
                  }
                  if (tmp3) {
                    let str4 = type.summary;
                    if (str4 == null) {
                      str4 = "The message was refused";
                    }
                    const error = new Error(str4);
                    closure_1(error);
                  }
                }
              },
              onClose() {
                const error = new Error("Connection closed before the message was stored");
                return closure_1(error);
              }
            });
          });
          c7 = 3;
          c8 = 1;
          const obj7 = { value: promise, done: false };
          return obj7;
        }
      } else if (2 === tmp7) {
        c6 = 0;
        const _clearTimeout3 = clearTimeout;
        clearTimeout(closure_131_2);
        closure_131_6.close();
        throw url;
      } else if (arg0 === 1) {
        c8 = 3;
        throw value;
      } else if (arg0 === 2) {
        c6 = 0;
        const _clearTimeout2 = clearTimeout;
        clearTimeout(closure_131_2);
        closure_131_6.close();
        c8 = 3;
        const obj = { value, done: true };
        return obj;
      } else {
        c6 = 0;
        const _clearTimeout = clearTimeout;
        clearTimeout(closure_131_2);
        closure_131_6.close();
        c8 = 3;
        return { value: "JSON", done: null };
      }
    } catch (tmp31) {
      url = tmp31;
      if (tmp4 === c6) {
        c8 = tmp2;
        throw tmp31;
      } else {
        c7 = tmp;
      }
    }
  }
};
let closure_5 = async function _publishConjureProjectOnSocket(arg0) {
  if (c7 === 2) {
    c7 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp7 === 3) {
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
      c7 = 2;
      if (0 === c6) {
        if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c7 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_3 = tmp4;
          closure_2 = tmp8;
          closure_130_0 = closure_1;
          closure_130_1 = undefined;
          closure_130_2 = undefined;
          let ticket;
          let baseUrl;
          closure_130_5 = undefined;
          c6 = 1;
          c7 = 1;
          const obj4 = { value: ConjureWorkerTickets.mintWorkerTicket(closure_0), done: false };
          return obj4;
        }
      } else if (1 === tmp8) {
        if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c7 = 3;
          const obj6 = { value, done: true };
          return obj6;
        } else {
          closure_130_2 = value;
          ticket = closure_130_2.ticket;
          baseUrl = closure_130_2.baseUrl;
          const conjureWebSocket = new closure_131_0(closure_131_1[2]).ConjureWebSocket();
          closure_130_5 = conjureWebSocket;
          c5 = 2;
          const promise = new Promise((arg0) => {
            closure_0 = arg0;
            function finish(arg0) {
              if (!c1) {
                c1 = true;
                closure_0("failed");
              }
            }
            function sendPublishOnce() {
              if (!c2) {
                c2 = true;
                try {
                  closure_2_5.sendPublish();
                } catch (err) {
                  finish("failed");
                }
              }
            }
            c2 = false;
            const timeout = setTimeout(() => {
              if (!c1) {
                c1 = true;
                closure_0("failed");
              }
            }, 300000);
            closure_5.open({
              url: sendPublishOnce,
              ticket: finish,
              onEvent(type) {
                if ("hello" === type.type) {
                  if (null == closure_2_0) {
                    sendPublishOnce();
                  }
                }
                if ("history" === type.type) {
                  if (null != closure_2_0) {
                    if (!c2) {
                      const messages = type.messages;
                      let diff = messages.length - 1;
                      let num4 = -1;
                      if (0 <= diff) {
                        while (true) {
                          let tmp6 = messages[diff];
                          if ("user" !== tmp6.role) {
                            diff = diff - 1;
                            num4 = -1;
                            if (0 > diff) {
                              break;
                            }
                          } else {
                            let str4 = tmp6.content;
                            let trimmed = str4.trim();
                            let _HermesInternal = HermesInternal;
                            num4 = diff;
                            if (trimmed.endsWith("(project " + tmp3 + ").")) {
                              break;
                            }
                          }
                          break;
                        }
                      }
                      let str5 = "pending";
                      let str6 = "pending";
                      if (num4 >= 0) {
                        let sum = num4 + 1;
                        let flag2 = false;
                        let flag3 = false;
                        if (sum < messages.length) {
                          while (true) {
                            let tmp8 = messages[sum];
                            let flag = flag2;
                            if ("assistant" === tmp8.role) {
                              flag = true;
                              if (null != tmp8.source_sha) {
                                flag = true;
                                if (null == tmp8.clarification) {
                                  flag = true;
                                  str6 = "deployed";
                                  if (null == tmp8.proposal) {
                                    break;
                                  }
                                }
                                break;
                              }
                            }
                            sum = sum + 1;
                            flag2 = flag;
                            flag3 = flag;
                            break;
                          }
                        }
                        let tmp11 = str5;
                        if (null == type.active_turn_id) {
                          if (flag3) {
                            str5 = "not_deployed";
                          }
                          tmp11 = str5;
                        }
                        str6 = tmp11;
                      }
                      if ("deployed" === str6) {
                        sendPublishOnce();
                      } else if (!c1) {
                        c1 = true;
                        closure_0(str6);
                      }
                    }
                  }
                }
                let tmp17 = "step" === type.type;
                if (tmp17) {
                  tmp17 = "publish_result" === type.kind;
                }
                if (tmp17) {
                  let str9 = "failed";
                  if (true === type.ok) {
                    str9 = "published";
                  }
                  if (!c1) {
                    c1 = true;
                    closure_0(str9);
                  }
                }
              },
              onClose() {
                if (!c1) {
                  c1 = true;
                  closure_0("failed");
                }
              }
            });
          });
          c6 = 4;
          c7 = 1;
          const obj7 = { value: promise, done: false };
          return obj7;
        }
      } else if (2 === tmp8) {
        c5 = 0;
        const _clearTimeout4 = clearTimeout;
        clearTimeout(closure_130_1);
        closure_130_5.close();
        throw closure_4;
      } else if (3 === tmp8) {
        c5 = 0;
        const _clearTimeout3 = clearTimeout;
        clearTimeout(closure_130_1);
        closure_130_5.close();
        c7 = 3;
        return { value: "failed", done: true };
      } else if (arg0 === 1) {
        c7 = 3;
        throw value;
      } else if (arg0 === 2) {
        c5 = 0;
        const _clearTimeout2 = clearTimeout;
        clearTimeout(closure_130_1);
        closure_130_5.close();
        c7 = 3;
        const obj8 = { value, done: true };
        return obj8;
      } else {
        c5 = 0;
        const _clearTimeout = clearTimeout;
        clearTimeout(closure_130_1);
        closure_130_5.close();
        c7 = 3;
        const obj = { value, done: true };
        return obj;
      }
    } catch (tmp36) {
      closure_4 = tmp36;
      if (tmp5 === c5) {
        c7 = tmp3;
        throw tmp36;
      } else if (tmp2 === tmp38) {
        c6 = tmp;
      } else {
        c6 = tmp3;
      }
    }
  }
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/connection/conjureSendToProject.tsx");

export function sendConjureMessageToProject(id, stringResult1, nonce) {
  closure_0 = stringResult1;
  return sendMessageOnShortLivedSocket(id, nonce, () => closure_0);
}
export function sendConjureCopyConversionToProject(id, nonce) {
  ({ changes: require, fallbackContent: dependencyMap } = nonce);
  return sendMessageOnShortLivedSocket(id, nonce.nonce, (copy_conversion_wake) => {
    if (true === copy_conversion_wake.copy_conversion_wake) {
      let tmp2 = null;
      if ("" !== require) {
        tmp2 = require;
      }
      let tmp = tmp2;
    } else {
      tmp = dependencyMap;
    }
    return tmp;
  });
}
export function publishConjureProjectOnSocket() {
  const self = this;
  const apply = closure_5.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}