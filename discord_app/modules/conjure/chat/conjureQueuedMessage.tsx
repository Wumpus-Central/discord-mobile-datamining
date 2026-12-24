// discord_app/modules/conjure/chat/conjureQueuedMessage.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4499 from "../intl/ConjureUntranslated.messages.js";
import shared from "../../../design/shared.tsx";
import conjureChatConnection from "conjureChatConnection.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import ConjureChatStore from "ConjureChatStore.tsx";

const require = globalThis.__r;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/chat/conjureQueuedMessage.tsx");

export function queuedMessageActionHandler(direct1, message, stateFromStores) {
  closure_0 = direct1;
  if ("user" === message.role) {
    if ("queued" === message.disposition) {
      if (null != message.user_id) {
        if (message.user_id === stateFromStores) {
          return (arg0) => conjureChatConnection.sendQueuedMessageAction(closure_0, message.id, arg0);
        }
      }
    }
  }
}
export function queuedUserMessages(arr) {
  items = arg1;
  if (arg1 === undefined) {
    items = [];
  }
  const found = arr.filter((role) => {
    let tmp = "user" === role.role;
    if (tmp) {
      tmp = "queued" === role.disposition;
    }
    return tmp;
  });
  let tmp2 = found;
  if (0 !== items.length) {
    const items1 = [];
    HermesBuiltin.arraySpread(items, HermesBuiltin.arraySpread(found, 0));
    tmp2 = items1;
  }
  return tmp2;
}
export function useConjureQueuedMessages(projectId) {
  _require = projectId;
  items = [ConjureChatStore];
  let items1 = [projectId];
  const stateFromStores = require("initialize").useStateFromStores(
    items,
    () => ConjureChatStore.getMessages(closure_0),
    items1,
  );
  const obj = require("initialize");
  const items2 = [ConjureChatStore];
  const items3 = [projectId];
  stateFromStores1 = require("initialize").useStateFromStores(
    items2,
    () => ConjureChatStore.getQueuedMessages(closure_0),
    items3,
  );
  const items4 = [stateFromStores, stateFromStores1];
  return noop.useMemo(() => {
    items = stateFromStores1;
    if (stateFromStores1 === undefined) {
      items = [];
    }
    const found = stateFromStores.filter((role) => {
      let tmp = "user" === role.role;
      if (tmp) {
        tmp = "queued" === role.disposition;
      }
      return tmp;
    });
    let tmp2 = found;
    if (0 !== items.length) {
      const items1 = [];
      HermesBuiltin.arraySpread(items, HermesBuiltin.arraySpread(found, 0));
      tmp2 = items1;
    }
    return tmp2;
  }, items4);
}
export function useAnnounceQueuedMessages(queued) {
  let current = queued;
  noop.useRef([]);
  items = [queued];
  const effect = noop.useEffect(() => {
    current = ref.current;
    ref.current = current;
    if (current.some((item) => !current.some((id) => id.id === item.id))) {
      const AccessibilityAnnouncer = shared.AccessibilityAnnouncer;
      const intl = util.intl;
      const obj = { count: arr.length };
      AccessibilityAnnouncer.announce(intl.formatToPlainString(_modDef4499.REnNUn, obj), "polite");
    }
    arr = current;
  }, items);
}
export function useConjureQueuedSteerable(projectId) {
  _require = projectId;
  items = [ConjureChatStore];
  const items1 = [projectId];
  return require("initialize").useStateFromStores(items, () => !ConjureChatStore.isSaving(closure_0), items1);
}
export function queuedPreview(arg0) {
  if (null != arg0[arg0.length - 1]) {
    if ("" !== tmp.content) {
      let content = tmp.content;
    } else {
      const intl = util.intl;
      content = intl.string(_modDef4499["07XimM"]);
    }
    return content;
  }
}
