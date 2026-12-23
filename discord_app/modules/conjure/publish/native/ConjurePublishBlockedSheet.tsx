// discord_app/modules/conjure/publish/native/ConjurePublishBlockedSheet.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import ActionSheetActionCreators from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import conjurePublishBlockedReason from "../conjurePublishBlockedReason.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import ActionSheetStore from "../../../action_sheet/native/ActionSheetStore.tsx";

const ActionSheetActionCreatorsDefault = ActionSheetActionCreators;

require = fn;
function ConjurePublishBlockedSheet(onConfirm) {
  onConfirm = onConfirm.onConfirm;
  ({ reason, override } = onConfirm);
  const tmp = closure_8();
  const tmp2 = onConfirm;
  const conjurePublishBlockedCopy = onConfirm(11046).getConjurePublishBlockedCopy(reason, override);
  const obj2 = {
    header: closure_5(onConfirm(7815).BottomSheetTitleHeader, { title: conjurePublishBlockedCopy.title }),
    children: null,
  };
  const obj4 = { style: tmp.content, children: null };
  items = [
    closure_5(onConfirm(5923).Text, {
      variant: "body-md/normal",
      color: "text-muted",
      children: conjurePublishBlockedCopy.body,
    }),
    closure_5(onConfirm(5937).Button, {
      variant: "primary",
      text: conjurePublishBlockedCopy.action,
      onPress() {
        ActionSheetActionCreatorsDefault.hideActionSheet(ConjurePublishBlockedSheet);
        if (onConfirm != null) {
          onConfirm();
        }
      },
    }),
  ];
  let tmp5Result = null;
  if (null != conjurePublishBlockedCopy.cancel) {
    function close() {
      ActionSheetActionCreatorsDefault.hideActionSheet(ConjurePublishBlockedSheet);
    }
    const obj7 = { variant: "secondary", text: conjurePublishBlockedCopy.cancel, onPress: close };
    tmp5Result = closure_5(tmp2(5937).Button, obj7);
  }
  items[2] = tmp5Result;
  obj4.children = items;
  obj2.children = closure_6(View, obj4);
  return closure_5(onConfirm(7874).ActionSheet, obj2);
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
ConjurePublishBlockedSheet = "ConjurePublishBlockedSheet";
const createStyles = fn(5396);
let obj2 = { content: { gap: nativeDefault.space.PX_16 } };
let closure_8 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/publish/native/ConjurePublishBlockedSheet.tsx");

export default function showConjurePublishBlockedSheet(reason, override, onConfirm) {
  const obj2 = {
    key: ConjurePublishBlockedSheet,
    content: hasOwnProperty(ConjurePublishBlockedSheet, { reason, override, onConfirm }),
    stackingBehavior: null,
  };
  let str = "replaceTopSheet";
  if (reason === conjurePublishBlockedReason.ConjurePublishBlockedReason.PUBLISH_FAILED) {
    str = "replaceTopSheet";
    if (ActionSheetStore.getKey() !== ConjurePublishBlockedSheet) {
      str = "stack";
    }
  }
  obj2.stackingBehavior = str;
  ActionSheetActionCreators.showActionSheet(obj2);
  const obj3 = { reason, override, onConfirm };
}
export const CONJURE_PUBLISH_BLOCKED_SHEET_KEY = "ConjurePublishBlockedSheet";
