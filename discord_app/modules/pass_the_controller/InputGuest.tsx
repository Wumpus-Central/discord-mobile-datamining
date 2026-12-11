// discord_app/modules/pass_the_controller/InputGuest.tsx
import LoggerDefault from "../debug/Logger.tsx";
import DispatcherDefault from "../../Dispatcher.tsx";
import AnalyticsUtilsDefault from "../../utils/AnalyticsUtils.tsx";
import InputEvent from "InputEvent.tsx";
import PtcAnalytics from "PtcAnalytics.tsx";
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";

require = fn;
const AnalyticEvents = fn(1071).AnalyticEvents;
let closure_5 = {
  Escape: 27,
  Digit0: 48,
  Digit1: 49,
  Digit2: 50,
  Digit3: 51,
  Digit4: 52,
  Digit5: 53,
  Digit6: 54,
  Digit7: 55,
  Digit8: 56,
  Digit9: 57,
  Minus: 189,
  Equal: 187,
  Backspace: 8,
  Tab: 9,
  KeyA: 65,
  KeyB: 66,
  KeyC: 67,
  KeyD: 68,
  KeyE: 69,
  KeyF: 70,
  KeyG: 71,
  KeyH: 72,
  KeyI: 73,
  KeyJ: 74,
  KeyK: 75,
  KeyL: 76,
  KeyM: 77,
  KeyN: 78,
  KeyO: 79,
  KeyP: 80,
  KeyQ: 81,
  KeyR: 82,
  KeyS: 83,
  KeyT: 84,
  KeyU: 85,
  KeyV: 86,
  KeyW: 87,
  KeyX: 88,
  KeyY: 89,
  KeyZ: 90,
  BracketLeft: 219,
  BracketRight: 221,
  Enter: 13,
  ControlLeft: 162,
  ControlRight: 163,
  Semicolon: 186,
  Quote: 222,
  Backquote: 192,
  ShiftLeft: 160,
  ShiftRight: 161,
  Backslash: 220,
  Comma: 188,
  Period: 190,
  Slash: 191,
  AltLeft: 164,
  AltRight: 165,
  Space: 32,
  CapsLock: 20,
  F1: 112,
  F2: 113,
  F3: 114,
  F4: 115,
  F5: 116,
  F6: 117,
  F7: 118,
  F8: 119,
  F9: 120,
  F10: 121,
  F11: 122,
  F12: 123,
  ArrowUp: 38,
  ArrowDown: 40,
  ArrowLeft: 37,
  ArrowRight: 39,
};
let closure_6 = [12, 13, 14, 15, 8, 9, null, null, 5, 4, 6, 7, 0, 1, 2, 3];
const size = fn(2);
let result = size.fileFinishedImporting("modules/pass_the_controller/InputGuest.tsx");
class InputGuest {
  constructor(arg0, arg1, arg2) {
    obj = Object.create(new.target.prototype);
    closure_0 = obj;
    uint32Array = new Uint32Array(1);
    obj.sessionId = crypto.getRandomValues(uint32Array)[0];
    obj.holdStarted = null;
    obj.endReason = "guest_drop";
    obj.resolved = false;
    obj.isMouseCaptured = false;
    obj.isGamepadCaptured = false;
    obj.isShutdown = false;
    obj.gamepadIndex = null;
    obj.gamepadPollInterval = null;
    obj.lastGamepadTimestamp = -1;
    obj.lastButtons = [];
    obj.lastLeftStick = [0, 0];
    obj.lastRightStick = [0, 0];
    obj.lastLeftTrigger = 0;
    obj.lastRightTrigger = 0;
    obj2 = closure_0(closure_2[2]);
    obj.analytics = obj2.ptcContext(importDefault, "guest", obj.sessionId);
    obj3 = closure_0(closure_2[2]);
    trackPtcActionResult = obj3.trackPtcAction(obj.analytics, "grab_requested");
    obj.connection = global;
    obj._host = fn;
    obj._streamKey = importDefault;
    obj.hostAsBigInt = BigInt(fn);
    _handleKeyEvent = obj._handleKeyEvent;
    obj.keyHandler = _handleKeyEvent.bind(obj);
    _handleMouseEvent = obj._handleMouseEvent;
    obj.mouseHandler = _handleMouseEvent.bind(obj);
    _handleConnect = obj._handleConnect;
    obj.connectHandler = _handleConnect.bind(obj);
    _handleGrabAllow = obj._handleGrabAllow;
    obj.grabAllowHandler = _handleGrabAllow.bind(obj);
    _handleRelease = obj._handleRelease;
    obj.releaseHandler = _handleRelease.bind(obj);
    obj.disconnectHandler = () => obj._dropController(obj.endReason);
    _handlePointerLockChange = obj._handlePointerLockChange;
    obj.pointerLockChangeHandler = _handlePointerLockChange.bind(obj);
    _handleGamepadConnected = obj._handleGamepadConnected;
    obj.gamepadConnectedHandler = _handleGamepadConnected.bind(obj);
    _handleGamepadDisconnected = obj._handleGamepadDisconnected;
    obj.gamepadDisconnectedHandler = _handleGamepadDisconnected.bind(obj);
    _pollGamepad = obj._pollGamepad;
    obj.gamepadPollHandler = _pollGamepad.bind(obj);
    tmp3 = closure_1(closure_2[3]);
    tmp31 = new tmp3("InputGuest(" + fn + ")");
    obj.logger = tmp31;
    onResult = global.on(closure_0(closure_2[4]).InputEvent.Connect, obj.connectHandler);
    onResult1 = global.on(closure_0(closure_2[4]).InputEvent.GrabAllow, obj.grabAllowHandler);
    onResult2 = global.on(closure_0(closure_2[4]).InputEvent.Drop, obj.releaseHandler);
    onResult3 = global.on(closure_0(closure_2[4]).InputEvent.Disconnect, obj.disconnectHandler);
    if (global.isConnected) {
      _handleConnectResult = obj._handleConnect();
    }
    return obj;
  }
}
const prototype = InputGuest.prototype;
prototype["markConnectionLost"] = function markConnectionLost() {
  this.endReason = "connection_lost";
};
Object.defineProperty(prototype, "host", {
  get: function host() {
    return this._host;
  },
  set: undefined,
});
prototype["_handleConnect"] = function _handleConnect() {
  const connection = this.connection;
  connection.sendGrab(this.hostAsBigInt, this.sessionId);
};
prototype["_handleGrabAllow"] = function _handleGrabAllow(arg0) {
  const self = this;
  if (arg0 === this.sessionId) {
    if (!tmp) {
      self.resolved = true;
      const _performance = performance;
      self.holdStarted = performance.now();
      PtcAnalytics.trackPtcAction(self.analytics, "grab_resolved", { outcome: "accepted" });
      PtcAnalytics.trackPtcAction(self.analytics, "control_started");
    }
    const _document = document;
    const listener = document.addEventListener("keydown", self.keyHandler, true);
    const _document2 = document;
    const listener1 = document.addEventListener("keyup", self.keyHandler, true);
    self._captureMouse();
    self._captureGamepad();
    tmp = self.resolved || self.isShutdown;
  }
};
prototype["_handleKeyEvent"] = function _handleKeyEvent(preventDefault) {
  const self = this;
  preventDefault.preventDefault();
  const result = preventDefault.stopImmediatePropagation();
  if (this.isMouseCaptured) {
    if ("Escape" === preventDefault.code) {
      self._dropController();
    }
  }
  if (null != closure_5[preventDefault.code]) {
    const connection = self.connection;
    connection.sendKey(self.sessionId, tmp3[preventDefault.code], "keydown" === preventDefault.type);
  } else {
    const logger = self.logger;
    const _HermesInternal = HermesInternal;
    logger.log("Unhandled key code " + preventDefault.code);
  }
};
prototype["_handleMouseEvent"] = function _handleMouseEvent(preventDefault) {
  const self = this;
  preventDefault.preventDefault();
  const result = preventDefault.stopImmediatePropagation();
  if ("mousemove" === preventDefault.type) {
    const connection3 = self.connection;
    connection3.sendMouseMove(self.sessionId, preventDefault.movementX, preventDefault.movementY);
  } else if ("wheel" === preventDefault.type) {
    const connection2 = self.connection;
    const _Math = Math;
    connection2.sendMouseWheel(self.sessionId, Math.round((-120 * preventDefault.deltaY) / 100));
  } else {
    const connection = self.connection;
    connection.sendMouseButton(self.sessionId, preventDefault.button, "mousedown" === preventDefault.type);
  }
};
prototype["_handlePointerLockChange"] = function _handlePointerLockChange() {
  if (null == document.pointerLockElement) {
    const self = this;
    this.endReason = "pointer_lock_lost";
    this._dropController(this.endReason);
  }
};
prototype["_captureMouse"] = function _captureMouse() {
  const self = this;
  return (async () => {
    if (constants === 2) {
      constants = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp6 === 3) {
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
        constants = 2;
        if (0 === v2) {
          if (arg0 === 1) {
            constants = 3;
            throw value;
          } else if (arg0 === 2) {
            constants = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            closure_0 = tmp3;
            c3 = 1;
            const _document8 = document;
            v2 = 3;
            constants = 1;
            const obj5 = { value: body6.requestPointerLock({ unadjustedMovement: true }), done: false };
            return obj5;
          }
        } else if (1 === tmp7) {
          c3 = 0;
          const obj6 = {};
          const merged = Object.assign(closure_128_0.analytics);
          obj6.stage = "input_capture";
          obj6.reason = "pointer_lock_retry";
          v2(tmp32[5]).track(constants.PASS_THE_CONTROLLER_ERROR, obj6);
          const _document7 = document;
          v2 = 2;
          constants = 1;
          const obj7 = { value: body5.requestPointerLock(), done: false };
          return obj7;
        } else {
          if (2 === tmp7) {
            if (arg0 === 1) {
              constants = 3;
              throw value;
            } else if (arg0 === 2) {
              constants = 3;
              const obj8 = { value, done: true };
              return obj8;
            }
          } else if (arg0 === 1) {
            constants = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            constants = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            c3 = 0;
          }
          if (closure_128_0.isShutdown) {
            const _document6 = document;
            document.exitPointerLock();
          } else {
            const _document = document;
            const listener = body.addEventListener("mousedown", closure_128_0.mouseHandler, true);
            const _document2 = document;
            const listener1 = body2.addEventListener("mouseup", closure_128_0.mouseHandler, true);
            const _document3 = document;
            const listener2 = body3.addEventListener("mousemove", closure_128_0.mouseHandler, true);
            const _document4 = document;
            const listener3 = body4.addEventListener("wheel", closure_128_0.mouseHandler, true);
            const _document5 = document;
            const listener4 = document.addEventListener("pointerlockchange", closure_128_0.pointerLockChangeHandler);
            closure_128_0.isMouseCaptured = true;
          }
          constants = 3;
        }
      } catch (tmp32) {
        if (tmp4 === c3) {
          constants = tmp2;
          throw tmp32;
        } else {
          v2 = tmp;
        }
      }
    }
  })();
};
prototype["_dropController"] = function _dropController() {
  let str = endReason;
  if (endReason === undefined) {
    str = "escape";
  }
  const self = this;
  if (this.isMouseCaptured) {
    self.endReason = str;
    self._releaseController();
  }
};
prototype["_handleRelease"] = function _handleRelease(arg0) {
  const self = this;
  if (arg0 === this.sessionId) {
    self.endReason = "remote_drop_unknown";
    self._releaseController();
  }
};
prototype["_releaseController"] = function _releaseController() {
  DispatcherDefault.dispatch({
    type: "PASS_THE_CONTROLLER_UPDATE",
    streamKey: this._streamKey,
    isHost: false,
    host: this._host,
    active: false,
  });
};
prototype["_releaseMouse"] = function _releaseMouse() {
  const self = this;
  if (this.isMouseCaptured) {
    const _document = document;
    const removed = document.removeEventListener("pointerlockchange", self.pointerLockChangeHandler);
    const _document2 = document;
    const removed1 = body.removeEventListener("mousedown", self.mouseHandler, true);
    const _document3 = document;
    const removed2 = body2.removeEventListener("mouseup", self.mouseHandler, true);
    const _document4 = document;
    const removed3 = body3.removeEventListener("mousemove", self.mouseHandler, true);
    const _document5 = document;
    const removed4 = body4.removeEventListener("wheel", self.mouseHandler, true);
    const _document6 = document;
    document.exitPointerLock();
    self.isMouseCaptured = false;
  }
};
prototype["_captureGamepad"] = function _captureGamepad() {
  const self = this;
  if (!this.isGamepadCaptured) {
    self.isGamepadCaptured = true;
    const _window = window;
    const listener = window.addEventListener("gamepadconnected", self.gamepadConnectedHandler);
    const _window2 = window;
    const listener1 = window.addEventListener("gamepaddisconnected", self.gamepadDisconnectedHandler);
    self._findGamepad();
  }
};
prototype["_findGamepad"] = function _findGamepad() {
  const gamepads = navigator.getGamepads();
  const iter = gamepads[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp3 = nextResult;
    if (null != nextResult) {
      if (tmp3.connected) {
        if ("standard" === tmp3.mapping) {
          let self = this;
          let _plugGamepadResult = this._plugGamepad(nextResult);
          iter.return();
        }
      }
    }
    continue;
  }
};
prototype["_handleGamepadConnected"] = function _handleGamepadConnected(gamepad) {
  const self = this;
  if (null == this.gamepadIndex) {
    if ("standard" === gamepad.gamepad.mapping) {
      self._plugGamepad(gamepad.gamepad);
    } else {
      const logger = self.logger;
      const _HermesInternal = HermesInternal;
      logger.log("Ignoring gamepad " + gamepad.gamepad.id + " with unsupported mapping");
    }
  }
};
prototype["_handleGamepadDisconnected"] = function _handleGamepadDisconnected(gamepad) {
  const self = this;
  if (gamepad.gamepad.index === this.gamepadIndex) {
    self._unplugGamepad();
    self._findGamepad();
  }
};
prototype["_plugGamepad"] = function _plugGamepad(gamepad) {
  const logger = this.logger;
  logger.log("Forwarding gamepad " + gamepad.id);
  this.gamepadIndex = gamepad.index;
  this.lastGamepadTimestamp = -1;
  this.lastButtons = closure_6.map(() => false);
  this.lastLeftStick = [0, 0];
  this.lastRightStick = [0, 0];
  this.lastLeftTrigger = 0;
  this.lastRightTrigger = 0;
  const connection = this.connection;
  connection.sendControllerPlug(this.sessionId, true);
  this.gamepadPollInterval = setInterval(this.gamepadPollHandler, 8.333333333333334);
  this._pollGamepad();
};
prototype["_unplugGamepad"] = function _unplugGamepad() {
  const self = this;
  if (null != this.gamepadPollInterval) {
    const _clearInterval = clearInterval;
    clearInterval(self.gamepadPollInterval);
    self.gamepadPollInterval = null;
  }
  self.gamepadIndex = null;
  const connection = self.connection;
  connection.sendControllerPlug(self.sessionId, false);
};
prototype["_pollGamepad"] = function _pollGamepad() {
  const self = this;
  if (null != this.gamepadIndex) {
    const _navigator = navigator;
    const tmp20 = navigator.getGamepads()[self.gamepadIndex];
    const buttons = tmp20;
    if (null != tmp20) {
      if (tmp20.timestamp !== self.lastGamepadTimestamp) {
        self.lastGamepadTimestamp = tmp20.timestamp;
        const item = closure_6.forEach((item, index) => {
          if (null != item) {
            let flag;
            if (buttons.buttons[index] != null) {
              flag = tmp3.pressed;
            }
            if (flag == null) {
              flag = false;
            }
            if (flag !== self.lastButtons[index]) {
              self.lastButtons[index] = flag;
              const connection = self.connection;
              connection.sendControllerButton(self.sessionId, item, flag);
            }
          }
        });
        let num;
        if (tmp20.buttons[6] != null) {
          num = iter2.value;
        }
        if (num == null) {
          num = 0;
        }
        const bound = Math.max(0, Math.min(255, Math.round(255 * num)));
        if (bound !== self.lastLeftTrigger) {
          self.lastLeftTrigger = bound;
          let connection = self.connection;
          const result = connection.sendControllerTrigger(self.sessionId, true, bound);
        }
        let num4;
        if (tmp20.buttons[7] != null) {
          num4 = iter.value;
        }
        if (num4 == null) {
          num4 = 0;
        }
        const bound1 = Math.max(0, Math.min(255, Math.round(255 * num4)));
        if (bound1 !== self.lastRightTrigger) {
          self.lastRightTrigger = bound1;
          const connection2 = self.connection;
          const result1 = connection2.sendControllerTrigger(self.sessionId, false, bound1);
        }
        let num5 = tmp20.axes[0];
        if (num5 == null) {
          num5 = 0;
        }
        const bound2 = Math.max(-32768, Math.min(32767, Math.round(32767 * num5)));
        let num8 = tmp20.axes[1];
        if (num8 == null) {
          num8 = 0;
        }
        const _Math = Math;
        const _Math2 = Math;
        const _Math3 = Math;
        const bound3 = Math.max(-32768, Math.min(32767, Math.round(32767 * -num8)));
        if (!tmp7) {
          items = [bound2, bound3];
          self.lastLeftStick = items;
          const connection3 = self.connection;
          connection3.sendControllerStick(self.sessionId, true, bound2, bound3);
        }
        let num9 = tmp20.axes[2];
        if (num9 == null) {
          num9 = 0;
        }
        const bound4 = Math.max(-32768, Math.min(32767, Math.round(32767 * num9)));
        let num10 = tmp20.axes[3];
        if (num10 == null) {
          num10 = 0;
        }
        const _Math4 = Math;
        const _Math5 = Math;
        const _Math6 = Math;
        const bound5 = Math.max(-32768, Math.min(32767, Math.round(32767 * -num10)));
        if (!tmp14) {
          const items1 = [bound4, bound5];
          self.lastRightStick = items1;
          const connection4 = self.connection;
          connection4.sendControllerStick(self.sessionId, false, bound4, bound5);
        }
        tmp14 = bound4 === self.lastRightStick[0] && bound5 === self.lastRightStick[1];
        tmp7 = bound2 === self.lastLeftStick[0] && bound3 === self.lastLeftStick[1];
      }
    }
  }
};
prototype["_releaseGamepad"] = function _releaseGamepad() {
  const self = this;
  if (this.isGamepadCaptured) {
    const _window = window;
    const removed = window.removeEventListener("gamepadconnected", self.gamepadConnectedHandler);
    const _window2 = window;
    const removed1 = window.removeEventListener("gamepaddisconnected", self.gamepadDisconnectedHandler);
    if (null != self.gamepadIndex) {
      self._unplugGamepad();
    }
    self.isGamepadCaptured = false;
  }
};
prototype["shutdown"] = function shutdown() {
  const self = this;
  if (!this.isShutdown) {
    const endReason = self.endReason;
    if (null == self.holdStarted) {
      let str = "rejected_unknown";
      if ("remote_drop_unknown" !== endReason) {
        let str3 = "cancelled";
        if ("connection_lost" === endReason) {
          str3 = "disconnected";
        }
        str = str3;
      }
      const obj2 = { outcome: str };
      PtcAnalytics.trackPtcAction(self.analytics, "grab_resolved", obj2);
    } else {
      const obj4 = { reason: endReason };
      PtcAnalytics.trackPtcAction(self.analytics, "control_released", obj4);
      const obj6 = {};
      const merged = Object.assign(self.analytics);
      const _Math = Math;
      const _performance = performance;
      obj6.duration_ms = Math.round(performance.now() - self.holdStarted);
      obj6.end_reason = endReason;
      AnalyticsUtilsDefault.track(AnalyticEvents.PASS_THE_CONTROLLER_CONTROL_ENDED, obj6);
    }
  }
  self.isShutdown = true;
  self._releaseGamepad();
  const logger = self.logger;
  logger.log("Sending drop to " + self._host);
  const connection = self.connection;
  connection.sendDrop(self.sessionId);
  self._releaseMouse();
  const removed = document.removeEventListener("keydown", self.keyHandler, true);
  const removed1 = document.removeEventListener("keyup", self.keyHandler, true);
  const connection2 = self.connection;
  connection2.off(InputEvent.InputEvent.Connect, self.connectHandler);
  const connection3 = self.connection;
  connection3.off(InputEvent.InputEvent.GrabAllow, self.grabAllowHandler);
  const connection4 = self.connection;
  connection4.off(InputEvent.InputEvent.Drop, self.releaseHandler);
  const connection5 = self.connection;
  connection5.off(InputEvent.InputEvent.Disconnect, self.disconnectHandler);
};

export default InputGuest;
