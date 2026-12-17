// discord_app/modules/experiments/apex/LibdiscoreLaunchLatchBackend.tsx
import logger_Logger from "../../../../discord_common/js/packages/logger/Logger.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const logger = new logger_Logger.Logger("LibdiscoreLaunchLatchBackend");
const result = size.fileFinishedImporting("modules/experiments/apex/LibdiscoreLaunchLatchBackend.tsx");
class LibdiscoreLaunchLatchBackend {
  constructor(arg0) {
    merged = Object.assign({ failedOperations: null });
    set = new Set();
    merged[0] = set;
    merged.binding = global;
    return merged;
  }
}
const prototype = LibdiscoreLaunchLatchBackend.prototype;
Object.defineProperty(prototype, "hasLoadFailure", {
  get: function hasLoadFailure() {
    const failedOperations = this.failedOperations;
    let hasItem = failedOperations.has("load");
    if (!hasItem) {
      const failedOperations2 = this.failedOperations;
      hasItem = failedOperations2.has("loadPending");
    }
    return hasItem;
  },
  set: undefined,
});
prototype["command"] = function command(id, arg1) {
  let obj = arg1;
  if (arg1 === undefined) {
    obj = {};
  }
  try {
    const _JSON = JSON;
    const binding = tmp3.binding;
    const _JSON2 = JSON;
    const obj2 = { op: id };
    const merged = Object.assign(obj);
    return JSON.parse(binding.command(JSON.stringify(obj2)));
  } catch (tmp8) {
    const failedOperations = tmp.failedOperations;
    if (!failedOperations.has(tmp2)) {
      const failedOperations2 = tmp.failedOperations;
      failedOperations2.add(tmp2);
      const _HermesInternal = HermesInternal;
      logger.error("Unable to " + tmp2 + " libdiscore launch latch", tmp8);
    }
  }
};
prototype["load"] = function load() {
  return this.command("load");
};
prototype["loadPending"] = function loadPending() {
  return this.command("loadPending");
};
prototype["save"] = function save(record) {
  this.command("save", { record });
};
prototype["recordReceipt"] = function recordReceipt(receipt) {
  this.command("recordReceipt", { receipt });
};
prototype["drainReceipts"] = function drainReceipts(kind) {
  let commandResult = this.command("drainReceipts", { kind });
  if (commandResult == null) {
    commandResult = [];
  }
  return commandResult;
};
prototype["read"] = function read(kind, unitId, name, applied, location) {
  return this.command("read", { kind, unitId, name, applied, location });
};

export { LibdiscoreLaunchLatchBackend };
