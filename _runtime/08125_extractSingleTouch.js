// _runtime/08125_extractSingleTouch.js
import _mod17 from "metro/00017__.js";
import playTouchSound from "08126_playTouchSound.js";

const Platform = _mod17.Platform;
let closure_2 = { top: 20, left: 20, right: 20, bottom: 30 };
const NOT_RESPONDER = "NOT_RESPONDER";
const RESPONDER_INACTIVE_PRESS_IN = "RESPONDER_INACTIVE_PRESS_IN";
const RESPONDER_ACTIVE_PRESS_IN = "RESPONDER_ACTIVE_PRESS_IN";
const RESPONDER_ACTIVE_LONG_PRESS_IN = "RESPONDER_ACTIVE_LONG_PRESS_IN";
const ERROR = "ERROR";
let dependencyMap = { RESPONDER_ACTIVE_PRESS_OUT: true, RESPONDER_ACTIVE_PRESS_IN: true };
dependencyMap = {
  RESPONDER_INACTIVE_PRESS_IN: true,
  RESPONDER_ACTIVE_PRESS_IN: true,
  RESPONDER_ACTIVE_LONG_PRESS_IN: true,
};
const dependencyMap2 = { RESPONDER_ACTIVE_LONG_PRESS_IN: true };
const DELAY = "DELAY";
const RESPONDER_GRANT = "RESPONDER_GRANT";
const RESPONDER_RELEASE = "RESPONDER_RELEASE";
const RESPONDER_TERMINATED = "RESPONDER_TERMINATED";
const ENTER_PRESS_RECT = "ENTER_PRESS_RECT";
const LEAVE_PRESS_RECT = "LEAVE_PRESS_RECT";
const LONG_PRESS_DETECTED = "LONG_PRESS_DETECTED";
let closure_18 = {
  NOT_RESPONDER: {
    DELAY: "ERROR",
    RESPONDER_GRANT: "RESPONDER_INACTIVE_PRESS_IN",
    RESPONDER_RELEASE: "ERROR",
    RESPONDER_TERMINATED: "ERROR",
    ENTER_PRESS_RECT: "ERROR",
    LEAVE_PRESS_RECT: "ERROR",
    LONG_PRESS_DETECTED: "ERROR",
  },
  RESPONDER_INACTIVE_PRESS_IN: {
    DELAY: "RESPONDER_ACTIVE_PRESS_IN",
    RESPONDER_GRANT: "ERROR",
    RESPONDER_RELEASE: "NOT_RESPONDER",
    RESPONDER_TERMINATED: "NOT_RESPONDER",
    ENTER_PRESS_RECT: "RESPONDER_INACTIVE_PRESS_IN",
    LEAVE_PRESS_RECT: "RESPONDER_INACTIVE_PRESS_OUT",
    LONG_PRESS_DETECTED: "ERROR",
  },
  RESPONDER_INACTIVE_PRESS_OUT: {
    DELAY: "RESPONDER_ACTIVE_PRESS_OUT",
    RESPONDER_GRANT: "ERROR",
    RESPONDER_RELEASE: "NOT_RESPONDER",
    RESPONDER_TERMINATED: "NOT_RESPONDER",
    ENTER_PRESS_RECT: "RESPONDER_INACTIVE_PRESS_IN",
    LEAVE_PRESS_RECT: "RESPONDER_INACTIVE_PRESS_OUT",
    LONG_PRESS_DETECTED: "ERROR",
  },
  RESPONDER_ACTIVE_PRESS_IN: {
    DELAY: "ERROR",
    RESPONDER_GRANT: "ERROR",
    RESPONDER_RELEASE: "NOT_RESPONDER",
    RESPONDER_TERMINATED: "NOT_RESPONDER",
    ENTER_PRESS_RECT: "RESPONDER_ACTIVE_PRESS_IN",
    LEAVE_PRESS_RECT: "RESPONDER_ACTIVE_PRESS_OUT",
    LONG_PRESS_DETECTED: "RESPONDER_ACTIVE_LONG_PRESS_IN",
  },
  RESPONDER_ACTIVE_PRESS_OUT: {
    DELAY: "ERROR",
    RESPONDER_GRANT: "ERROR",
    RESPONDER_RELEASE: "NOT_RESPONDER",
    RESPONDER_TERMINATED: "NOT_RESPONDER",
    ENTER_PRESS_RECT: "RESPONDER_ACTIVE_PRESS_IN",
    LEAVE_PRESS_RECT: "RESPONDER_ACTIVE_PRESS_OUT",
    LONG_PRESS_DETECTED: "ERROR",
  },
  RESPONDER_ACTIVE_LONG_PRESS_IN: {
    DELAY: "ERROR",
    RESPONDER_GRANT: "ERROR",
    RESPONDER_RELEASE: "NOT_RESPONDER",
    RESPONDER_TERMINATED: "NOT_RESPONDER",
    ENTER_PRESS_RECT: "RESPONDER_ACTIVE_LONG_PRESS_IN",
    LEAVE_PRESS_RECT: "RESPONDER_ACTIVE_LONG_PRESS_OUT",
    LONG_PRESS_DETECTED: "RESPONDER_ACTIVE_LONG_PRESS_IN",
  },
  RESPONDER_ACTIVE_LONG_PRESS_OUT: {
    DELAY: "ERROR",
    RESPONDER_GRANT: "ERROR",
    RESPONDER_RELEASE: "NOT_RESPONDER",
    RESPONDER_TERMINATED: "NOT_RESPONDER",
    ENTER_PRESS_RECT: "RESPONDER_ACTIVE_LONG_PRESS_IN",
    LEAVE_PRESS_RECT: "RESPONDER_ACTIVE_LONG_PRESS_OUT",
    LONG_PRESS_DETECTED: "ERROR",
  },
  ERROR: {
    DELAY: "NOT_RESPONDER",
    RESPONDER_GRANT: "RESPONDER_INACTIVE_PRESS_IN",
    RESPONDER_RELEASE: "NOT_RESPONDER",
    RESPONDER_TERMINATED: "NOT_RESPONDER",
    ENTER_PRESS_RECT: "NOT_RESPONDER",
    LEAVE_PRESS_RECT: "NOT_RESPONDER",
    LONG_PRESS_DETECTED: "NOT_RESPONDER",
  },
};
function extractSingleTouch(arg0) {}
function isMeasurable(arg0) {}
let pressInLocation = {
  componentWillUnmount() {
    const self = this;
    if (this.touchableDelayTimeout) {
      const _clearTimeout = clearTimeout;
      clearTimeout(self.touchableDelayTimeout);
    }
    if (self.longPressDelayTimeout) {
      const _clearTimeout2 = clearTimeout;
      clearTimeout(self.longPressDelayTimeout);
    }
    if (self.pressOutDelayTimeout) {
      const _clearTimeout3 = clearTimeout;
      clearTimeout(self.pressOutDelayTimeout);
    }
  },
  touchableGetInitialState() {
    return { touchable: { touchState: "t", responderID: 0 } };
  },
  touchableHandleStartShouldSetResponder(arg0) {
    const onStartShouldSetResponder = this.props.onStartShouldSetResponder;
    if (onStartShouldSetResponder) {
      let result = onStartShouldSetResponder(arg0);
    } else {
      result = !tmp.props.disabled;
    }
    return result;
  },
  touchableHandleResponderTerminationRequest(arg0) {
    const onResponderTerminationRequest = this.props.onResponderTerminationRequest;
    if (onResponderTerminationRequest) {
      let result = onResponderTerminationRequest(arg0);
    } else {
      result = !tmp.props.rejectResponderTermination;
    }
    return result;
  },
  touchableLongPressCancelsPress() {
    return true;
  },
  touchableHandleResponderGrant(persist) {
    const self = this;
    closure_0 = persist;
    const onResponderGrant = this.props.onResponderGrant;
    if (onResponderGrant) {
      return onResponderGrant(persist);
    } else {
      persist.persist();
      if (self.pressOutDelayTimeout) {
        const _clearTimeout = clearTimeout;
        clearTimeout(self.pressOutDelayTimeout);
      }
      self.pressOutDelayTimeout = null;
      self.state.touchable.touchState = NOT_RESPONDER;
      self.state.touchable.responderID = persist.currentTarget;
      self._receiveSignal(RESPONDER_GRANT, persist);
      const _Math = Math;
      const bound = Math.max(self.touchableGetHighlightDelayMS(), 0);
      const _isNaN = isNaN;
      let num2 = 130;
      if (!isNaN(bound)) {
        num2 = bound;
      }
      if (0 !== num2) {
        const _setTimeout = setTimeout;
        self.touchableDelayTimeout = setTimeout(() => self._handleDelay(closure_0), num2);
      } else {
        self._handleDelay(persist);
      }
      const _Math2 = Math;
      const bound1 = Math.max(self.touchableGetLongPressDelayMS(), 10);
      const _isNaN2 = isNaN;
      let num4 = 370;
      if (!isNaN(bound1)) {
        num4 = bound1;
      }
      const _setTimeout2 = setTimeout;
      self.longPressDelayTimeout = setTimeout(() => self._handleLongDelay(closure_0), num4 + num2);
    }
  },
  touchableHandleResponderRelease(arg0) {
    const self = this;
    const onResponderRelease = this.props.onResponderRelease;
    if (onResponderRelease) {
      return onResponderRelease(arg0);
    } else {
      self.pressInLocation = null;
      self._receiveSignal(RESPONDER_RELEASE, arg0);
    }
  },
  touchableHandleResponderTerminate(arg0) {
    const self = this;
    const onResponderTerminate = this.props.onResponderTerminate;
    if (onResponderTerminate) {
      return onResponderTerminate(arg0);
    } else {
      self.pressInLocation = null;
      self._receiveSignal(RESPONDER_TERMINATED, arg0);
    }
  },
  touchableHandleResponderMove(nativeEvent) {
    const self = this;
    const onResponderMove = this.props.onResponderMove;
    if (onResponderMove) {
      return onResponderMove(nativeEvent);
    } else {
      ({ positionOnActivate, dimensionsOnActivate } = self.state.touchable);
      if (positionOnActivate) {
        if (dimensionsOnActivate) {
          const rect = self.touchableGetPressRectOffset();
          let num = rect.left;
          if (num == null) {
            num = 20;
          }
          let num2 = rect.top;
          if (num2 == null) {
            num2 = 20;
          }
          let num3 = rect.right;
          if (num3 == null) {
            num3 = 20;
          }
          let num4 = rect.bottom;
          if (num4 == null) {
            num4 = 20;
          }
          const rect2 = self.touchableGetHitSlop();
          let sum3 = num4;
          let tmp3 = num3;
          let tmp4 = num2;
          let tmp5 = num;
          if (rect2) {
            let num5 = rect2.top;
            const sum = num + (rect2.left || 0);
            if (!num5) {
              num5 = 0;
            }
            let num6 = rect2.right;
            const sum1 = num2 + num5;
            if (!num6) {
              num6 = 0;
            }
            let num7 = rect2.bottom;
            const sum2 = num3 + num6;
            if (!num7) {
              num7 = 0;
            }
            sum3 = num4 + num7;
            tmp3 = sum2;
            tmp4 = sum1;
            tmp5 = sum;
            const tmp6 = rect2.left || 0;
          }
          nativeEvent = nativeEvent.nativeEvent;
          if (typeof extractSingleTouch === "function") {
            ({ touches, changedTouches } = nativeEvent);
            let tmp11 = touches;
            if (touches) {
              tmp11 = touches.length > 0;
            }
            let tmp12 = changedTouches;
            if (changedTouches) {
              tmp12 = changedTouches.length > 0;
            }
            if (!tmp11) {
              if (tmp12) {
                let first = changedTouches[0];
              }
              let pageX = first;
              if (first) {
                pageX = first.pageX;
              }
              let pageY = first;
              if (first) {
                pageY = first.pageY;
              }
              if (self.pressInLocation) {
                if (
                  self._getDistanceBetweenPoints(pageX, pageY, self.pressInLocation.pageX, self.pressInLocation.pageY) >
                  10
                ) {
                  const result = self._cancelLongPressDelayTimeout();
                }
              }
              if (pageX > positionOnActivate.left - tmp5) {
                if (pageY > positionOnActivate.top - tmp4) {
                  if (pageX < positionOnActivate.left + dimensionsOnActivate.width + tmp3) {
                    if (pageY < positionOnActivate.top + dimensionsOnActivate.height + sum3) {
                      self._receiveSignal(ENTER_PRESS_RECT, nativeEvent);
                      if (tmp23) {
                        const result1 = self._cancelLongPressDelayTimeout();
                      }
                      tmp23 =
                        self.state.touchable.touchState === RESPONDER_INACTIVE_PRESS_IN &&
                        self.state.touchable.touchState !== RESPONDER_INACTIVE_PRESS_IN;
                    }
                  }
                }
              }
              const result2 = self._cancelLongPressDelayTimeout();
              self._receiveSignal(LEAVE_PRESS_RECT, nativeEvent);
            }
            if (tmp11) {
              nativeEvent = touches[0];
            }
            first = nativeEvent;
          } else {
            throw new TypeError("Trying to call a non-function");
          }
        }
      }
    }
  },
  touchableHandleFocus(arg0) {
    if (this.props.onFocus) {
      const props = tmp.props;
      props.onFocus(arg0);
    }
  },
  touchableHandleBlur(arg0) {
    if (this.props.onBlur) {
      const props = tmp.props;
      props.onBlur(arg0);
    }
  },
  touchableHandlePress(arg0) {
    const onPress = this.props.onPress;
    if (onPress) {
      onPress(arg0);
    }
  },
  touchableHandleActivePressIn(arg0) {
    const onPressIn = this.props.onPressIn;
    if (onPressIn) {
      onPressIn(arg0);
    }
  },
  touchableHandleActivePressOut(arg0) {
    const onPressOut = this.props.onPressOut;
    if (onPressOut) {
      onPressOut(arg0);
    }
  },
  touchableHandleLongPress(arg0) {
    const onLongPress = this.props.onLongPress;
    if (onLongPress) {
      onLongPress(arg0);
    }
  },
  touchableGetPressRectOffset() {
    return this.props.pressRetentionOffset || closure_2;
  },
  touchableGetHitSlop() {
    return this.props.hitSlop;
  },
  touchableGetHighlightDelayMS() {
    return this.props.delayPressIn || 0;
  },
  touchableGetLongPressDelayMS() {
    let num = this.props.delayLongPress;
    let num2 = 0;
    if (0 !== num) {
      if (!num) {
        num = 500;
      }
      num2 = num;
    }
    return num2;
  },
  touchableGetPressOutDelayMS() {
    return this.props.delayPressOut || 0;
  },
  _remeasureMetricsOnActivation() {
    const self = this;
    const responderID = this.state.touchable.responderID;
    if (null != responderID) {
      if (typeof isMeasurable === "function") {
        if (tmp) {
          responderID.measure(self._handleQueryLayout);
        } else {
          const root = self.root;
          if (typeof tmp5 === "function") {
            if (tmp2) {
              const root2 = self.root;
              root2.measure(self._handleQueryLayout);
            }
            tmp2 = null != root && typeof root === "object" && typeof root.measure === "function";
          } else {
            throw new TypeError("Trying to call a non-function");
          }
        }
        tmp = null != responderID && typeof responderID === "object" && typeof responderID.measure === "function";
      } else {
        throw new TypeError("Trying to call a non-function");
      }
    }
  },
  _handleQueryLayout(arg0, arg1, width, height, left, top) {
    let tmp = arg0;
    if (!arg0) {
      tmp = arg1;
    }
    if (!tmp) {
      tmp = width;
    }
    if (!tmp) {
      tmp = height;
    }
    if (!tmp) {
      tmp = left;
    }
    if (!tmp) {
      tmp = top;
    }
    if (tmp) {
      const self = this;
      const rect = { left, top };
      this.state.touchable.positionOnActivate = rect;
      const size = { width, height };
      this.state.touchable.dimensionsOnActivate = size;
    }
  },
  _handleDelay(arg0) {
    this.touchableDelayTimeout = null;
    this._receiveSignal(DELAY, arg0);
  },
  _handleLongDelay(arg0) {
    const self = this;
    this.longPressDelayTimeout = null;
    const touchState = this.state.touchable.touchState;
    let tmp = touchState !== RESPONDER_ACTIVE_PRESS_IN;
    if (tmp) {
      tmp = touchState !== RESPONDER_ACTIVE_LONG_PRESS_IN;
    }
    if (!tmp) {
      self._receiveSignal(LONG_PRESS_DETECTED, arg0);
    }
  },
  _receiveSignal(arg0, arg1) {
    const self = this;
    const touchState = this.state.touchable.touchState;
    let tmp = touchState;
    if (touchState) {
      tmp = closure_18[touchState][arg0];
    }
    if (this.state.touchable.responderID) {
      if (tmp) {
        if (tmp === ERROR) {
          const _Error2 = Error;
          const _HermesInternal2 = HermesInternal;
          const error = new Error(
            "Cannot transition from `" + touchState + "` with signal `" + arg0 + "` for responder",
          );
          throw error;
        } else if (touchState !== tmp) {
          const result = self._performSideEffectsForTransition(touchState, tmp, arg0, arg1);
          self.state.touchable.touchState = tmp;
        }
      } else {
        const _Error = Error;
        const _HermesInternal = HermesInternal;
        const error1 = new Error("Unrecognized signal `" + arg0 + "` or state `" + touchState + "` for responder");
        throw error1;
      }
    }
  },
  _cancelLongPressDelayTimeout() {
    const self = this;
    if (this.longPressDelayTimeout) {
      const _clearTimeout = clearTimeout;
      clearTimeout(self.longPressDelayTimeout);
    }
    self.longPressDelayTimeout = null;
  },
  _isHighlight(arg0) {
    let tmp = arg0 === RESPONDER_ACTIVE_PRESS_IN;
    if (!tmp) {
      tmp = arg0 === RESPONDER_ACTIVE_LONG_PRESS_IN;
    }
    return tmp;
  },
  _savePressInLocation(nativeEvent) {
    nativeEvent = nativeEvent.nativeEvent;
    if (typeof extractSingleTouch === "function") {
      ({ touches, changedTouches } = nativeEvent);
      let tmp = touches;
      if (touches) {
        tmp = touches.length > 0;
      }
      let tmp2 = changedTouches;
      if (changedTouches) {
        tmp2 = changedTouches.length > 0;
      }
      if (!tmp) {
        if (tmp2) {
          let first = changedTouches[0];
        }
        let pageX = first;
        if (first) {
          pageX = first.pageX;
        }
        let pageY = first;
        if (first) {
          pageY = first.pageY;
        }
        let locationX = first;
        if (first) {
          locationX = first.locationX;
        }
        let locationY = first;
        if (first) {
          locationY = first.locationY;
        }
        const self = this;
        pressInLocation = { pageX, pageY, locationX, locationY };
        this.pressInLocation = pressInLocation;
      }
      if (tmp) {
        nativeEvent = touches[0];
      }
      first = nativeEvent;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  },
  _getDistanceBetweenPoints(arg0, arg1, arg2, arg3) {
    const diff = arg0 - arg2;
    const diff1 = arg1 - arg3;
    return Math.sqrt(diff * diff + diff1 * diff1);
  },
  _performSideEffectsForTransition(arg0, arg1, arg2, arg3) {
    const self = this;
    const _isHighlightResult = this._isHighlight(arg0);
    let _isHighlightResult1 = this._isHighlight(arg1);
    let tmp3 = arg2 === RESPONDER_TERMINATED;
    if (!tmp3) {
      tmp3 = arg2 === RESPONDER_RELEASE;
    }
    if (tmp3) {
      const result = self._cancelLongPressDelayTimeout();
    }
    let tmp6 = arg0 === NOT_RESPONDER;
    if (tmp6) {
      tmp6 = arg1 === RESPONDER_INACTIVE_PRESS_IN;
    }
    if (!tmp6) {
      let tmp9 = !tmp8;
      if (!dependencyMap[arg0]) {
        tmp9 = dependencyMap[arg1];
      }
      tmp6 = tmp9;
    }
    if (tmp6) {
      const result1 = self._remeasureMetricsOnActivation();
    }
    let tmp12 = dependencyMap[arg0];
    if (tmp12) {
      tmp12 = arg2 === LONG_PRESS_DETECTED;
    }
    if (tmp12) {
      const result2 = self.touchableHandleLongPress(arg3);
    }
    if (_isHighlightResult1) {
      if (!_isHighlightResult) {
        self._startHighlight(arg3);
      }
      if (dependencyMap[arg0]) {
        if (arg2 === RESPONDER_RELEASE) {
          let tmp20 = !tmp33;
          if (dependencyMap2[arg0]) {
            tmp20 = self.props.onLongPress && self.touchableLongPressCancelsPress();
            const tmp19 = self.props.onLongPress && self.touchableLongPressCancelsPress();
          }
          let tmp22 = !tmp21;
          if (dependencyMap2[arg0]) {
            tmp22 = !tmp20;
          }
          if (tmp22) {
            if (!_isHighlightResult1) {
              _isHighlightResult1 = _isHighlightResult;
            }
            if (!_isHighlightResult1) {
              self._startHighlight(arg3);
              self._endHighlight(arg3);
            }
            if (!self.props.touchSoundDisabled) {
              playTouchSound.playTouchSound();
            }
            self.touchableHandlePress(arg3);
          }
        }
      }
      if (self.touchableDelayTimeout) {
        const _clearTimeout = clearTimeout;
        clearTimeout(self.touchableDelayTimeout);
      }
      self.touchableDelayTimeout = null;
    }
    let tmp16 = !_isHighlightResult1;
    if (!_isHighlightResult1) {
      tmp16 = _isHighlightResult;
    }
    if (tmp16) {
      self._endHighlight(arg3);
    }
  },
  _startHighlight(arg0) {
    this._savePressInLocation(arg0);
    const result = this.touchableHandleActivePressIn(arg0);
  },
  _endHighlight(arg0) {
    const self = this;
    closure_0 = arg0;
    let result = this.touchableGetPressOutDelayMS();
    if (result) {
      const _setTimeout = setTimeout;
      self.pressOutDelayTimeout = setTimeout(() => {
        const result = self.touchableHandleActivePressOut(closure_0);
      }, result);
    } else {
      const result1 = self.touchableHandleActivePressOut(arg0);
    }
  },
};
let closure_22 = Object.keys(pressInLocation);

export default (self) => {
  for (const item10007 of closure_22) {
    let tmp2 = obj[item10007];
    let obj = tmp2;
    if (typeof tmp2 === "function") {
      let bindResult = obj.bind(arg0);
    } else {
      bindResult = tmp2;
    }
    arg0[item10007] = bindResult;
    continue;
  }
  self.state = { touchable: { touchState: "t", responderID: 0 } };
};
