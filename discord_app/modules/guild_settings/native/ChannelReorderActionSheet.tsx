// discord_app/modules/guild_settings/native/ChannelReorderActionSheet.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import _modDef4991 from "ChannelReorder.messages.js";
import ActionSheetActionCreatorsDefault from "../../action_sheet/native/ActionSheetActionCreators.tsx";
import useIsScreenReaderEnabled from "../../a11y/native/useIsScreenReaderEnabled.native.tsx";
import setAccessibilityFocus from "../../a11y/native/setAccessibilityFocus.android.tsx";
import Text_Text from "../../../design/components/Text/native/Text.tsx";
import useMountEffect from "../../../hooks/useMountEffect.tsx";
import TableRow from "../../../design/components/TableRow/native/TableRow.native.tsx";
import TableRowGroup from "../../../design/components/TableRow/native/TableRowGroup.native.tsx";
import ActionSheet from "../../../design/components/Sheet/native/ActionSheet.native.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import ActionSheetStore from "../../action_sheet/native/ActionSheetStore.tsx";

require = fn;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
const createStyles = fn(5244);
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
  obj2.dismissAccessibilityLabel = intl.formatToPlainString(_modDef4991.E7pYdc, { name });
  let obj3 = { variant: "heading-lg/semibold", style: tmp.heading, children: null };
  if (title == null) {
    title = name;
  }
  obj3.children = title;
  items = [closure_4(Text_Text.Heading, obj3)];
  items[1] = closure_4(TableRowGroup.TableRowGroup, {
    hasIcons: false,
    children: options.map((action) => {
      action = action.action;
      ({ name, label } = action);
      return closure_1_4(
        TableRow.TableRow,
        {
          label,
          onPress() {
            ActionSheetActionCreatorsDefault.hideActionSheet(require);
            action();
          },
        },
        name,
      );
    }),
  });
  obj2.children = items;
  return closure_5(ActionSheet.ActionSheet, obj2);
}
