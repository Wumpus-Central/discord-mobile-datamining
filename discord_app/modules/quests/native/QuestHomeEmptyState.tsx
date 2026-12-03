// discord_app/modules/quests/native/QuestHomeEmptyState.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import PlatformUtils from "../../../utils/PlatformUtils.tsx";
import useChatLayoutDefault from "../../chat/native/useChatLayout.tsx";
import useToken from "../../../design/tokens/native/useToken.tsx";
import Text_Text from "../../../design/components/Text/native/Text.tsx";
import LinearGradientDefault from "../../../../_runtime/05699_LinearGradient.js";
import common_SafeAreaView from "../../../components_native/common/SafeAreaView.tsx";
import QuestHomeEmptyStateImage from "QuestHomeEmptyStateImage.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
get_ActivityIndicator = fn(17);
({ View: c3, StyleSheet } = get_ActivityIndicator);
const VerticalGradient = fn(1071).VerticalGradient;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, Fragment: closure_6, jsxs: metroImportDefault } = jsxProd);
const createStyles = fn(5154);
let obj2 = {
  container: { flex: 1 },
  emptyStateContainer: { justifyContent: "center", alignItems: "center", flex: 1 },
  emptyStateContainerBelowContent: { justifyContent: "flex-start", paddingTop: nativeDefault.space.PX_16 },
  emptyStateContentContainer: null,
  emptyStateContentContainerScreenCentered: null,
  emptyStateContentTitle: null,
  emptyStateContentDescription: null,
  emptyImage: null,
  backgroundImage: null,
  gradient: null,
  actionWrapper: null,
};
const obj3 = { justifyContent: "flex-start", paddingTop: nativeDefault.space.PX_16 };
obj2.emptyStateContentContainer = { paddingHorizontal: nativeDefault.space.PX_32 };
obj2.emptyStateContentContainerScreenCentered = { top: -55 };
obj2.emptyStateContentTitle = { textAlign: "center" };
obj2.emptyStateContentDescription = { textAlign: "center", marginTop: 4 };
obj2.emptyImage = {
  flex: 1,
  width: "100%",
  aspectRatio: 1.6375545851528384,
  minWidth: "100%",
  position: "absolute",
  bottom: 0,
};
let obj5 = {};
const merged = Object.assign(StyleSheet.absoluteFillObject);
obj5.width = "100%";
obj5.height = undefined;
obj2.backgroundImage = obj5;
obj2.gradient = { height: 22, width: "100%", position: "absolute", bottom: 0 };
obj2.actionWrapper = { marginTop: 16, alignSelf: "center" };
let closure_8 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/quests/native/QuestHomeEmptyState.tsx");

export default function QuestHomeEmptyState(hasContentAbove) {
  let flag = hasContentAbove.hasContentAbove;
  if (flag === undefined) {
    flag = false;
  }
  ({ action, title } = hasContentAbove);
  if (title === undefined) {
    const intl = util.intl;
    title = intl.string(util.t.SdlRnK);
  }
  let subtitle = hasContentAbove.subtitle;
  if (subtitle === undefined) {
    const intl2 = util.intl;
    subtitle = intl2.string(util.t["R7mv+G"]);
  }
  const tmp5 = closure_8();
  const token = useToken.useToken(nativeDefault.colors.BACKGROUND_BASE_LOWER);
  const obj2 = { bottom: null, style: null, children: null };
  obj2.bottom = PlatformUtils.isAndroid();
  obj2.style = tmp5.container;
  const obj4 = { style: tmp5.container, children: null };
  items = [tmp5.emptyStateContainer];
  let emptyStateContainerBelowContent = flag;
  if (flag) {
    emptyStateContainerBelowContent = tmp5.emptyStateContainerBelowContent;
  }
  const obj5 = { style: items, children: null };
  items[1] = emptyStateContainerBelowContent;
  let tmp12Result = null;
  if (!useChatLayoutDefault().isChatLockedOpen) {
    const obj6 = { children: null };
    const obj7 = { style: tmp5.emptyImage, children: null };
    const obj8 = { style: tmp5.backgroundImage, resizeMode: "cover" };
    obj7.children = hasOwnProperty(QuestHomeEmptyStateImage.QuestHomeEmptyStateImage, obj8);
    const items1 = [hasOwnProperty(React3, obj7)];
    const obj10 = { style: tmp5.gradient, end: null, start: null, colors: null };
    ({ END: obj9.end, START: obj9.start } = VerticalGradient);
    const items2 = ["rgba(0, 0, 0, 0)", token];
    obj10.colors = items2;
    items1[1] = hasOwnProperty(LinearGradientDefault, obj10);
    obj6.children = items1;
    tmp12Result = metroImportDefault(timestampProducer, obj6);
  }
  const items3 = [tmp12Result];
  const items4 = [tmp5.emptyStateContentContainer];
  let emptyStateContentContainerScreenCentered = !flag;
  if (!flag) {
    emptyStateContentContainerScreenCentered = tmp5.emptyStateContentContainerScreenCentered;
  }
  const obj11 = { style: items4, children: null };
  items4[1] = emptyStateContentContainerScreenCentered;
  const items5 = [
    hasOwnProperty(Text_Text.Text, {
      variant: "heading-xl/semibold",
      color: "mobile-text-heading-primary",
      style: tmp5.emptyStateContentTitle,
      children: title,
    }),
    hasOwnProperty(Text_Text.Text, {
      variant: "body-md/normal",
      color: "text-default",
      style: tmp5.emptyStateContentDescription,
      children: subtitle,
    }),
  ];
  let tmp10Result = null != action;
  if (tmp10Result) {
    const obj24 = { style: tmp5.actionWrapper, children: action };
    tmp10Result = hasOwnProperty(React3, obj24);
  }
  items5[2] = tmp10Result;
  obj11.children = items5;
  items3[1] = metroImportDefault(React3, obj11);
  obj5.children = items3;
  obj4.children = metroImportDefault(React3, obj5);
  obj2.children = hasOwnProperty(React3, obj4);
  return hasOwnProperty(common_SafeAreaView.SafeAreaPaddingView, obj2);
}
