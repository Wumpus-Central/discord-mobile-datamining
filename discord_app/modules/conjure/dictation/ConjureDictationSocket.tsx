// discord_app/modules/conjure/dictation/ConjureDictationSocket.tsx
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";

const require = fn;
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/dictation/ConjureDictationSocket.tsx");
class ConjureDictationSocket {
  constructor(arg0) {
    merged = Object.assign({ socket: null, stopped: false, finishing: false, pending: null });
    merged[3] = [];
    merged.options = global;
    return merged;
  }
}
const prototype = ConjureDictationSocket.prototype;
prototype["open"] = function open() {
  const self = this;
  return (async () => {
    closure_0 = tmp3;
    await self.connect();
    if (1 === tmp7) {
      c2 = 0;
      closure_128_0.end("disconnected");
      c3 = 3;
    } else if (arg0 === 1) {
      c3 = 3;
      throw value;
    } else if (arg0 !== 2) {
      c2 = 0;
    }
    return value;
  })();
};
prototype["connect"] = function connect() {
  const self = this;
  return (async () => {
    if (c3 === 2) {
      c3 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "Icon", done: null };
      }
    } else {
      try {
        c3 = 2;
        if (0 === c2) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            closure_128_0 = undefined;
            let ticket;
            let baseUrl;
            closure_128_3 = undefined;
            closure_128_4 = undefined;
            c2 = 1;
            c3 = 1;
            const obj5 = { value: tmp2(tmp5[1]).mintWorkerTicket(self.options.projectId), done: false };
            return obj5;
          }
        } else if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          closure_128_0 = value;
          ticket = closure_128_0.ticket;
          baseUrl = closure_128_0.baseUrl;
          if (!closure_129_0.stopped) {
            const _URL = URL;
            const uRL = new URL("/agent/dictation", baseUrl.replace(/^http/, "ws"));
            closure_128_3 = uRL;
            const searchParams = closure_128_3.searchParams;
            const result = searchParams.set("ticket", ticket);
            const _WebSocket = WebSocket;
            const webSocket = new WebSocket(closure_128_3.toString());
            closure_128_4 = webSocket;
            closure_129_0.socket = closure_128_4;
            closure_128_4.onopen = () => {
              for (const item10006 of tmp) {
                let sendResult = closure_1_4.send(item10006);
                continue;
              }
              closure_0.pending = [];
              if (closure_0.finishing) {
                closure_0.sendFinish();
              }
            };
            closure_128_4.onmessage = (data) => closure_1_0.handleMessage(data.data);
            closure_128_4.onclose = () => closure_1_0.end("disconnected");
          }
          c3 = 3;
          return { value: "Icon", done: null };
        }
      } catch (tmp30) {
        c3 = tmp;
        throw tmp30;
      }
    }
  })();
};
prototype["send"] = function send(arg0) {
  const self = this;
  if (!tmp) {
    const socket = self.socket;
    let readyState;
    if (socket != null) {
      readyState = socket.readyState;
    }
    const _WebSocket = WebSocket;
    if (readyState === WebSocket.OPEN) {
      const socket2 = self.socket;
      socket2.send(arg0);
    } else {
      const pending = self.pending;
      pending.push(arg0);
    }
  }
};
prototype["finish"] = function finish(arg0) {
  closure_0 = arg0;
  const self = this;
  return (async () => {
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
        return { value: "Icon", done: null };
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
            value = tmp4;
            let stopped = self.stopped;
            if (!stopped) {
              stopped = null != self.finishTimeoutId;
            }
            if (stopped) {
              c2 = 3;
            } else {
              const _window = window;
              self.finishTimeoutId = window.setTimeout(() => closure_1_1.end("disconnected"), 20000);
              c1 = 1;
              c2 = 1;
              const obj4 = { value, done: false };
              return obj4;
            }
          }
        } else if (arg0 === 1) {
          c2 = 3;
          throw value;
        } else if (arg0 !== 2) {
          closure_128_1.finishing = true;
          const socket = closure_128_1.socket;
          let readyState;
          if (socket != null) {
            readyState = socket.readyState;
          }
          const _WebSocket = WebSocket;
          if (readyState === WebSocket.OPEN) {
            closure_128_1.sendFinish();
          }
        }
        c2 = 3;
        const obj = { value, done: true };
        return obj;
      } catch (tmp15) {
        c2 = tmp;
        throw tmp15;
      }
    }
  })();
};
prototype["close"] = function close() {
  this.stopped = true;
  window.clearTimeout(this.finishTimeoutId);
  this.pending = [];
  const socket = this.socket;
  if (socket != null) {
    socket.close();
  }
};
prototype["sendFinish"] = function sendFinish() {
  const socket = this.socket;
  if (socket != null) {
    const _JSON = JSON;
    socket.send(JSON.stringify({ type: "finish" }));
  }
};
prototype["handleMessage"] = function handleMessage(str) {
  const self = this;
  if (!this.stopped) {
    if (typeof str === "string") {
      const _JSON = JSON;
      const parsed = JSON.parse(str);
      if ("transcript" === parsed.type) {
        const options = self.options;
        options.onText(parsed.text);
      } else if ("end" === parsed.type) {
        self.end(parsed.reason);
      }
    }
  }
};
prototype["end"] = function end(arg0) {
  const self = this;
  if (!this.stopped) {
    self.close();
    const options = self.options;
    options.onEnd(arg0);
  }
};

export { ConjureDictationSocket };
