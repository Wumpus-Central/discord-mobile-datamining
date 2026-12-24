// discord_app/modules/conjure/chat/conjureAttachmentDrafts.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4499 from "../intl/ConjureUntranslated.messages.js";
import ConjureAttachmentTypes from "ConjureAttachmentTypes.tsx";
import conjureAttachmentRequests from "conjureAttachmentRequests.tsx";
import _objectWithoutProperties from "../../../../_runtime/metro/00109__objectWithoutProperties.js";
import Dispatcher_mod from "../../../Dispatcher.tsx";

require = fn;
function _toPropertyKey(obj) {
  let StringResult = obj;
  if (typeof obj === "object") {
    StringResult = obj;
    if (obj) {
      const _Symbol = Symbol;
      if (undefined !== obj[Symbol.toPrimitive]) {
        const call = tmp3.call;
        if (typeof call === "unknown") {
          let callResult = tmp3("string");
        } else {
          callResult = call(obj, "string");
        }
        StringResult = callResult;
        if (typeof callResult === "object") {
          const _TypeError = TypeError;
          const typeError = new TypeError("@@toPrimitive must return a primitive value.");
          throw typeError;
        }
      } else {
        const _String = String;
        StringResult = String(obj);
      }
    }
  }
  let text = StringResult;
  if (typeof StringResult !== "symbol") {
    text = `${tmp}`;
  }
  return text;
}
function getConjureAttachmentDrafts(substr, chat) {
  const tmp = zustandStore.getState().draftsByProject[substr];
  let tmp2;
  if (tmp != null) {
    tmp2 = tmp[chat];
  }
  if (tmp2 == null) {
    tmp2 = closure_7;
  }
  return tmp2;
}
function setDrafts(substr, chat, items) {
  const draftsByProject = zustandStore.getState().draftsByProject;
  const obj = { draftsByProject: null };
  const obj2 = {};
  const merged = Object.assign(draftsByProject);
  const obj3 = {};
  const merged1 = Object.assign(draftsByProject[substr]);
  obj3[chat] = items;
  obj2[substr] = obj3;
  obj.draftsByProject = obj2;
  zustandStore.setState(obj);
}
function discardDraft(projectId, item10010) {
  if (null != item10010.previewUrl) {
    const _URL = URL;
    URL.revokeObjectURL(item10010.previewUrl);
  }
  if (null != item10010.ref) {
    const result = conjureAttachmentRequests.deleteStagedAttachment(projectId, item10010.ref.id);
    result.catch(() => {});
  }
}
function discardProject(projectId, arg1) {
  const draftsByProject = zustandStore.getState().draftsByProject;
  if (null != draftsByProject[projectId]) {
    const _Object = Object;
    const values = Object.values(tmp2);
    const iter = values[Symbol.iterator]();
    let nextResult = iter.next();
    while (iter !== undefined) {
      if (nextResult == null) {
        nextResult = closure_7;
      }
      for (const item10017 of nextResult) {
        if (tmp) {
          let tmp14 = discardDraft(arg0, item10017);
        } else if (null != item10017.previewUrl) {
          let _URL = URL;
          let revokeObjectURLResult = URL.revokeObjectURL(item10017.previewUrl);
        }
        continue;
      }
      continue;
    }
    items = [projectId];
    const obj = { draftsByProject: _objectWithoutProperties(draftsByProject, items.map(_toPropertyKey)) };
    zustandStore.setState(obj);
  }
}
function takeConjureAttachmentRefs(projectId, chat) {
  const arr = getConjureAttachmentDrafts(projectId, chat);
  if (0 === arr.length) {
    return [];
  } else {
    const iter = arr[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      if (null != nextResult.previewUrl) {
        let _URL = URL;
        let revokeObjectURLResult = URL.revokeObjectURL(tmp7.previewUrl);
      }
      continue;
    }
    setDrafts(projectId, chat, closure_7);
    return arr.flatMap((ref) => {
      if (null != ref.ref) {
        items = [ref.ref];
        let items1 = items;
      } else {
        items1 = [];
      }
      return items1;
    });
  }
}
let closure_3 = ["converted"];
const sendUserMessage = fn(8038).sendUserMessage;
let closure_7 = [];
let c8 = 1;
const zustandStore = fn(5995).createZustandStore(() => ({ draftsByProject: {} }));
let Dispatcher = Dispatcher_mod;
const subscription = Dispatcher.subscribe("LOGOUT", () => {
  const keys = Object.keys(zustandStore.getState().draftsByProject);
  while (tmp2 !== undefined) {
    let tmp5 = discardProject(tmp3, { deleteFromWorker: true });
    continue;
  }
  tmp2 = keys[Symbol.iterator]();
});
let Dispatcher = Dispatcher_mod;
const subscription1 = Dispatcher.subscribe("CONJURE_PROJECT_DELETE_SUCCESS", (projectId) => {
  discardProject(projectId.projectId, { deleteFromWorker: false });
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/chat/conjureAttachmentDrafts.tsx");

export const ConjureAttachmentDraftStore = zustandStore;
export { getConjureAttachmentDrafts };
export function conjureAttachmentTooLargeText(contentType) {
  const intl = util.intl;
  const obj = { size: null };
  const obj2 = ConjureAttachmentTypes;
  obj.size = obj2.formatConjureAttachmentLimit(ConjureAttachmentTypes.conjureAttachmentLimit(contentType));
  return intl.formatToPlainString(_modDef4499.JZ59Bo, obj);
}
export function uploadConjureAttachment(arg0, size, name, contentType) {
  _require = contentType;
  if (obj.isConjureAttachmentWithinLimit(size.size, contentType)) {
    let tmpResult = tmp(11186);
    const result = tmpResult.uploadAttachmentBytes(arg0, size, name, contentType);
    let catchPromise = result.catch((error) => {
      if (error instanceof conjureAttachmentRequests.ConjureAttachmentTooLargeError) {
        const obj = { errorText: null };
        const intl = util.intl;
        const obj2 = { size: null };
        const tmpResult = ConjureAttachmentTypes;
        obj2.size = tmpResult.formatConjureAttachmentLimit(ConjureAttachmentTypes.conjureAttachmentLimit(closure_0));
        obj.errorText = intl.formatToPlainString(_modDef4499.JZ59Bo, obj2);
        return obj;
      } else {
        throw error;
      }
    });
  } else {
    let obj2 = { errorText: null };
    let intl = tmp(1114).intl;
    const obj3 = { size: null };
    const tmpResult3 = tmp(11145);
    obj3.size = tmpResult3.formatConjureAttachmentLimit(tmp(11145).conjureAttachmentLimit(contentType));
    obj2.errorText = intl.formatToPlainString(_modDef4499.JZ59Bo, obj3);
    catchPromise = Promise.resolve(obj2);
    const tmpResult4 = tmp(11145);
  }
  return catchPromise;
}
export function useConjureAttachmentDraftList(projectId, chat) {
  closure_0 = projectId;
  closure_1 = chat;
  return zustandStore.useState((arg0) => {
    let tmp2;
    if (arg0.draftsByProject[closure_0] != null) {
      tmp2 = tmp[closure_1];
    }
    if (tmp2 == null) {
      tmp2 = closure_7;
    }
    return tmp2;
  });
}
export function addConjureAttachmentDrafts(substr, chat, mapped) {
  closure_0 = substr;
  closure_1 = chat;
  if (0 !== mapped.length) {
    mapped = mapped.map((draft) => {
      const obj = { draft: null, upload: null };
      const obj2 = {};
      const merged = Object.assign(draft.draft);
      closure_8 = tmp2 + 1;
      obj2.localId = +closure_8;
      obj.draft = obj2;
      obj.upload = draft.upload;
      return obj;
    });
    items = [];
    HermesBuiltin.arraySpread(
      mapped.map((draft) => draft.draft),
      HermesBuiltin.arraySpread(getConjureAttachmentDrafts(substr, chat), 0),
    );
    setDrafts(substr, chat, items);
    for (const item10006 of mapped) {
      let upload = item10006.upload;
      let tmp10Result = tmp10(item10006.draft);
      continue;
    }
    const arraySpreadResult = HermesBuiltin.arraySpread(getConjureAttachmentDrafts(substr, chat), 0);
  }
}
export function removeConjureAttachmentDraft(id, chat, id) {
  closure_0 = id;
  const tmp = zustandStore.getState().draftsByProject[id];
  let tmp2;
  if (tmp != null) {
    tmp2 = tmp[chat];
  }
  if (tmp2 == null) {
    tmp2 = closure_7;
  }
  const found = tmp2.find((localId) => localId.localId === closure_0);
  if (null != found) {
    if (null != found.previewUrl) {
      const _URL = URL;
      URL.revokeObjectURL(found.previewUrl);
    }
    if (null != found.ref) {
      const result = conjureAttachmentRequests.deleteStagedAttachment(id, found.ref.id);
      result.catch(() => {});
    }
    const found1 = tmp2.filter((localId) => localId.localId !== closure_0);
    const draftsByProject = zustandStore.getState().draftsByProject;
    const obj3 = { draftsByProject: null };
    const obj4 = {};
    const merged = Object.assign(draftsByProject);
    const obj5 = {};
    const merged1 = Object.assign(draftsByProject[id]);
    obj5[chat] = found1;
    obj4[id] = obj5;
    obj3.draftsByProject = obj4;
    zustandStore.setState(obj3);
  }
}
export function clearConjureAttachmentDrafts(substr, chat) {
  const arr = getConjureAttachmentDrafts(substr, chat);
  if (0 !== arr.length) {
    for (const item10010 of arr) {
      let tmp4 = discardDraft(arg0, item10010);
      continue;
    }
    setDrafts(substr, chat, closure_7);
  }
}
export { takeConjureAttachmentRefs };
export function sendConjureCardReply(projectId, implementation_prompt, arg2) {
  let obj = arg2;
  if (arg2 === undefined) {
    obj = {};
  }
  ({ attachments, clarificationAnswers } = obj);
  if (attachments === undefined) {
    attachments = [];
  }
  const tmp = zustandStore.getState().draftsByProject[projectId];
  let chat;
  if (tmp != null) {
    chat = tmp.chat;
  }
  if (chat == null) {
    chat = closure_7;
  }
  if (chat.length > 0) {
    if (chat.every((status) => "ready" === status.status)) {
      let items1 = takeConjureAttachmentRefs(projectId, "chat");
    }
    items = [];
    HermesBuiltin.arraySpread(items1, HermesBuiltin.arraySpread(attachments, 0));
    const obj2 = { queueBehindTurn: true, clarificationAnswers };
    sendUserMessage(projectId, implementation_prompt, items, obj2);
  }
  items1 = [];
}
