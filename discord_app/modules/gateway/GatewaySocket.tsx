// discord_app/modules/gateway/GatewaySocket.tsx
import LoggerDefault from "../debug/Logger.tsx";
import TTITrackerDefault from "../tti_analytics/TTITracker.tsx";
import AppStartPerformanceDefault from "../../../discord_common/js/packages/app-start-performance/AppStartPerformance.tsx";
import _modDef38 from "../../../_runtime/metro/00038__.js";
import initializeDefault from "../../../discord_common/js/packages/flux/index.tsx";
import BackoffDefault from "../../../discord_common/js/packages/backoff/Backoff.tsx";
import DispatcherDefault from "../../Dispatcher.tsx";
import DurationsDefault from "../../utils/Durations.tsx";
import SentryUtilsDefault from "../../utils/SentryUtils.native.tsx";
import AnalyticsUtilsDefault from "../../utils/AnalyticsUtils.tsx";
import ClientModDetectionUtils from "../../../discord_common/js/shared/utils/ClientModDetectionUtils.tsx";
import CrossPlatformNativeUtilsDefault from "../../utils/CrossPlatformNativeUtils.native.tsx";
import MonitoringAgentDefault from "../monitoring/MonitoringAgent.tsx";
import MetricEvents from "../../../discord_common/js/shared/shared-constants/MetricEvents.tsx";
import GatewayEncodingDefault from "GatewayEncoding.tsx";
import GatewaySocketOpCodes2 from "GatewaySocketOpCodes.tsx";
import GatewaySocketDispatcherDefault from "GatewaySocketDispatcher.tsx";
import GatewaySocketAnalytics from "GatewaySocketAnalytics.tsx";
import ConnectionStateDefault from "ConnectionState.tsx";
import GatewayCompressionHandler from "GatewayCompressionHandler.tsx";
import PauseGatewaySocketAll from "PauseGatewaySocket.tsx";
import _slicedToArray from "../../../_runtime/metro/00032__.js";
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";
import _objectWithoutProperties from "../../../_runtime/metro/00109__objectWithoutProperties.js";
import DeveloperOptionsStore from "../../stores/DeveloperOptionsStore.tsx";

require = fn;
function noop() {}
function byteSize(data) {
  if (null == data) {
    return 0;
  }
}
let closure_4 = ["installationToken"];
const Constants = fn(1071);
({ AnalyticEvents: closure_9, Endpoints: closure_10 } = Constants);
let closure_11 = new LoggerDefault("GatewaySocket");
let tmp3 = new LoggerDefault("GatewaySocket");
let name = new GatewayEncodingDefault();
let global = null;
let c15 = 4004;
let closure_16 = 30 * DurationsDefault.Millis.SECOND;
let closure_17 = 3 * DurationsDefault.Millis.MINUTE;
const MINUTE = DurationsDefault.Millis.MINUTE;
class GatewaySocket extends tmp5 {
  constructor() {
    tmp7 = new GatewaySocket(tmp6, tmp5, tmp4, tmp3, tmp2, new.target, new.target, tmp);
    closure_0 = tmp7;
    tmp8 = new closure_1(closure_3[10])(1000, closure_18);
    tmp7.dispatchExceptionBackoff = tmp8;
    tmp7.dispatchSuccessTimer = 0;
    tmp7.didForceClearGuildHashes = false;
    tmp7.identifyUncompressedByteSize = 0;
    tmp7.identifyCompressedByteSize = 0;
    tmp7.analytics = {};
    tmp7.identifyCount = 0;
    tmp7.resumeUrl = null;
    tmp7.iosGoingAwayEventCount = 0;
    tmp7.failedConnectAttempts = 0;
    tmp7.receivedHelloThisAttempt = false;
    tmp7.heartbeatQOSState = { currentPayload: null, upcomingState: null };
    tmp7.send = function send(op, d, arg2) {
      if (DeveloperOptionsStore.isLoggingGatewayEvents) {
        closure_11.verboseDangerously("~>", op, GatewaySocketOpCodes2.Opcode[op], d);
      }
      if (arg2) {
        if (!sessionEstablished.isSessionEstablished()) {
          const _HermesInternal = HermesInternal;
          closure_11.warn("Attempted to send while not being in a connected state opcode: " + op);
        }
      }
      try {
        if (null != sessionEstablished.webSocket) {
          const webSocket = sessionEstablished.webSocket;
          webSocket.send(packResult);
        }
      } catch (err) {}
      const obj = { op, d };
      packResult = closure_12.pack({ op, d });
    };
    tmp9 = new closure_1(closure_3[11])(tmp7);
    tmp7.dispatcher = tmp9;
    tmp10 = new closure_1(closure_3[10])(1000, 60000);
    tmp7.gatewayBackoff = tmp10;
    tmp7.connectionState_ = closure_1(closure_3[12]).CLOSED;
    tmp7.webSocket = null;
    tmp7.seq = 0;
    tmp7.sessionId = null;
    tmp7.token = null;
    tmp7.initialHeartbeatTimeout = null;
    tmp7.expeditedHeartbeatTimeout = null;
    tmp7.lastHeartbeatTime = null;
    tmp7.lastHeartbeatAckTime = null;
    tmp7.helloTimeout = null;
    tmp7.heartbeatInterval = null;
    tmp7.heartbeater = null;
    tmp7.heartbeatAck = true;
    tmp7.connectionStartTime = 0;
    tmp7.firstConnectAttemptStartTime = 0;
    tmp7.identifyStartTime = 0;
    tmp7.nextReconnectIsImmediate = false;
    obj = closure_0(closure_3[13]);
    tmp7.compressionHandler = obj.getCompressionHandler(closure_12);
    tmp7.hasConnectedOnce = false;
    tmp7.isFastConnect = false;
    tmp7.identifyCount = 0;
    tmp7.iosGoingAwayEventCount = 0;
    tmp7.failedConnectAttempts = 0;
    tmp7.receivedHelloThisAttempt = false;
    return tmp7;
  }
}
const prototype = GatewaySocket.prototype;
Object.defineProperty(prototype, "connectionState", {
  get: function connectionState() {
    return this.connectionState_;
  },
  set: undefined,
});
Object.defineProperty(prototype, "connectionState", {
  get: undefined,
  set: function connectionState(connectionState_) {
    closure_11.verbose("Setting connection state to " + connectionState_);
    this.connectionState_ = connectionState_;
  },
});
prototype["addAnalytics"] = function addAnalytics(arg0) {
  const merged = Object.assign(this.analytics);
  const merged1 = Object.assign(arg0);
  this.analytics = {};
};
prototype["setResumeUrl"] = function setResumeUrl(resume_gateway_url) {
  let endsWithResult = null != resume_gateway_url;
  if (endsWithResult) {
    endsWithResult = resume_gateway_url.endsWith("/");
  }
  let substr = resume_gateway_url;
  if (endsWithResult) {
    substr = resume_gateway_url.substring(0, resume_gateway_url.length - 1);
  }
  if (null !== substr) {
    const _HermesInternal = HermesInternal;
    closure_11.verbose("Updating resume url to " + substr);
  }
  this.resumeUrl = substr;
};
prototype["handleActiveStateChange"] = function handleActiveStateChange(currentPayload) {
  const self = this;
  currentPayload = this.heartbeatQOSState.currentPayload;
  let active;
  if (currentPayload != null) {
    active = currentPayload.active;
  }
  let isSessionEstablishedResult = !active;
  if (null == self.heartbeatQOSState.currentPayload) {
    self.heartbeatQOSState.currentPayload = currentPayload;
  }
  const currentPayload2 = self.heartbeatQOSState.currentPayload;
  if (currentPayload.active) {
    currentPayload2.active = true;
    const _Set = Set;
    items = [];
    HermesBuiltin.arraySpread(currentPayload.reasons, HermesBuiltin.arraySpread(currentPayload2.reasons, 0));
    set = new Set(items);
    const items1 = [];
    HermesBuiltin.arraySpread(set, 0);
    currentPayload2.reasons = items1.sort();
    if (!active) {
      isSessionEstablishedResult = self.isSessionEstablished();
    }
    if (isSessionEstablishedResult) {
      self._sendHeartbeat();
    }
  }
  self.heartbeatQOSState.upcomingState = currentPayload;
};
prototype["handleUpdateTimeSpentSessionId"] = function handleUpdateTimeSpentSessionId(
  createdAtTimestamp,
  uuid,
  clientLaunchId,
) {
  const self = this;
  if (this.connectionState_ === ConnectionStateDefault.SESSION_ESTABLISHED) {
    const obj = { initialization_timestamp: createdAtTimestamp, session_id: uuid, client_launch_id: clientLaunchId };
    self.send(GatewaySocketOpCodes2.Opcode.UPDATE_TIME_SPENT_SESSION_ID, obj);
    self._sendHeartbeat();
  }
};
prototype["_connect"] = function _connect() {
  const self = this;
  if (this.willReconnect()) {
    if (obj.getIsPaused()) {
      closure_11.info("Skipping _connect because socket is paused");
    } else {
      self.connectionState = self(15685).CONNECTING;
      self.nextReconnectIsImmediate = false;
      const algorithm = self.compressionHandler.getAlgorithm();
      name = name.getName();
      const _getGatewayUrlResult = self._getGatewayUrl();
      const _window = window;
      self.receivedHelloThisAttempt = false;
      self(10).mark("\u{1F310}", "Socket._connect");
      let str5 = algorithm;
      if (algorithm == null) {
        str5 = "none";
      }
      let _HermesInternal = HermesInternal;
      closure_11.info(
        "[CONNECT] " +
          _getGatewayUrlResult +
          ", encoding: " +
          name +
          ", version: " +
          window.GLOBAL_ENV.API_VERSION +
          ", compression: " +
          str5,
      );
      if (null !== self.webSocket) {
        closure_11.error("_connect called with already existing websocket");
        self._cleanup((close) => close.close(4000));
      }
      const _Date = Date;
      self.connectionStartTime = Date.now();
      if (0 === self.firstConnectAttemptStartTime) {
        self.firstConnectAttemptStartTime = self.connectionStartTime;
      }
      const _setTimeout = setTimeout;
      self.helloTimeout = setTimeout(() => {
        self._handleClose(
          false,
          0,
          "The connection timed out after " +
            Date.now() -
            self.connectionStartTime +
            " ms - did not receive OP_HELLO in time.",
        );
        self.setResumeUrl(null);
      }, closure_16);
      const _URL = URL;
      const str11 = new URL(_getGatewayUrlResult);
      const searchParams = str11.searchParams;
      searchParams.append("encoding", name);
      const searchParams2 = str11.searchParams;
      searchParams2.append("v", window.GLOBAL_ENV.API_VERSION.toString());
      if (null != algorithm) {
        const searchParams3 = str11.searchParams;
        searchParams3.append("compress", algorithm);
      }
      let obj4 = {
        gatewayURL: str11.toString(),
        newCallback(webSocket) {
          self.webSocket = webSocket;
          self.compressionHandler.bindWebSocket(webSocket);
        },
        onOpen(isFastConnect, identifyInstallationToken) {
          AppStartPerformanceDefault.mark("\u{1F310}", "GatewaySocket.onOpen " + isFastConnect);
          const diff = Date.now() - self.connectionStartTime;
          closure_11.info("[CONNECTED] " + str11.toString() + " in " + diff + " ms");
          self.isFastConnect = isFastConnect;
          if (isFastConnect) {
            self.identifyInstallationToken = identifyInstallationToken;
            const result = self._doFastConnectIdentify();
          } else {
            self._doResumeOrIdentify();
          }
        },
        onMessage: null,
        onError: null,
        onClose: null,
      };
      ({ compressionHandler: compressionHandler2, _handleClose } = self);
      closure_129_0 = compressionHandler2;
      closure_129_1 = _handleClose.bind(self);
      closure_129_2 = (byteLength, compressed_byte_size) => {
        const timestamp = Date.now();
        ({ op, s, t, d } = closure_12.unpack(byteLength));
        if (op !== GatewaySocketOpCodes2.Opcode.DISPATCH) {
          const _HermesInternal = HermesInternal;
          AppStartPerformanceDefault.mark(
            "\u{1F310}",
            "GatewaySocket.onMessage " + op + " " + GatewaySocketOpCodes2.Opcode[op],
          );
        }
        if (DeveloperOptionsStore.isLoggingGatewayEvents) {
          items = [op];
          if (op === GatewaySocketOpCodes2.Opcode.DISPATCH) {
            items.push(t);
          }
          items.push(d);
          const verboseDangerously = closure_11.verboseDangerously;
          const items1 = ["<~"];
          HermesBuiltin.arraySpread(items, 1);
          HermesBuiltin.apply(items1, closure_11);
        }
        const diff = Date.now() - timestamp;
        if ("READY" === t) {
          const parseReady = TTITrackerDefault.parseReady;
          const result = parseReady.set(timestamp, diff);
        } else if ("READY_SUPPLEMENTAL" === t) {
          const parseReadySupplemental = TTITrackerDefault.parseReadySupplemental;
          const result1 = parseReadySupplemental.set(timestamp, diff);
        } else if (diff > 10) {
          AppStartPerformanceDefault.mark("\u{1F310}", `Parse ${t}`, diff);
        }
        if (null != s) {
          self.seq = s;
        }
        if (GatewaySocketOpCodes2.Opcode.HELLO === op) {
          self._clearHelloTimeout();
          self._handleHello(d);
        } else if (GatewaySocketOpCodes2.Opcode.RECONNECT === op) {
          self._handleReconnect();
        } else if (GatewaySocketOpCodes2.Opcode.INVALID_SESSION === op) {
          const result2 = self._handleInvalidSession(d);
        } else if (GatewaySocketOpCodes2.Opcode.HEARTBEAT === op) {
          const result3 = self._handleHeartbeatReceive();
        } else if (GatewaySocketOpCodes2.Opcode.HEARTBEAT_ACK === op) {
          self._handleHeartbeatAck(d);
        } else if (GatewaySocketOpCodes2.Opcode.DISPATCH === op) {
          let tmp29 = null;
          if (tmp18) {
            const obj4 = {
              compressed_byte_size,
              uncompressed_byte_size: null,
              compression_algorithm: null,
              packing_algorithm: null,
              unpack_duration_ms: null,
            };
            if (null == byteLength) {
              obj4.uncompressed_byte_size = 0;
              obj4.compression_algorithm = self.compressionHandler.getAlgorithm();
              obj4.packing_algorithm = closure_12.getName();
              obj4.unpack_duration_ms = diff;
              tmp29 = obj4;
              const compressionHandler = self.compressionHandler;
            }
          }
          self._handleDispatch(d, t, tmp29);
        } else {
          const _HermesInternal2 = HermesInternal;
          closure_11.info("Unhandled op " + op);
        }
        self._sendHeartbeatIfDue();
        const unpackResult = closure_12.unpack(byteLength);
      };
      closure_129_3 = 0;
      compressionHandler2.dataReady((dependencyMap) => {
        try {
          importAll(dependencyMap, closure_3);
          closure_3 = 0;
        } catch (tmp5) {
          closure_3 = 0;
          throw tmp5;
        }
      });
      closure_129_4 = false;
      obj4.onMessage = (data) => {
        let feedResult = data;
        data = data.data;
        if (null != data.raw_length) {
          closure_3 = closure_3 + feedResult.raw_length;
        } else {
          closure_3 = closure_3 + byteSize(data);
        }
        try {
          feedResult = str11.feed(data);
        } catch (tmp6) {
          if (!c4) {
            c4 = true;
            self(false, 0, "A decompression error occurred");
          }
          throw tmp6;
        }
      };
      obj4.onError = function onError() {
        self.setResumeUrl(null);
        CrossPlatformNativeUtilsDefault.flushDNSCache();
        self._handleClose(false, 0, "An error with the websocket occurred");
      };
      obj4.onClose = function onClose(wasClean) {
        return self._handleClose(wasClean.wasClean, wasClean.code, wasClean.reason);
      };
      (function newOrTakeoverWebSocket(arg0) {
        ({ gatewayURL, onOpen } = arg0);
        let installationToken;
        ({ newCallback, onMessage, onError, onClose } = arg0);
        closure_1_11.enableNativeLogger(true);
        let identify = false;
        window._ws = null;
        let messages2 = null;
        let flag = false;
        let flag2 = false;
        let tmp4;
        if (null != _ws) {
          const ws = _ws.ws;
          const userId = _ws.state.userId;
          let tmp5 = null != userId;
          if (tmp5) {
            tmp5 = null != global;
          }
          if (tmp5) {
            tmp5 = userId !== global;
          }
          if (_ws.state.gateway !== gatewayURL) {
            const _HermesInternal2 = HermesInternal;
            closure_1_11.verbose("[FAST CONNECT] gatewayURL mismatch: " + _ws.state.gateway + " !== " + gatewayURL);
            ws.close(1000);
            messages2 = null;
            flag = false;
            flag2 = false;
            tmp4 = null;
          } else if (tmp5) {
            const _HermesInternal = HermesInternal;
            closure_1_11.log(
              "[FAST CONNECT] refusing to adopt socket: identified user " +
                userId +
                " does not match switch target " +
                global,
            );
            ws.close(1000);
            messages2 = null;
            flag = false;
            flag2 = false;
            tmp4 = null;
          } else {
            state = _ws.state;
            installationToken = state.installationToken;
            const tmp10 = _objectWithoutProperties(state, c4);
            if (null != tmp10.messages) {
              const messages = tmp10.messages;
              tmp10.messages = messages.map((data) => {
                let tmp = data;
                if (null != data.data) {
                  tmp = data;
                  if (typeof data.data === "string") {
                    const obj = {};
                    const merged = Object.assign(data);
                    obj.data = data.data.substring(0, 100);
                    tmp = obj;
                  }
                }
                return tmp;
              });
            }
            const obj2 = {};
            let merged = Object.assign(tmp10);
            const messages1 = tmp10.messages;
            let length;
            if (messages1 != null) {
              length = messages1.length;
            }
            obj2.messages = length;
            closure_1_11.log("[FAST CONNECT] successfully took over websocket, state:", obj2);
            flag2 = _ws.state.open;
            identify = _ws.state.identify;
            messages2 = _ws.state.messages;
            flag = identify;
            tmp4 = ws;
            const tmp3 = installationToken;
          }
        }
        if (null == tmp4) {
          const tmp23 = self(closure_3[7])(gatewayURL);
          tmp23.binaryType = "arraybuffer";
          tmp4 = tmp23;
        }
        newCallback(tmp4);
        tmp4.onopen = () => onOpen(identify, installationToken);
        tmp4.onmessage = onMessage;
        tmp4.onclose = onClose;
        tmp4.onerror = onError;
        if (flag2) {
          onOpen(flag, tmp3);
        }
        if (null != messages2) {
          for (const item10092 of messages2) {
            let onmessage = tmp4.onmessage;
            if (onmessage != null) {
              let onmessageResult = onmessage(tmp28);
            }
            continue;
          }
        }
      })(obj4);
      let compressionHandler = self.compressionHandler;
      let obj2 = self(10);
    }
    obj = PauseGatewaySocketAll;
  } else {
    closure_11.verbose("Skipping _connect because willReconnect is false");
  }
};
prototype["_handleHello"] = function _handleHello(d) {
  const self = this;
  if (!this.isClosed()) {
    if (null != self.webSocket) {
      const heartbeat_interval = d.heartbeat_interval;
      self.heartbeatInterval = heartbeat_interval;
      const _Date = Date;
      const timestamp = Date.now();
      const diff = timestamp - self.connectionStartTime;
      const _HermesInternal = HermesInternal;
      closure_11.verbose(
        "[HELLO] via " +
          GatewaySocketAnalytics.getConnectionPath(d) +
          ", heartbeat interval: " +
          heartbeat_interval +
          ", took " +
          diff +
          " ms",
      );
      const obj3 = { socket: self, gatewayUrl: self._getGatewayUrl(), now: timestamp };
      GatewaySocketAnalytics.logGatewayConnected(obj3);
      self.receivedHelloThisAttempt = true;
      self.failedConnectAttempts = 0;
      self.firstConnectAttemptStartTime = 0;
      self._startHeartbeater();
    }
  }
};
prototype["_handleReconnect"] = function _handleReconnect() {
  closure_11.verbose("[RECONNECT] gateway requested I reconnect.");
  this._cleanup((close) => close.close(4000));
  this.connectionState = ConnectionStateDefault.WILL_RECONNECT;
  this._connect();
};
prototype["_handleInvalidSession"] = function _handleInvalidSession(d) {
  let str = "";
  if (d) {
    str = " can resume)";
  }
  const self = this;
  closure_11.info(`[INVALID_SESSION]${str}`);
  if (d) {
    self._doResumeOrIdentify();
  } else {
    self._doIdentify();
  }
};
prototype["_handleDispatch"] = function _handleDispatch(d, type, compressionAnalytics) {
  const self = this;
  const diff = Date.now() - this.connectionStartTime;
  if ("READY" === type) {
    const session_id = d.session_id;
    self.sessionId = session_id;
    const connectionPath = GatewaySocketAnalytics.getConnectionPath(d);
    AppStartPerformanceDefault.setServerTrace(connectionPath);
    const _HermesInternal2 = HermesInternal;
    closure_11.info("[READY] took " + diff + "ms, as " + session_id);
    const _HermesInternal3 = HermesInternal;
    closure_11.verbose("" + connectionPath);
    self.connectionState = ConnectionStateDefault.SESSION_ESTABLISHED;
    const gatewayBackoff2 = self.gatewayBackoff;
    gatewayBackoff2.succeed();
    self.iosGoingAwayEventCount = 0;
    self.setResumeUrl(d.resume_gateway_url);
  } else if ("READY_SUPPLEMENTAL" === type) {
    const _HermesInternal = HermesInternal;
    closure_11.info("[READY_SUPPLEMENTAL] took " + diff + "ms");
    self.connectionState = ConnectionStateDefault.SESSION_ESTABLISHED;
    const gatewayBackoff = self.gatewayBackoff;
    gatewayBackoff.succeed();
    self.iosGoingAwayEventCount = 0;
  } else if ("RESUMED" === type) {
    closure_11.verbose(GatewaySocketAnalytics.getConnectionPath(d));
    self.connectionState = ConnectionStateDefault.SESSION_ESTABLISHED;
    const gatewayBackoff3 = self.gatewayBackoff;
    gatewayBackoff3.succeed();
    self.iosGoingAwayEventCount = 0;
  }
  const dispatcher = self.dispatcher;
  dispatcher.receiveDispatch(d, type, compressionAnalytics);
};
prototype["handleResumeDispatched"] = function handleResumeDispatched() {
  closure_11.info(
    "[RESUMED] took " +
      Date.now() -
      this.connectionStartTime +
      "ms, replayed " +
      this.dispatcher.resumeAnalytics.numEvents +
      " events, new seq: " +
      this.seq,
  );
};
prototype["handleReadyDispatched"] = function handleReadyDispatched() {
  this.didForceClearGuildHashes = false;
  this.hasConnectedOnce = true;
};
prototype["_getGatewayUrl"] = function _getGatewayUrl() {
  return null != this.resumeUrl ? this.resumeUrl : GATEWAY_ENDPOINT;
};
prototype["_handleHeartbeatReceive"] = function _handleHeartbeatReceive() {
  const self = this;
  this._sendHeartbeat();
  if (tmp2) {
    const _clearInterval = clearInterval;
    clearInterval(self.heartbeater);
    const _setInterval = setInterval;
    const _doHeartbeatInterval = self._doHeartbeatInterval;
    self.heartbeater = setInterval(_doHeartbeatInterval.bind(self), self.heartbeatInterval);
  }
};
prototype["_handleHeartbeatAck"] = function _handleHeartbeatAck() {
  const self = this;
  this.lastHeartbeatAckTime = Date.now();
  this.heartbeatAck = true;
  if (null !== this.expeditedHeartbeatTimeout) {
    const _clearTimeout = clearTimeout;
    clearTimeout(self.expeditedHeartbeatTimeout);
    self.expeditedHeartbeatTimeout = null;
    closure_11.verbose("Expedited heartbeat succeeded");
  }
};
prototype["_handleHeartbeatTimeout"] = function _handleHeartbeatTimeout() {
  const self = this;
  this._cleanup((close) => close.close(4000));
  this.connectionState = ConnectionStateDefault.WILL_RECONNECT;
  const gatewayBackoff = this.gatewayBackoff;
  const failResult = gatewayBackoff.fail(() => self._connect());
  const result = failResult / 1000;
  closure_11.warn("[ACK TIMEOUT] reconnecting in " + result.toFixed(2) + " seconds.");
  this.emit("reconnect_scheduled", { delayMs: failResult });
};
prototype["_handleClose"] = function _handleClose(wasClean, c15, reason) {
  const self = this;
  let flag = wasClean;
  if (!wasClean) {
    flag = false;
  }
  self._cleanup();
  self.emit("close", { code, reason });
  if (code === code) {
    self.connectionState = ConnectionStateDefault.CLOSED;
    closure_11.warn("[WS CLOSED] because of authentication failure, marking as closed.");
    return self._reset(flag, code, reason);
  } else {
    const result = self._tryDetectInvalidIOSToken(code, reason, flag);
    self.connectionState = ConnectionStateDefault.WILL_RECONNECT;
    if (!self.receivedHelloThisAttempt) {
      self.failedConnectAttempts = self.failedConnectAttempts + 1;
    }
    if (self.nextReconnectIsImmediate) {
      const _HermesInternal2 = HermesInternal;
      closure_11.info("[WS CLOSED] (" + flag.toString() + ", " + code + ", " + reason + ") retrying immediately.");
      self._connect();
    } else {
      const gatewayBackoff = self.gatewayBackoff;
      const failResult = gatewayBackoff.fail(() => self._connect());
      const str1 = flag.toString();
      const result1 = failResult / 1000;
      const _HermesInternal = HermesInternal;
      closure_11.info(
        "[WS CLOSED] (" + str1 + ", " + code + ", " + reason + ") retrying in " + result1.toFixed(2) + " seconds.",
      );
      if (self.gatewayBackoff.fails > 4) {
        self._reset(flag, code, reason);
      }
      const obj2 = { delayMs: failResult };
      self.emit("reconnect_scheduled", obj2);
    }
  }
  const obj = { code, reason };
};
prototype["_tryDetectInvalidIOSToken"] = function _tryDetectInvalidIOSToken(c15, reason, flag) {
  const self = this;
  _require = flag;
  let isIOSResult = require("PlatformUtils").isIOS();
  if (isIOSResult) {
    isIOSResult = null != self.token;
  }
  if (isIOSResult) {
    isIOSResult = 1001 === c15;
  }
  if (isIOSResult) {
    isIOSResult = "Stream end encountered" === reason;
  }
  if (isIOSResult) {
    self.iosGoingAwayEventCount = self.iosGoingAwayEventCount + 1;
    if (3 === self.iosGoingAwayEventCount) {
      const HTTP = tmp(1288).HTTP;
      const obj2 = { url: constants2.ME, headers: null, rejectWithError: false };
      const obj3 = { authorization: self.token };
      obj2.headers = obj3;
      value = HTTP.get(obj2);
      value.then(
        (api_status_code) => {
          self(dependencyMap[21]).track(constants.IOS_INVALID_TOKEN_WORKAROUND_TRIGGERED, {
            api_status_code: api_status_code.status,
          });
        },
        (status) => {
          status = status.status;
          if (401 === status) {
            self.connectionState = ConnectionStateDefault.CLOSED;
            logger.warn("[WS CLOSED] because of manual authentication failure, marking as closed.");
            self._reset(closure_0, c15, "invalid token manually detected");
          }
          AnalyticsUtilsDefault.track(constants.IOS_INVALID_TOKEN_WORKAROUND_TRIGGERED, { api_status_code: status });
        },
      );
    }
  }
  let obj = require("PlatformUtils");
  tmp = _require;
};
prototype["_reset"] = function _reset(wasClean, code, reason) {
  this.sessionId = null;
  this.seq = 0;
  closure_11.warn("[RESET] (" + wasClean.toString() + ", " + code + ", " + reason + ")");
  this.emit("disconnect", { wasClean, code, reason });
};
prototype["_sendHeartbeatIfDue"] = function _sendHeartbeatIfDue() {
  const self = this;
  if (null != this.heartbeatInterval) {
    if (null != self.heartbeater) {
      const lastHeartbeatTime = self.lastHeartbeatTime;
      let tmp = null != lastHeartbeatTime;
      if (tmp) {
        const _Date = Date;
        tmp = Date.now() - lastHeartbeatTime > self.heartbeatInterval + 5000;
      }
      if (tmp) {
        self._sendHeartbeat();
      }
    }
  }
};
prototype["_doHeartbeatInterval"] = function _doHeartbeatInterval() {
  const self = this;
  if (this.heartbeatAck) {
    self.heartbeatAck = false;
    self._sendHeartbeat();
  } else if (null === self.expeditedHeartbeatTimeout) {
    const result = self._handleHeartbeatTimeout();
  }
};
prototype["_startHeartbeater"] = function _startHeartbeater() {
  const self = this;
  const heartbeatInterval = this.heartbeatInterval;
  _modDef38(null != heartbeatInterval, "GatewaySocket: Heartbeat interval should never null here.");
  if (null !== this.initialHeartbeatTimeout) {
    const _clearTimeout = clearTimeout;
    clearTimeout(self.initialHeartbeatTimeout);
  }
  if (null !== self.heartbeater) {
    const _clearInterval = clearInterval;
    clearInterval(self.heartbeater);
    self.heartbeater = null;
  }
  self.initialHeartbeatTimeout = setTimeout(
    () => {
      self.initialHeartbeatTimeout = null;
      self.heartbeatAck = true;
      const _doHeartbeatInterval = self._doHeartbeatInterval;
      self.heartbeater = setInterval(_doHeartbeatInterval.bind(self), heartbeatInterval);
      self._doHeartbeatInterval();
    },
    Math.floor(Math.random() * heartbeatInterval),
  );
};
prototype["_stopHeartbeater"] = function _stopHeartbeater() {
  const self = this;
  if (null !== this.heartbeater) {
    const _clearInterval = clearInterval;
    clearInterval(self.heartbeater);
    self.heartbeater = null;
  }
  if (null !== self.initialHeartbeatTimeout) {
    const _clearTimeout = clearTimeout;
    clearTimeout(self.initialHeartbeatTimeout);
    self.initialHeartbeatTimeout = null;
  }
  if (null !== self.expeditedHeartbeatTimeout) {
    const _clearTimeout2 = clearTimeout;
    clearTimeout(self.expeditedHeartbeatTimeout);
    self.expeditedHeartbeatTimeout = null;
  }
};
prototype["_clearHelloTimeout"] = function _clearHelloTimeout() {
  const self = this;
  if (null != this.helloTimeout) {
    const _clearTimeout = clearTimeout;
    clearTimeout(self.helloTimeout);
    self.helloTimeout = null;
  }
};
prototype["_cleanup"] = function _cleanup(fn) {
  const self = this;
  const Emitter = initializeDefault.Emitter;
  Emitter.resume();
  this._stopHeartbeater();
  this._clearHelloTimeout();
  const webSocket = this.webSocket;
  this.webSocket = null;
  if (null != webSocket) {
    webSocket.onopen = noop;
    webSocket.onmessage = noop;
    webSocket.onerror = noop;
    webSocket.onclose = noop;
    if (fn != null) {
      fn(webSocket);
    }
  }
  const gatewayBackoff = self.gatewayBackoff;
  gatewayBackoff.cancel();
  self.compressionHandler.close();
  self.compressionHandler = GatewayCompressionHandler.getCompressionHandler(closure_12);
  const compressionHandler = self.compressionHandler;
};
prototype["_doResume"] = function _doResume() {
  const self = this;
  this.connectionState = ConnectionStateDefault.RESUMING;
  this.dispatcher.resumeAnalytics = GatewaySocketAnalytics.createResumeAnalytics(Date.now() - this.connectionStartTime);
  let str = this.sessionId;
  if (str == null) {
    str = "";
  }
  closure_11.info("[RESUME] resuming session " + str + ", seq: " + self.seq);
  self.send(
    GatewaySocketOpCodes2.Opcode.RESUME,
    { token: self.token, session_id: self.sessionId, seq: self.seq },
    false,
  );
  const obj2 = { token: self.token, session_id: self.sessionId, seq: self.seq };
};
prototype["_doIdentify"] = function _doIdentify() {
  const self = this;
  return (async () => {
    if (dependencyMap === 2) {
      dependencyMap = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp5 === 3) {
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
        dependencyMap = 2;
        if (0 === v1) {
          if (arg0 === 1) {
            dependencyMap = 3;
            throw value;
          } else if (arg0 === 2) {
            dependencyMap = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_128_0 = undefined;
            closure_128_1 = undefined;
            closure_128_2 = undefined;
            closure_128_3 = undefined;
            closure_128_4 = undefined;
            closure_128_5 = undefined;
            closure_128_6 = undefined;
            closure_128_7 = undefined;
            closure_128_8 = undefined;
            let token;
            let properties;
            closure_128_11 = undefined;
            let presence;
            closure_128_13 = undefined;
            closure_128_14 = undefined;
            self.seq = 0;
            self.sessionId = null;
            const handleIdentifyResult = self.handleIdentify();
            closure_128_0 = handleIdentifyResult;
            if (null !== handleIdentifyResult) {
              self.connectionState = tmp2(15685).IDENTIFYING;
              const _Date = Date;
              const timestamp = Date.now();
              closure_128_1 = timestamp;
              self.identifyStartTime = timestamp;
              if (obj8.isCacheEnabled()) {
                let committedVersions = tmp2(9896).getCommittedVersions();
                const obj10 = tmp2(9896);
              } else {
                committedVersions = {};
              }
              items = [committedVersions, ,];
              obj8 = tmp3(9892);
              if (obj11.isCacheEnabled()) {
                let committedVersions1 = tmp2(9899).getCommittedVersions();
                const obj13 = tmp2(9899);
              } else {
                committedVersions1 = {};
              }
              items[1] = committedVersions1;
              obj11 = tmp3(9892);
              let canUseGuildVersionsResult = tmp3(9892).isCacheEnabled();
              if (canUseGuildVersionsResult) {
                canUseGuildVersionsResult = tmp2(9897).canUseGuildVersions();
                const obj15 = tmp2(9897);
              }
              items[2] = canUseGuildVersionsResult;
              v1 = 1;
              dependencyMap = 1;
              const obj4 = { value: Promise.all(items), done: false };
              return obj4;
            } else {
              self._handleClose(true, code, "No connection info provided");
            }
          }
        } else {
          let num3 = 1;
          if (arg0 === 1) {
            dependencyMap = 3;
            throw value;
          } else if (arg0 === 2) {
            dependencyMap = 3;
            const obj7 = { value, done: true };
            return obj7;
          } else {
            closure_128_2 = value;
            let tmp69;
            closure_128_3 = _slicedToArray(closure_128_2, 3);
            closure_128_4 = closure_128_3[0];
            closure_128_5 = closure_128_3[1];
            closure_128_6 = closure_128_3[2];
            closure_128_7 = tmp3(500).buildQosToken(closure_128_0.userId, closure_129_0.getIsUserActive());
            if (closure_128_6) {
              const obj9 = {
                guild_versions: closure_128_4,
                highest_last_message_id: closure_128_5.highest_last_message_id,
                read_state_version: closure_128_5.read_state_version,
                user_guild_settings_version: closure_128_5.user_guild_settings_version,
                user_settings_version: closure_128_5.user_settings_version,
                private_channels_version: closure_128_5.private_channels_version,
                api_code_version: closure_128_5.api_code_version,
                initial_guild_id: closure_128_5.initial_guild_id,
              };
              let obj = obj9;
            } else {
              obj = { guild_versions: {} };
            }
            closure_128_8 = obj;
            if (closure_129_0.connectionState !== tmp2(15685).IDENTIFYING) {
              closure_1_11.warn("Skipping identify because connectionState or identifyStartTime has changed");
            }
            token = closure_128_0.token;
            properties = closure_128_0.properties;
            if (tmp69 === properties) {
              let obj12 = {};
            } else {
              obj12 = properties;
            }
            closure_128_11 = obj12;
            presence = closure_128_0.presence;
            closure_129_0.token = token;
            closure_1_11.verbose("[IDENTIFY]");
            const obj16 = {
              token,
              capabilities: null,
              properties: null,
              presence: null,
              compress: null,
              client_state: null,
              qos_token: null,
            };
            const obj19 = tmp3(500);
            obj16.capabilities = tmp3(15707).getClientCapabilities();
            obj16.properties = closure_128_11;
            obj16.presence = presence;
            obj16.compress = closure_129_0.compressionHandler.usesLegacyCompression();
            obj16.client_state = closure_128_8;
            obj16.qos_token = closure_128_7;
            closure_128_13 = obj16;
            const _JSON = JSON;
            closure_128_14 = JSON.stringify(closure_128_13);
            closure_129_0.identifyUncompressedByteSize = closure_128_14.length;
            const compressionHandler = closure_129_0.compressionHandler;
            const obj5 = tmp3(15707);
            closure_129_0.identifyCompressedByteSize = v1(15690).deflate(closure_128_14).length;
            closure_129_0.identifyCount = closure_129_0.identifyCount + num3;
            let installation_id;
            if (typeof closure_128_11.installation_id === "string") {
              installation_id = closure_128_11.installation_id;
            }
            closure_129_0.identifyInstallationToken = installation_id;
            num3 = closure_129_0.send;
            num3(tmp3(15678).Opcode.IDENTIFY, closure_128_13, false);
            tmp69 = tmp2(1259);
            tmp69.track(constants.SESSION_START_CLIENT, {});
            const obj6 = v1(15690);
          }
        }
        dependencyMap = 3;
      } catch (tmp94) {
        dependencyMap = tmp;
        throw tmp94;
      }
    }
  })();
};
prototype["_doFastConnectIdentify"] = function _doFastConnectIdentify() {
  const self = this;
  this.seq = 0;
  this.sessionId = null;
  const handleIdentifyResult = this.handleIdentify();
  if (null !== handleIdentifyResult) {
    self.token = handleIdentifyResult.token;
    self.connectionState = ConnectionStateDefault.IDENTIFYING;
    const _Date = Date;
    self.identifyStartTime = Date.now();
    self.identifyCount = self.identifyCount + 1;
    closure_11.verbose("[IDENTIFY, fast-connect]");
    const result = self._updateLastHeartbeatAckTime();
  } else {
    self._handleClose(true, c15, "No connection info provided");
  }
};
prototype["_doResumeOrIdentify"] = function _doResumeOrIdentify() {
  const self = this;
  if (null === this.sessionId) {
    self._doIdentify();
  } else {
    self._doResume();
  }
  const result = self._updateLastHeartbeatAckTime();
};
prototype["_updateLastHeartbeatAckTime"] = function _updateLastHeartbeatAckTime() {
  this.lastHeartbeatAckTime = Date.now();
};
prototype["getIsUserActive"] = function getIsUserActive() {
  ({ upcomingState, currentPayload } = this.heartbeatQOSState);
  let flag;
  if (upcomingState != null) {
    flag = upcomingState.active;
  }
  if (flag == null) {
    let active;
    if (currentPayload != null) {
      active = currentPayload.active;
    }
    flag = active;
  }
  if (flag == null) {
    flag = false;
  }
  return flag;
};
prototype["_consumeQOSPayload"] = function _consumeQOSPayload() {
  const self = this;
  let currentPayload = this.heartbeatQOSState.upcomingState;
  if (currentPayload == null) {
    currentPayload = self.heartbeatQOSState.currentPayload;
  }
  this.heartbeatQOSState.currentPayload = currentPayload;
  self.heartbeatQOSState.upcomingState = null;
  return this.heartbeatQOSState.currentPayload;
};
prototype["_sendHeartbeat"] = function _sendHeartbeat() {
  const _consumeQOSPayloadResult = this._consumeQOSPayload();
  this.send(GatewaySocketOpCodes2.Opcode.QOS_HEARTBEAT, { seq: this.seq, qos: this._consumeQOSPayload() }, false);
  this.lastHeartbeatTime = Date.now();
};
prototype["getLogger"] = function getLogger() {
  return closure_11;
};
prototype["willReconnect"] = function willReconnect() {
  return this.connectionState === ConnectionStateDefault.WILL_RECONNECT;
};
prototype["isClosed"] = function isClosed() {
  return this.connectionState === ConnectionStateDefault.CLOSED;
};
prototype["isSessionEstablished"] = function isSessionEstablished() {
  let tmp3 = this.connectionState === ConnectionStateDefault.SESSION_ESTABLISHED;
  if (!tmp3) {
    tmp3 = this.connectionState === ConnectionStateDefault.RESUMING;
  }
  return tmp3;
};
prototype["isConnected"] = function isConnected() {
  const self = this;
  let tmp3 = this.connectionState === ConnectionStateDefault.IDENTIFYING;
  if (!tmp3) {
    tmp3 = self.connectionState === ConnectionStateDefault.RESUMING;
  }
  if (!tmp3) {
    tmp3 = self.connectionState === ConnectionStateDefault.SESSION_ESTABLISHED;
  }
  return tmp3;
};
prototype["connect"] = function connect() {
  const self = this;
  if (this.isClosed()) {
    closure_11.verbose(".connect() called, new state is WILL_RECONNECT");
    self.connectionState = ConnectionStateDefault.WILL_RECONNECT;
    self.firstConnectAttemptStartTime = 0;
    self.emit("reconnect_scheduled", { delayMs: 0 });
    self._connect();
    let flag = true;
  } else {
    closure_11.error("Cannot start a new connection, connection state is not closed");
    flag = false;
  }
  return flag;
};
prototype["resetSocketAndClearCacheOnError"] = function resetSocketAndClearCacheOnError(args) {
  const self = this;
  ({ action, error, metricAction } = args);
  closure_11.error("resetSocketAndClearCacheOnError during " + action + ": " + error.message, error.stack);
  const usesClientModsResult = ClientModDetectionUtils.usesClientMods();
  const obj4 = { name: MetricEvents.MetricEvents.SOCKET_CRASHED, tags: null };
  if (metricAction == null) {
    metricAction = action;
  }
  items = ["action:" + metricAction, "modded_client:" + usesClientModsResult];
  obj4.tags = items;
  MonitoringAgentDefault.increment(obj4, true);
  if (false !== args.sentry) {
    const obj5 = { tags: null };
    const obj6 = { socketCrashedAction: action };
    obj5.tags = obj6;
    SentryUtilsDefault.captureException(error, obj5);
    const tmp4Result = SentryUtilsDefault;
  }
  AnalyticsUtilsDefault.track(constants.GATEWAY_SOCKET_RESET, {
    error_message: error.message,
    error_stack: error.stack,
    has_client_mods: usesClientModsResult,
    action,
  });
  self._cleanup((close) => close.close());
  self._reset(true, 1000, "Resetting socket due to error.");
  const dispatcher = self.dispatcher;
  dispatcher.clear();
  self.connectionState = ConnectionStateDefault.WILL_RECONNECT;
  let dispatchExceptionBackoff = self.dispatchExceptionBackoff;
  dispatchExceptionBackoff.cancel();
  if (0 === self.dispatchExceptionBackoff._fails) {
    closure_11.verbose("Triggering fast reconnect");
    const dispatchExceptionBackoff3 = self.dispatchExceptionBackoff;
    dispatchExceptionBackoff3.fail(() => {});
    const _setTimeout = setTimeout;
    const timerId = setTimeout(() => self._connect(), 0);
  } else {
    const dispatchExceptionBackoff2 = self.dispatchExceptionBackoff;
    const obj8 = { delayMs: dispatchExceptionBackoff2.fail(() => self._connect()) };
    self.emit("reconnect_scheduled", obj8);
  }
  self.didForceClearGuildHashes = true;
  const obj7 = {
    error_message: error.message,
    error_stack: error.stack,
    has_client_mods: usesClientModsResult,
    action,
  };
  const tmp4Result4 = AnalyticsUtilsDefault;
  const tmp4Result5 = DispatcherDefault;
  tmp4Result5.dispatch({ type: "CLEAR_CACHES", reason: "Socket reset during " + action });
  const obj9 = { type: "CLEAR_CACHES", reason: "Socket reset during " + action };
  DispatcherDefault.dispatch({ type: "LIBDISCORE_RESET" });
  clearTimeout(self.dispatchSuccessTimer);
  self.dispatchSuccessTimer = setTimeout(() => {
    const dispatchExceptionBackoff = self.dispatchExceptionBackoff;
    return dispatchExceptionBackoff.succeed();
  }, 2 * MINUTE);
  const tmp4Result6 = DispatcherDefault;
};
prototype["resetSocketOnDispatchError"] = function resetSocketOnDispatchError(error) {
  let tmp = null != error.error.message;
  if (tmp) {
    const message = error.error.message;
    tmp = message.indexOf("Guild data was missing from store") >= 0;
  }
  const obj = {};
  const merged = Object.assign(error);
  obj.sentry = !tmp;
  const result = this.resetSocketAndClearCacheOnError(obj);
};
prototype["close"] = function close() {
  const self = this;
  let flag = arg0;
  if (arg0 === undefined) {
    flag = false;
  }
  if (self.isClosed()) {
    closure_11.verbose("close() called, but socket is already closed.");
    if (!flag) {
      self.sessionId = null;
      self.token = null;
    }
  } else {
    const _HermesInternal = HermesInternal;
    closure_11.info("Closing connection, current state is " + self.connectionState);
    self._cleanup((close) => close.close(num));
    self.connectionState = ConnectionStateDefault.CLOSED;
    if (!flag) {
      self.sessionId = null;
      self.token = null;
      const _setImmediate = setImmediate;
      setImmediate(() => {
        self._reset(true, 1000, "Disconnect requested by user");
      });
    }
  }
};
prototype["networkStateChange"] = function networkStateChange(arg0, arg1, arg2) {
  let flag = arg2;
  if (arg2 === undefined) {
    flag = true;
  }
  this.expeditedHeartbeat(arg0, arg1, flag, false);
};
prototype["expeditedHeartbeat"] = function expeditedHeartbeat(arg0) {
  const self = this;
  let str = arg1;
  if (arg1 === undefined) {
    str = "";
  }
  let flag = arg2;
  if (arg2 === undefined) {
    flag = true;
  }
  let flag2 = arg3;
  if (arg3 === undefined) {
    flag2 = true;
  }
  if (!self.isClosed()) {
    if (self.isConnected()) {
      let str8 = "";
      if (null != str) {
        str8 = "";
        if ("" !== str) {
          str8 = `reason: ${str}`;
        }
      }
      closure_11.verbose(`Performing an expedited heartbeat ${str8}`);
      self.heartbeatAck = false;
      self._sendHeartbeat();
      if (null !== self.expeditedHeartbeatTimeout) {
        const _clearTimeout = clearTimeout;
        clearTimeout(self.expeditedHeartbeatTimeout);
      }
      const _setTimeout = setTimeout;
      self.expeditedHeartbeatTimeout = setTimeout(() => {
        self.expeditedHeartbeatTimeout = null;
        if (false === self.heartbeatAck) {
          const result = self._handleHeartbeatTimeout();
        }
      }, arg0);
    } else if (flag) {
      self.resetBackoff(str, flag2);
    } else {
      let str3 = "";
      if (null != str) {
        str3 = "";
        if ("" !== str) {
          str3 = `reason: ${str}`;
        }
      }
      const _HermesInternal = HermesInternal;
      closure_11.verbose(
        "Expedited heartbeat requested, but, connection state is " +
          self.connectionState +
          " and reconnectImmediately was not requested " +
          str3,
      );
    }
    return tmp6;
  }
};
prototype["resetBackoff"] = function resetBackoff() {
  let str = reason;
  if (reason === undefined) {
    str = "";
  }
  let flag = arg1;
  if (arg1 === undefined) {
    flag = true;
  }
  let str2 = "";
  if (null != str) {
    str2 = "";
    if ("" !== str) {
      str2 = ` for reason: ${str}`;
    }
  }
  const self = this;
  closure_11.verbose(`Connection has reset backoff${str2}`);
  const gatewayBackoff = this.gatewayBackoff;
  gatewayBackoff.succeed();
  this.iosGoingAwayEventCount = 0;
  this.nextReconnectIsImmediate = true;
  if (this.willReconnect()) {
    self.emit("reconnect_scheduled", { delayMs: 0 });
    self._connect();
  } else {
    if (flag) {
      flag = self.connectionState !== ConnectionStateDefault.SESSION_ESTABLISHED;
    }
    if (flag) {
      self._handleClose(true, 0, str);
    }
  }
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/gateway/GatewaySocket.tsx");

export default GatewaySocket;
export function setAccountSwitchUserId(targetUserId) {
  global = targetUserId;
}
