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
    merged = Object.assign({
      keyHolders: null,
      voiceStateUsers: null,
      everInCall: null,
      open: null,
      gateway: null,
      installed: null,
      newest: null,
      hasNewestGroup: true,
      pending: null,
      gatewayLost: null,
      voiceLost: null,
      longestDuration: 0,
      endedByWsDrop: false,
      removals: null,
      summary: null,
    });
    merged[0] = closure_2;
    merged[1] = closure_2;
    set = new Set();
    merged[2] = set;
    map = new Map();
    merged[3] = map;
    merged[4] = closure_2;
    merged[5] = closure_2;
    merged[6] = closure_2;
    merged[8] = closure_2;
    map1 = new Map();
    merged[9] = map1;
    map2 = new Map();
    merged[10] = map2;
    map3 = new Map();
    merged[13] = map3;
    obj = {
      beforeJoin: { count: 0, totalDuration: 0, maxDuration: 0 },
      afterLeave: { count: 0, totalDuration: 0, maxDuration: 0 },
      classes: {
        group_stall: { count: 0, totalDuration: 0, maxDuration: 0 },
        client_execute: { count: 0, totalDuration: 0, maxDuration: 0 },
        presence: { count: 0, totalDuration: 0, maxDuration: 0 },
        unknown: { count: 0, totalDuration: 0, maxDuration: 0 },
      },
    };
    merged[14] = obj;
    merged.timestampProducer = TimeStampProducer;
    return merged;
  }
}
const prototype = DaveKeyHolderLingerTracker.prototype;
prototype["rosterChanged"] = function rosterChanged(keyHolders, installedUsers, newestGroupUsers) {
  const self = this;
  let tmp = pendingExecuteUsers;
  if (pendingExecuteUsers === undefined) {
    tmp = set;
  }
  let obj = arg4;
  if (arg4 === undefined) {
    obj = {};
  }
  let flag = obj.hasNewestGroup;
  if (flag == null) {
    flag = true;
  }
  self.hasNewestGroup = flag;
  self.pending = tmp;
  self.newest = newestGroupUsers;
  const open = self.open;
  const item = open.forEach((detail, index) => {
    const installed = self.installed;
    detail.installed = installed.has(index);
    detail.detail.in_newest_group_at_end = newestGroupUsers.has(index);
    let hasItem = newestGroupUsers.has(index);
    if (hasItem) {
      hasItem = null != detail.removalTransition;
    }
    if (hasItem) {
      detail.removalTransition = undefined;
      detail.readdedAfterRemoval = true;
      const _Object = Object;
      const merged = Object.assign(detail.detail, {
        commit_ms: "constructor",
        commit_callback_ms: "Error",
        ready_ms: "AnalyticEvents",
        execute_received_ms: "httpServerLocation",
        execute_answered_ms: "borderRadius",
      });
    }
  });
  self.installed = installedUsers;
  let str = obj.keyLossReason;
  if (str == null) {
    str = "reset";
  }
  self.keyHoldersChanged(keyHolders, str);
  const open1 = self.open;
  const item1 = open1.forEach((item, index) => {
    item.installed = installedUsers.has(index);
  });
  let removals = self.removals;
  const item2 = removals.forEach((item, index) => {
    let hasItem = keyHolders.has(index);
    if (hasItem) {
      hasItem = !newestGroupUsers.has(index);
    }
    if (!hasItem) {
      const removals = self.removals;
      removals.delete(index);
    }
  });
};
prototype["proposalsReceived"] = function proposalsReceived() {
  timestampProducer = this.timestampProducer;
  closure_0 = timestampProducer.now();
  const open = this.open;
  const item = open.forEach((detail) => {
    detail = detail.detail;
    if (detail.proposal_ms == null) {
      detail.proposal_ms = closure_0 - detail.start;
    }
    const detail2 = detail.detail;
    detail2.proposal_batches = detail2.proposal_batches + 1;
  });
};
prototype["removalObserved"] = function removalObserved(arg0, transitionId, steps) {
  const self = this;
  const removals = this.removals;
  const obj = { transitionId, steps: null };
  const merged = Object.assign(steps);
  obj.steps = {};
  const result = removals.set(arg0, obj);
  const open = this.open;
  value = open.get(arg0);
  if (tmp4) {
    value.removalTransition = transitionId;
    self.setSteps(value, steps);
  }
};
prototype["transitionStep"] = function transitionStep(arg0, arg1) {
  const self = this;
  closure_1 = arg0;
  closure_0 = arg1;
  const removals = this.removals;
  const item = removals.forEach((transitionId) => {
    if (transitionId.transitionId === closure_1) {
      const _Object = Object;
      const merged = Object.assign(transitionId.steps, closure_0);
    }
  });
  const open = this.open;
  const item1 = open.forEach((removalTransition) => {
    if (removalTransition.removalTransition === closure_1) {
      self.setSteps(removalTransition, closure_0);
    }
  });
};
prototype["setSteps"] = function setSteps(value, steps) {
  const keys = Object.keys(steps);
  const iter = keys[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp4 = steps[nextResult];
    if (null != tmp4) {
      value.detail[tmp3] = tmp5 - value.start;
    }
    continue;
  }
};
prototype["transitionApplied"] = function transitionApplied() {
  const open = this.open;
  const item = open.forEach((detail) => {
    detail = detail.detail;
    detail.transitions_applied = +detail.transitions_applied + 1;
    return +detail.transitions_applied;
  });
};
prototype["heartbeat"] = function heartbeat(value) {
  closure_0 = value;
  const open = this.open;
  const item = open.forEach((detail) => {
    detail.detail.max_heartbeat_rtt_ms = Math.max(detail.detail.max_heartbeat_rtt_ms, closure_0);
  });
};
prototype["socketDisconnected"] = function socketDisconnected() {
  this.endedByWsDrop = true;
};
prototype["reset"] = function reset() {
  const self = this;
  timestampProducer = this.timestampProducer;
  closure_0 = timestampProducer.now();
  const open = this.open;
  const item = open.forEach((item, index) => self.close(index, item, closure_0, "reset"));
};
prototype["gatewayUsersChanged"] = function gatewayUsersChanged(_userIds) {
  const self = this;
  set = new Set(_userIds);
  timestampProducer = this.timestampProducer;
  closure_0 = timestampProducer.now();
  let gateway = this.gateway;
  const item = gateway.forEach((item) => {
    if (!set.has(item)) {
      const gatewayLost = self.gatewayLost;
      const result = gatewayLost.set(item, closure_0);
    }
  });
  const open = this.open;
  const item1 = open.forEach((detail, index) => {
    let hasItem = set.has(index);
    if (hasItem) {
      const gateway = self.gateway;
      hasItem = !gateway.has(index);
    }
    if (hasItem) {
      detail.detail.presence_returned = true;
    }
  });
  const item2 = set.forEach((item) => {
    const gatewayLost = self.gatewayLost;
    gatewayLost.delete(item);
    const everInCall = self.everInCall;
    everInCall.add(item);
  });
  this.gateway = set;
  this.update();
};
prototype["keyHoldersChanged"] = function keyHoldersChanged(keyHolders) {
  let str = reset;
  if (reset === undefined) {
    str = "reset";
  }
  this.keyHolders = keyHolders;
  this.update(str);
};
prototype["voiceStateUsersChanged"] = function voiceStateUsersChanged(items) {
  const self = this;
  set = new Set(items);
  timestampProducer = this.timestampProducer;
  closure_0 = timestampProducer.now();
  const voiceStateUsers = this.voiceStateUsers;
  const item = voiceStateUsers.forEach((item) => {
    if (!set.has(item)) {
      const voiceLost = self.voiceLost;
      const result = voiceLost.set(item, closure_0);
    }
  });
  const item1 = set.forEach((item) => {
    const voiceLost = self.voiceLost;
    return voiceLost.delete(item);
  });
  this.voiceStateUsers = set;
  const voiceStateUsers1 = this.voiceStateUsers;
  const item2 = voiceStateUsers1.forEach((item) => {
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
  const item = open.forEach((item, index) => self.close(index, item, closure_0, "session_end"));
  return this.summary;
};
prototype["isPresent"] = function isPresent(arg0) {
  const voiceStateUsers = this.voiceStateUsers;
  let hasItem = voiceStateUsers.has(arg0);
  if (!hasItem) {
    const gateway = this.gateway;
    hasItem = gateway.has(arg0);
  }
  return hasItem;
};
prototype["update"] = function update() {
  const self = this;
  if (arg0 === undefined) {
    let str = "reset";
  }
  closure_0 = undefined;
  timestampProducer = self.timestampProducer;
  let nowResult = timestampProducer.now();
  c2 = nowResult;
  let open = self.open;
  let item = open.forEach((item, index) => {
    const keyHolders = self.keyHolders;
    if (!tmp) {
      self.close(index, item, c2, "presence_returned");
    }
    tmp = keyHolders.has(index) && !self.isPresent(index);
  });
  let keyHolders = self.keyHolders;
  const item1 = keyHolders.forEach((item) => {
    if (!self.isPresent(item)) {
      const open = self.open;
      if (!open.has(item)) {
        const everInCall = self.everInCall;
        const hasItem = everInCall.has(item);
        const gatewayLost = self.gatewayLost;
        value = gatewayLost.get(item);
        const voiceLost = self.voiceLost;
        const value4 = voiceLost.get(item);
        const open2 = self.open;
        const obj2 = { start, afterLeave: hasItem, installed: null, detail: null };
        const installed = self.installed;
        obj2.installed = installed.has(item);
        str = "before_join";
        if (hasItem) {
          str = "after_leave";
        }
        const obj3 = {
          class: "unknown",
          direction: str,
          proposal_batches: 0,
          key_source: null,
          presence_first_lost: null,
          presence_lost_gap_ms: null,
          presence_returned: false,
          in_newest_group_at_end: null,
          transitions_applied: 0,
          ended_by_ws_drop: false,
          max_heartbeat_rtt_ms: 0,
          max_event_loop_lag_ms: 0,
          end_reason: "session_end",
        };
        const installed2 = self.installed;
        let str2 = "installed";
        if (!installed2.has(item)) {
          const pending = self.pending;
          let str3 = "newest_group";
          if (pending.has(item)) {
            str3 = "pending_execute";
          }
          str2 = str3;
        }
        obj3.key_source = str2;
        let tmp6;
        if (null != value4) {
          if (null != value) {
            let str4 = "both";
            if (value4 !== value) {
              let str5 = "gateway";
              if (value4 < value) {
                str5 = "voice_state";
              }
              str4 = str5;
            }
            tmp6 = str4;
          }
        }
        obj3.presence_first_lost = tmp6;
        let absolute;
        if (null != value4) {
          if (null != value) {
            const _Math = Math;
            absolute = Math.abs(value4 - value);
          }
        }
        obj3.presence_lost_gap_ms = absolute;
        const newest = self.newest;
        obj3.in_newest_group_at_end = newest.has(item);
        obj2.detail = obj3;
        const result = open2.set(item, obj2);
        const removals = self.removals;
        const value5 = removals.get(item);
        const open3 = self.open;
        const value6 = open3.get(item);
        if (null != value5) {
          value6.removalTransition = value5.transitionId;
          self.setSteps(value6, value5.steps);
        }
      }
    }
  });
  if (self.open.size > 0) {
    if (null == self.timer) {
      closure_0 = nowResult + 1000;
      const _setInterval = setInterval;
      self.timer = setInterval(() => {
        timestampProducer = self.timestampProducer;
        const nowResult = timestampProducer.now();
        const open = self.open;
        const item = open.forEach((detail) => {
          detail.detail.max_event_loop_lag_ms = Math.max(detail.detail.max_event_loop_lag_ms, closure_0 - closure_0);
        });
        closure_0 = nowResult + 1000;
      }, 1000);
    }
  }
};
prototype["close"] = function close(arg0, detail, arg2, end_reason) {
  const self = this;
  let str = "unknown";
  if (!this.hasNewestGroup) {
    detail.detail.class = str;
    const open = self.open;
    open.delete(arg0);
    const summary = self.summary;
    const tmp11 = detail.afterLeave ? summary.afterLeave : summary.beforeJoin;
    const diff = arg2 - detail.start;
    tmp11.count = tmp11.count + 1;
    tmp11.totalDuration = tmp11.totalDuration + diff;
    const _Math2 = Math;
    tmp11.maxDuration = Math.max(tmp11.maxDuration, diff);
    detail.detail.end_reason = end_reason;
    let endedByWsDrop = "session_end" === end_reason;
    if (endedByWsDrop) {
      endedByWsDrop = self.endedByWsDrop;
    }
    detail.detail.ended_by_ws_drop = endedByWsDrop;
    detail = detail.detail;
    if (!detail.presence_returned) {
      detail.presence_returned = "presence_returned" === end_reason;
    }
    if (diff > 5000) {
      self.summary.classes[detail.detail.class].count = self.summary.classes[detail.detail.class].count + 1;
      self.summary.classes[detail.detail.class].totalDuration =
        self.summary.classes[detail.detail.class].totalDuration + diff;
      const _Math3 = Math;
      self.summary.classes[detail.detail.class].maxDuration = Math.max(
        self.summary.classes[detail.detail.class].maxDuration,
        diff,
      );
      if (diff > self.longestDuration) {
        self.longestDuration = diff;
        const obj = {};
        const merged = Object.assign(detail.detail);
        self.summary.longest = obj;
      }
    }
    let tmp17 = 0 === self.open.size;
    if (tmp17) {
      tmp17 = null != self.timer;
    }
    if (tmp17) {
      const _clearInterval = clearInterval;
      clearInterval(self.timer);
      self.timer = undefined;
    }
  } else {
    const newest = self.newest;
    const hasItem = newest.has(arg0);
    let tmp3 = null != detail.removalTransition;
    if (!tmp3) {
      tmp3 = true === detail.readdedAfterRemoval;
    }
    let str2 = detail.detail.proposal_batches;
    const commit_ms = detail.detail.commit_ms;
    let execute_answered_ms = detail.detail.execute_answered_ms;
    const diff1 = arg2 - detail.start;
    if (str2 === undefined) {
      str2 = 0;
    }
    if (!hasItem) {
      if (!hasItem) {
        if (tmp3) {
          if (null != commit_ms) {
            if (commit_ms >= 0) {
              const _Math = Math;
              const bound = Math.max(0, commit_ms);
              if (execute_answered_ms == null) {
                execute_answered_ms = diff1;
              }
              const str3 = "client_execute";
              if (bound > Math.max(0, execute_answered_ms - bound)) {
                let str4 = "presence";
                if (str2 > 0) {
                  str4 = "group_stall";
                }
              }
            }
          }
        }
      }
      if (!hasItem) {
        if (hasItem) {
          str = "presence";
        }
        str2 = str;
      } else {
        str2 = "group_stall";
        const tmp8 = str2 > 0;
      }
    }
  }
};

export default DaveKeyHolderLingerTracker;
export const DAVE_LONG_LINGER_THRESHOLD_MS = 5000;
export function classifyDaveLinger(arg0, arg1, arg2, arg3) {
  let num = arg3;
  if (arg3 === undefined) {
    num = 0;
  }
  if (arg0) {
    if (arg2) {
      return "unknown";
    }
  }
  if (!arg0) {
    if (arg2) {
      let commitMs;
      if (commitMs != null) {
        commitMs = commitMs.commitMs;
      }
      if (null != commitMs) {
        const _Math = Math;
        const bound = Math.max(0, commitMs.commitMs);
        let endMs = commitMs.executeAnsweredMs;
        if (endMs == null) {
          endMs = commitMs.endMs;
        }
        let str = "client_execute";
        if (bound > Math.max(0, endMs - bound)) {
          let str2 = "presence";
          if (num > 0) {
            str2 = "group_stall";
          }
          str = str2;
        }
        return str;
      }
    }
  }
  if (!arg0) {
    let str4 = "unknown";
    if (arg0) {
      str4 = "presence";
    }
    let str3 = str4;
  } else {
    str3 = "group_stall";
  }
  return str3;
}
