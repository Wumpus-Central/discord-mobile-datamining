// discord_app/modules/rtc/DaveKeyHolderLingerTracker.tsx
import TimeUtils from "../../../discord_common/js/packages/time-utils/TimeUtils.tsx";
import size from "../../../_runtime/metro/00002__.js";

let set = new Set();
let result = size.fileFinishedImporting("modules/rtc/DaveKeyHolderLingerTracker.tsx");
class DaveKeyHolderLingerTracker {
  constructor() {
    TimeStampProducer = global;
    if (global === undefined) {
      tmp = closure_0;
      tmp2 = closure_1;
      TimeStampProducer = closure_0(closure_1[0]).TimeStampProducer;
    }
    merged = Object.assign({ keyHolders: null, inCall: null, everInCall: null, open: null, summary: null });
    merged[0] = closure_2;
    merged[1] = closure_2;
    set = new Set();
    merged[2] = set;
    map = new Map();
    merged[3] = map;
    merged[4] = {
      beforeJoin: { count: 0, totalDuration: 0, maxDuration: 0 },
      afterLeave: { count: 0, totalDuration: 0, maxDuration: 0 },
    };
    merged.timestampProducer = TimeStampProducer;
    return merged;
  }
}
const prototype = DaveKeyHolderLingerTracker.prototype;
prototype["keyHoldersChanged"] = function keyHoldersChanged(keyHolders) {
  this.keyHolders = keyHolders;
  this.update();
};
prototype["inCallUsersChanged"] = function inCallUsersChanged(items) {
  const self = this;
  this.inCall = new Set(items);
  const inCall = this.inCall;
  const item = inCall.forEach((item) => {
    const everInCall = self.everInCall;
    return everInCall.add(item);
  });
  this.update();
};
prototype["finish"] = function finish() {
  const self = this;
  timestampProducer = this.timestampProducer;
  closure_0 = timestampProducer.now();
  const open = this.open;
  const item = open.forEach((item, index) => self.close(index, item, closure_0));
  return this.summary;
};
prototype["update"] = function update() {
  const self = this;
  timestampProducer = this.timestampProducer;
  const start = timestampProducer.now();
  let open = this.open;
  const item = open.forEach((item, index) => {
    const keyHolders = self.keyHolders;
    let hasItem = keyHolders.has(index);
    if (hasItem) {
      const inCall = self.inCall;
      hasItem = !inCall.has(index);
    }
    if (!hasItem) {
      self.close(index, item, closure_0);
    }
  });
  let keyHolders = this.keyHolders;
  const item1 = keyHolders.forEach((item) => {
    const inCall = self.inCall;
    let hasItem = inCall.has(item);
    if (!hasItem) {
      const open = self.open;
      hasItem = open.has(item);
    }
    if (!hasItem) {
      const open2 = self.open;
      const obj = { start, afterLeave: null };
      const everInCall = self.everInCall;
      obj.afterLeave = everInCall.has(item);
      const result = open2.set(item, obj);
    }
  });
};
prototype["close"] = function close(arg0, afterLeave, arg2) {
  const open = this.open;
  open.delete(arg0);
  const summary = this.summary;
  const tmp2 = afterLeave.afterLeave ? summary.afterLeave : summary.beforeJoin;
  const diff = arg2 - afterLeave.start;
  tmp2.count = tmp2.count + 1;
  tmp2.totalDuration = tmp2.totalDuration + diff;
  tmp2.maxDuration = Math.max(tmp2.maxDuration, diff);
};

export default DaveKeyHolderLingerTracker;
