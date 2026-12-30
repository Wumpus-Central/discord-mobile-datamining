// discord_app/modules/conjure/home/native/useConjureNativeHomeCreate.tsx
import conjurePendingNativeCreate from "../../create/native/conjurePendingNativeCreate.tsx";
import ConjureHomeTypes from "../ConjureHomeTypes.tsx";
import ConjureChatActionCreators from "../../chat/ConjureChatActionCreators.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/home/native/useConjureNativeHomeCreate.tsx");

export default function useConjureNativeHomeCreate(guildId) {
  guildId = guildId.guildId;
  let modelSettings = guildId.modelSettings;
  if (modelSettings === undefined) {
    modelSettings = null;
  }
  const onCreated = guildId.onCreated;
  const onResetComposer = guildId.onResetComposer;
  const onRestoreComposer = guildId.onRestoreComposer;
  let flag = guildId.composerReady;
  if (flag === undefined) {
    flag = true;
  }
  c7 = undefined;
  const context = onResetComposer.useContext(guildId(modelSettings[2]).NavigationContext);
  [tmp4, c7] = onCreated(onResetComposer.useState(false), 2);
  onResetComposer.useRef(false);
  onResetComposer.useRef(false);
  onResetComposer.useRef(false);
  onResetComposer.useRef(null);
  onResetComposer.useRef(onResetComposer);
  onResetComposer.useRef(onRestoreComposer);
  items = [onResetComposer, onRestoreComposer];
  const layoutEffect = onResetComposer.useLayoutEffect(() => {
    closure_12.current = onResetComposer;
    closure_13.current = onRestoreComposer;
  }, items);
  const items1 = [flag, context];
  const callback = onResetComposer.useCallback(() => {
    if (ref.current) {
      if (flag) {
        if (null == context) {
          const result = conjurePendingNativeCreate.peekRestoredNativeHomeDraft();
          let tmp6 = null != result;
          if (tmp6) {
            const current = ref6.current;
            let currentResult;
            if (current != null) {
              currentResult = current(result.prompt, result.files, result.onlyIfEmpty);
            }
            tmp6 = currentResult;
          }
          if (tmp6) {
            const result1 = conjurePendingNativeCreate.clearRestoredNativeHomeDraft(result);
            const tmp3Result = conjurePendingNativeCreate;
          }
        }
      }
    }
  }, items1);
  const callback1 = onResetComposer.useCallback(() => {
    if (ref3.current) {
      tmp.current = false;
      if (null != ref4.current) {
        const _clearTimeout = clearTimeout;
        clearTimeout(ref4.current);
        ref4.current = null;
      }
      closure_9.current = false;
      if (ref.current) {
        _undefined(false);
        const current = ref5.current;
        if (current != null) {
          current();
        }
      }
    }
  }, []);
  const effect = onResetComposer.useEffect(() => {
    closure_8.current = true;
    return () => {
      closure_1_8.current = false;
      if (null != ref.current) {
        const _clearTimeout = clearTimeout;
        clearTimeout(ref.current);
        ref.current = null;
      }
    };
  }, []);
  const items2 = [context, callback1, callback];
  const effect1 = onResetComposer.useEffect(() => {
    callback();
    closure_0 = guildId(modelSettings[3]).subscribePendingNativeCreates(callback);
    let addListenerResult;
    if (context != null) {
      addListenerResult = context.addListener("transitionEnd", () => {
        let current = ref.current;
        if (current) {
          current = !focused.isFocused();
        }
        if (current) {
          callback1();
        }
      });
    }
    modelSettings = addListenerResult;
    if (context != null) {
      context.addListener("focus", () => {
        if (ref.current) {
          callback1();
        }
        callback();
      });
    }
    return () => {
      closure_0();
      if (addListenerResult != null) {
        addListenerResult();
      }
      if (addListenerResult1 != null) {
        addListenerResult1();
      }
    };
  }, items2);
  let obj = { sending: tmp4, handleSend: null };
  const items3 = [guildId, modelSettings, onCreated, callback1];
  obj.handleSend = onResetComposer.useCallback((str, files) => {
    if (ref2.current) {
      return Promise.resolve(false);
    } else {
      ref2.current = true;
      _undefined(true);
      ConjureChatActionCreators.setComposerDraft(ConjureHomeTypes.CONJURE_HOME_DRAFT_KEY, "");
      const obj2 = { guildId, modelSettings, prompt: null, files: null };
      const startPendingNativeCreate = conjurePendingNativeCreate.startPendingNativeCreate;
      obj2.prompt = "".trim();
      obj2.files = files;
      if (ref.current) {
        closure_10.current = true;
        onCreated(tmp12);
        const _setTimeout = setTimeout;
        closure_11.current = setTimeout(callback1, 8000);
      } else {
        ref2.current = false;
        _undefined(false);
      }
      return Promise.resolve(false);
    }
  }, items3);
  return obj;
}
