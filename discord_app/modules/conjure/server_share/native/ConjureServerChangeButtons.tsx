// === Module 19451: ConjureServerChangeButtons ===

// Module 19451 (ConjureServerChangeButtons)
import openConjureMakePersonalAlertDefault from "openConjureMakePersonalAlert" /* 19453 */;
import showConjureProjectServerSheetDefault from "showConjureProjectServerSheet" /* 19456 */;
import noop from "module_19" /* 19 */;

const require = fn;
const jsxProd = fn(21);
({ jsx: c3, jsxs: closure_4 } = jsxProd);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/server_share/native/ConjureServerChangeButtons.tsx");

export default function ConjureServerChangeButtons(projectId) {
  projectId = projectId.projectId;
  ({ change, current, onReply } = projectId);
  dependencyMap = undefined;
  action = undefined;
  const iter = onReply(19452)(projectId, change);
  ({ project: c2, action } = iter);
  let done = iter.done;
  const keep_label = change.keep_label;
  let latest = current;
  if (!current) {
    latest = iter.latest;
  }
  let tmp2 = latest;
  if (latest) {
    tmp2 = null != action;
  }
  if (done == null) {
    let note = null;
    if (latest) {
      note = iter.note;
    }
    done = note;
  }
  if (null != done) {
    let tmp8 = null;
    if (tmp2) {
      let obj = { text: null, variant: "primary", disabled: null, onPress: null };
      ({ label: obj.text, disabled: obj.disabled } = action);
      obj.onPress = function onPress() {
        if (null != c2) {
          let kind;
          if (action != null) {
            kind = action.kind;
          }
          if ("remove_from_server" === kind) {
            const obj2 = { project: tmp };
            openConjureMakePersonalAlertDefault(obj2);
          } else {
            const obj = { projectId };
            showConjureProjectServerSheetDefault(obj);
          }
        }
      };
      tmp8 = action(tmp7(5776).Button, obj);
    }
    items = [tmp8, , ];
    let tmp10 = null;
    if (current) {
      tmp10 = null;
      if (tmp2) {
        tmp10 = null;
        if (null != keep_label) {
          tmp10 = null;
          if (null != onReply) {
            let obj2 = {
              text: keep_label,
              variant: "secondary",
              onPress() {
                          return onReply(keep_label);
                        }
            };
            tmp10 = action(tmp7(5776).Button, obj2);
          }
        }
      }
    }
    items[1] = tmp10;
    let tmp12 = null;
    if (null != done) {
      const obj3 = { variant: "body-sm/normal", color: "text-muted", children: done };
      tmp12 = action(tmp7(5762).Text, obj3);
    }
    const obj4 = { direction: "vertical", spacing: 8, children: null };
    items[2] = tmp12;
    obj4.children = items;
    let tmp6Result = keep_label(projectId(5761).Stack, obj4);
  } else {
    tmp6Result = null;
  }
  return tmp6Result;
};