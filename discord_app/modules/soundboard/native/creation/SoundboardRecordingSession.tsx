// discord_app/modules/soundboard/native/creation/SoundboardRecordingSession.tsx
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";

let closure_1 = fn(12968).VOICE_RECORDING_MIN_DURATION_MILLIS;
const size = fn(2);
const result = size.fileFinishedImporting("modules/soundboard/native/creation/SoundboardRecordingSession.tsx");
class SoundboardRecordingSession {
  constructor(arg0, arg1) {
    obj = Object.create(new.target.prototype);
    closure_0 = obj;
    obj.status = "idle";
    obj.takeId = 0;
    obj.isWanted = false;
    obj.hasQueuedStart = false;
    obj.isInDeleteZone = false;
    obj.engineState = "off";
    obj.startTime = 0;
    obj.samples = [];
    obj.pendingPeak = 0;
    obj.interval = null;
    closure_0 = obj;
    obj.start = closure_0(async () => {
      if (c0 === 2) {
        c0 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          c0 = 2;
          if (0 === num3) {
            num3 = 1;
            if (arg0 === 1) {
              c0 = 3;
              throw value;
            } else if (arg0 === 2) {
              c0 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              let tmp5 = "idle" !== obj.status;
              if (tmp5) {
                tmp5 = "starting" !== obj5.status;
              }
              if (!tmp5) {
                obj5.isWanted = true;
                obj5.isInDeleteZone = false;
                if ("starting" !== obj5.status) {
                  if ("off" !== obj5.engineState) {
                    obj5.hasQueuedStart = true;
                  }
                }
                c0 = num3;
                const obj4 = { value: obj5.beginTake(), done: false };
                return obj4;
              }
            }
          } else {
            num3 = 1;
            if (arg0 === 1) {
              c0 = 3;
              throw value;
            } else if (arg0 === 2) {
              c0 = 3;
              obj = { value, done: true };
              return obj;
            }
          }
          c0 = 3;
        } catch (tmp7) {
          c0 = tmp;
          throw tmp7;
        }
      }
    });
    obj.release = function release() {
      if (obj.isWanted) {
        obj.isWanted = false;
        if ("recording" === obj.status) {
          if (obj.isInDeleteZone) {
            obj.cancel();
          } else {
            obj.finish();
          }
        }
      }
    };
    obj.handleLevel = function handleLevel(arg0) {
      if ("recording" === obj.status) {
        const _Math = Math;
        obj.pendingPeak = Math.max(obj.pendingPeak, arg0);
      }
    };
    obj.handleTick = function handleTick() {
      if ("recording" === obj.status) {
        const _performance = performance;
        const diff = performance.now() - obj.startTime;
        if (diff >= 15000) {
          if (obj.isInDeleteZone) {
            obj.cancel();
          } else {
            const listener2 = obj.listener;
            items = [];
            HermesBuiltin.arraySpread(obj.samples, 0);
            listener2.onProgress(items, 15000);
            obj.finish();
          }
        } else {
          const samples = obj.samples;
          const items1 = [obj.pendingPeak, obj.samples.length];
          samples.push(items1);
          obj.pendingPeak = 0;
          const listener = obj.listener;
          const items2 = [];
          HermesBuiltin.arraySpread(obj.samples, 0);
          listener.onProgress(items2, diff);
        }
      }
    };
    obj.engine = global;
    obj.listener = fn;
    return obj;
  }
}
const prototype = SoundboardRecordingSession.prototype;
prototype["beginTake"] = function beginTake() {
  const self = this;
  return (async () => {
    closure_1 = tmp3;
    closure_0 = tmp69;
    const sum = self.takeId + 1;
    self.takeId = sum;
    closure_128_1 = sum;
    self.setStatus("starting");
    const engine2 = self.engine;
    await engine2.requestPermission();
    if (closure_128_1 === closure_129_0.takeId) {
      closure_129_0.setStatus("idle");
      const listener3 = closure_129_0.listener;
      listener3.onStartFailed();
    }
    await "IconComponent";
    if (2 === tmp7) {
      if (arg0 === 1) {
        c4 = 3;
        throw value;
      } else if (arg0 === 2) {
        c2 = 0;
        c4 = 3;
        return { value, done: true };
      } else {
        closure_128_0 = value;
        c2 = 0;
        if (closure_128_1 === closure_129_0.takeId) {
          const isWanted = closure_129_0.isWanted;
          if (closure_128_0) {
            if (isWanted) {
              closure_129_0.samples = [];
              closure_129_0.pendingPeak = 0;
              closure_129_0.engineState = "starting";
              c2 = 2;
              const engine = closure_129_0.engine;
              c3 = 4;
              c4 = 1;
              return { value: engine.start(closure_129_0.handleLevel), done: false };
            }
          }
          closure_129_0.setStatus("idle");
        }
        c4 = 3;
      }
    } else if (3 === tmp7) {
      c2 = 0;
      closure_129_0.engineState = "off";
      closure_129_0.startQueuedTake();
      if (closure_128_1 !== closure_129_0.takeId) {
        c4 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      } else {
        closure_129_0.setStatus("idle");
        const listener2 = closure_129_0.listener;
        listener2.onStartFailed();
        c4 = 3;
        return { value: undefined, done: true };
      }
    } else if (arg0 === 1) {
      c4 = 3;
      throw value;
    } else if (arg0 === 2) {
      c2 = 0;
      c4 = 3;
      return { value, done: true };
    } else {
      c2 = 0;
      closure_129_0.engineState = "on";
      if (closure_128_1 === closure_129_0.takeId) {
        if (closure_129_0.isWanted) {
          const _performance = performance;
          closure_129_0.startTime = performance.now();
          const _setInterval = setInterval;
          closure_129_0.interval = setInterval(closure_129_0.handleTick, 100);
          closure_129_0.setStatus("recording");
          const listener = closure_129_0.listener;
          listener.onRecordingStarted();
        }
      }
    }
    if (closure_128_1 === closure_129_0.takeId) {
      closure_129_0.setStatus("idle");
    }
    closure_129_0.stopEngine();
  })();
};
prototype["finish"] = function finish() {
  const self = this;
  return self(function* () {
    if (c3 === 2) {
      c3 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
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
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_1 = tmp5;
            closure_0 = tmp2;
            let takeId;
            closure_128_1 = undefined;
            self.isWanted = false;
            if ("recording" === self.status) {
              takeId = self.takeId;
              self.setStatus("stopping");
              c2 = 1;
              c3 = 1;
              const obj4 = { value: self.stopEngine(), done: false };
              return obj4;
            } else {
              c3 = 3;
            }
          }
        } else if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 !== 2) {
          closure_128_1 = value;
          if (takeId === closure_129_0.takeId) {
            closure_129_0.setStatus("idle");
            let tmp10 = null == closure_128_1;
            if (!tmp10) {
              tmp10 = 1000 * closure_128_1.durationSecs < closure_1;
            }
            if (!tmp10) {
              const listener = closure_129_0.listener;
              listener.onFinished(closure_128_1);
            }
          }
        }
        c3 = 3;
        const obj = { value, done: true };
        return obj;
      } catch (tmp20) {
        c3 = tmp;
        throw tmp20;
      }
    }
  })();
};
prototype["cancel"] = function cancel() {
  const self = this;
  this.isWanted = false;
  this.hasQueuedStart = false;
  if ("idle" !== this.status) {
    self.takeId = self.takeId + 1;
    self.setStatus("idle");
    if ("on" === self.engineState) {
      self.stopEngine();
    }
  }
};
prototype["setStatus"] = function setStatus(status) {
  const self = this;
  if ("recording" !== status) {
    self.clearInterval();
  }
  if (self.status !== status) {
    self.status = status;
    if ("idle" === status) {
      self.isInDeleteZone = false;
    }
    const listener = self.listener;
    listener.onStatusChange(status);
  }
};
prototype["clearInterval"] = function clearInterval() {
  const self = this;
  if (null != this.interval) {
    const _clearInterval = clearInterval;
    clearInterval(self.interval);
    self.interval = null;
  }
};
prototype["stopEngine"] = function stopEngine() {
  const self = this;
  return (async () => {
    closure_1 = tmp3;
    if ("on" !== self.engineState) {
      return null;
    }
    self.engineState = "stopping";
    self.clearInterval();
    const samples = self.samples;
    closure_128_0 = null;
    const engine = self.engine;
    await engine.stop(
      samples.map((item) => {
        [tmp] = item;
        return tmp;
      }),
    );
    if (1 === tmp7) {
      c2 = 0;
      closure_129_0.engineState = "off";
      closure_129_0.startQueuedTake();
      c4 = 3;
    } else if (arg0 === 1) {
      c4 = 3;
      throw value;
    } else if (arg0 !== 2) {
      closure_128_0 = value;
      c2 = 0;
    }
    return value;
  })();
};
prototype["startQueuedTake"] = function startQueuedTake() {
  const self = this;
  if (this.hasQueuedStart) {
    self.hasQueuedStart = false;
    let isWanted = self.isWanted;
    if (isWanted) {
      isWanted = "idle" === self.status;
    }
    if (isWanted) {
      self.beginTake();
    }
  }
};

export default SoundboardRecordingSession;
export const MAX_RECORDING_SECONDS = 15;
