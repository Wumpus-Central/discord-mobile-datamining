// discord_app/modules/premium/gifting/native/views/post_purchase/GiftingPostPurchaseSection.tsx
import nativeDefault from "../../../../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef1658 from "../../../../../../../_runtime/metro/01658__.js";
import Text_Text from "../../../../../../design/components/Text/native/Text.tsx";
import ClockIcon from "../../../../../../design/components/Icon/native/redesign/generated/ClockIcon.tsx";
import GiftingBadgeIconDefault from "../GiftingBadgeIcon.tsx";
import ProgressCircleDefault from "../../../../native/components/ProgressCircle.tsx";
import useEaseInEaseOutLayoutAnimationsDefault from "../../../../../animations/native/useEaseInEaseOutLayoutAnimations.tsx";
import noop from "../../../../../../../_runtime/metro/00019__.js";

const ChevronSmallDownIcon2 = ICON_SUBTLE(12745);
const ChevronSmallUpIcon = ICON_SUBTLE(13775);
require = fn;
function ProgressRing(iconUrl) {
  iconUrl = iconUrl.iconUrl;
  const tmp = closure_10();
  const obj = { style: tmp.ring, children: null };
  items = [
    timestampProducer(ProgressCircleDefault, {
      style: tmp.ringLayer,
      size,
      strokeWidth: 5,
      percent: 100,
      color: tmp.ringTrack.color,
    }),
  ];
  const obj3 = {
    style: tmp.ringLayer,
    size,
    strokeWidth: 5,
    percent: iconUrl.percent,
    color: tmp.ringFill.color,
    children: null,
  };
  let tmp4Result = null != iconUrl;
  if (tmp4Result) {
    const obj4 = { icon: iconUrl, size: 24 };
    tmp4Result = timestampProducer(GiftingBadgeIconDefault, obj4);
  }
  obj3.children = tmp4Result;
  items[1] = timestampProducer(ProgressCircleDefault, obj3);
  obj.children = items;
  return metroImportDefault(hasOwnProperty, obj);
}
function TimeRemaining(children) {
  const tmp = closure_10();
  const obj = { style: tmp.timeRemaining, children: null };
  items = [
    timestampProducer(ClockIcon.ClockIcon, {
      size: "custom",
      style: tmp.clockIcon,
      color: nativeDefault.colors.ICON_SUBTLE,
    }),
    timestampProducer(Text_Text.Text, { variant: "body-sm/medium", color: "text-subtle", children: children.text }),
  ];
  obj.children = items;
  return metroImportDefault(hasOwnProperty, obj);
}
get_ActivityIndicator = fn(17);
({ Pressable: closure_4, View: hasOwnProperty } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault, Fragment: closure_8 } = jsxProd);
let c9 = 50;
const createStyles = fn(5218);
let obj2 = {
  card: {
    backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
    borderWidth: 1,
    borderColor: nativeDefault.colors.BORDER_SUBTLE,
    borderRadius: nativeDefault.radii.md,
    overflow: "hidden",
  },
  header: null,
  headerWithContent: null,
  headerContent: null,
  ring: null,
  ringLayer: null,
  ringTrack: null,
  ringFill: null,
  timeRemaining: null,
  clockIcon: null,
};
let obj3 = {
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  borderRadius: nativeDefault.radii.md,
  overflow: "hidden",
};
obj2.header = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_8,
  padding: nativeDefault.space.PX_12,
};
let obj4 = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_8,
  padding: nativeDefault.space.PX_12,
};
obj2.headerWithContent = { borderBottomWidth: 1, borderBottomColor: nativeDefault.colors.BORDER_SUBTLE };
obj2.headerContent = { flex: 1 };
let size = { width: 50, height: 50, marginRight: nativeDefault.space.PX_8 };
obj2.ring = size;
obj2.ringLayer = { position: "absolute", width: 50, height: 50 };
let obj5 = { borderBottomWidth: 1, borderBottomColor: nativeDefault.colors.BORDER_SUBTLE };
obj2.ringTrack = { color: nativeDefault.colors.BACKGROUND_MOD_NORMAL };
let obj6 = { color: nativeDefault.colors.BACKGROUND_MOD_NORMAL };
obj2.ringFill = { color: nativeDefault.colors.BACKGROUND_BRAND };
let obj7 = { color: nativeDefault.colors.BACKGROUND_BRAND };
obj2.timeRemaining = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
obj2.clockIcon = { width: 14, height: 14 };
let closure_10 = createStyles.createStyles(obj2);
size = fn(2);
const result = size.fileFinishedImporting(
  "modules/premium/gifting/native/views/post_purchase/GiftingPostPurchaseSection.tsx",
);

export default function GiftingPostPurchaseSection(id) {
  id = id.id;
  ({ isExpanded, onToggle } = id);
  ({ subtitle, progress, timeRemaining } = id);
  ({ title, children } = id);
  const tmp = closure_10();
  let tmp14Result7 = false !== isExpanded;
  items = [onToggle, id];
  ({ entering, exiting, layout } = useEaseInEaseOutLayoutAnimationsDefault());
  let tmp10 = null != progress;
  const callback = noop.useCallback(() => onToggle(id), items);
  if (tmp10) {
    tmp10 = !tmp14Result7;
  }
  if (tmp10) {
    const obj = { percent: null, iconUrl: null };
    ({ percent: obj.percent, iconUrl: obj.iconUrl } = progress);
    tmp10 = timestampProducer(ProgressRing, obj);
  }
  const items1 = [tmp10, ,];
  const obj2 = { style: tmp.headerContent, children: null };
  let ICON_SUBTLE = require;
  const items2 = [
    timestampProducer(Text_Text.Text, { variant: "body-md/medium", color: "text-default", children: title }),
    ,
  ];
  let tmp14Result = null != subtitle;
  if (tmp14Result) {
    const obj3 = { variant: "body-sm/medium", color: "text-muted", children: subtitle };
    tmp14Result = timestampProducer(Text_Text.Text, obj3);
  }
  items2[1] = tmp14Result;
  let tmp14Result5 = null != timeRemaining;
  if (tmp14Result5) {
    const obj4 = { text: timeRemaining };
    tmp14Result5 = timestampProducer(TimeRemaining, obj4);
  }
  items2[2] = tmp14Result5;
  obj2.children = items2;
  items1[1] = metroImportDefault(hasOwnProperty, obj2);
  if (null == isExpanded) {
    const obj5 = { children: null };
    items1[2] = tmp5;
    obj5.children = items1;
    const tmp8Result = metroImportDefault(React5, obj5);
    const obj6 = { style: tmp.card, layout, children: null };
    if (tmp5) {
      const items3 = [tmp.header];
      let headerWithContent = tmp14Result7;
      if (tmp14Result7) {
        headerWithContent = tmp.headerWithContent;
      }
      const obj7 = {
        style: null,
        accessibilityRole: "button",
        accessibilityState: null,
        onPress: null,
        children: null,
      };
      items3[1] = headerWithContent;
      obj7.style = items3;
      const obj8 = { expanded: isExpanded };
      obj7.accessibilityState = obj8;
      obj7.onPress = callback;
      obj7.children = tmp8Result;
      let tmp14Result6 = timestampProducer(React4, obj7);
    } else {
      const obj9 = { style: null, children: null };
      const items4 = [,];
      ({ header: arr4[0], headerWithContent: arr4[1] } = tmp);
      obj9.style = items4;
      obj9.children = tmp8Result;
      tmp14Result6 = timestampProducer(hasOwnProperty, obj9);
    }
    const items5 = [tmp14Result6];
    if (tmp14Result7) {
      const obj10 = { entering, exiting, children };
      tmp14Result7 = timestampProducer(_modDef1658.View, obj10);
    }
    items5[1] = tmp14Result7;
    obj6.children = items5;
    return metroImportDefault(_modDef1658.View, obj6);
  } else {
    if (isExpanded) {
      let ChevronSmallDownIcon = ChevronSmallUpIcon.ChevronSmallUpIcon;
    } else {
      ChevronSmallDownIcon = ChevronSmallDownIcon2.ChevronSmallDownIcon;
    }
    const obj11 = { color: null };
    ICON_SUBTLE = nativeDefault.colors.ICON_SUBTLE;
    obj11.color = ICON_SUBTLE;
    timestampProducer(ChevronSmallDownIcon, obj11);
  }
  const tmp4 = useEaseInEaseOutLayoutAnimationsDefault();
}
export const GiftingPostPurchaseSectionKey = { BADGE: "badge", PROMO: "promo" };
