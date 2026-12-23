// discord_app/modules/conjure/chat/native/ConjureNativeMarkdownTable.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef4497 from "../../intl/ConjureUntranslated.messages.js";
import ActionSheetActionCreators from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import BottomSheetTitleHeader from "../../../../design/components/Sheet/native/BottomSheetTitleHeader.native.tsx";
import ActionSheet from "../../../../design/components/Sheet/native/ActionSheet.native.tsx";
import conjureMarkup from "conjureMarkup.tsx";
import conjureMarkdownTables from "../conjureMarkdownTables.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
function NativeTableGrid(table) {
  table = table.table;
  let flag = table.expanded;
  if (flag === undefined) {
    flag = false;
  }
  const tmp = closure_10();
  closure_2 = tmp;
  items = [table];
  closure_3 = noop.useMemo(() => {
    const result = conjureMarkdownTables.estimateMarkdownTableColumnWidths(table);
    return result.map((flexBasis) => ({ flexBasis, flexGrow: flexBasis, flexShrink: 0 }));
  }, items);
  let obj = { style: tmp.table, children: null };
  let obj2 = { style: tmp.headerRow, children: null };
  const headers = table.headers;
  obj2.children = headers.map((item, index) => {
    items = [closure_2.cell, ,];
    let expandedCell;
    if (flag) {
      expandedCell = closure_2.expandedCell;
    }
    const obj = { style: items, children: null };
    items[1] = expandedCell;
    items[2] = closure_3[index];
    if ("center" === table.alignments[index]) {
      let alignCenter = closure_2.alignCenter;
    } else {
      alignCenter = "right" === tmp7 ? closure_2.alignRight : closure_2.alignLeft;
    }
    const obj2 = {
      variant: "body-sm/semibold",
      color: "text-strong",
      accessibilityRole: "header",
      selectable: true,
      style: alignCenter,
      children: null,
    };
    let str2 = "";
    if ("" !== item) {
      str2 = conjureMarkup.parseConjureMarkup(item, true, closure_9);
      const tmp5Result = conjureMarkup;
    }
    obj2.children = str2;
    obj.children = metroImportDefault(Text_Text.Text, obj2);
    return metroImportDefault(timestampProducer, obj, index);
  });
  const items1 = [closure_7(closure_6, obj2)];
  const rows = table.rows;
  items1[1] = rows.map((arr, index) => {
    items = [cell.bodyRow];
    let bodyRowLast;
    if (index === table.rows.length - 1) {
      bodyRowLast = cell.bodyRowLast;
    }
    items[1] = bodyRowLast;
    return metroImportDefault(
      timestampProducer,
      {
        style: items,
        children: arr.map((item, index) => {
          items = [cell.cell, ,];
          let expandedCell;
          if (flag) {
            expandedCell = cell.expandedCell;
          }
          const obj = { style: items, children: null };
          items[1] = expandedCell;
          items[2] = closure_1_3[index];
          if ("center" === alignments.alignments[index]) {
            let alignCenter = cell.alignCenter;
          } else {
            alignCenter = "right" === tmp7 ? cell.alignRight : cell.alignLeft;
          }
          const obj2 = {
            variant: "body-sm/normal",
            color: "text-default",
            selectable: true,
            style: alignCenter,
            children: null,
          };
          let str2 = "";
          if ("" !== item) {
            str2 = table(cell[8]).parseConjureMarkup(item, true, closure_2_9);
            const tmp5Result = table(cell[8]);
          }
          obj2.children = str2;
          obj.children = closure_2_7(table(cell[7]).Text, obj2);
          return closure_2_7(closure_2_6, obj, index);
        }),
      },
      index,
    );
  });
  obj.children = items1;
  return closure_8(closure_6, obj);
}
function ExpandedTableSheet(table) {
  const tmp = closure_10();
  const obj = { header: null, children: null };
  const obj2 = { title: null };
  const intl = util.intl;
  obj2.title = intl.string(_modDef4497.l4EE7R);
  obj.header = metroImportDefault(BottomSheetTitleHeader.BottomSheetTitleHeader, obj2);
  const obj3 = { style: tmp.sheetContent, children: null };
  const obj4 = {
    style: tmp.container,
    children: metroImportDefault(hasOwnProperty, {
      horizontal: true,
      nestedScrollEnabled: true,
      showsHorizontalScrollIndicator: true,
      persistentScrollbar: true,
      contentContainerStyle: tmp.scrollContent,
      children: metroImportDefault(NativeTableGrid, { table: table.table, expanded: true }),
    }),
  };
  obj3.children = metroImportDefault(timestampProducer, obj4);
  obj.children = metroImportDefault(timestampProducer, obj3);
  return metroImportDefault(ActionSheet.ActionSheet, obj);
}
get_ActivityIndicator = fn(17);
({ ScrollView: hasOwnProperty, View: closure_6 } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8 } = jsxProd);
let closure_9 = { allowList: false, allowHeading: false, allowLinks: true };
const createStyles = fn(5396);
let obj2 = {
  container: {
    position: "relative",
    borderRadius: nativeDefault.radii.sm,
    borderWidth: 1,
    borderColor: nativeDefault.colors.BORDER_MUTED,
    backgroundColor: nativeDefault.colors.BACKGROUND_MOD_MUTED,
    overflow: "hidden",
  },
  scrollContent: { minWidth: "100%" },
  table: { minWidth: "100%" },
  headerRow: null,
  bodyRow: null,
  bodyRowLast: null,
  cell: null,
  expandedCell: null,
  expandAction: null,
  sheetContent: null,
  alignLeft: null,
  alignCenter: null,
  alignRight: null,
};
let obj3 = {
  position: "relative",
  borderRadius: nativeDefault.radii.sm,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_MUTED,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_MUTED,
  overflow: "hidden",
};
obj2.headerRow = {
  flexDirection: "row",
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_NORMAL,
  borderBottomWidth: 1,
  borderBottomColor: nativeDefault.colors.BORDER_MUTED,
};
let obj4 = {
  flexDirection: "row",
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_NORMAL,
  borderBottomWidth: 1,
  borderBottomColor: nativeDefault.colors.BORDER_MUTED,
};
obj2.bodyRow = { flexDirection: "row", borderBottomWidth: 1, borderBottomColor: nativeDefault.colors.BORDER_SUBTLE };
obj2.bodyRowLast = { borderBottomWidth: 0 };
const obj5 = { flexDirection: "row", borderBottomWidth: 1, borderBottomColor: nativeDefault.colors.BORDER_SUBTLE };
obj2.cell = {
  paddingVertical: nativeDefault.space.PX_8,
  paddingHorizontal: nativeDefault.space.PX_10,
  justifyContent: "flex-start",
};
const obj6 = {
  paddingVertical: nativeDefault.space.PX_8,
  paddingHorizontal: nativeDefault.space.PX_10,
  justifyContent: "flex-start",
};
obj2.expandedCell = { paddingVertical: nativeDefault.space.PX_10, paddingHorizontal: nativeDefault.space.PX_12 };
const rect = { position: "absolute", right: nativeDefault.space.PX_8, bottom: nativeDefault.space.PX_8 };
obj2.expandAction = rect;
const obj7 = { paddingVertical: nativeDefault.space.PX_10, paddingHorizontal: nativeDefault.space.PX_12 };
obj2.sheetContent = { paddingBottom: nativeDefault.space.PX_16 };
obj2.alignLeft = { textAlign: "left" };
obj2.alignCenter = { textAlign: "center" };
obj2.alignRight = { textAlign: "right" };
let closure_10 = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/chat/native/ConjureNativeMarkdownTable.tsx");

export default function ConjureNativeMarkdownTable(table) {
  table = table.table;
  importDefault = undefined;
  dependencyMap = undefined;
  const tmp = closure_10();
  [tmp3, c1] = noop.useState(0);
  const tmp2 = _slicedToArray(noop.useState(0), 2);
  [tmp5, c2] = noop.useState(0);
  const callback = noop.useCallback((nativeEvent) => {
    _undefined(nativeEvent.nativeEvent.layout.width);
  }, []);
  items = [table];
  const callback1 = noop.useCallback((arg0) => {
    _undefined2(arg0);
  }, []);
  const obj = { style: tmp.container, children: null };
  let obj2 = {
    horizontal: true,
    nestedScrollEnabled: true,
    showsHorizontalScrollIndicator: true,
    persistentScrollbar: true,
    onLayout: callback,
    onContentSizeChange: callback1,
    contentContainerStyle: tmp.scrollContent,
    children: null,
  };
  const callback2 = noop.useCallback(() => {
    const obj2 = { key: "conjure-markdown-table-sheet", content: metroImportDefault(ExpandedTableSheet, { table }) };
    ActionSheetActionCreators.showActionSheet(obj2);
  }, items);
  obj2.children = closure_7(NativeTableGrid, { table });
  const items1 = [closure_7(closure_5, obj2)];
  let tmp11Result = null;
  if (tmp3 > 0) {
    tmp11Result = null;
    if (tmp5 > tmp3 + 2) {
      const obj3 = { style: tmp.expandAction, children: null };
      const obj4 = {
        icon: closure_7(table(11286).MaximizeIcon, { size: "xs" }),
        size: "sm",
        variant: "secondary-overlay",
        onPress: callback2,
        accessibilityLabel: null,
      };
      const intl = table(1114).intl;
      obj4.accessibilityLabel = intl.string(_modDef4497.y0gNwM);
      obj3.children = closure_7(table(8271).IconButton, obj4);
      tmp11Result = closure_7(closure_6, obj3);
    }
  }
  items1[1] = tmp11Result;
  obj.children = items1;
  return closure_8(closure_6, obj);
}
