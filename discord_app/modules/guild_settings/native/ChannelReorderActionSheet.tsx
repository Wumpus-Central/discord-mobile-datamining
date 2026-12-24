// === Module 18891: ChannelReorderActionSheet ===

// Module 18891 (ChannelReorderActionSheet)
import nativeDefault from "native" /* 575 */;
import util from "util" /* 1114 */;
import _modDef5109 from "module_5109" /* 5109 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import useIsScreenReaderEnabled from "useIsScreenReaderEnabled" /* 5908 */;
import setAccessibilityFocus from "setAccessibilityFocus" /* 5918 */;
import Text_Text from "Text/Text" /* 5925 */;
import useMountEffect from "useMountEffect" /* 5934 */;
import TableRow from "TableRow" /* 7022 */;
import TableRowGroup from "TableRowGroup" /* 7113 */;
import ActionSheet from "ActionSheet" /* 7876 */;
import noop from "module_19" /* 19 */;
import ActionSheetStore from "ActionSheetStore" /* 5835 */;

require = fn;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
const createStyles = fn(5398);
let obj2 = { heading: { textAlign: "center", paddingVertical: nativeDefault.space.PX_16 } };
let closure_6 = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting("modules/guild_settings/native/ChannelReorderActionSheet.tsx");

export default function ChannelReorderActionSheet(arg0) {
  ({ sheetKey: require, name, title, options, returnRef: importDefault, onClose: dependencyMap } = arg0);
  const tmp = closure_6();
  const unmountEffect = useMountEffect.useUnmountEffect(() => {
    const isOpenResult = ActionSheetStore.isOpen();
    let isScreenReaderEnabled = !isOpenResult;
    if (!isOpenResult) {
      isScreenReaderEnabled = useIsScreenReaderEnabled.getIsScreenReaderEnabled();
    }
    if (isScreenReaderEnabled) {
      if (null != dependencyMap) {
        tmp5();
      } else {
        const obj3 = { ref, delay: 300 };
        const result = setAccessibilityFocus.setAccessibilityFocus(obj3);
      }
    }
  });
  let obj2 = { dismissAccessibilityLabel: null, children: null };
  const intl = util.intl;
  obj2.dismissAccessibilityLabel = intl.formatToPlainString(_modDef5109.E7pYdc, { name });
  let obj3 = { variant: "heading-lg/semibold", style: tmp.heading, children: null };
  if (title == null) {
    title = name;
  }
  obj3.children = title;
  items = [closure_4(Text_Text.Heading, obj3), ];
  items[1] = closure_4(TableRowGroup.TableRowGroup, {
    hasIcons: false,
    children: options.map((action) => {
      action = action.action;
      ({ name, label } = action);
      return closure_1_4(TableRow.TableRow, {
        label,
        onPress() {
          ActionSheetActionCreatorsDefault.hideActionSheet(require);
          action();
        }
      }, name);
    })
  });
  obj2.children = items;
  return closure_5(ActionSheet.ActionSheet, obj2);
};