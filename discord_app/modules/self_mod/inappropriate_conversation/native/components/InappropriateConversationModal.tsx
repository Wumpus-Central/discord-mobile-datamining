// discord_app/modules/self_mod/inappropriate_conversation/native/components/InappropriateConversationModal.tsx
import initialize from "../../../../../../discord_common/js/packages/flux/index.tsx";
import nativeDefault from "../../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../../intl/index.native.tsx";
import useNavigation from "../../../../../design/components/Navigator/native/useNavigation.native.tsx";
import UserUtilsDefault from "../../../../../utils/UserUtils.tsx";
import Text_Text from "../../../../../design/components/Text/native/Text.tsx";
import components_Button_Button from "../../../../../design/components/Button/native/Button.native.tsx";
import ModalActionCreatorsDefault from "../../../../../actions/ModalActionCreators.tsx";
import _mod7057 from "../../../../../../_runtime/metro/07057__.js";
import TrafficConeSpotIllustration from "../../../../../design/components/mana-assets/native/generated/TrafficConeSpotIllustration.native.tsx";
import ShieldSpotIllustration from "../../../../../design/components/mana-assets/native/generated/ShieldSpotIllustration.native.tsx";
import SafetyWarningUtils from "../../../shared/SafetyWarningUtils.tsx";
import ChannelSafetyWarningsActionCreators from "../../../ChannelSafetyWarningsActionCreators.tsx";
import SafetyTipsSectionDefault from "../../../shared/native/SafetyTipsSection.tsx";
import TakeActionScreenDefault from "TakeActionScreen.tsx";
import _slicedToArray from "../../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../../_runtime/metro/00019__.js";
import UserStore from "../../../../../stores/UserStore.tsx";

require = fn;
function ScreenContainer(children) {
  const tmp = closure_16(_mod7057.useHeaderHeight());
  return gesture(metroImportDefault, {
    style: tmp.scrollView,
    contentContainerStyle: tmp.content,
    children: children.children,
  });
}
function IntroScreen(arg0) {
  ({ warningId: require, senderId: importDefault, trackAnalyticsEvent: dependencyMap } = arg0);
  const tmp = closure_17();
  items = [UserStore];
  const stateFromStores = initialize.useStateFromStores(items, () => UserStore.getUser(senderId));
  const name = UserUtilsDefault.getName(stateFromStores);
  closure_3 = useNavigation.useNavigation();
  const obj4 = { children: null };
  const items1 = [closure_14(TrafficConeSpotIllustration.TrafficConeSpotIllustration, {}), ,];
  const obj5 = { style: tmp.warningText, children: null };
  const obj6 = {
    variant: "heading-xl/semibold",
    style: tmp.takeoverHeader,
    accessibilityRole: "header",
    children: null,
  };
  const intl = util.intl;
  obj6.children = intl.string(util.t.sSMgC6);
  const items2 = [closure_14(Text_Text.Text, obj6)];
  const obj7 = { variant: "body-md/medium", style: tmp.takeoverDescription, children: null };
  const intl2 = util.intl;
  obj7.children = intl2.format(util.t.q2QrTY, { username: name });
  items2[1] = closure_14(Text_Text.Text, obj7);
  obj5.children = items2;
  items1[1] = closure_15(closure_8, obj5);
  const obj8 = { style: tmp.ctaContainer, children: null };
  const obj9 = { variant: "primary", size: "lg", text: null, grow: true, onPress: null };
  const intl3 = util.intl;
  obj9.text = intl3.string(util.t["+o4Q7e"]);
  obj9.onPress = function onPress() {
    closure_3.push("TAKE_ACTION", { warningId, senderId });
    dependencyMap(SafetyWarningUtils.CtaEventTypes.USER_TAKEOVER_MODAL_TAKE_ACTION);
  };
  const items3 = [closure_14(components_Button_Button.Button, obj9)];
  const obj10 = { variant: "secondary", size: "lg", text: null, grow: true, onPress: null };
  const intl4 = util.intl;
  obj10.text = intl4.string(util.t.xLkGzP);
  obj10.onPress = function onPress() {
    closure_3.push("SAFETY_TIPS");
    dependencyMap(SafetyWarningUtils.CtaEventTypes.USER_TAKEOVER_MODAL_SAFETY_TIPS);
  };
  items3[1] = closure_14(components_Button_Button.Button, obj10);
  obj8.children = items3;
  items1[2] = closure_15(closure_8, obj8);
  obj4.children = items1;
  return closure_15(ScreenContainer, obj4);
}
function TakeActionScreen(arg0) {
  ({ senderId, isReported, channelId, setReported, trackAnalyticsEvent } = arg0);
  const tmp = closure_17();
  const obj = { children: null };
  items = [gesture(ShieldSpotIllustration.ShieldSpotIllustration, {}), ,];
  const obj2 = { style: tmp.warningText, children: null };
  const obj3 = {
    variant: "heading-xl/semibold",
    style: tmp.takeoverHeader,
    accessibilityRole: "header",
    children: null,
  };
  const intl = util.intl;
  obj3.children = intl.string(util.t["mWO+ys"]);
  const items1 = [gesture(Text_Text.Text, obj3)];
  const obj4 = { variant: "body-md/medium", style: tmp.takeoverDescription, children: null };
  const intl2 = util.intl;
  obj4.children = intl2.string(util.t.S0XtKF);
  items1[1] = gesture(Text_Text.Text, obj4);
  obj2.children = items1;
  items[1] = colors(React5, obj2);
  items[2] = gesture(TakeActionScreenDefault, { senderId, channelId, isReported, setReported, trackAnalyticsEvent });
  obj.children = items;
  return colors(ScreenContainer, obj);
}
function SafetyTipsScreen() {
  const obj = { children: null };
  const obj2 = { style: closure_17().safetyTips, children: null };
  const obj3 = { showHeader: true, description: null, safetyTips: null };
  const intl = util.intl;
  obj3.description = intl.string(util.t.DJMZX6);
  const tmp = SafetyTipsSectionDefault;
  obj3.safetyTips = state().map((children, index) =>
    closure_1_14(Text_Text.Text, { variant: "body-sm/medium", children }, index),
  );
  obj2.children = gesture(tmp, obj3);
  obj.children = gesture(React5, obj2);
  return gesture(ScreenContainer, obj);
}
function CrisisTextLineScreen(trackAnalyticsEvent) {
  trackAnalyticsEvent = trackAnalyticsEvent.trackAnalyticsEvent;
  const tmp = closure_17();
  const obj = { children: null };
  items = [closure_14(trackAnalyticsEvent(18368).SafetyChatSpotIllustration, {}), ,];
  const obj2 = { style: tmp.warningText, children: null };
  const obj3 = {
    variant: "heading-xl/semibold",
    style: tmp.takeoverHeader,
    accessibilityRole: "header",
    children: null,
  };
  const intl = trackAnalyticsEvent(1114).intl;
  obj3.children = intl.string(trackAnalyticsEvent(1114).t.NUMAsF);
  const items1 = [closure_14(trackAnalyticsEvent(5925).Text, obj3)];
  const obj4 = { variant: "body-md/medium", style: tmp.takeoverDescription, children: null };
  const intl2 = trackAnalyticsEvent(1114).intl;
  obj4.children = intl2.string(trackAnalyticsEvent(1114).t.uicS5l);
  items1[1] = closure_14(trackAnalyticsEvent(5925).Text, obj4);
  obj2.children = items1;
  items[1] = closure_15(closure_8, obj2);
  const obj5 = { style: tmp.ctaContainer, children: null };
  const obj6 = { variant: "secondary", size: "lg", text: null, grow: true, onPress: null };
  const intl3 = trackAnalyticsEvent(1114).intl;
  obj6.text = intl3.string(trackAnalyticsEvent(1114).t.lkUb4S);
  obj6.onPress = function onPress() {
    timestampProducer.openURL(refs);
    trackAnalyticsEvent(SafetyWarningUtils.CtaEventTypes.USER_TAKEOVER_MODAL_CTL_SMS);
  };
  const items2 = [closure_14(trackAnalyticsEvent(5939).Button, obj6)];
  const obj7 = { variant: "secondary", size: "lg", text: null, grow: true, onPress: null };
  const intl4 = trackAnalyticsEvent(1114).intl;
  obj7.text = intl4.string(trackAnalyticsEvent(1114).t.ogLlvy);
  obj7.onPress = function onPress() {
    timestampProducer.openURL(closure_2_11);
    trackAnalyticsEvent(SafetyWarningUtils.CtaEventTypes.USER_TAKEOVER_MODAL_CTL_WEB);
  };
  items2[1] = closure_14(trackAnalyticsEvent(5939).Button, obj7);
  obj5.children = items2;
  items[2] = closure_15(closure_8, obj5);
  obj.children = items;
  return closure_15(ScreenContainer, obj);
}
const useState = fn(19).useState;
get_ActivityIndicator = fn(17);
({ Linking: closure_6, ScrollView: metroImportDefault, View: closure_8 } = get_ActivityIndicator);
const Constants = fn(12156);
({
  CRISIS_TEXT_LINE_SMS_URI: closure_10,
  CRISIS_TEXT_LINE_URL: closure_11,
  TAKEOVER_MODAL_KEY: closure_12,
  getInappropriateConversationsSafetyTips: map1,
} = Constants);
const jsxProd = fn(21);
({ jsx: closure_14, jsxs: closure_15 } = jsxProd);
let createStyles = fn(5398);
let closure_16 = createStyles.createStyles((arg0) => {
  const obj = {
    scrollView: { height: "100%" },
    content: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      paddingHorizontal: nativeDefault.space.PX_32,
      paddingVertical: Math.max(arg0, nativeDefault.space.PX_32),
      gap: nativeDefault.space.PX_16,
      flexGrow: 1,
    },
  };
  return obj;
});
createStyles = fn(5398);
let obj3 = {
  warningText: {
    marginBottom: nativeDefault.space.PX_16,
    display: "flex",
    alignItems: "center",
    gap: nativeDefault.space.PX_4,
  },
  ctaContainer: null,
  takeoverHeader: null,
  takeoverDescription: null,
  safetyTips: null,
};
let obj4 = {
  marginBottom: nativeDefault.space.PX_16,
  display: "flex",
  alignItems: "center",
  gap: nativeDefault.space.PX_4,
};
obj3.ctaContainer = { display: "flex", alignItems: "center", alignSelf: "stretch", gap: nativeDefault.space.PX_16 };
obj3.takeoverHeader = { textAlign: "center", maxWidth: 268 };
obj3.takeoverDescription = { textAlign: "center" };
obj3.safetyTips = { alignSelf: "stretch" };
let closure_17 = createStyles.createStyles(obj3);
const size = fn(2);
let result = size.fileFinishedImporting(
  "modules/self_mod/inappropriate_conversation/native/components/InappropriateConversationModal.tsx",
);

export default function InappropriateConversationModal(channelId) {
  channelId = channelId.channelId;
  const warningId = channelId.warningId;
  const warningType = channelId.warningType;
  const senderId = channelId.senderId;
  let memo;
  [tmp2, tmp3] = senderId(memo(false), 2);
  const tmp = senderId(memo(false), 2);
  const tmp4 = null != channelId(warningType[22]).useSafetyToolsButtonTooltipForChannel(channelId);
  noop = tmp4;
  items = [channelId, warningId, warningType, senderId, tmp4];
  memo = noop.useMemo(() => ({ channelId, senderId, warningId, warningType, isNudgeWarning }), items);
  const items1 = [channelId, warningId, memo];
  const items2 = [memo];
  const callback = noop.useCallback(() => {
    ModalActionCreatorsDefault.popWithKey(application_id);
    items = [warningId];
    const result = ChannelSafetyWarningsActionCreators.dismissChannelSafetyWarnings(channelId, items);
    const obj4 = {};
    const merged = Object.assign(memo);
    obj4.cta = SafetyWarningUtils.CtaEventTypes.USER_TAKEOVER_MODAL_DISMISS;
    SafetyWarningUtils.trackCtaEvent(obj4);
  }, items1);
  const effect = noop.useEffect(() => {
    const obj2 = {};
    const merged = Object.assign(memo);
    obj2.viewName = SafetyWarningUtils.ViewNameTypes.SAFETY_TAKEOVER_MODAL;
    SafetyWarningUtils.trackNamedViewEvent(obj2);
  }, items2);
  const items3 = [channelId, warningId, senderId, warningType, tmp4];
  const callback1 = noop.useCallback((cta) => {
    SafetyWarningUtils.trackCtaEvent({ channelId, warningId, senderId, warningType, cta, isNudgeWarning });
  }, items3);
  let obj2 = { screens: null, initialRouteName: "INTRO" };
  closure_129_0 = warningId;
  closure_129_1 = senderId;
  closure_129_2 = channelId;
  closure_129_3 = tmp2;
  closure_129_4 = tmp3;
  closure_129_5 = callback;
  closure_129_6 = callback1;
  const obj3 = { title: "", fullscreen: true, headerRight: null, headerLeft: null };
  let obj = channelId(warningType[22]);
  obj3.headerRight = channelId(warningType[21]).getHeaderCloseButton(() => memo());
  let obj4 = channelId(warningType[21]);
  obj3.headerLeft = channelId(warningType[21]).getHeaderBackButton();
  const obj6 = { INTRO: null, TAKE_ACTION: null, SAFETY_TIPS: null, CRISIS_TEXT_LINE: null };
  const obj7 = {};
  let merged = Object.assign(obj3);
  obj7.headerLeft = function headerLeft() {
    return null;
  };
  obj7.render = function render() {
    return gesture(IntroScreen, { warningId: channelId, senderId: warningId, trackAnalyticsEvent });
  };
  obj6.INTRO = obj7;
  const obj8 = {};
  const merged1 = Object.assign(obj3);
  obj8.render = function render() {
    return gesture(TakeActionScreen, {
      senderId: warningId,
      channelId: warningType,
      isReported: senderId,
      setReported,
      trackAnalyticsEvent,
    });
  };
  obj6.TAKE_ACTION = obj8;
  const obj9 = {};
  const merged2 = Object.assign(obj3);
  obj9.render = function render() {
    return closure_1_14(SafetyTipsScreen, {});
  };
  obj6.SAFETY_TIPS = obj9;
  const obj10 = {};
  const merged3 = Object.assign(obj3);
  obj10.render = function render() {
    return gesture(CrisisTextLineScreen, { trackAnalyticsEvent });
  };
  obj6.CRISIS_TEXT_LINE = obj10;
  obj2.screens = obj6;
  return closure_14(channelId(warningType[25]).Navigator, obj2);
}
