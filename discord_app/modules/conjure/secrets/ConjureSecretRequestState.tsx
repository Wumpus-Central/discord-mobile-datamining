// discord_app/modules/conjure/secrets/ConjureSecretRequestState.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4497 from "../intl/ConjureUntranslated.messages.js";
import conjureChatTurns from "../chat/conjureChatTurns.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
function isSecretsSavedMessage(content) {
  const trimmed = content.content.trim();
  const intl = util.intl;
  let tmp5 = trimmed === intl.string(_modDef4497.UGqnoV);
  if (!tmp5) {
    const intl2 = util.intl;
    tmp5 = trimmed === intl2.string(_modDef4497.sMQt5O);
  }
  return tmp5;
}
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/secrets/ConjureSecretRequestState.tsx");

export function secretRequestStatuses(memo, secrets) {
  let set1 = null;
  if (null != secrets) {
    const _Set = Set;
    const found = secrets.filter((set) => set.set);
    set1 = new Set(found.map((name) => name.name));
  }
  const map = new Map();
  new Set();
  let diff = memo.length - 1;
  let flag = false;
  let flag2 = false;
  if (0 <= diff) {
    while (true) {
      let tmp7 = memo[diff];
      let render_id = flag;
      let tmp10 = flag;
      let tmp11 = flag2;
      if (null != tmp7) {
        if ("user" !== tmp7.role) {
          let secretRequest = tmp7.secretRequest;
          let fields;
          if (secretRequest != null) {
            fields = secretRequest.fields;
          }
          if (fields == null) {
            fields = [];
          }
          tmp10 = render_id;
          tmp11 = flag2;
          if (0 !== fields.length) {
            let obj2 = conjureChatTurns;
            tmp10 = render_id;
            tmp11 = flag2;
            if (obj2.turnSettled(tmp7)) {
              set = tmp7.setupRequestCanceled;
              if (set) {
                let result = map.set(tmp7.render_id, "canceled");
                let tmp20 = fields[Symbol.iterator]();
              } else {
                if (render_id) {
                  if (null == set1) {
                    let result1 = map.set(tmp7.render_id, "pending");
                  }
                }
                if (render_id) {
                  if (null != set1) {
                    if (fields.every((name) => set1.has(name.name))) {
                      let result2 = map.set(tmp7.render_id, "received");
                    }
                  }
                }
                set = map.set;
                render_id = tmp7.render_id;
                if (!flag2) {
                  let result3 = set(render_id, "open");
                }
              }
              let str = "inactive";
              if (fields.some((name) => set2.has(name.name))) {
                str = "superseded";
              }
              let result4 = set(render_id, str);
            }
          }
        } else {
          let tmp12 = render_id;
          if (!render_id) {
            tmp12 = isSecretsSavedMessage(tmp7);
          }
          tmp10 = tmp12;
          tmp11 = flag2;
        }
      }
      while (true) {
        diff = diff - 1;
        flag = tmp10;
        flag2 = tmp11;
        if (0 <= diff) {
          break;
        } else {
          break label0;
        }
      }
    }
  }
  return map;
}
export function useSecretRequestStatusChanged(cardId, status) {
  closure_1 = status;
  [tmp2, tmp3] = noop.useState(() => {
    const obj = { cardId, status: null };
    let tmp = null;
    if ("pending" !== closure_1) {
      tmp = closure_1;
    }
    obj.status = tmp;
    return obj;
  });
  if (tmp2.cardId === cardId) {
    if (null == tmp2.status) {
      return flag;
    }
    flag = null != tmp2.status && status !== tmp2.status;
  }
  let obj = { cardId, status: null };
  let tmp5 = null;
  if ("pending" !== status) {
    tmp5 = status;
  }
  obj.status = tmp5;
  tmp3(obj);
  flag = false;
}