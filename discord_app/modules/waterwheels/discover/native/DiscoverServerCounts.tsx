// discord_app/modules/waterwheels/discover/native/DiscoverServerCounts.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef2682 from "../../Waterwheels.messages.js";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const createStyles = fn(5186);
let obj2 = {
  counts: { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 },
  count: null,
  countText: null,
  dot: null,
  onlineDot: null,
  memberDot: null,
};
let obj3 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
obj2.count = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4, flexShrink: 1, minWidth: 0 };
obj2.countText = { flexShrink: 1 };
let size = {
  width: nativeDefault.space.PX_8,
  height: nativeDefault.space.PX_8,
  borderRadius: nativeDefault.radii.round,
};
obj2.dot = size;
let obj4 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4, flexShrink: 1, minWidth: 0 };
obj2.onlineDot = { backgroundColor: nativeDefault.colors.TEXT_STATUS_ONLINE };
let obj5 = { backgroundColor: nativeDefault.colors.TEXT_STATUS_ONLINE };
obj2.memberDot = { backgroundColor: nativeDefault.colors.ICON_MUTED };
let closure_7 = createStyles.createStyles(obj2);
size = fn(2);
const result = size.fileFinishedImporting("modules/waterwheels/discover/native/DiscoverServerCounts.tsx");

export default function DiscoverServerCounts(arg0) {
  ({ members, online } = arg0);
  const tmp = closure_7();
  const str = util.intl.currentLocale;
  items = [str];
  const memo = noop.useMemo(() => {
    const obj = { compact: null, grouped: null, ungrouped: null };
    const numberFormat = new Intl.NumberFormat(str, { notation: "compact", maximumFractionDigits: 1 });
    obj.compact = numberFormat;
    const numberFormat1 = new Intl.NumberFormat(str, { useGrouping: true, maximumFractionDigits: 1 });
    obj.grouped = numberFormat1;
    const numberFormat2 = new Intl.NumberFormat(str, { useGrouping: false, maximumFractionDigits: 1 });
    obj.ungrouped = numberFormat2;
    return obj;
  }, items);
  let isFiniteResult = Number.isFinite(members);
  if (isFiniteResult) {
    isFiniteResult = members >= 0;
  }
  let isFiniteResult1 = Number.isFinite(online);
  if (isFiniteResult1) {
    isFiniteResult1 = online >= 0;
  }
  let tmp7 = null;
  if (isFiniteResult) {
    let tmp8 = null;
    if (members >= 5000) {
      const compact = memo.compact;
      const str2 = compact.resolvedOptions().locale;
      const formatted = compact.resolvedOptions().locale.split("-")[0].toLowerCase();
      const str4 = compact.resolvedOptions().locale.split("-")[0];
      tmp8 = null;
      if (formatted === str5.toLowerCase()) {
        const compact2 = memo.compact;
        const formatResult = compact2.format(members);
        const grouped = memo.grouped;
        let tmp11 = null;
        if (formatResult !== grouped.format(members)) {
          const ungrouped = memo.ungrouped;
          tmp11 = null;
          if (formatResult !== ungrouped.format(members)) {
            tmp11 = formatResult;
          }
        }
        tmp8 = tmp11;
      }
      str5 = str.split("-")[0];
    }
    tmp7 = tmp8;
  }
  let tmp12 = null;
  if (isFiniteResult1) {
    let tmp13 = null;
    if (online >= 5000) {
      const compact3 = memo.compact;
      const str6 = compact3.resolvedOptions().locale;
      const formatted1 = compact3.resolvedOptions().locale.split("-")[0].toLowerCase();
      const str8 = compact3.resolvedOptions().locale.split("-")[0];
      tmp13 = null;
      if (formatted1 === str9.toLowerCase()) {
        const compact4 = memo.compact;
        const formatResult1 = compact4.format(online);
        const grouped2 = memo.grouped;
        let tmp16 = null;
        if (formatResult1 !== grouped2.format(online)) {
          const ungrouped2 = memo.ungrouped;
          tmp16 = null;
          if (formatResult1 !== ungrouped2.format(online)) {
            tmp16 = formatResult1;
          }
        }
        tmp13 = tmp16;
      }
      str9 = str.split("-")[0];
    }
    tmp12 = tmp13;
  }
  let formatToPlainStringResult = null;
  if (isFiniteResult) {
    const intl = util.intl;
    let obj = { count: members };
    formatToPlainStringResult = intl.formatToPlainString(util.t.zRl6XR, obj);
  }
  let formatToPlainStringResult1 = null;
  if (isFiniteResult1) {
    const intl2 = util.intl;
    const obj2 = { membersOnline: online };
    formatToPlainStringResult1 = intl2.formatToPlainString(util.t["LC+S+m"], obj2);
  }
  if (null != formatToPlainStringResult) {
    const obj3 = { style: tmp.counts, children: null };
    let tmp20Result = null;
    if (null != formatToPlainStringResult1) {
      const obj4 = { style: tmp.count, children: null };
      const obj5 = { style: null };
      const items1 = [,];
      ({ dot: arr2[0], onlineDot: arr2[1] } = tmp);
      obj5.style = items1;
      const items2 = [hasOwnProperty(View, obj5)];
      const obj6 = {
        variant: "body-xs/medium",
        color: "text-subtle",
        lineClamp: 1,
        style: tmp.countText,
        children: null,
      };
      if (null != tmp12) {
        const intl3 = util.intl;
        const obj7 = { formattedCount: tmp12 };
        formatToPlainStringResult1 = intl3.formatToPlainString(_modDef2682["1T9/af"], obj7);
      }
      obj6.children = formatToPlainStringResult1;
      items2[1] = hasOwnProperty(Text_Text.Text, obj6);
      obj4.children = items2;
      tmp20Result = timestampProducer(View, obj4);
    }
    const items3 = [tmp20Result];
    let tmp20Result3 = null;
    if (null != formatToPlainStringResult) {
      const obj8 = { style: tmp.count, children: null };
      const obj9 = { style: null };
      const items4 = [,];
      ({ dot: arr5[0], memberDot: arr5[1] } = tmp);
      obj9.style = items4;
      const items5 = [hasOwnProperty(View, obj9)];
      const obj10 = {
        variant: "body-xs/medium",
        color: "text-subtle",
        lineClamp: 1,
        style: tmp.countText,
        children: null,
      };
      if (null != tmp7) {
        const intl4 = util.intl;
        const obj11 = { formattedCount: tmp7 };
        formatToPlainStringResult = intl4.formatToPlainString(_modDef2682.zLb6Nu, obj11);
      }
      obj10.children = formatToPlainStringResult;
      items5[1] = hasOwnProperty(Text_Text.Text, obj10);
      obj8.children = items5;
      tmp20Result3 = timestampProducer(View, obj8);
    }
    items3[1] = tmp20Result3;
    obj3.children = items3;
    let tmp20Result4 = timestampProducer(View, obj3);
  } else {
    tmp20Result4 = null;
  }
  return tmp20Result4;
}
