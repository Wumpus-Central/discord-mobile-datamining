// discord_app/modules/conjure/managed_copy/native/ConjureManagedCopyStatus.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import Stack_Stack from "../../../../design/components/Stack/native/Stack.native.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import useConjureManagedCopy from "../useConjureManagedCopy.tsx";
import conjureManagedCopyStatusText from "../conjureManagedCopyStatusText.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

const useConjureManagedCopyDefault = useConjureManagedCopy;

require = fn;
const jsxProd = fn(21);
({ jsx: c3, jsxs: closure_4 } = jsxProd);
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/managed_copy/native/ConjureManagedCopyStatus.tsx");

export default function ConjureManagedCopyStatus(projectId) {
  projectId = projectId.projectId;
  const tmp3 = useConjureManagedCopyDefault(projectId);
  const conjureCopyLastSync = useConjureManagedCopy.useConjureCopyLastSync(projectId);
  ({ lastSync, manualPublish } = conjureCopyLastSync);
  if (null == tmp3) {
    return null;
  } else {
    const updatesPaused = tmp3.updatesPaused;
    let tmp7 = updatesPaused;
    if (!updatesPaused) {
      tmp7 = manualPublish;
    }
    const result = conjureManagedCopyStatusText.conjureCopySourceLine(tmp3, tmp7);
    if (!manualPublish) {
      let conjureCopySyncLineResult = conjureManagedCopyStatusText.conjureCopySyncLine(lastSync, updatesPaused, tmp6);
      const tmp4Result2 = conjureManagedCopyStatusText;
    } else {
      conjureCopySyncLineResult = null;
    }
    const obj2 = { spacing: nativeDefault.space.PX_4, children: null };
    const obj3 = { variant: "body-md/medium", color: "text-default", children: null };
    const intl = util.intl;
    obj3.children = intl.string(_modDef4499["+QBNDE"]);
    items = [React3(Text_Text.Text, obj3), ,];
    const obj4 = { variant: "body-sm/normal", color: "text-subtle", children: result };
    items[1] = React3(Text_Text.Text, obj4);
    let tmp11Result = null;
    if (null != conjureCopySyncLineResult) {
      if (updatesPaused) {
        let str = "text-muted";
      } else {
        let status;
        if (lastSync != null) {
          status = lastSync.status;
        }
        str = "text-feedback-critical";
      }
      const obj5 = { variant: "body-sm/normal", color: str, children: conjureCopySyncLineResult };
      tmp11Result = React3(Text_Text.Text, obj5);
    }
    items[2] = tmp11Result;
    obj2.children = items;
    return React4(Stack_Stack.Stack, obj2);
  }
}
