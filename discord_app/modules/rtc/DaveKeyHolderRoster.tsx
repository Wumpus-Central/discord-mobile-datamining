// discord_app/modules/rtc/DaveKeyHolderRoster.tsx
import size from "../../../_runtime/metro/00002__.js";

let set = new Set();
const result = size.fileFinishedImporting("modules/rtc/DaveKeyHolderRoster.tsx");
class DaveKeyHolderRoster {
  constructor() {
    merged = Object.assign({ lastSeq: 0, groups: null, pendingExecutes: null, installedSeq: 0, keyHolders: null });
    obj = { seq: 0, members: closure_0, hasGroup: false };
    items = [];
    items[0] = obj;
    merged[1] = items;
    set = new Set();
    merged[2] = set;
    merged[4] = closure_0;
    return merged;
  }
}
const prototype = DaveKeyHolderRoster.prototype;
prototype["mlsReset"] = function mlsReset() {
  const sum = this.lastSeq + 1;
  this.lastSeq = sum;
  this.addGroup(sum, set, false);
  return this.recomputeKeyHolders();
};
prototype["mlsMessageSubmitted"] = function mlsMessageSubmitted() {
  const obj = { seq: null };
  const sum = this.lastSeq + 1;
  this.lastSeq = sum;
  obj.seq = sum;
  return obj;
};
prototype["mlsMessageProcessed"] = function mlsMessageProcessed(arg0, items, seq) {
  const self = this;
  this.addGroup(seq.seq, new Set(items));
  if (0 === arg0) {
    self.install(seq.seq);
  }
  return self.recomputeKeyHolders();
};
prototype["executeSubmitted"] = function executeSubmitted() {
  const obj = { seq: null };
  const sum = this.lastSeq + 1;
  this.lastSeq = sum;
  obj.seq = sum;
  const pendingExecutes = this.pendingExecutes;
  pendingExecutes.add(obj);
  return obj;
};
prototype["executeAnswered"] = function executeAnswered(
  _secureFramesLastExecutedTransitionId,
  ignored,
  executeSubmittedResult,
) {
  const self = this;
  const pendingExecutes = this.pendingExecutes;
  let recomputeKeyHoldersResult = pendingExecutes.delete(executeSubmittedResult);
  if (recomputeKeyHoldersResult) {
    let tmp3 = 0 !== _secureFramesLastExecutedTransitionId;
    if (tmp3) {
      tmp3 = "ignored" !== ignored;
    }
    if (tmp3) {
      self.install(executeSubmittedResult.seq);
    }
    recomputeKeyHoldersResult = self.recomputeKeyHolders();
  }
  return recomputeKeyHoldersResult;
};
prototype["transitionPrepareSubmitted"] = function transitionPrepareSubmitted() {
  const obj = { seq: null };
  const sum = this.lastSeq + 1;
  this.lastSeq = sum;
  obj.seq = sum;
  return obj;
};
prototype["transitionPrepared"] = function transitionPrepared(arg0, seq) {
  let recomputeKeyHoldersResult = 0 === arg0;
  if (recomputeKeyHoldersResult) {
    const self = this;
    this.install(seq.seq);
    recomputeKeyHoldersResult = this.recomputeKeyHolders();
  }
  return recomputeKeyHoldersResult;
};
prototype["reset"] = function reset() {
  const sum = this.lastSeq + 1;
  this.lastSeq = sum;
  this.addGroup(sum, set, false);
  this.install(this.lastSeq);
  const pendingExecutes = this.pendingExecutes;
  pendingExecutes.clear();
  return this.recomputeKeyHolders();
};
prototype["getPendingExecuteUsers"] = function getPendingExecuteUsers() {
  const self = this;
  set = new Set();
  const item = this.upcomingExecutes().forEach((seq) => self.keyAt(seq.seq).forEach((item) => set.add(item)));
  return set;
};
prototype["hasNewestGroup"] = function hasNewestGroup() {
  return this.groups[this.groups.length - 1].hasGroup;
};
prototype["getNewestGroupUsers"] = function getNewestGroupUsers() {
  return this.keyAt(this.lastSeq);
};
prototype["getInstalledUsers"] = function getInstalledUsers() {
  return this.keyAt(this.installedSeq);
};
prototype["getKeyHolders"] = function getKeyHolders() {
  return this.keyHolders;
};
prototype["addGroup"] = function addGroup(sum, set, arg2) {
  closure_0 = sum;
  let flag = arg2;
  if (arg2 === undefined) {
    flag = true;
  }
  const self = this;
  if (sum >= this.groups[0].seq) {
    const groups = self.groups;
    const findIndexResult = groups.findIndex((seq) => seq.seq >= closure_0);
    if (-1 === findIndexResult) {
      const groups1 = self.groups;
      const obj2 = { seq: sum, members: set, hasGroup: flag };
      groups1.push(obj2);
    } else {
      const groups2 = self.groups;
      let num = 0;
      if (self.groups[findIndexResult].seq === sum) {
        num = 1;
      }
      const obj = { seq: sum, members: set, hasGroup: flag };
      groups2.splice(findIndexResult, num, obj);
    }
  }
};
prototype["install"] = function install(arg0) {
  this.installedSeq = Math.max(this.installedSeq, arg0);
  this.prune();
};
prototype["keyAt"] = function keyAt(lastSeq) {
  closure_0 = lastSeq;
  const groups = this.groups;
  const findLastResult = groups.findLast((seq) => seq.seq <= closure_0);
  let members;
  if (findLastResult != null) {
    members = findLastResult.members;
  }
  if (members == null) {
    members = set;
  }
  return members;
};
prototype["upcomingExecutes"] = function upcomingExecutes() {
  const self = this;
  items = [...this.pendingExecutes];
  return items.filter((seq) => seq.seq > self.installedSeq);
};
prototype["prune"] = function prune() {
  const self = this;
  items = [this.installedSeq];
  HermesBuiltin.arraySpread(
    this.upcomingExecutes().map((seq) => seq.seq),
    1,
  );
  closure_0 = Math.min.apply(items);
  const groups = this.groups;
  const findLastResult = groups.findLast((seq) => seq.seq <= closure_0);
  let num;
  if (findLastResult != null) {
    num = findLastResult.seq;
  }
  if (num == null) {
    num = 0;
  }
  const groups1 = self.groups;
  self.groups = groups1.filter((seq) => seq.seq >= num);
};
prototype["recomputeKeyHolders"] = function recomputeKeyHolders() {
  const self = this;
  set = new Set(this.getInstalledUsers());
  let tmp2 = set;
  for (const item10015 of upcomingExecutesResult) {
    let keyAtResult = self.keyAt(item10015.seq);
    let item = keyAtResult.forEach((item) => set.add(item));
    continue;
  }
  const upcomingExecutesResult = this.upcomingExecutes();
  const item1 = self.keyAt(self.lastSeq).forEach((item) => set.add(item));
  const keyHolders = self.keyHolders;
  let flag = tmp2.size !== keyHolders.size;
  if (!flag) {
    items = [];
    HermesBuiltin.arraySpread(tmp2, 0);
    flag = !items.every((item) => keyHolders.has(item));
  }
  if (flag) {
    if (0 === tmp2.size) {
      tmp2 = set;
    }
    self.keyHolders = tmp2;
    flag = true;
  }
  return flag;
};

export default DaveKeyHolderRoster;
