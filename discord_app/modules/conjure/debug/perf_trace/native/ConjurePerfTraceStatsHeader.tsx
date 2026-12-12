// discord_app/modules/conjure/debug/perf_trace/native/ConjurePerfTraceStatsHeader.tsx
import nativeDefault from "../../../../../../discord_common/js/packages/tokens/native.tsx";
import Text_Text from "../../../../../design/components/Text/native/Text.tsx";
import ConjurePerfTraceCategorySet from "../ConjurePerfTraceCategorySet.tsx";
import ConjurePerfTraceFormat from "../ConjurePerfTraceFormat.tsx";
import noop from "../../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
let createStyles = fn(5244);
let obj2 = {
  slot0: { backgroundColor: nativeDefault.colors.BACKGROUND_BRAND },
  slot1: null,
  slot2: null,
  slot3: null,
  slot4: null,
  slot5: null,
  slot6: null,
  slot7: null,
  slot8: null,
  slot9: null,
};
let obj3 = { backgroundColor: nativeDefault.colors.BACKGROUND_BRAND };
obj2.slot1 = { backgroundColor: nativeDefault.colors.ICON_FEEDBACK_NOTIFICATION };
let obj4 = { backgroundColor: nativeDefault.colors.ICON_FEEDBACK_NOTIFICATION };
obj2.slot2 = { backgroundColor: nativeDefault.colors.TEXT_LINK };
let obj5 = { backgroundColor: nativeDefault.colors.TEXT_LINK };
obj2.slot3 = { backgroundColor: nativeDefault.colors.ICON_FEEDBACK_INFO };
const obj6 = { backgroundColor: nativeDefault.colors.ICON_FEEDBACK_INFO };
obj2.slot4 = { backgroundColor: nativeDefault.colors.ICON_STRONG };
const obj7 = { backgroundColor: nativeDefault.colors.ICON_STRONG };
obj2.slot5 = { backgroundColor: nativeDefault.colors.STATUS_WARNING };
const obj8 = { backgroundColor: nativeDefault.colors.STATUS_WARNING };
obj2.slot6 = { backgroundColor: nativeDefault.colors.STATUS_POSITIVE };
const obj9 = { backgroundColor: nativeDefault.colors.STATUS_POSITIVE };
obj2.slot7 = { backgroundColor: nativeDefault.colors.ICON_MUTED };
const obj10 = { backgroundColor: nativeDefault.colors.ICON_MUTED };
obj2.slot8 = { backgroundColor: nativeDefault.colors.ICON_SUBTLE };
const obj11 = { backgroundColor: nativeDefault.colors.ICON_SUBTLE };
obj2.slot9 = { backgroundColor: nativeDefault.colors.ICON_SUBTLE };
let closure_6 = createStyles.createStyles(obj2);
createStyles = fn(5244);
const obj14 = { header: null, bar: null, legend: null, legendItem: null, swatch: null };
const obj12 = { backgroundColor: nativeDefault.colors.ICON_SUBTLE };
obj14.header = { gap: nativeDefault.space.PX_4 };
const obj15 = { gap: nativeDefault.space.PX_4 };
obj14.bar = {
  flexDirection: "row",
  height: 6,
  borderRadius: nativeDefault.radii.xs,
  overflow: "hidden",
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_STRONG,
};
const obj16 = {
  flexDirection: "row",
  height: 6,
  borderRadius: nativeDefault.radii.xs,
  overflow: "hidden",
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_STRONG,
};
obj14.legend = {
  flexDirection: "row",
  flexWrap: "wrap",
  columnGap: nativeDefault.space.PX_12,
  rowGap: nativeDefault.space.PX_4,
};
const obj17 = {
  flexDirection: "row",
  flexWrap: "wrap",
  columnGap: nativeDefault.space.PX_12,
  rowGap: nativeDefault.space.PX_4,
};
obj14.legendItem = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
let size = { width: 8, height: 8, borderRadius: nativeDefault.radii.xs };
obj14.swatch = size;
let closure_7 = createStyles.createStyles(obj14);
size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/debug/perf_trace/native/ConjurePerfTraceStatsHeader.tsx");

export default function ConjurePerfTraceStatsHeader(stats) {
  stats = stats.stats;
  const categorySet = stats.categorySet;
  const tmp = closure_7();
  noop = tmp;
  let tmp2 = closure_6();
  _require = tmp2;
  items = [tmp2];
  dependencyMap = noop.useMemo(() => {
    items = [, , , , , , , , ,];
    ({
      slot0: arr[0],
      slot1: arr[1],
      slot2: arr[2],
      slot3: arr[3],
      slot4: arr[4],
      slot5: arr[5],
      slot6: arr[6],
      slot7: arr[7],
      slot8: arr[8],
      slot9: arr[9],
    } = closure_0);
    return items;
  }, items);
  let obj = { style: tmp.header, children: null };
  let obj2 = {
    style: tmp.bar,
    accessibilityElementsHidden: true,
    importantForAccessibility: "no-hide-descendants",
    children: null,
  };
  const categories = stats.categories;
  obj2.children = categories.map((ms, index) => {
    ms = ms.ms;
    let tmp2 = null;
    if (0 !== ms) {
      const obj = { style: null };
      const obj2 = ConjurePerfTraceCategorySet;
      items = [dependencyMap[obj2.perfCategoryColorSlot(obj2, categorySet, index)]];
      const obj3 = { flex: ms };
      items[1] = obj3;
      obj.style = items;
      tmp2 = React4(View, obj, tmp);
    }
    return tmp2;
  });
  let items1 = [closure_4(dependencyMap, obj2), ,];
  let obj3 = { style: tmp.legend, children: null };
  const categories1 = categorySet.categories;
  obj3.children = categories1.map((children, index) => {
    const id = children.id;
    const perfCategoryTotalResult = ConjurePerfTraceFormat.perfCategoryTotal(closure_0, id);
    const obj2 = { style: closure_2.legendItem, children: null };
    const obj3 = { style: null };
    items = [closure_2.swatch];
    const obj4 = ConjurePerfTraceCategorySet;
    items[1] = dependencyMap[obj4.perfCategoryColorSlot(obj4, categorySet, index)];
    obj3.style = items;
    const items1 = [
      React4(View, obj3),
      React4(Text_Text.Text, { variant: "body-xs/normal", color: "text-muted", children: children.label }),
    ];
    let tmp6Result = null;
    if (null != perfCategoryTotalResult) {
      const obj5 = { variant: "body-xs/normal", color: "text-subtle", children: perfCategoryTotalResult };
      tmp6Result = React4(Text_Text.Text, obj5);
    }
    items1[2] = tmp6Result;
    obj2.children = items1;
    return hasOwnProperty(View, obj2, id);
  });
  items1[1] = closure_4(dependencyMap, obj3);
  let tmp5Result = null;
  if (null != stats.summary) {
    let obj4 = { variant: "body-sm/normal", color: "text-default", children: stats.summary };
    tmp5Result = closure_4(require("Text/Text").Text, obj4);
  }
  items1[2] = tmp5Result;
  obj.children = items1;
  return closure_5(dependencyMap, obj);
}
export function usePerfCategoryColors() {
  const tmp = closure_6();
  closure_0 = tmp;
  items = [tmp];
  return noop.useMemo(() => {
    items = [, , , , , , , , ,];
    ({
      slot0: arr[0],
      slot1: arr[1],
      slot2: arr[2],
      slot3: arr[3],
      slot4: arr[4],
      slot5: arr[5],
      slot6: arr[6],
      slot7: arr[7],
      slot8: arr[8],
      slot9: arr[9],
    } = closure_0);
    return items;
  }, items);
}
