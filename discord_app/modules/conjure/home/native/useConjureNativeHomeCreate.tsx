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
  const composePrompt = guildId.composePrompt;
  const onCreated = guildId.onCreated;
  const onResetComposer = guildId.onResetComposer;
  const onRestoreComposer = guildId.onRestoreComposer;
  let flag = guildId.composerReady;
  if (flag === undefined) {
    flag = true;
  }
  c8 = undefined;
  const context = onCreated.useContext(guildId(modelSettings[2]).NavigationContext);
  [tmp4, c8] = composePrompt(onCreated.useState(false), 2);
  onCreated.useRef(false);
  onCreated.useRef(false);
  onCreated.useRef(false);
  onCreated.useRef(null);
  onCreated.useRef(onResetComposer);
  onCreated.useRef(onRestoreComposer);
  items = [onResetComposer, onRestoreComposer];
  const layoutEffect = onCreated.useLayoutEffect(() => {
    closure_13.current = onResetComposer;
    closure_14.current = onRestoreComposer;
  }, items);
  const items1 = [flag, context];
  const callback = onCreated.useCallback(() => {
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
  const callback1 = onCreated.useCallback(() => {
    if (ref3.current) {
      tmp.current = false;
      if (null != ref4.current) {
        const _clearTimeout = clearTimeout;
        clearTimeout(ref4.current);
        ref4.current = null;
      }
      closure_10.current = false;
      if (ref.current) {
        _undefined(false);
        const current = ref5.current;
        if (current != null) {
          current();
        }
      }
    }
  }, []);
  const effect = onCreated.useEffect(() => {
    closure_9.current = true;
    return () => {
      closure_1_9.current = false;
      if (null != ref.current) {
        const _clearTimeout = clearTimeout;
        clearTimeout(ref.current);
        ref.current = null;
      }
    };
  }, []);
  const items2 = [context, callback1, callback];
  const effect1 = onCreated.useEffect(() => {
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
  const items3 = [guildId, modelSettings, composePrompt, onCreated, callback1];
  obj.handleSend = onCreated.useCallback((str, files) => {
    if (ref2.current) {
      return Promise.resolve(false);
    } else {
      ref2.current = true;
      _undefined(true);
      ConjureChatActionCreators.setComposerDraft(ConjureHomeTypes.CONJURE_HOME_DRAFT_KEY, "");
      const trimmed = str.trim();
      const obj2 = { guildId, modelSettings, prompt: null, draftPrompt: null, files: null };
      let tmp13 = trimmed;
      const startPendingNativeCreate = conjurePendingNativeCreate.startPendingNativeCreate;
      if (null != composePrompt) {
        tmp13 = composePrompt(trimmed);
      }
      obj2.prompt = tmp13;
      obj2.draftPrompt = trimmed;
      obj2.files = files;
      if (ref.current) {
        closure_11.current = true;
        onCreated(tmp15);
        const _setTimeout = setTimeout;
        closure_12.current = setTimeout(callback1, 8000);
      } else {
        ref2.current = false;
        _undefined(false);
      }
      return Promise.resolve(false);
    }
  }, items3);
  return obj;
}
