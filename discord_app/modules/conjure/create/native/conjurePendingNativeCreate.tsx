// discord_app/modules/conjure/create/native/conjurePendingNativeCreate.tsx
import createNonce from "../../../messages/createNonce.tsx";
import ConjureHomeTypes from "../../home/ConjureHomeTypes.tsx";
import ConjureChatActionCreators from "../../chat/ConjureChatActionCreators.tsx";
import createConjureProjectFromPromptDefault from "../createConjureProjectFromPrompt.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import UserStore from "../../../../stores/UserStore.tsx";
import ConjureComposerDraftStore from "../../chat/ConjureComposerDraftStore.tsx";
import Dispatcher from "../../../../Dispatcher.tsx";

require = fn;
function notify() {
  for (const item10005 of set) {
    let item10005Result = item10005();
    continue;
  }
}
function subscribe(arg0) {
  closure_0 = arg0;
  set.add(arg0);
  return () => {
    set.delete(closure_0);
  };
}
function restoreHomeDraft(draftPrompt) {
  if ("" === str.trim()) {
    ConjureChatActionCreators.setComposerDraft(ConjureHomeTypes.CONJURE_HOME_DRAFT_KEY, draftPrompt.draftPrompt);
    const obj = { prompt: null, files: null, onlyIfEmpty: null };
    ({ draftPrompt: obj2.prompt, files: obj2.files } = draftPrompt);
    obj.onlyIfEmpty = true;
    c13 = obj;
    const tmpResult = ConjureChatActionCreators;
  }
  str = ConjureComposerDraftStore.getDraft(ConjureHomeTypes.CONJURE_HOME_DRAFT_KEY);
}
function dropPendingEntry(projectId, cleanupTimer) {
  if (null != cleanupTimer.cleanupTimer) {
    const _clearTimeout = clearTimeout;
    clearTimeout(cleanupTimer.cleanupTimer);
  }
  map.delete(projectId);
  Dispatcher.dispatch({ type: "CONJURE_PROJECT_DELETE_SUCCESS", projectId });
}
let closure_19 = async function _uploadPickedFiles() {
  closure_2 = tmp4;
  closure_130_0 = closure_0;
  await Promise.all(closure_1.map((item) => closure_0(closure_2[8]).uploadConjurePickedFile(closure_1_0, item)));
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
function runCreate() {
  const self = this;
  const apply = closure_21.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_21 = async function _runCreate(arg0) {
  if (c8 === 2) {
    c8 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp4 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj3 = { value, done: true };
      return obj3;
    } else {
      return { value: "JSON", done: null };
    }
  } else {
    while (true) {
      c8 = 2;
      let tmp5 = c7;
      if (0 === c7) {
        if (arg0 === 1) {
          c8 = 3;
          throw value;
        } else if (arg0 === 2) {
          c8 = 3;
          let obj4 = { value, done: true };
          return obj4;
        } else {
          closure_4 = tmp;
          closure_3 = tmp2;
          closure_131_0 = _require;
          closure_131_3 = undefined;
          let draft;
          let followUps;
          closure_131_6 = undefined;
          closure_131_7 = undefined;
          let snapshot = _require.snapshot;
          let pendingId = snapshot.pendingId;
          let files = _require.files;
          closure_131_2 = files;
          c6 = 1;
          ({ guildId, prompt: _prompt, startedAt } = snapshot);
          ({ modelSettings, nonce } = _require);
          let obj5 = { guildId, modelSettings, prompt: _prompt, startedAt, optimisticNonce: nonce, upload: null };
          let fn;
          let tmp109 = createConjureProjectFromPromptDefault;
          if (files.length > 0) {
            fn = (arg0) =>
              (function uploadPickedFiles() {
                const self = this;
                const apply = closure_1_19.apply;
                if (typeof apply === "unknown") {
                  let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                } else {
                  applyArgumentsResult = apply(self, arguments);
                }
                return applyArgumentsResult;
              })(arg0, closure_1_2);
          }
          obj5.upload = fn;
          c7 = 2;
          c8 = 1;
          let obj6 = { value: tmp109(obj5), done: false };
          return obj6;
        }
      } else {
        if (1 === tmp5) {
          c6 = 0;
          closure_131_8 = UserStore;
          if (closure_132_14 !== closure_131_0.logoutsAtStart) {
            c8 = 3;
            return { value: "JSON", done: null };
          } else {
            let obj12 = closure_132_0(closure_132_2[9]);
            closure_131_7 = obj12.describeConjurePromptCreateFailure(closure_131_8);
            if (closure_131_0.abandoned) {
              let tmp73 = closure_132_17(closure_131_0, true);
              let tmp77 = closure_132_18(pendingId, closure_131_0);
              let obj7 = closure_132_1(closure_132_2[10]);
              let obj8 = { text: null, variant: "critical" };
              obj8.text = closure_131_7;
              let openResult = obj7.open("CONJURE_HOME_CREATE_FAILED", obj8);
              let tmp83 = closure_132_15();
              c8 = 3;
              return { value: "JSON", done: null };
            } else {
              let obj9 = {};
              let merged = Object.assign(closure_131_0.snapshot);
              obj9.status = "failed";
              obj9.error = closure_131_7;
              closure_131_0.snapshot = obj9;
              let tmp70 = closure_132_15();
              c8 = 3;
            }
          }
        } else if (2 === tmp5) {
          if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 0;
            c8 = 3;
            let obj10 = { value, done: true };
            return obj10;
          } else {
            closure_131_3 = value;
            if (closure_132_14 === closure_131_0.logoutsAtStart) {
              draft = closure_132_6.getDraft(pendingId);
              if ("" !== draft) {
                let obj = closure_132_0(closure_132_2[7]);
                let setComposerDraftResult = obj.setComposerDraft(closure_131_3, draft);
                let obj2 = closure_132_0(closure_132_2[7]);
                let setComposerDraftResult1 = obj2.setComposerDraft(pendingId, "");
              }
              let result = closure_132_11.set(pendingId, closure_131_3);
              followUps = closure_131_0.followUps;
              closure_131_0.followUps = [];
              closure_2 = followUps;
              let projectId = followUps[Symbol.iterator]();
              while (projectId !== undefined) {
                c6 = 2;
                closure_131_6 = tmp32;
                let tmp36 = closure_131_3;
                let content = closure_131_6.content;
                let attachments = closure_131_6.attachments;
                let tmp40;
                if (null != closure_131_6.inReplyTo) {
                  let obj11 = { inReplyTo: null };
                  obj11.inReplyTo = closure_131_6.inReplyTo;
                  tmp40 = obj11;
                }
                let tmp35Result = closure_132_8(tmp36, content, attachments, tmp40);
                c6 = 1;
                continue;
              }
              let obj13 = {};
              let merged1 = Object.assign(closure_131_0.snapshot);
              obj13.status = "created";
              obj13.projectId = closure_131_3;
              obj13.error = null;
              closure_131_0.snapshot = obj13;
              let tmp56 = closure_132_15();
              let _setTimeout = setTimeout;
              closure_131_0.cleanupTimer = setTimeout(() => {
                set.delete(projectId);
                set2.delete(projectId);
                projectId(closure_2[5]).dispatch({ type: "CONJURE_PROJECT_DELETE_SUCCESS", projectId });
              }, 60000);
              c6 = 0;
            }
          }
        } else {
          c6 = 1;
          projectId.return();
          throw UserStore;
        }
        c6 = 0;
        c8 = 3;
        return { value: "JSON", done: null };
      }
    }
  }
};
const ConjureConnectionStore = fn(8052);
({ optimisticMessageId: metroImportDefault, sendUserMessage: closure_8 } = ConjureConnectionStore);
let c9 = "pending:";
const map = new Map();
const map1 = new Map();
const set = new Set();
let c13 = null;
const logoutsAtStart = 0;
const subscription = Dispatcher.subscribe("LOGOUT", () => {
  closure_14 = closure_14 + 1;
  c13 = null;
  const values = map.values();
  const iter = values[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    if (null != nextResult.cleanupTimer) {
      let _clearTimeout = clearTimeout;
      let clearTimeoutResult = clearTimeout(tmp3.cleanupTimer);
    }
    continue;
  }
  map.clear();
  map1.clear();
  notify();
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/create/native/conjurePendingNativeCreate.tsx");

export function isPendingNativeCreateId(projectId) {
  return projectId.startsWith(c9);
}
export function isResolvedPendingNativeCreate(first3, projectId) {
  return map1.get(first3) === projectId;
}
export function startPendingNativeCreate(arg0) {
  ({ prompt: _prompt, draftPrompt } = arg0);
  let obj2;
  ({ guildId, modelSettings, files } = arg0);
  const nonce = obj2(11024).createNonce();
  const combined = "" + c9 + nonce;
  const timestamp = Date.now();
  const trimmed = _prompt.trim();
  let trimmed1 = trimmed;
  if (null != draftPrompt) {
    trimmed1 = draftPrompt.trim();
  }
  c13 = null;
  obj2 = {
    snapshot: {
      pendingId: combined,
      guildId,
      prompt: trimmed,
      startedAt: timestamp,
      status: "creating",
      projectId: null,
      error: null,
      retry() {
        if ("failed" === obj2.snapshot.status) {
          const obj = {};
          const merged = Object.assign(obj2.snapshot);
          obj.status = "creating";
          obj.error = null;
          obj2.snapshot = obj;
          notify();
          runCreate(obj2);
        }
      },
    },
    draftPrompt: trimmed1,
    modelSettings,
    files,
    nonce,
    followUps: [],
    abandoned: false,
    logoutsAtStart,
    cleanupTimer: null,
  };
  const result = map.set(combined, obj2);
  let obj = obj2(11024);
  const obj4 = {
    type: "CONJURE_CHAT_MESSAGE_APPEND",
    projectId: combined,
    content: trimmed,
    id: closure_7(nonce),
    userId: null,
    timestamp: null,
  };
  const currentUser = UserStore.getCurrentUser();
  let id;
  if (currentUser != null) {
    id = currentUser.id;
  }
  obj4.userId = id;
  const obj3 = Dispatcher;
  obj4.timestamp = new Date(timestamp).toISOString();
  obj3.dispatch(obj4);
  runCreate(obj2);
  return combined;
}
export function queuePendingNativeCreateFollowUp(c0, content, attachments, inReplyTo) {
  value = map.get(_require);
  if (null == value) {
    return tmp2;
  } else if (null != value.snapshot.projectId) {
    const projectId = value.snapshot.projectId;
    value = undefined;
    if (null != inReplyTo) {
      const obj = { inReplyTo };
      value = obj;
    }
    let flag = React5(projectId, content, attachments, value);
  } else {
    const followUps = value.followUps;
    const obj2 = { content, attachments, inReplyTo };
    followUps.push(obj2);
    const obj3 = {
      type: "CONJURE_CHAT_MESSAGE_APPEND",
      projectId: _require,
      content: content.trim(),
      id: null,
      userId: null,
      timestamp: null,
      inReplyTo: null,
    };
    const obj4 = Dispatcher;
    obj3.id = metroImportDefault(createNonce.createNonce());
    const currentUser = UserStore.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    obj3.userId = id;
    const _Date = Date;
    const date = new Date();
    obj3.timestamp = date.toISOString();
    obj3.inReplyTo = inReplyTo;
    obj4.dispatch(obj3);
    flag = true;
  }
}
export function abandonPendingNativeCreate(c1) {
  value = map.get(importDefault);
  let tmp2 = null != value;
  if (tmp2) {
    tmp2 = closure_14 === value.logoutsAtStart;
  }
  if (tmp2) {
    if ("failed" === value.snapshot.status) {
      {
        ConjureChatActionCreators.setComposerDraft(ConjureHomeTypes.CONJURE_HOME_DRAFT_KEY, value.draftPrompt);
        const obj5 = { prompt: null, files: null, onlyIfEmpty: null };
        ({ draftPrompt: obj3.prompt, files: obj3.files } = value);
        obj5.onlyIfEmpty = false;
        c13 = obj5;
      }
      if (null != value.cleanupTimer) {
        const _clearTimeout = clearTimeout;
        clearTimeout(value.cleanupTimer);
      }
      map.delete(importDefault);
      const obj7 = { type: "CONJURE_PROJECT_DELETE_SUCCESS", projectId: importDefault };
      Dispatcher.dispatch(obj7);
      notify();
    } else if ("creating" === value.snapshot.status) {
      value.abandoned = true;
    }
  }
}
export function peekRestoredNativeHomeDraft() {
  return c13;
}
export function clearRestoredNativeHomeDraft(result) {
  if (c13 === result) {
    c13 = null;
  }
}
export function subscribePendingNativeCreates(callback) {
  closure_0 = callback;
  set.add(callback);
  return () => {
    set.delete(closure_0);
  };
}
export function usePendingNativeCreate(projectId) {
  closure_0 = projectId;
  return noop.useSyncExternalStore(
    subscribe,
    () => {
      value = map.get(closure_0);
      let snapshot;
      if (value != null) {
        snapshot = value.snapshot;
      }
      if (snapshot == null) {
        snapshot = null;
      }
      return snapshot;
    },
    () => null,
  );
}
