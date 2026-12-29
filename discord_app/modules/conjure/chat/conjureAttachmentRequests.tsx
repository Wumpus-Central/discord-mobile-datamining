// discord_app/modules/conjure/chat/conjureAttachmentRequests.tsx
import conjureWorkerFetch from "../connection/conjureWorkerFetch.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";

require = fn;
let closure_3 = async function _listStoredAttachments() {
  closure_1 = tmp2;
  await conjureWorkerFetch.fetchConjureWorker(closure_0, attachmentPath());
  closure_129_0 = value;
  if (!closure_129_0.ok) {
    const _Error = Error;
    const _HermesInternal = HermesInternal;
    const error = new Error("attachment list failed (" + closure_129_0.status + ")");
    throw error;
  }
  await closure_129_0.json();
  return value.attachments;
};
let closure_4 = async function _importAttachmentFromUrl(arg0) {
  closure_0 = arg0;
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
        return { value: "JSON", done: null };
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
            closure_130_1 = undefined;
            const obj4 = { method: "POST", json: null };
            const obj5 = { url };
            obj4.json = obj5;
            c3 = 1;
            c4 = 1;
            const obj6 = {
              value: conjureWorkerFetch.fetchConjureWorker(closure_0, attachmentPath("from-url"), obj4),
              done: false,
            };
            return obj6;
          }
        } else if (1 === tmp5) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj7 = { value, done: true };
            return obj7;
          } else {
            closure_130_0 = value;
            const data = closure_130_0.json();
            c3 = 2;
            c4 = 1;
            const obj9 = { value: data.catch(() => null), done: false };
            return obj9;
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj10 = { value, done: true };
          return obj10;
        } else {
          closure_130_1 = value;
          if (closure_130_0.ok) {
            if (null != closure_130_1) {
              if ("id" in closure_130_1) {
                c4 = 3;
                const obj = { value: closure_130_1, done: true };
                return obj;
              }
            }
          }
          let str3 = "";
          if (null != closure_130_1) {
            str3 = "";
            if ("error" in closure_130_1) {
              str3 = "";
              if (typeof closure_130_1.error === "string") {
                str3 = closure_130_1.error;
              }
            }
          }
          const error = new Error(str3);
          throw error;
        }
      } catch (tmp27) {
        c4 = tmp;
        throw tmp27;
      }
    }
  })();
};
function uploadAttachmentBytes() {
  const self = this;
  const apply = closure_6.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_6 = async function _uploadAttachmentBytes(arg0) {
  closure_0 = arg0;
  closure_3 = arg3;
  c6 = 0;
  c7 = 0;
  return (async (arg0, value, arg2, arg3) => {
    closure_4 = tmp2;
    const request = { method: "POST", query: { name }, headers: null, body: null };
    let str4 = "application/octet-stream";
    if ("" !== closure_3) {
      str4 = closure_3;
    }
    request.headers = { "content-type": str4 };
    request.body = body;
    await conjureWorkerFetch.fetchConjureWorker(closure_0, attachmentPath(), request);
    closure_132_0 = value;
    if (413 === closure_132_0.status) {
      throw new closure_133_7("attachment upload over the size limit (413)");
    }
    if (!closure_132_0.ok) {
      const _Error = Error;
      const _HermesInternal = HermesInternal;
      const error = new Error("attachment upload failed (" + closure_132_0.status + ")");
      throw error;
    }
    await closure_132_0.json();
    return value;
  })();
};
let closure_8 = async function _deleteStagedAttachment(arg0) {
  if (c4 === 2) {
    c4 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp4 === 3) {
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
          closure_2 = tmp2;
          closure_130_0 = undefined;
          c3 = 1;
          c4 = 1;
          const obj5 = {
            value: conjureWorkerFetch.fetchConjureWorker(closure_0, attachmentPath(closure_1), {
              method: "DELETE",
              keepalive: true,
            }),
            done: false,
          };
          return obj5;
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
          return { value: "JSON", done: null };
        } else {
          const _Error = Error;
          const _HermesInternal = HermesInternal;
          const error = new Error("attachment cleanup failed (" + closure_130_0.status + ")");
          throw error;
        }
      }
    } catch (tmp20) {
      c4 = tmp;
      throw tmp20;
    }
  }
};
function getAttachmentUrl() {
  const self = this;
  const apply = closure_10.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_10 = async function _getAttachmentUrl(arg0) {
  if (c6 === 2) {
    c6 = 3;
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
      c6 = 2;
      if (0 === c5) {
        if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else {
          closure_4 = tmp5;
          closure_3 = tmp2;
          closure_131_2 = undefined;
          closure_131_0 = closure_0;
          closure_131_1 = closure_1;
          let obj5 = closure_2;
          if (closure_2 === undefined) {
            obj5 = {};
          }
          let flag = obj5.download;
          if (flag === undefined) {
            flag = false;
          }
          closure_131_2 = flag;
          closure_131_3 = undefined;
          let ticket;
          let baseUrl;
          closure_131_6 = undefined;
          c5 = 1;
          c6 = 1;
          return { value: "formatToPlainString", done: true };
        }
      } else if (1 === tmp5) {
        if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 3;
          const obj6 = { value, done: true };
          return obj6;
        } else {
          c5 = 2;
          c6 = 1;
          const obj7 = { value: closure_132_0(closure_132_1[2]).getMediaTicket(closure_131_0), done: false };
          return obj7;
        }
      } else if (arg0 === 1) {
        c6 = 3;
        throw value;
      } else if (arg0 === 2) {
        c6 = 3;
        const obj8 = { value, done: true };
        return obj8;
      } else {
        closure_131_3 = value;
        ticket = closure_131_3.ticket;
        baseUrl = closure_131_3.baseUrl;
        const _URLSearchParams = URLSearchParams;
        const obj9 = { ticket };
        const uRLSearchParams = new URLSearchParams(obj9);
        closure_131_6 = uRLSearchParams;
        if (closure_131_2) {
          const result = closure_131_6.set("download", "1");
        }
        const _HermesInternal = HermesInternal;
        c6 = 3;
        const obj = { value: "" + baseUrl + closure_132_15(closure_131_1) + "?" + closure_131_6, done: true };
        return obj;
      }
    } catch (tmp23) {
      c6 = tmp;
      throw tmp23;
    }
  }
};
function fetchAttachmentWithRetry() {
  const self = this;
  const apply = closure_12.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_12 = async function _fetchAttachmentWithRetry(arg0) {
  closure_6 = tmp2;
  closure_134_0 = closure_0;
  closure_134_1 = closure_1;
  closure_134_2 = closure_2;
  const _fetch2 = fetch;
  await getAttachmentUrl(closure_0, closure_1);
  await fetch(value, closure_134_2);
  if (2 === tmp5) {
    if (arg0 === 1) {
      c8 = 3;
      throw value;
    } else if (arg0 === 2) {
      c8 = 3;
      return { value, done: true };
    } else {
      closure_134_3 = value;
      if (401 === closure_134_3.status) {
        closure_133_0(closure_133_1[2]).retireMediaTicket(closure_134_0);
        const _fetch = fetch;
        c7 = 3;
        c8 = 1;
        return { value: closure_133_9(closure_134_0, closure_134_1), done: false };
      } else {
        c8 = 3;
      }
    }
  } else if (3 === tmp5) {
    if (arg0 === 1) {
      c8 = 3;
      throw value;
    } else if (arg0 === 2) {
      c8 = 3;
      return { value, done: true };
    } else {
      c7 = 4;
      c8 = 1;
      return { value: fetch(value, closure_134_2), done: false };
    }
  } else if (arg0 === 1) {
    c8 = 3;
    throw value;
  } else if (arg0 !== 2) {
    closure_134_3 = value;
  }
  return value;
};
let closure_13 = async function _isAttachmentAvailable(arg0, arg1) {
  closure_0 = arg0;
  closure_1 = arg1;
  c4 = 0;
  c5 = 0;
  return (async (arg0, value, arg2) => {
    if (c5 === 2) {
      c5 = 3;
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
            closure_3 = tmp4;
            closure_131_0 = undefined;
            const obj4 = { method: "HEAD", cache };
            c4 = 1;
            c5 = 1;
            const obj5 = { value: fetchAttachmentWithRetry(closure_0, closure_1, obj4), done: false };
            return obj5;
          }
        } else if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          closure_131_0 = value;
          if (404 === closure_131_0.status) {
            c5 = 3;
            return { value: false, done: true };
          } else if (closure_131_0.ok) {
            c5 = 3;
            return { value: true, done: true };
          } else {
            const _Error = Error;
            const _HermesInternal = HermesInternal;
            const error = new Error("attachment availability check failed (" + closure_131_0.status + ")");
            throw error;
          }
        }
      } catch (tmp18) {
        c5 = tmp;
        throw tmp18;
      }
    }
  })();
};
let closure_14 = async function _fetchAttachmentBlob(arg0) {
  if (c6 === 2) {
    c6 = 3;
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
          closure_4 = tmp5;
          closure_3 = tmp2;
          let signal;
          closure_131_0 = closure_0;
          closure_131_1 = closure_1;
          let obj4 = closure_2;
          if (closure_2 === undefined) {
            obj4 = {};
          }
          signal = obj4.signal;
          closure_131_3 = undefined;
          c5 = 1;
          c6 = 1;
          return { value: "formatToPlainString", done: true };
        }
      } else if (1 === tmp5) {
        if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 3;
          const obj5 = { value, done: true };
          return obj5;
        } else {
          const obj6 = { signal };
          c5 = 2;
          c6 = 1;
          const obj7 = { value: closure_132_11(closure_131_0, closure_131_1, obj6), done: false };
          return obj7;
        }
      } else if (2 === tmp5) {
        if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 3;
          const obj8 = { value, done: true };
          return obj8;
        } else {
          closure_131_3 = value;
          if (404 === closure_131_3.status) {
            c6 = 3;
            return { value: null, done: true };
          } else if (closure_131_3.ok) {
            c5 = 3;
            c6 = 1;
            const obj9 = { value: closure_131_3.blob(), done: false };
            return obj9;
          } else {
            const _Error = Error;
            const _HermesInternal = HermesInternal;
            const error = new Error("attachment fetch failed (" + closure_131_3.status + ")");
            throw error;
          }
        }
      } else if (arg0 === 1) {
        c6 = 3;
        throw value;
      } else if (arg0 === 2) {
        c6 = 3;
        const obj10 = { value, done: true };
        return obj10;
      } else {
        c6 = 3;
        const obj = { value, done: true };
        return obj;
      }
    } catch (tmp21) {
      c6 = tmp;
      throw tmp21;
    }
  }
};
function attachmentPath(arg0) {
  let str = "/agent/attachments";
  if (null != arg0) {
    const _encodeURIComponent = encodeURIComponent;
    const _HermesInternal = HermesInternal;
    str = "/agent/attachments/" + encodeURIComponent(arg0);
  }
  return str;
}
const prototype = function ConjureAttachmentTooLargeError() {
  return HermesBuiltin.applyArguments(new.target, new.target);
}.prototype;
class prototype extends Error {}
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/chat/conjureAttachmentRequests.tsx");

export function uploadAttachment(arg0, name) {
  return uploadAttachmentBytes(arg0, name, name.name, name.type);
}
export function listStoredAttachments() {
  const self = this;
  const apply = closure_3.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function importAttachmentFromUrl() {
  const self = this;
  const apply = closure_4.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export { uploadAttachmentBytes };
export const ConjureAttachmentTooLargeError = prototype;
export function deleteStagedAttachment() {
  const self = this;
  const apply = closure_8.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export { getAttachmentUrl };
export function isAttachmentAvailable() {
  const self = this;
  const apply = closure_13.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function fetchAttachmentBlob() {
  const self = this;
  const apply = closure_14.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
