// discord_app/modules/user_settings/profiles/native/profile_editor_v2/CollectiblesSelectionGrid.tsx
import nativeDefault from "../../../../../../discord_common/js/packages/tokens/native.tsx";
import Text_Text from "../../../../../design/components/Text/native/Text.tsx";
import _mod7792 from "../../../../../../discord_common/js/packages/flash-list/index.js";
import _slicedToArray from "../../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../../_runtime/metro/00019__.js";

require = fn;
function OptionRow(arg0) {
  ({ items, optionSize: require, renderOption: dependencyMap, getItemKey: _slicedToArray } = arg0);
  const tmp = closure_9();
  const getMappingKey = _mod7792.useMappingHelper().getMappingKey;
  return <closure_5 style={tmp.row}>{items.map((item, index) => < key={getMappingKey(_slicedToArray(item), index)}>{dependencyMap(item, require)}</>)}</closure_5>;
}
get_ActivityIndicator = fn(17);
({ ActivityIndicator: closure_4, View: hasOwnProperty } = get_ActivityIndicator);
const jsx = fn(21).jsx;
const PX_12 = nativeDefault.space.PX_12;
const PX_16 = nativeDefault.space.PX_16;
const createStyles = fn(5398);
let obj = { list: { flex: 1 }, loadingContainer: { paddingVertical: nativeDefault.space.PX_80, alignItems: "center" }, header: null, row: null };
let obj3 = { paddingVertical: nativeDefault.space.PX_80, alignItems: "center" };
obj.header = { paddingHorizontal: PX_16, paddingTop: nativeDefault.space.PX_8, paddingBottom: nativeDefault.space.PX_12 };
obj.row = { flexDirection: "row", gap: PX_12, paddingHorizontal: PX_16, paddingBottom: PX_12 };
let closure_9 = createStyles.createStyles(obj);
let closure_10 = noop.memo(function SectionHeader(children) {
  return <hasOwnProperty style={closure_9().header}>{jsx(Text_Text.Heading, { variant: "heading-xs/medium", color: "mobile-text-heading-primary", children: children.header })}</hasOwnProperty>;
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/profiles/native/profile_editor_v2/CollectiblesSelectionGrid.tsx");

export function CollectiblesSelectionGrid(sections) {
  sections = sections.sections;
  const renderOption = sections.renderOption;
  const getItemKey = sections.getItemKey;
  let flag = sections.isFetching;
  ({ accessibilityLabel, selectedSkuId, bottomInset } = sections);
  if (flag === undefined) {
    flag = false;
  }
  noop = undefined;
  const tmp = closure_9();
  [tmp3, c3] = getItemKey(noop.useState(0), 2);
  let num = 0;
  const callback = noop.useCallback((nativeEvent) => {
    _undefined(nativeEvent.nativeEvent.layout.width);
  }, []);
  if (tmp3 > 0) {
    num = (tmp3 - 2 * PX_16 - 2 * PX_12) / 3;
  }
  items = [sections];
  const items1 = [getItemKey, renderOption, num];
  const memo = obj.useMemo(() => {
    items = [];
    let item = sections.forEach((header) => {
      items = header;
      items.push({ type: "header", key: "header-" + header.section, header: header.header });
      const obj = { type: "header", key: "header-" + header.section, header: header.header };
      const obj2 = items(renderOption[8]);
      const item = items(renderOption[8]).chunk(header.items, 3).forEach((items, index) => {
        items.push({ type: "row", key: "row-" + header.section + "-" + index, items });
      });
    });
    return items;
  }, items);
  const callback1 = obj.useCallback((item) => {
    item = item.item;
    if ("header" === item.type) {
      const obj2 = { header: item.header };
      let tmp6 = <closure_10 header={item.header} />;
    } else {
      const obj = { items: item.items, optionSize: num, renderOption, getItemKey };
      tmp6 = <OptionRow items={item.items} optionSize={num} renderOption={renderOption} getItemKey={getItemKey} />;
    }
    return tmp6;
  }, items1);
  const callback2 = obj.useCallback((type) => type.type, []);
  if (flag) {
    let obj2 = { style: tmp.loadingContainer, children: <num animating size="large" /> };
    let obj3 = obj2;
  } else {
    obj3 = { style: tmp.list, accessibilityRole: "radiogroup", accessibilityLabel, onLayout: callback, children: null };
    let tmp11Result = null;
    if (tmp3 > 0) {
      const obj4 = { data: memo, renderItem: callback1, getItemType: callback2, keyExtractor: tmp10, extraData: selectedSkuId, contentContainerStyle: null, keyboardShouldPersistTaps: "always" };
      const obj5 = { paddingBottom: bottomInset };
      obj4.contentContainerStyle = obj5;
      tmp11Result = jsx(sections(renderOption[7]).BottomSheetFlashList, { data: memo, renderItem: callback1, getItemType: callback2, keyExtractor: tmp10, extraData: selectedSkuId, contentContainerStyle: null, keyboardShouldPersistTaps: "always" });
    }
    obj3.children = tmp11Result;
  }
  return <closure_5 {...obj3} />;
}