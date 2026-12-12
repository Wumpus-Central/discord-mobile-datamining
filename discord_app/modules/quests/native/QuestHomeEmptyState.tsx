// === Module 17158: QuestHomeEmptyState ===

// Module 17158 (QuestHomeEmptyState)
import nativeDefault from "native" /* 575 */;
import util from "util" /* 1113 */;
import PlatformUtils from "PlatformUtils" /* 1381 */;
import useChatLayoutDefault from "useChatLayout" /* 5418 */;
import useToken from "useToken" /* 5753 */;
import Text_Text from "Text/Text" /* 5762 */;
import LinearGradientDefault from "LinearGradient" /* 5789 */;
import common_SafeAreaView from "common/SafeAreaView" /* 7625 */;
import QuestHomeEmptyStateImage from "QuestHomeEmptyStateImage" /* 17159 */;
import noop from "module_19" /* 19 */;

require = fn;
get_ActivityIndicator = fn(17);
({ View: c3, StyleSheet } = get_ActivityIndicator);
const VerticalGradient = fn(1071).VerticalGradient;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, Fragment: closure_6, jsxs: metroImportDefault } = jsxProd);
const createStyles = fn(5244);
let obj2 = { container: { flex: 1 }, emptyStateContainer: { justifyContent: "center", alignItems: "center", flex: 1 }, emptyStateContentContainer: { paddingHorizontal: nativeDefault.space.PX_32 }, emptyStateContentContainerScreenCentered: { top: -55 }, emptyStateContentTitle: { textAlign: "center" }, emptyStateContentDescription: { textAlign: "center", marginTop: 4 }, emptyImage: { flex: 1, width: "100%", aspectRatio: 1.6375545851528384, minWidth: "100%", position: "absolute", bottom: 0 }, backgroundImage: null, gradient: null, actionWrapper: null };
let obj4 = {};
const merged = Object.assign(StyleSheet.absoluteFillObject);
obj4.width = "100%";
obj4.height = undefined;
obj2.backgroundImage = obj4;
obj2.gradient = { height: 22, width: "100%", position: "absolute", bottom: 0 };
obj2.actionWrapper = { marginTop: 16, alignSelf: "center" };
let closure_8 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/quests/native/QuestHomeEmptyState.tsx");

export default function QuestHomeEmptyState(subtitle) {
  ({ action, title } = subtitle);
  if (title === undefined) {
    const intl = util.intl;
    title = intl.string(util.t.SdlRnK);
  }
  subtitle = subtitle.subtitle;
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
  const obj5 = { style: tmp5.emptyStateContainer, children: null };
  let tmp12Result = null;
  if (!useChatLayoutDefault().isChatLockedOpen) {
    const obj6 = { children: null };
    const obj7 = { style: tmp5.emptyImage, children: null };
    const obj8 = { style: tmp5.backgroundImage, resizeMode: "cover" };
    obj7.children = hasOwnProperty(QuestHomeEmptyStateImage.QuestHomeEmptyStateImage, obj8);
    items = [hasOwnProperty(React3, obj7), ];
    const obj10 = { style: tmp5.gradient, end: null, start: null, colors: null };
    ({ END: obj9.end, START: obj9.start } = VerticalGradient);
    const items1 = ["rgba(0, 0, 0, 0)", token];
    obj10.colors = items1;
    items[1] = hasOwnProperty(LinearGradientDefault, obj10);
    obj6.children = items;
    tmp12Result = metroImportDefault(timestampProducer, obj6);
  }
  const items2 = [tmp12Result, ];
  const obj11 = { style: null, children: null };
  const items3 = [, ];
  ({ emptyStateContentContainer: arr4[0], emptyStateContentContainerScreenCentered: arr4[1] } = tmp5);
  obj11.style = items3;
  const items4 = [hasOwnProperty(Text_Text.Text, { variant: "heading-xl/semibold", color: "mobile-text-heading-primary", style: tmp5.emptyStateContentTitle, children: title }), hasOwnProperty(Text_Text.Text, { variant: "body-md/normal", color: "text-default", style: tmp5.emptyStateContentDescription, children: subtitle }), ];
  let tmp10Result = null != action;
  if (tmp10Result) {
    const obj24 = { style: tmp5.actionWrapper, children: action };
    tmp10Result = hasOwnProperty(React3, obj24);
  }
  items4[2] = tmp10Result;
  obj11.children = items4;
  items2[1] = metroImportDefault(React3, obj11);
  obj5.children = items2;
  obj4.children = metroImportDefault(React3, obj5);
  obj2.children = hasOwnProperty(React3, obj4);
  return hasOwnProperty(common_SafeAreaView.SafeAreaPaddingView, obj2);
};