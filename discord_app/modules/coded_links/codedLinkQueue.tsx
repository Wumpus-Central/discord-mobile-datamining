// discord_app/modules/coded_links/codedLinkQueue.tsx
import _isNativeReflectConstruct from "../../../_runtime/metro/12211__.js";
import Logger from "../debug/Logger.tsx";

class RemovableQueue {
  constructor() {
    merged = Object.assign({ tasks: null });
    merged[0] = [];
    return merged;
  }
}
const prototype = RemovableQueue.prototype;
prototype["enqueue"] = function enqueue(run) {
  const self = this;
  if (options === undefined) {
    options = {};
  }
  function cancel() {
    const tasks = self.tasks;
    const index = tasks.indexOf(obj2);
    if (-1 !== index) {
      const tasks1 = self.tasks;
      tasks1.splice(index, 1);
    }
    obj2.stop();
    const onCancel = obj2.onCancel;
    if (onCancel != null) {
      onCancel();
    }
  }
  const obj2 = {
    run,
    options,
    stop() {
      const signal = obj.signal;
      let removed;
      if (signal != null) {
        removed = signal.removeEventListener("abort", cancel);
      }
      return removed;
    },
  };
  let signal = options.signal;
  let aborted;
  if (signal != null) {
    aborted = signal.aborted;
  }
  if (aborted) {
    let onCancel = options.onCancel;
    if (onCancel != null) {
      onCancel();
    }
  } else {
    let tasks = this.tasks;
    tasks.push(obj2);
    const signal2 = options.signal;
    if (signal2 != null) {
      const listener = signal2.addEventListener("abort", cancel, { once: true });
    }
  }
};
prototype["dequeue"] = function dequeue() {
  const tasks = this.tasks;
  const arr = tasks.shift();
  if (arr != null) {
    arr.stop();
  }
  let run;
  if (arr != null) {
    run = arr.run;
  }
  return run;
};
prototype["filter"] = function filter(arg0) {
  closure_0 = arg0;
  const tasks = this.tasks;
  const found = tasks.filter((item) => {
    const entries = Object.entries(item);
    return entries.every((item) => {
      [tmp, tmp2] = item;
      return item.options[tmp] === tmp2;
    });
  });
  return found.map((run) => run.run);
};
Object.defineProperty(prototype, "size", {
  get: function size() {
    return this.tasks.length;
  },
  set: undefined,
});
class MessageLinkQueue extends tmp4 {
  constructor() {
    obj = { concurrency: 5, intervalCap: 10, interval: 2000, queueClass: RemovableQueue };
    tmp1 = new tmp(obj, new.target);
    return tmp1;
  }
}
MessageLinkQueue.prototype["fetch"] = function fetch(arg0, signal, arg2) {
  const self = this;
  closure_1 = arg2;
  function cancel() {}
  items = [
    this.add(arg0, {
      signal,
      onCancel() {
        cancel();
        if (self.isPaused) {
          if (0 === self.size) {
            self.start();
            self.pause();
          }
        } else {
          self.start();
        }
      },
    }),
    new Promise((arg0, arg1) => {
      closure_1 = arg1;
      cancel = function cancel() {
        if (undefined !== closure_1) {
          cancel(tmp);
        } else {
          const _Object = Object;
          const _Error = Error;
          const error = new Error("Message link lookup cancelled");
          closure_1(Object.assign(error, { code: "ABORTED" }));
        }
      };
    }),
  ];
  return Promise.race(items);
};
const importDefaultResult11 = new Logger("codedLinkQueue");
const importDefaultResult12 = new Logger(
  { concurrency: 5, intervalCap: 10, interval: 2000, queueClass: RemovableQueue },
  tmp2,
);
let closure_3 = new tmp({ concurrency: 5, intervalCap: 10, interval: 2000, queueClass: RemovableQueue }, tmp2);
const obj = { concurrency: 5, intervalCap: 10, interval: 2000, queueClass: RemovableQueue };
let obj2 = { concurrency: 5, intervalCap: 10, interval: 2000, queueClass: RemovableQueue };
const obj3 = { concurrency: 5, intervalCap: 10, interval: 2000, queueClass: RemovableQueue };
const tmp3 = new tmp({ concurrency: 5, intervalCap: 10, interval: 2000, queueClass: RemovableQueue }, tmp2);
let closure_4 = new new.target({ concurrency: 5, intervalCap: 10, interval: 2000, queueClass: RemovableQueue }, tmp2);
importDefaultResult12.on("add", () => {
  if (importDefaultResult12.size > 0) {
    importDefaultResult11.warn("Message link fetch queue backlog:", tmp.size);
  }
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/coded_links/codedLinkQueue.tsx");

export { MessageLinkQueue };
export function queueMessageLinkFetch(arg0, signal) {
  return importDefaultResult12.fetch(arg0, signal);
}
export function queueMessageInviteFetch(arg0, signal, arg2) {
  return closure_3.fetch(arg0, signal, arg2);
}
export function queueProfileFrameFetch(arg0, signal) {
  return closure_4.fetch(arg0, signal);
}
