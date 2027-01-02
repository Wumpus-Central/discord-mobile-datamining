// discord_app/modules/conjure/dictation/useConjureDictation.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4499 from "../intl/ConjureUntranslated.messages.js";
import ConjurePlatformUtilsDefault from "../shared/ConjurePlatformUtils.native.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import UserStore from "../../../stores/UserStore.tsx";

require = fn;
const NativePermissionTypes = fn(6748).NativePermissionTypes;
const VoiceMessageConstants = fn(11493);
({ VOICE_RECORDING_MIN_DB: closure_8, WAVEFORM_WAVE_MAX_VALUE: closure_9 } = VoiceMessageConstants);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/dictation/useConjureDictation.tsx");

export function useConjureDictation(beginInsertion) {
  beginInsertion = beginInsertion.beginInsertion;
  const projectId = beginInsertion.projectId;
  const visible = beginInsertion.visible;
  _slicedToArray = undefined;
  noop = undefined;
  let callback1;
  items = [callback1];
  let enabled = beginInsertion(visible[8]).useStateFromStores(items, () => {
    const currentUser = callback1.getCurrentUser();
    let isStaffResult;
    if (currentUser != null) {
      isStaffResult = currentUser.isStaff();
    }
    return true === isStaffResult;
  });
  let obj = beginInsertion(visible[8]);
  const canOpenConjureMicrophone = beginInsertion(visible[9]).useCanOpenConjureMicrophone();
  const phase = _slicedToArray(noop.useState("idle"), 2);
  closure_3 = phase[1];
  _slicedToArray = noop.useRef(null);
  noop = noop.useRef([]);
  const getLevels = noop.useCallback(() => ref2.current, []);
  callback1 = noop.useCallback(() => {
    const current = ref.current;
    ref.current = null;
    if (current != null) {
      const closeMicrophone = current.closeMicrophone;
      if (closeMicrophone != null) {
        closeMicrophone();
      }
    }
    if (current != null) {
      const socket = current.socket;
      socket.close();
    }
    return current;
  }, []);
  const items1 = [callback1];
  const cancel = noop.useCallback(() => {
    const obj = callback1();
    if (null != obj) {
      closure_3("idle");
      obj.write("");
    }
  }, items1);
  const items2 = [cancel];
  const _confirm = noop.useCallback(() => {
    const current = ref.current;
    if (null != current) {
      if (null != current.closeMicrophone) {
        closure_3("finishing");
        const socket = current.socket;
        socket.finish(current.closeMicrophone());
      } else {
        cancel();
      }
    }
  }, items2);
  const items3 = [beginInsertion, projectId, callback1, _confirm];
  const items4 = [projectId, callback1];
  const start = noop.useCallback(() => {
    function stop(text) {
      if (ref.current === obj) {
        callback1();
        closure_3("idle");
        if (null != text) {
          obj = ConjurePlatformUtilsDefault;
          const obj2 = { text };
          obj.showToast(obj2);
        }
      }
    }
    closure_2 = function _listen() {
      let self = this;
      const tmp = asyncGeneratorStep(async () => {
        closure_0 = tmp3;
        await (function connect() {
          const self = this;
          const apply = closure_1_3.apply;
          if (typeof apply === "unknown") {
            let applyArgumentsResult = HermesBuiltin.applyArguments(self);
          } else {
            applyArgumentsResult = apply(self, arguments);
          }
          return applyArgumentsResult;
        })();
        if (1 === tmp7) {
          c2 = 0;
          const intl = current(1114).intl;
          closure_128_1(intl.string(stop(4499).pACKDR));
          c3 = 3;
        } else if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 !== 2) {
          c2 = 0;
        }
        return value;
      });
      dependencyMap = tmp;
      let apply = tmp.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    };
    closure_3 = async function _connect(listening) {
      if (c3 === 2) {
        c3 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp4 === 3) {
        if (listening === 1) {
          throw value;
        } else if (listening === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "Icon", done: null };
        }
      } else {
        try {
          c3 = 2;
          if (0 === c2) {
            if (listening === 1) {
              c3 = 3;
              throw value;
            } else if (listening === 2) {
              c3 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_1 = tmp5;
              let socket = tmp2;
              closure_128_0 = undefined;
              c2 = 1;
              c3 = 1;
              const obj5 = { value: stop(6755).requestPermission(constants.AUDIO), done: false };
              return obj5;
            }
          } else {
            if (1 === tmp5) {
              if (listening === 1) {
                c3 = 3;
                throw value;
              } else if (listening === 2) {
                c3 = 3;
                const obj6 = { value, done: true };
                return obj6;
              } else if (value) {
                if (ref.current === closure_129_0) {
                  c2 = 2;
                  c3 = 1;
                  const obj8 = {
                    value: current(11494).openConjureMicrophone((arg0) => {
                      current = ref2.current;
                      current.push(
                        (function levelOf(arg0) {
                          const int16Array = new Int16Array(arg0);
                          let num = 0;
                          while (tmp !== undefined) {
                            num = num + (tmp2 / 32768) ** 2;
                            continue;
                          }
                          return (
                            closure_1_9 * Math.max(0, 1 - (10 * Math.log10(num / int16Array.length)) / closure_1_8)
                          );
                        })(arg0),
                      );
                      socket = socket.socket;
                      socket.send(arg0);
                    }, _confirm),
                    done: false,
                  };
                  return obj8;
                }
              } else {
                closure_129_1(null);
              }
            } else if (2 === tmp5) {
              if (listening === 1) {
                c3 = 3;
                throw value;
              } else if (listening === 2) {
                c3 = 3;
                const obj9 = { value, done: true };
                return obj9;
              } else {
                closure_128_0 = value;
                if (ref.current !== closure_129_0) {
                  closure_128_0();
                }
                closure_129_0.closeMicrophone = closure_128_0;
                socket = closure_129_0.socket;
                c2 = 3;
                c3 = 1;
                const obj10 = { value: socket.open(), done: false };
                return obj10;
              }
            } else if (listening === 1) {
              c3 = 3;
              throw value;
            } else if (listening === 2) {
              c3 = 3;
              const obj = { value, done: true };
              return obj;
            }
            c3 = 3;
          }
        } catch (tmp27) {
          c3 = tmp;
          throw tmp27;
        }
      }
    };
    if (null == ref.current) {
      closure_5.current = [];
      const tmp4 = current();
      current = { write: tmp4, closeMicrophone: null, socket: null };
      let obj2 = {
        projectId: stop,
        onText: tmp4,
        onEnd: function end(arg0) {
          let stringResult = null;
          if ("finished" !== arg0) {
            if ("silence" === arg0) {
              const intl4 = util.intl;
              stringResult = intl4.string(_modDef4499["2GdJa/"]);
            } else if ("max_length" === arg0) {
              const intl3 = util.intl;
              stringResult = intl3.string(_modDef4499["+EEe/G"]);
            } else if ("ai_limit" === arg0) {
              const intl2 = util.intl;
              stringResult = intl2.string(_modDef4499.Z0hyNL);
            } else {
              const intl = util.intl;
              stringResult = intl.string(_modDef4499.RD6OfA);
            }
          }
          if (ref.current === obj) {
            callback1();
            closure_3("idle");
            if (null != stringResult) {
              obj = ConjurePlatformUtilsDefault;
              const obj2 = { text: stringResult };
              obj.showToast(obj2);
            }
          }
        },
      };
      const conjureDictationSocket = new beginInsertion(visible[10]).ConjureDictationSocket(obj2);
      current.socket = conjureDictationSocket;
      tmp.current = current;
      closure_3("listening");
      (function listen() {
        const self = this;
        const apply = closure_2.apply;
        if (typeof apply === "unknown") {
          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
        } else {
          applyArgumentsResult = apply(self, arguments);
        }
        return applyArgumentsResult;
      })();
    }
  }, items3);
  const layoutEffect = noop.useLayoutEffect(
    () => () => {
      if (null != callback1()) {
        closure_1_3("idle");
      }
    },
    items4,
  );
  const items5 = [visible, _confirm];
  const effect = noop.useEffect(() => {
    let tmp;
    if (visible) {
      tmp = _confirm;
    }
    return tmp;
  }, items5);
  if (enabled) {
    enabled = canOpenConjureMicrophone;
  }
  return { enabled, phase: phase[0], getLevels, start, confirm: _confirm, cancel };
}
