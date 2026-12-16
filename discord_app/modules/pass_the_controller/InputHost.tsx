// discord_app/modules/pass_the_controller/InputHost.tsx
import LoggerDefault from "../debug/Logger.tsx";
import AnalyticsUtilsDefault from "../../utils/AnalyticsUtils.tsx";
import RTCConnection from "../../lib/RTCConnection.tsx";
import InputEvent from "InputEvent.tsx";
import PtcAnalytics from "PtcAnalytics.tsx";
import PassTheControllerExperimentDefault from "PassTheControllerExperiment.tsx";
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";

require = fn;
const AnalyticEvents = fn(1071).AnalyticEvents;
const size = fn(2);
const result = size.fileFinishedImporting("modules/pass_the_controller/InputHost.tsx");
class InputHost {
  constructor(arg0, arg1, arg2, arg3, arg4) {
    merged = Object.assign({
      started: null,
      holdStarted: null,
      requests: 0,
      accepted: 0,
      heldMs: 0,
      ended: false,
      endReason: "host_disabled",
      holderSessionId: null,
      holderUserId: null,
    });
    merged[0] = performance.now();
    obj2 = closure_0(closure_2[2]);
    merged.analytics = obj2.ptcContext(importDefault, "host");
    merged.pid = fn;
    merged.connection = global;
    merged.guildId = merged.analytics.guild_id;
    merged.onGrab = importAll;
    merged.onDrop = module;
    merged.hook = null;
    _connectHookResult = merged._connectHook(fn);
    _handleKey = merged._handleKey;
    merged.keyHandler = _handleKey.bind(merged);
    _handleMouseButton = merged._handleMouseButton;
    merged.mouseButtonHandler = _handleMouseButton.bind(merged);
    _handleMouseMove = merged._handleMouseMove;
    merged.mouseMoveHandler = _handleMouseMove.bind(merged);
    _handleMouseWheel = merged._handleMouseWheel;
    merged.mouseWheelHandler = _handleMouseWheel.bind(merged);
    _handleGamepadPlug = merged._handleGamepadPlug;
    merged.gamepadPlugHandler = _handleGamepadPlug.bind(merged);
    _handleGamepadButton = merged._handleGamepadButton;
    merged.gamepadButtonHandler = _handleGamepadButton.bind(merged);
    _handleGamepadStick = merged._handleGamepadStick;
    merged.gamepadStickHandler = _handleGamepadStick.bind(merged);
    _handleGamepadTrigger = merged._handleGamepadTrigger;
    merged.gamepadTriggerHandler = _handleGamepadTrigger.bind(merged);
    _handleGrab = merged._handleGrab;
    merged.grabHandler = _handleGrab.bind(merged);
    _handleDrop = merged._handleDrop;
    merged.dropHandler = _handleDrop.bind(merged);
    tmp2 = new closure_1(closure_2[3])("InputHost");
    merged.logger = tmp2;
    onResult = global.on(closure_0(closure_2[4]).InputEvent.Key, merged.keyHandler);
    onResult1 = global.on(closure_0(closure_2[4]).InputEvent.MouseButton, merged.mouseButtonHandler);
    onResult2 = global.on(closure_0(closure_2[4]).InputEvent.MouseMove, merged.mouseMoveHandler);
    onResult3 = global.on(closure_0(closure_2[4]).InputEvent.MouseWheel, merged.mouseWheelHandler);
    onResult4 = global.on(closure_0(closure_2[4]).InputEvent.ControllerPlug, merged.gamepadPlugHandler);
    onResult5 = global.on(closure_0(closure_2[4]).InputEvent.ControllerButton, merged.gamepadButtonHandler);
    onResult6 = global.on(closure_0(closure_2[4]).InputEvent.ControllerStick, merged.gamepadStickHandler);
    onResult7 = global.on(closure_0(closure_2[4]).InputEvent.ControllerTrigger, merged.gamepadTriggerHandler);
    onResult8 = global.on(closure_0(closure_2[4]).InputEvent.Grab, merged.grabHandler);
    onResult9 = global.on(closure_0(closure_2[4]).InputEvent.Drop, merged.dropHandler);
    setHostingResult = global.setHosting(true);
    obj3 = closure_0(closure_2[2]);
    trackPtcActionResult = obj3.trackPtcAction(merged.analytics, "host_enabled");
    return merged;
  }
}
const prototype = InputHost.prototype;
prototype["_connectHook"] = function _connectHook(pid) {
  const self = this;
  return (async () => {
    if (c2 === 2) {
      c2 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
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
            const obj4 = { value, done: true };
            return obj4;
          } else {
            pid = self;
            const _handleHookConnect = self._handleHookConnect;
            c1 = 1;
            c2 = 1;
            const obj5 = {
              value: pid(c2[5]).connectToHook(pid, _handleHookConnect.bind(self), () => {}),
              done: false,
            };
            return obj5;
          }
        } else if (arg0 === 1) {
          c2 = 3;
          throw value;
        } else if (arg0 === 2) {
          c2 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          pid.hook = value;
          c2 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp10) {
        c2 = tmp;
        throw tmp10;
      }
    }
  })();
};
prototype["_handleHookConnect"] = function _handleHookConnect() {
  if (null != this.hook) {
    const hook = this.hook;
    const _JSON = JSON;
    hook.sendCommand(JSON.stringify({ message: "inject_input", inject: true }));
  }
};
prototype["_handleGrab"] = function _handleGrab(holderUserId, holderSessionId) {
  const self = this;
  const obj = {};
  const merged = Object.assign(this.analytics);
  obj.guest_user_id = RTCConnection.castUserId(holderUserId.toString());
  obj.ptc_session_id = String(holderSessionId);
  this.requests = this.requests + 1;
  PtcAnalytics.trackPtcAction(obj, "grab_requested");
  if (tmp5) {
    self.endControl("same_guest_regrab");
    const connection = self.connection;
    connection.sendDrop(self.holderSessionId);
    self.holderSessionId = null;
  }
  if (null != self.holderSessionId) {
    if (null != self.guildId) {
      const obj5 = { guildId: self.guildId, location: "_handleGrab" };
      if (obj4.getConfig(obj5).allowWrestling) {
        self.endControl("wrestling_replaced");
        self._handleGamepadPlug(self.holderSessionId, false);
        const connection3 = self.connection;
        connection3.sendDrop(self.holderSessionId);
      }
      obj4 = PassTheControllerExperimentDefault;
    }
    PtcAnalytics.trackPtcAction(obj, "grab_resolved", { outcome: "rejected_busy" });
    const connection2 = self.connection;
    connection2.sendDrop(holderSessionId);
    const tmp2Result = PtcAnalytics;
  }
  self.accepted = self.accepted + 1;
  self.holdStarted = performance.now();
  tmp5 = null != this.holderSessionId && holderUserId === self.holderUserId;
  PtcAnalytics.trackPtcAction(obj, "grab_resolved", { outcome: "accepted" });
  const tmp2Result4 = PtcAnalytics;
  PtcAnalytics.trackPtcAction(obj, "control_started");
  self.holderSessionId = holderSessionId;
  self.holderUserId = holderUserId;
  const connection4 = self.connection;
  connection4.sendGrabAllow(holderSessionId);
  const tmp2Result5 = PtcAnalytics;
  self.onGrab(RTCConnection.castUserId(holderUserId.toString()));
  const tmp2Result6 = RTCConnection;
};
prototype["endControl"] = function endControl(endReason) {
  const self = this;
  if (null != this.holdStarted) {
    const _Math = Math;
    const _performance = performance;
    const rounded = Math.round(performance.now() - self.holdStarted);
    const obj = {};
    const merged = Object.assign(self.analytics);
    const _String = String;
    obj.ptc_session_id = String(self.holderSessionId);
    obj.guest_user_id = RTCConnection.castUserId(self.holderUserId.toString());
    const obj4 = { reason: endReason };
    PtcAnalytics.trackPtcAction(obj, "control_released", obj4);
    const obj6 = {};
    const merged1 = Object.assign(obj);
    obj6.duration_ms = rounded;
    obj6.end_reason = endReason;
    AnalyticsUtilsDefault.track(AnalyticEvents.PASS_THE_CONTROLLER_CONTROL_ENDED, obj6);
    self.heldMs = self.heldMs + rounded;
    self.holdStarted = null;
  }
};
prototype["_handleDrop"] = function _handleDrop(arg0) {
  const self = this;
  const logger = this.logger;
  logger.log("Received drop for session " + arg0);
  if (arg0 === this.holderSessionId) {
    self.endControl("guest_drop");
    self._handleGamepadPlug(self.holderSessionId, false);
    self.holderSessionId = null;
    self.holderUserId = null;
    self.onDrop();
  }
};
prototype["takeBackController"] = function takeBackController() {
  let str = guest_disconnected;
  if (guest_disconnected === undefined) {
    str = "host_take_back";
  }
  const self = this;
  if (null != this.holderSessionId) {
    self.endControl(str);
    const connection = self.connection;
    connection.sendDrop(self.holderSessionId);
    self._handleGamepadPlug(self.holderSessionId, false);
    self.holderSessionId = null;
    self.holderUserId = null;
    self.onDrop();
  }
};
prototype["_handleKey"] = function _handleKey(arg0, keycode, down) {
  const self = this;
  let tmp = null != this.hook;
  if (tmp) {
    tmp = arg0 === self.holderSessionId;
  }
  if (tmp) {
    const hook = self.hook;
    const _JSON = JSON;
    const obj = { message: "inject_key_event", keycode, down };
    hook.sendCommand(JSON.stringify(obj));
  }
};
prototype["_handleMouseButton"] = function _handleMouseButton(arg0, which, down) {
  const self = this;
  let tmp = null != this.hook;
  if (tmp) {
    tmp = arg0 === self.holderSessionId;
  }
  if (tmp) {
    const hook = self.hook;
    const _JSON = JSON;
    const obj = { message: "inject_mousebutton_event", which, down };
    hook.sendCommand(JSON.stringify(obj));
  }
};
prototype["_handleMouseMove"] = function _handleMouseMove(arg0, x, y) {
  const self = this;
  let tmp = null != this.hook;
  if (tmp) {
    tmp = arg0 === self.holderSessionId;
  }
  if (tmp) {
    const hook = self.hook;
    const _JSON = JSON;
    const point = { message: "inject_mousemove_event", x, y };
    hook.sendCommand(JSON.stringify(point));
  }
};
prototype["_handleMouseWheel"] = function _handleMouseWheel(arg0, delta) {
  const self = this;
  let tmp = null != this.hook;
  if (tmp) {
    tmp = arg0 === self.holderSessionId;
  }
  if (tmp) {
    const hook = self.hook;
    const _JSON = JSON;
    const obj = { message: "inject_mousewheel_event", delta };
    hook.sendCommand(JSON.stringify(obj));
  }
};
prototype["_handleGamepadPlug"] = function _handleGamepadPlug(holderSessionId, arg1) {
  const self = this;
  let tmp = null != this.hook;
  if (tmp) {
    tmp = holderSessionId === self.holderSessionId;
  }
  if (tmp) {
    const hook = self.hook;
    let str = "release_gamepad";
    if (arg1) {
      str = "inject_gamepad";
    }
    const obj = { message: str, index: 0 };
    hook.sendCommand(JSON.stringify(obj));
  }
};
prototype["_handleGamepadButton"] = function _handleGamepadButton(arg0, button, down) {
  const self = this;
  let tmp = null != this.hook;
  if (tmp) {
    tmp = arg0 === self.holderSessionId;
  }
  if (tmp) {
    const hook = self.hook;
    const _JSON = JSON;
    const obj = { message: "inject_gamepad_button", index: 0, button, down };
    hook.sendCommand(JSON.stringify(obj));
  }
};
prototype["_handleGamepadStick"] = function _handleGamepadStick(arg0, isLeft, x, y) {
  const self = this;
  let tmp = null != this.hook;
  if (tmp) {
    tmp = arg0 === self.holderSessionId;
  }
  if (tmp) {
    const hook = self.hook;
    const _JSON = JSON;
    const point = { message: "inject_gamepad_stick", index: 0, x, y, isLeft };
    hook.sendCommand(JSON.stringify(point));
  }
};
prototype["_handleGamepadTrigger"] = function _handleGamepadTrigger(arg0, isLeft, arg2) {
  const self = this;
  let tmp = null != this.hook;
  if (tmp) {
    tmp = arg0 === self.holderSessionId;
  }
  if (tmp) {
    const hook = self.hook;
    const _JSON = JSON;
    const obj = { message: "inject_gamepad_trigger", index: 0, val: arg2, isLeft };
    hook.sendCommand(JSON.stringify(obj));
  }
};
prototype["markConnectionLost"] = function markConnectionLost() {
  this.endReason = "connection_lost";
};
prototype["shutdown"] = function shutdown() {
  const self = this;
  if (endReason === undefined) {
    endReason = self.endReason;
  }
  if (!self.ended) {
    self.endControl(endReason);
    const obj2 = { reason: endReason };
    PtcAnalytics.trackPtcAction(self.analytics, "host_disabled", obj2);
    const obj6 = {};
    const merged = Object.assign(self.analytics);
    const _Math = Math;
    const _performance = performance;
    obj6.duration_ms = Math.round(performance.now() - self.started);
    obj6.end_reason = endReason;
    ({ requests: obj4.request_count, accepted: obj4.accepted_count, heldMs: obj4.guest_held_ms } = self);
    AnalyticsUtilsDefault.track(AnalyticEvents.PASS_THE_CONTROLLER_HOST_SESSION_ENDED, obj6);
    self.ended = true;
  }
  if (null != self.holderSessionId) {
    const connection = self.connection;
    connection.sendDrop(self.holderSessionId);
  }
  const connection2 = self.connection;
  connection2.setHosting(false);
  const connection3 = self.connection;
  connection3.off(InputEvent.InputEvent.Key, self.keyHandler);
  const connection4 = self.connection;
  connection4.off(InputEvent.InputEvent.MouseButton, self.mouseButtonHandler);
  const connection5 = self.connection;
  connection5.off(InputEvent.InputEvent.MouseMove, self.mouseMoveHandler);
  const connection6 = self.connection;
  connection6.off(InputEvent.InputEvent.MouseWheel, self.mouseWheelHandler);
  const connection7 = self.connection;
  connection7.off(InputEvent.InputEvent.ControllerPlug, self.gamepadPlugHandler);
  const connection8 = self.connection;
  connection8.off(InputEvent.InputEvent.ControllerButton, self.gamepadButtonHandler);
  const connection9 = self.connection;
  connection9.off(InputEvent.InputEvent.ControllerStick, self.gamepadStickHandler);
  const connection10 = self.connection;
  connection10.off(InputEvent.InputEvent.ControllerTrigger, self.gamepadTriggerHandler);
  const connection11 = self.connection;
  connection11.off(InputEvent.InputEvent.Grab, self.grabHandler);
  const connection12 = self.connection;
  connection12.off(InputEvent.InputEvent.Drop, self.dropHandler);
  if (null != self.hook) {
    const hook = self.hook;
    const _JSON = JSON;
    hook.sendCommand(JSON.stringify({ message: "inject_input", inject: false }));
    const hook2 = self.hook;
    hook2.destroy();
    self.hook = null;
  }
};

export default InputHost;
