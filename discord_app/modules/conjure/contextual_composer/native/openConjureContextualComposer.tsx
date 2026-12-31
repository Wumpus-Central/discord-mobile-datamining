// discord_app/modules/conjure/contextual_composer/native/openConjureContextualComposer.tsx
import ActionSheetActionCreators from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import ConjureContextualComposerSheet from "ConjureContextualComposerSheet.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import ActionSheetStore from "../../../action_sheet/native/ActionSheetStore.tsx";

const ConjureContextualComposerSheetDefault = ConjureContextualComposerSheet;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/conjure/contextual_composer/native/openConjureContextualComposer.tsx",
);

export default function openConjureContextualComposer(target) {
  const length = ActionSheetStore.getStack().length;
  let str = "replaceAll";
  if (length < 3) {
    let str2 = "stack";
    if (2 === length) {
      str2 = "replaceTopSheet";
    }
    str = str2;
  }
  const obj2 = {
    key: ConjureContextualComposerSheet.CONJURE_CONTEXTUAL_COMPOSER_SHEET_KEY,
    content: jsx(ConjureContextualComposerSheetDefault, { target }),
    stackingBehavior: str,
  };
  ActionSheetActionCreators.showActionSheet(obj2);
}
