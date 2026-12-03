// discord_app/modules/waterwheels/discover/native/DiscoverServerCounts.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef2711 from "../../Waterwheels.messages.js";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import GroupIcon from "../../../../design/components/Icon/native/redesign/generated/GroupIcon.tsx";
import ServerIcon from "../../../../design/components/Icon/native/redesign/generated/ServerIcon.tsx";
import AssistIcon from "../../../../design/components/Icon/native/redesign/generated/AssistIcon.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const createStyles = fn(5154);
let obj2 = {
  counts: { flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: nativeDefault.space.PX_12 },
  count: null,
  dot: null,
};
let obj3 = { flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: nativeDefault.space.PX_12 };
obj2.count = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
let size = {
  width: nativeDefault.space.PX_8,
  height: nativeDefault.space.PX_8,
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.TEXT_STATUS_ONLINE,
};
obj2.dot = size;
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
  if (!isFiniteResult1) {
    let tmp16 = null;
    if (isFiniteResult) {
      let tmp17 = null;
      if (members >= 5000) {
        const compact = memo.compact;
        const str2 = compact.resolvedOptions().locale;
        const formatted = compact.resolvedOptions().locale.split("-")[0].toLowerCase();
        const str4 = compact.resolvedOptions().locale.split("-")[0];
        tmp17 = null;
        if (formatted === str5.toLowerCase()) {
          const compact2 = memo.compact;
          const formatResult = compact2.format(members);
          const grouped = memo.grouped;
          let tmp20 = null;
          if (formatResult !== grouped.format(members)) {
            const ungrouped = memo.ungrouped;
            tmp20 = null;
            if (formatResult !== ungrouped.format(members)) {
              tmp20 = formatResult;
            }
          }
          tmp17 = tmp20;
        }
        str5 = str.split("-")[0];
      }
      tmp16 = tmp17;
    }
    let tmp21 = null;
    if (isFiniteResult1) {
      let tmp22 = null;
      if (online >= 5000) {
        const compact3 = memo.compact;
        const str6 = compact3.resolvedOptions().locale;
        const formatted1 = compact3.resolvedOptions().locale.split("-")[0].toLowerCase();
        const str8 = compact3.resolvedOptions().locale.split("-")[0];
        tmp22 = null;
        if (formatted1 === str9.toLowerCase()) {
          const compact4 = memo.compact;
          const formatResult1 = compact4.format(online);
          const grouped2 = memo.grouped;
          let tmp25 = null;
          if (formatResult1 !== grouped2.format(online)) {
            const ungrouped2 = memo.ungrouped;
            tmp25 = null;
            if (formatResult1 !== ungrouped2.format(online)) {
              tmp25 = formatResult1;
            }
          }
          tmp22 = tmp25;
        }
        str9 = str.split("-")[0];
      }
      tmp21 = tmp22;
    }
    let formatToPlainStringResult = null;
    if (isFiniteResult) {
      const intl = util.intl;
      const obj2 = { count: members };
      formatToPlainStringResult = intl.formatToPlainString(util.t.zRl6XR, obj2);
    }
    let formatToPlainStringResult1 = null;
    if (isFiniteResult1) {
      const intl2 = util.intl;
      const obj3 = { membersOnline: online };
      formatToPlainStringResult1 = intl2.formatToPlainString(util.t["LC+S+m"], obj3);
    }
    if (null != formatToPlainStringResult) {
      const obj4 = { style: tmp.counts, children: null };
      let tmp32Result = null;
      if (null != formatToPlainStringResult) {
        if (null != tmp16) {
          const intl3 = util.intl;
          const obj5 = { formattedCount: tmp16 };
          formatToPlainStringResult = intl3.formatToPlainString(_modDef2711.zLb6Nu, obj5);
        }
        const obj6 = { variant: "body-xs/medium", color: "text-subtle", children: formatToPlainStringResult };
        tmp32Result = hasOwnProperty(Text_Text.Text, obj6);
      }
      const items1 = [tmp32Result];
      let tmp29Result = null;
      if (null != formatToPlainStringResult1) {
        const obj7 = { style: tmp.count, children: null };
        if (tmp7 == null) {
          const obj8 = { style: tmp.dot };
          tmp7 = hasOwnProperty(View, obj8);
        }
        const items2 = [tmp7];
        if (null != tmp21) {
          const intl4 = util.intl;
          const obj9 = { formattedCount: tmp21 };
          formatToPlainStringResult1 = intl4.formatToPlainString(_modDef2711["1T9/af"], obj9);
        }
        const obj10 = { variant: "body-xs/medium", color: "text-subtle", children: formatToPlainStringResult1 };
        items2[1] = hasOwnProperty(Text_Text.Text, obj10);
        obj7.children = items2;
        tmp29Result = timestampProducer(View, obj7);
      }
      items1[1] = tmp29Result;
      obj4.children = items1;
      let tmp29Result2 = timestampProducer(View, obj4);
    } else {
      tmp29Result2 = null;
    }
    return tmp29Result2;
  } else if (online >= 25000) {
    const obj11 = { size: "xs", color: nativeDefault.colors.ICON_STATUS_ONLINE, accessible: false };
    let tmp8 = hasOwnProperty(ServerIcon.ServerIcon, obj11);
  } else if (online >= 5000) {
    const obj12 = { size: "xs", color: nativeDefault.colors.ICON_STATUS_ONLINE, accessible: false };
    tmp8 = hasOwnProperty(GroupIcon.GroupIcon, obj12);
  } else if (online >= 1000) {
    let obj = { size: "xs", color: nativeDefault.colors.ICON_STATUS_ONLINE, accessible: false };
    tmp8 = hasOwnProperty(AssistIcon.AssistIcon, obj);
  }
}
