// discord_app/modules/quests/native/QuestJoinServer/QuestJoinServerRewardTitle.tsx
import initialize from "../../../../../discord_common/js/packages/flux/index.tsx";
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import useFontScale from "../../../screen/native/useFontScale.tsx";
import OrbsIcon from "../../../../design/components/Icon/native/redesign/generated/OrbsIcon.tsx";
import QuestRewardUtils from "../../utils/QuestRewardUtils.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import UserStore from "../../../../stores/UserStore.tsx";

require = fn;
function FittedRewardName(name) {
  name = name.name;
  first = undefined;
  closure_1 = undefined;
  maxLines = undefined;
  let tmp = closure_9(name.width);
  [first, closure_1] = noop.useState(0);
  if (0 === first) {
    let obj = { variant: "display-sm", maxLines: 2, uppercase: true };
  } else {
    obj =
      1 === first
        ? { variant: "heading-lg/semibold", maxLines: 3, uppercase: false }
        : { variant: "heading-md/semibold", maxLines: 3, uppercase: false };
  }
  ({ variant, maxLines } = obj);
  let uppercase = obj.uppercase;
  const obj2 = { style: tmp.container, children: null };
  const obj3 = {
    variant,
    color: "text-strong",
    style: null,
    lineClamp: null,
    accessibilityLabel: null,
    accessibilityRole: "header",
    children: null,
  };
  let uppercase1;
  if (uppercase) {
    uppercase1 = tmp.uppercase;
  }
  obj3.style = uppercase1;
  obj3.lineClamp = maxLines;
  obj3.accessibilityLabel = name;
  obj3.children = name;
  items = [metroImportDefault(Text_Text.Text, obj3)];
  let tmp6Result = first < 2;
  if (tmp6Result) {
    const obj4 = {
      variant,
      color: "text-strong",
      style: null,
      onTextLayout: null,
      accessible: false,
      importantForAccessibility: "no-hide-descendants",
      children: null,
    };
    const items1 = [tmp.measure];
    if (uppercase) {
      uppercase = tmp.uppercase;
    }
    items1[1] = uppercase;
    obj4.style = items1;
    obj4.onTextLayout = function measure(nativeEvent) {
      let tmp = nativeEvent.nativeEvent.lines.length > maxLines;
      if (tmp) {
        tmp = first < 2;
      }
      if (tmp) {
        closure_1(first + 1);
      }
    };
    obj4.children = name;
    tmp6Result = metroImportDefault(Text_Text.Text, obj4);
  }
  items[1] = tmp6Result;
  obj2.children = items;
  return React5(View, obj2);
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8 } = jsxProd);
const createStyles = fn(5310);
let closure_9 = createStyles.createStyles((width) => {
  const obj = {
    title: { flexShrink: 1 },
    container: { width },
    uppercase: { textTransform: "uppercase" },
    orbs: { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 },
    orbIconWrapper: null,
    orbIcon: null,
    measure: null,
  };
  const obj2 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
  obj.orbIconWrapper = { paddingBottom: nativeDefault.space.PX_4 };
  const size = { width: nativeDefault.space.PX_20, height: nativeDefault.space.PX_20 };
  obj.orbIcon = size;
  obj.measure = { position: "absolute", width, opacity: 0, pointerEvents: "none" };
  return obj;
});
let size = fn(2);
const result = size.fileFinishedImporting("modules/quests/native/QuestJoinServer/QuestJoinServerRewardTitle.tsx");

export default function QuestJoinServerRewardTitle(arg0) {
  ({ quest, width } = arg0);
  const tmp = closure_9(width);
  items = [UserStore];
  const stateFromStores = initialize.useStateFromStores(items, () => currentUser.getCurrentUser());
  const fontScale = useFontScale.useFontScale();
  const defaultRewardName = QuestRewardUtils.getDefaultRewardName(quest.config, stateFromStores);
  if (obj4.hasVirtualCurrencyReward(quest.config)) {
    const obj5 = {
      style: tmp.orbs,
      accessible: true,
      accessibilityLabel: defaultRewardName,
      accessibilityRole: "header",
      children: null,
    };
    const obj6 = { style: tmp.orbIconWrapper, children: null };
    const obj7 = { size: "custom", color: "text-strong", style: tmp.orbIcon };
    obj6.children = metroImportDefault(OrbsIcon.OrbsIcon, obj7);
    const items1 = [metroImportDefault(View, obj6)];
    const obj8 = { variant: "display-sm", color: "text-strong", lineClamp: 1, style: tmp.title, children: null };
    const data = util.intl.data;
    let num = QuestRewardUtils.getQuestOrbRewardQuantityForUser(quest.config, stateFromStores);
    if (num == null) {
      num = 0;
    }
    obj8.children = data.formatNumber(num);
    items1[1] = metroImportDefault(Text_Text.Text, obj8);
    obj5.children = items1;
    let tmp14Result = React5(View, obj5);
    const tmp2Result = QuestRewardUtils;
  } else {
    const obj9 = { width, name: defaultRewardName };
    const _HermesInternal = HermesInternal;
    tmp14Result = metroImportDefault(FittedRewardName, obj9, "" + width + ":" + fontScale + ":" + defaultRewardName);
  }
  return tmp14Result;
}
