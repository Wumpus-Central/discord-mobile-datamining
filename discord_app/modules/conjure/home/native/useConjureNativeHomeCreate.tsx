// discord_app/modules/conjure/home/native/useConjureNativeHomeCreate.tsx
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import ConjureChatStore from "../../chat/ConjureChatStore.tsx";

const require = fn;
let closure_7 = async function _uploadPickedFiles() {
  closure_2 = tmp4;
  closure_130_0 = closure_0;
  await Promise.all(closure_1.map((item) => closure_0(closure_2[4]).uploadConjurePickedFile(closure_1_0, item)));
  return value.map((errorText) => {
    if ("errorText" in errorText) {
      const _Error = Error;
      const error = new Error(errorText.errorText);
      throw error;
    } else {
      return errorText;
    }
  });
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/home/native/useConjureNativeHomeCreate.tsx");

export default function useConjureNativeHomeCreate(guildId) {
  guildId = guildId.guildId;
  closure_0 = guildId;
  let modelSettings = guildId.modelSettings;
  if (modelSettings === undefined) {
    modelSettings = null;
  }
  const onCreated = guildId.onCreated;
  _slicedToArray = undefined;
  asyncGeneratorStep = undefined;
  noop = undefined;
  const tmp2 = _slicedToArray(noop.useState(false), 2);
  _slicedToArray = tmp2[1];
  [tmp4, c4] = noop.useState(null);
  noop = noop.useRef(false);
  const effect = noop.useEffect(() => {
    closure_5.current = true;
    return () => {
      closure_1_5.current = false;
    };
  }, []);
  closure_6 = noop.useRef(false);
  closure_0 = asyncGeneratorStep(async (guildId, modelSettings) => {
    c6 = 0;
    c7 = 0;
    c5 = 0;
    return (async (arg0, value) => {
      if (c7 === 2) {
        c7 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp8 === 3) {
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
          c7 = 2;
          if (0 === ref2) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_130_0 = guildId;
              closure_130_1 = modelSettings;
              closure_130_2 = undefined;
              closure_130_3 = undefined;
              if (ref2.current) {
                c7 = 3;
                return { value: false, done: true };
              } else {
                ref2.current = true;
                tmp4(true);
                tmp81(null);
                guildId(onCreated[5]).setComposerDraft(guildId(onCreated[6]).CONJURE_HOME_DRAFT_KEY, "");
                ref = 2;
                const obj4 = { guildId, modelSettings, prompt: null, upload: null };
                const obj9 = guildId(onCreated[5]);
                obj4.prompt = guildId.trim();
                let fn;
                if (arr.length > 0) {
                  fn = (arg0) => (function uploadPickedFiles() {
                    const self = this;
                    const apply = closure_1_7.apply;
                    if (typeof apply === "unknown") {
                      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                    } else {
                      applyArgumentsResult = apply(self, arguments);
                    }
                    return applyArgumentsResult;
                  })(arg0, modelSettings);
                }
                obj4.upload = fn;
                ref2 = 3;
                c7 = 1;
                const obj8 = { value: modelSettings(onCreated[7])(obj4), done: false };
                return obj8;
              }
            }
          } else if (1 === tmp9) {
            ref = 0;
            ref2.current = false;
            tmp4(false);
            throw tmp81;
          } else if (2 === tmp9) {
            ref = 1;
            closure_130_4 = tmp81;
            guildId(onCreated[5]).setComposerDraft(guildId(onCreated[6]).CONJURE_HOME_DRAFT_KEY, closure_130_0);
            const obj5 = guildId(onCreated[5]);
            closure_130_3 = guildId(onCreated[7]).describeConjurePromptCreateFailure(closure_130_4);
            if (ref.current) {
              tmp81(closure_130_3);
            } else {
              const obj10 = { text: closure_130_3, variant: "critical" };
              modelSettings(onCreated[8]).open("CONJURE_HOME_CREATE_FAILED", obj10);
              const obj7 = modelSettings(onCreated[8]);
            }
            ref = 0;
            ref2.current = false;
            tmp4(false);
            c7 = 3;
            const obj6 = guildId(onCreated[7]);
          } else if (3 === tmp9) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              ref = 0;
              ref2.current = false;
              tmp4(false);
              c7 = 3;
              const obj11 = { value, done: true };
              return obj11;
            } else {
              closure_130_2 = value;
              ref2 = 4;
              c7 = 1;
              const obj12 = {
                value: (function whenFirstPromptShown(arg0) {
                          closure_0 = arg0;
                          return new Promise((fn) => {
                            closure_0 = fn;
                            function check() { ... }
                            const timerId = setTimeout(function finish() { ... }, 10000);
                            closure_1_6.addChangeListener(check);
                            let messages = closure_1_6.getMessages(closure_0);
                            if (messages.some(/* F148169 */ function() { ... })) {
                              closure_1_6.removeChangeListener(check);
                              let _clearTimeout = clearTimeout;
                              clearTimeout(timerId);
                              fn();
                            }
                          });
                        })(closure_130_2),
                done: false
              };
              return obj12;
            }
          } else if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            ref = 0;
            ref2.current = false;
            tmp4(false);
            c7 = 3;
            const obj13 = { value, done: true };
            return obj13;
          } else {
            if (ref.current) {
              tmp6(closure_130_2);
            }
            ref = 0;
            ref2.current = false;
            tmp4(false);
            c7 = 3;
            const obj = { value: ref.current, done: true };
            return obj;
          }
        } catch (tmp81) {
          if (tmp5 === ref) {
            c7 = tmp3;
            throw tmp81;
          } else if (tmp2 === tmp83) {
            ref2 = tmp2;
          } else {
            ref2 = tmp;
          }
        }
      }
    })();
  });
  items = [guildId, modelSettings, onCreated];
  const tmp3 = _slicedToArray(noop.useState(null), 2);
  return {
    sending: tmp2[0],
    createError: tmp4,
    handleSend: noop.useCallback(function() {
      const self = this;
      const apply = closure_0.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    }, items)
  };
};