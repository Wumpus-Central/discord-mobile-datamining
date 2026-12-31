// === Module 11357: openConjureContextualComposer ===

// Module 11357 (openConjureContextualComposer)
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5835 */;
import ConjureContextualComposerSheet from "ConjureContextualComposerSheet" /* 11358 */;
import noop from "module_19" /* 19 */;
import ActionSheetStore from "ActionSheetStore" /* 5836 */;

const ConjureContextualComposerSheetDefault = ConjureContextualComposerSheet;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/contextual_composer/native/openConjureContextualComposer.tsx");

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
  const obj2 = { key: ConjureContextualComposerSheet.CONJURE_CONTEXTUAL_COMPOSER_SHEET_KEY, content: jsx(ConjureContextualComposerSheetDefault, { target }), stackingBehavior: str };
  ActionSheetActionCreators.showActionSheet(obj2);
};