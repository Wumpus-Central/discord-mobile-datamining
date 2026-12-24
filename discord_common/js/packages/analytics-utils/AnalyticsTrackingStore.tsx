// discord_common/js/packages/analytics-utils/AnalyticsTrackingStore.tsx
import FingerprintUtils from "../fingerprint-utils/FingerprintUtils.tsx";
import scienceBatches from "scienceBatches.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";

const require = globalThis.__r;

require = fn;
function defaultGetSessionId() {
  return Promise.resolve({ sessionId: "useEffect" });
}
const Constants = fn(1082);
({ TelemetryEndpoints: closure_4, TelemetryEvents: hasOwnProperty } = Constants);
let c6 = "x-science-test";
let logger = new fn(4).Logger("AnalyticsTrackingStore");
let closure_8 = [0, 100, 1000];
let c9 = 3600000;
let c10 = 60000;
let c11 = 3600000;
let c12 = 1500;
let c13 = 0;
let closure_14 = 0;
let c15 = 0;
let c16 = 0;
let closure_17 = 0;
let closure_18 = null;
let c19 = 0;
let c21 = 0;
let c22 = 0;
let obj = null;
let c24 = false;
let c25 = null;
let c26 = null;
fn = window.requestIdleCallback;
if (fn == null) {
  fn = (arg0) => {
    closure_0 = arg0;
    return setImmediate(() => closure_0());
  };
}
const idGenerator = new fn(1269).IdGenerator();
obj = {
  handleConnectionOpen() {

  },
  handleConnectionClosed() {

  },
  handleFingerprint() {

  },
  handleTrack() {

  },
  handleSetAnalyticsToken() {

  }
};
let closure_32 = [];
let c33 = null;
let c34 = false;
const size = fn(2);
let result = size.fileFinishedImporting("../discord_common/js/packages/analytics-utils/AnalyticsTrackingStore.tsx");

export const AnalyticsActionHandlers = obj;
export (getLaunchSignature) => {
  ({ dispatcher, actionHandler, getFingerprint: require, getSessionId } = getLaunchSignature);
  if (getSessionId === undefined) {
    getSessionId = defaultGetSessionId;
  }
  ({ TRACKING_URL: dependencyMap, drainTimeoutOverride, waitFor: asyncGeneratorStep, scheduleWhenIdle } = getLaunchSignature);
  if (scheduleWhenIdle === undefined) {
    scheduleWhenIdle = fn;
  }
  const B = getLaunchSignature.getLaunchSignature;
  if (B === undefined) {
    class B {
      constructor() {
        return null;
      }
    }
  }
  getLaunchSignature = B;
  ({ submitEvents: c6, sendUnloadRequest: logger } = getLaunchSignature);
  function canDrain() {
    if (0 === closure_32.length) {
      return tmp;
    } else if (null != userId) {
      let tmp5 = null != analyticsToken;
    } else {
      tmp5 = null != require();
    }
  }
  function scheduleDrain(shouldFlushOnNextTick) {
    let flag = shouldFlushOnNextTick.shouldFlushOnNextTick;
    if (flag === undefined) {
      flag = false;
    }
    let tmp = null == c33;
    if (tmp) {
      if (0 === closure_32.length) {
        tmp = tmp3;
      } else if (null != userId) {
        let tmp6 = null != analyticsToken;
      } else {
        tmp6 = null != require();
      }
    }
    if (tmp) {
      if (flag) {
        const _setTimeout = setTimeout;
        let timerId = setTimeout(drainEventsQueue, 0);
      } else {
        obj = { timeout };
        timerId = scheduleWhenIdle(drainEventsQueue, obj);
      }
      c33 = timerId;
    }
  }
  function drainEventsQueue() {
    c33 = null;
    if (0 === closure_32.length) {
      if (tmp) {
        const substr = closure_32.slice();
        closure_32 = [];
        c19 = c19 + 1;
        let num2 = substr.length;
        const _Math = Math;
        MAX_SAFE_INTEGER = Math.min(MAX_SAFE_INTEGER, num2);
        const _Math2 = Math;
        c21 = Math.max(c21, num2);
        if (num2 === undefined) {
          num2 = 1;
        }
        c22 = c22 + num2;
        const promise = submitEventsImmediately(substr);
        promise.then(() => {
          closure_15 = closure_15 + 1;
        }, (retryEvents) => {
          retryEvents = retryEvents.retryEvents;
          if (retryEvents == null) {
            retryEvents = substr;
          }
          items = [...retryEvents];
          closure_2_32.unshift.apply(items);
          closure_16 = closure_16 + 1;
        });
        return promise;
      } else {
        return Promise.resolve();
      }
    } else if (null != userId) {
      let tmp4 = null != analyticsToken;
    } else {
      tmp4 = null != require();
    }
  }
  function submitEventsImmediately(items, CLIENT_TELEMETRY) {
    const self = this;
    const apply = closure_12.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  }
  let timeout = async function _submitEventsImmediately(arg0) {
    if (c8 === 2) {
      c8 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp7 === 3) {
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
        c8 = 2;
        if (0 === logger) {
          if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c8 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            const client_send_timestamp = tmp3;
            closure_3 = tmp5;
            closure_131_2 = undefined;
            closure_131_0 = closure_0;
            closure_131_1 = closure_1;
            let obj4 = dependencyMap;
            if (dependencyMap === undefined) {
              obj4 = {};
            }
            let flag = obj4.requireSingleRequest;
            if (flag === undefined) {
              flag = false;
            }
            closure_131_2 = flag;
            closure_131_3 = undefined;
            closure_131_4 = undefined;
            closure_131_5 = undefined;
            closure_131_6 = undefined;
            closure_131_7 = undefined;
            closure_131_8 = undefined;
            closure_131_9 = function sendBatch(body) {
              body = body.body;
              let headers;
              if (null != c6) {
                return tmp2(tmp, closure_1_3, body);
              } else {
                let tmp3 = closure_1_1;
                if (closure_1_1 == null) {
                  tmp3 = closure_2;
                }
                headers = { "Content-Type": "application/json" };
                if (!c24) {
                  const obj2 = closure_3_0(1273);
                  headers[closure_3_6] = closure_3_0(1273).v4();
                  c24 = true;
                  v4Result = closure_3_0(1273).v4();
                }
                const HTTP = closure_3_0(1289).HTTP;
                const request = { url: tmp3, headers, body, retries: 3, rejectWithError: false };
                return HTTP.post(request).then((headers) => {
                  if (obj[c6]) {
                    let tmp3;
                    if (headers != null) {
                      headers = headers.headers;
                      if (headers != null) {
                        tmp3 = headers[tmp];
                      }
                    }
                    if (tmp3 == null) {
                      tmp3 = null;
                    }
                    c25 = tmp3;
                  }
                  return headers;
                });
              }
            };
            logger = 1;
            c8 = 1;
            return { value: "formatToPlainString", done: null };
          }
        } else {
          if (1 === tmp8) {
            if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              c8 = 3;
              const obj5 = { value, done: true };
              return obj5;
            } else {
              closure_131_3 = analyticsToken;
              const _Date = Date;
              closure_131_4 = Date.now();
              closure_131_5 = closure_131_0.map((properties) => {
                obj = {};
                const merged = Object.assign(properties);
                const obj2 = {};
                const merged1 = Object.assign(properties.properties);
                obj2.client_send_timestamp = client_send_timestamp;
                obj.properties = obj2;
                return obj;
              });
              closure_131_6 = false;
              closure_131_7 = closure_0(dependencyMap[5]).scienceBatches(closure_131_5, closure_131_3, (resolve) => {
                c6 = true;
                resolve = resolve.resolve;
                if (resolve != null) {
                  resolve();
                }
                logger.warn("Dropping analytics event that exceeds the request byte budget");
              });
              if (!closure_131_2) {
                closure_131_8 = 0;
              } else {
                logger.warn("Dropping analytics group that cannot fit in one request");
              }
              c8 = 3;
              const obj9 = closure_0(dependencyMap[5]);
            }
          } else {
            if (2 === tmp8) {
              c6 = 0;
              closure_131_10 = closure_5;
              if (413 === closure_131_10.status) {
                logger.warn("Dropping analytics batch rejected as too large");
                const events = closure_131_7[closure_131_8].events;
                const item = events.forEach((resolve) => {
                  resolve = resolve.resolve;
                  let resolveResult;
                  if (resolve != null) {
                    resolveResult = resolve();
                  }
                  return resolveResult;
                });
              } else {
                const _Object = Object;
                const obj6 = { retryEvents: null };
                const substr = closure_131_7.slice(closure_131_8);
                obj6.retryEvents = substr.flatMap((events) => events.events);
                throw Object.assign(closure_131_10, obj6);
              }
            } else if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 0;
              c8 = 3;
              obj = { value, done: true };
              return obj;
            } else {
              const events1 = closure_131_7[closure_131_8].events;
              const item1 = events1.forEach((resolve) => {
                resolve = resolve.resolve;
                let resolveResult;
                if (resolve != null) {
                  resolveResult = resolve();
                }
                return resolveResult;
              });
              c6 = 0;
            }
            closure_131_8 = closure_131_8 + 1;
          }
          c6 = 1;
          logger = 3;
          c8 = 1;
          const obj7 = { value: closure_131_9(closure_131_7[closure_131_8]), done: false };
          return obj7;
        }
      } catch (tmp45) {
        closure_5 = tmp45;
        if (tmp4 === c6) {
          c8 = tmp2;
          throw tmp45;
        } else {
          logger = tmp;
        }
      }
    }
  };
  function flushQueuedEvents() {
    if (null != closure_1_6) {
      return false;
    } else if (null == logger) {
      return false;
    } else {
      if (0 !== closure_32.length) {
        if (canDrain()) {
          const substr = closure_32.slice();
          const _Date = Date;
          const client_send_timestamp = Date.now();
          const mapped = substr.map((properties) => {
            obj = {};
            const merged = Object.assign(properties);
            const obj2 = {};
            const merged1 = Object.assign(properties.properties);
            obj2.client_send_timestamp = client_send_timestamp;
            obj.properties = obj2;
            return obj;
          });
          const _Map = Map;
          const _Set = Set;
          const map = new Map(mapped.map((item, index) => {
            items = [item, substr[index]];
            return items;
          }));
          set = new Set();
          const scienceBatchesResult = scienceBatches.scienceBatches(mapped, analyticsToken, (arg0) => {
            logger.warn("Dropping analytics event that exceeds the request byte budget");
            value = map.get(arg0);
            if (null != value) {
              set.add(value);
              const resolve = value.resolve;
              if (resolve != null) {
                resolve();
              }
            }
          });
          for (const item10039 of scienceBatchesResult) {
            if (logger(dependencyMap, item10039.body)) {
              let events = item10039.events;
              let item = events.forEach(tmp);
              continue;
            } else {
              closure_32 = closure_32.filter((item) => !set.has(item));
              obj2.return();
              let flag = false;
              return false;
            }
          }
          closure_32 = closure_32.filter((item) => !set.has(item));
          c33 = null;
          return true;
        }
      }
      return false;
    }
  }
  function sendTelemetryEvent() {
    obj = { type: constants2.CLIENT_TELEMETRY, properties: null };
    const obj2 = { client_track_timestamp: Date.now(), rpc_success_count, rpc_failure_count, first_seen_event_sequence_number, last_seen_event_sequence_number, telemetry_period_start_timestamp, telemetry_period_end_timestamp: Date.now(), event_queue_rejection_count, event_queue_batch_count, event_queue_batch_min_size: null, event_queue_batch_max_size: null, event_queue_batch_avg_size: null, science_request_id: null, science_response: null, launch_signature: null };
    let num = 0;
    if (MAX_SAFE_INTEGER !== Number.MAX_SAFE_INTEGER) {
      num = MAX_SAFE_INTEGER;
    }
    obj2.event_queue_batch_min_size = num;
    obj2.event_queue_batch_max_size = event_queue_batch_max_size;
    let num2 = 0;
    if (event_queue_batch_count > 0) {
      num2 = c22 / tmp;
    }
    obj2.event_queue_batch_avg_size = num2;
    obj2.science_request_id = science_request_id;
    obj2.science_response = science_response;
    obj2.launch_signature = getLaunchSignature();
    obj.properties = obj2;
    event_queue_rejection_count = 0;
    rpc_success_count = 0;
    rpc_failure_count = 0;
    event_queue_batch_count = 0;
    MAX_SAFE_INTEGER = Number.MAX_SAFE_INTEGER;
    event_queue_batch_max_size = 0;
    c22 = 0;
    telemetry_period_start_timestamp = Date.now();
    first_seen_event_sequence_number = last_seen_event_sequence_number;
    items = [obj];
    return submitEventsImmediately(items, constants.CLIENT_TELEMETRY).catch((error) => {
      let str;
      if (error != null) {
        str = error.status;
      }
      if (str == null) {
        str = "unknown";
      }
      logger.trace("client telemetry flush failed (status " + str + ")");
    });
  }
  if (drainTimeoutOverride == null) {
    class B {
      constructor() {
        return null;
      }
    }
  }
  timeout = drainTimeoutOverride;
  let tmp = c34;
  if (!c34) {
    class B {
      constructor() {
        return null;
      }
    }
    const _document = document;
    tmp = typeof document === "undefined";
  }
  if (!tmp) {
    class B {
      constructor() {
        return null;
      }
    }
    c34 = true;
    const _document2 = document;
    const listener = document.addEventListener("visibilitychange", () => {
      if ("hidden" === document.visibilityState) {
        flushQueuedEvents();
      }
    });
    const _window = window;
    const listener1 = window.addEventListener("pagehide", flushQueuedEvents);
  }
  obj.handleConnectionOpen = (arg0) => {
    ({ analyticsToken, user } = arg0);
    if (null != user.id) {
      id = user.id;
    }
    if (null == obj) {
      let _Math = Math;
      let _Math2 = Math;
      function scheduleNextHeartbeat() {

      }
      obj = { type: "timeout", id: null };
      let _setTimeout = setTimeout;
      obj.id = setTimeout(() => {
        sendTelemetryEvent();
        if (typeof scheduleNextHeartbeat === "function") {
          const result = 0.1 * c9;
          const _Math = Math;
          const _Math2 = Math;
          const _Math3 = Math;
          const _setTimeout = setTimeout;
          { type: "timeout", id: null }.id = setTimeout(() => {
            closure_2_14();
            if (typeof closure_1_0 === "function") {
              let result = 0.1 * closure_3_9;
              let _Math = Math;
              let _Math2 = Math;
              let _Math3 = Math;
              let obj = { type: "timeout", id: null };
              let _setTimeout = setTimeout;
              obj.id = setTimeout(() => {
                closure_2_14();
                if (typeof closure_1_0 === "function") {
                  let result = 0.1 * closure_3_9;
                  let _Math = Math;
                  let _Math2 = Math;
                  let _Math3 = Math;
                  let obj = { type: "timeout", id: null };
                  let _setTimeout = setTimeout;
                  obj.id = setTimeout(/* F147741 */ function() { ... }, Math.max(closure_3_9 + (Math.floor(Math.random() * result * 2) - result), closure_3_10));
                  closure_3_23 = obj;
                } else {
                  throw new TypeError("Trying to call a non-function");
                }
              }, Math.max(closure_3_9 + (Math.floor(Math.random() * result * 2) - result), closure_3_10));
              closure_3_23 = obj;
            } else {
              throw new TypeError("Trying to call a non-function");
            }
          }, Math.max(c9 + (Math.floor(Math.random() * result * 2) - result), c10));
          obj = { type: "timeout", id: null };
        } else {
          throw new TypeError("Trying to call a non-function");
        }
      }, Math.floor(Math.random() * (submitEventsImmediately - drainEventsQueue) + drainEventsQueue));
    }
    scheduleDrain({ shouldFlushOnNextTick: false });
    return false;
  };
  obj.handleConnectionClosed = () => {
    drainEventsQueue();
    if (null == obj) {
      analyticsToken = null;
      userId = null;
      return false;
    } else {
      const type = obj.type;
      if ("timeout" === type) {
        const _clearTimeout = clearTimeout;
        clearTimeout(obj.id);
      } else if ("interval" !== type) {
        const type2 = obj.type;
      }
      const _clearInterval = clearInterval;
      clearInterval(obj.id);
    }
  };
  obj.handleFingerprint = () => {
    drainEventsQueue();
    return false;
  };
  obj.handleTrack = (arg0) => {
    ({ event: closure_0, properties: getSessionId, flush: closure_2, fingerprint: closure_3, resolve: scheduleWhenIdle } = arg0);
    getSessionId().then((client_heartbeat_session_id) => {
      obj = { type, fingerprint, properties: null, resolve: null };
      const obj2 = { client_track_timestamp: Date.now(), client_heartbeat_session_id: client_heartbeat_session_id.sessionId, event_sequence_number: null };
      const sum = c13 + 1;
      c13 = sum;
      obj2.event_sequence_number = sum;
      const merged = Object.assign(getSessionId);
      obj.properties = obj2;
      obj.resolve = resolve;
      if (null != userId) {
        let extractIdResult = userId;
      } else {
        fingerprint = obj.fingerprint;
        if (fingerprint == null) {
          fingerprint = closure_2_0();
        }
        extractIdResult = null;
        if (null != fingerprint) {
          extractIdResult = FingerprintUtils.extractId(fingerprint);
        }
      }
      if (null != extractIdResult) {
        obj.properties.client_uuid = idGenerator.generate(extractIdResult);
      }
      closure_32.push(obj);
      if (closure_32.length > 10000) {
        closure_14 = closure_14 + (closure_32.length - 10000);
        closure_32 = closure_32.slice(-10000);
      }
      scheduleDrain(dependencyMap ? { shouldFlushOnNextTick: true } : { shouldFlushOnNextTick: false });
    });
    return false;
  };
  obj.handleSetAnalyticsToken = (analyticsToken) => {
    analyticsToken = analyticsToken.analyticsToken;
    let tmp = null == analyticsToken;
    if (tmp) {
      tmp = null != analyticsToken;
    }
    if (tmp) {
      userId = analyticsToken.userId;
      scheduleDrain({ shouldFlushOnNextTick: false });
    }
    return false;
  };
  const Store = getSessionId(504).Store;
  class AnalyticsTrackingStore extends Store {
    constructor() {
      applyArgumentsResult = HermesBuiltin.applyArguments(new.target, new.target);
      applyArgumentsResult.submitEventsImmediately = submitEventsImmediately;
      applyArgumentsResult.requestDrain = function requestDrain() {
        drainEventsQueue();
        while (tmp3 !== undefined) {
          let _setTimeout = setTimeout;
          let timerId = setTimeout(() => {
            closure_1_10();
          }, tmp4);
          continue;
        }
        tmp3 = canDrain[Symbol.iterator]();
      };
      return applyArgumentsResult;
    }
  }
  AnalyticsTrackingStore.prototype["initialize"] = function initialize() {
    if (null != asyncGeneratorStep) {
      const self = this;
      const waitFor = this.waitFor;
      items = [];
      HermesBuiltin.arraySpread(asyncGeneratorStep, 0);
      const self2 = this;
      HermesBuiltin.apply(items, this);
    }
  };
  AnalyticsTrackingStore.displayName = "AnalyticsTrackingStore";
  return new AnalyticsTrackingStore(dispatcher, actionHandler);
}