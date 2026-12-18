// discord_app/modules/qualtrics/native/SurveyModalScreen.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import setAccessibilityFocus from "../../a11y/native/setAccessibilityFocus.android.tsx";
import NavigatorHeader from "../../../design/components/Navigator/native/NavigatorHeader.native.tsx";
import useSafeAreaInsetsKeyboardAwareDefault from "../../safe_area/useSafeAreaInsetsKeyboardAware.native.tsx";
import ClipboardCheckIcon from "../../../design/components/Icon/native/redesign/generated/ClipboardCheckIcon.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
get_ActivityIndicator = fn(17);
({ Keyboard: closure_4, ScrollView: hasOwnProperty, View: closure_6 } = get_ActivityIndicator);
const ACTION_SHEET_MAX_WIDTH = fn(7749).ACTION_SHEET_MAX_WIDTH;
const jsxProd = fn(21);
({ jsx: closure_8, Fragment: closure_9, jsxs: closure_10 } = jsxProd);
const createStyles = fn(5327);
let closure_11 = createStyles.createStyles(() => {
  let num = arg0;
  if (arg0 === undefined) {
    num = 0;
  }
  const obj = {
    screen: { flex: 1, paddingBottom: num },
    scroll: { flex: 1 },
    scrollContent: { flexGrow: 1, padding: nativeDefault.space.PX_16 },
    content: null,
    progress: null,
    track: null,
    first: null,
    second: null,
    footer: null,
    actions: null,
    thanks: null,
    successIcon: null,
    thanksBody: null,
    headerIcon: null,
  };
  const obj2 = { flexGrow: 1, padding: nativeDefault.space.PX_16 };
  obj.content = {
    width: "100%",
    maxWidth: ACTION_SHEET_MAX_WIDTH,
    alignSelf: "center",
    gap: nativeDefault.space.PX_16,
  };
  const obj3 = { width: "100%", maxWidth: ACTION_SHEET_MAX_WIDTH, alignSelf: "center", gap: nativeDefault.space.PX_16 };
  obj.progress = { gap: nativeDefault.space.PX_8 };
  const obj4 = { gap: nativeDefault.space.PX_8 };
  obj.track = {
    height: nativeDefault.space.PX_4,
    borderRadius: nativeDefault.radii.round,
    backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
    overflow: "hidden",
  };
  const size = { height: "100%", width: "50%", backgroundColor: nativeDefault.colors.BACKGROUND_BRAND };
  obj.first = size;
  const size1 = { height: "100%", width: "100%", backgroundColor: nativeDefault.colors.BACKGROUND_BRAND };
  obj.second = size1;
  const obj5 = {
    height: nativeDefault.space.PX_4,
    borderRadius: nativeDefault.radii.round,
    backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
    overflow: "hidden",
  };
  obj.footer = {
    paddingHorizontal: nativeDefault.space.PX_16,
    paddingVertical: nativeDefault.space.PX_16,
    borderTopWidth: 1,
    borderTopColor: nativeDefault.colors.BORDER_MUTED,
  };
  obj.actions = { width: "100%", maxWidth: ACTION_SHEET_MAX_WIDTH, alignSelf: "center" };
  obj.thanks = { flex: 1, justifyContent: "center", gap: 0 };
  const obj6 = {
    paddingHorizontal: nativeDefault.space.PX_16,
    paddingVertical: nativeDefault.space.PX_16,
    borderTopWidth: 1,
    borderTopColor: nativeDefault.colors.BORDER_MUTED,
  };
  obj.successIcon = {
    alignSelf: "flex-start",
    padding: nativeDefault.space.PX_12,
    borderRadius: nativeDefault.radii.round,
    backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_POSITIVE,
    marginBottom: nativeDefault.space.PX_16,
  };
  const obj7 = {
    alignSelf: "flex-start",
    padding: nativeDefault.space.PX_12,
    borderRadius: nativeDefault.radii.round,
    backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_POSITIVE,
    marginBottom: nativeDefault.space.PX_16,
  };
  obj.thanksBody = { marginTop: nativeDefault.space.PX_4, marginBottom: nativeDefault.space.PX_24 };
  const obj9 = { marginEnd: nativeDefault.space.PX_8, transform: null };
  const obj8 = { marginTop: nativeDefault.space.PX_4, marginBottom: nativeDefault.space.PX_24 };
  items = [{ translateY: -nativeDefault.space.PX_4 / 2 }];
  obj9.transform = items;
  obj.headerIcon = obj9;
  return obj;
});
let size = fn(2);
let result = size.fileFinishedImporting("modules/qualtrics/native/SurveyModalScreen.tsx");

export default function SurveyModalScreen(arg0) {
  ({ question, footer } = arg0);
  ({ thanksBody, onClose, children } = arg0);
  const tmp3 = closure_11(useSafeAreaInsetsKeyboardAwareDefault().insets.bottom);
  const ref = noop.useRef(null);
  importDefault = tmp5;
  items = [null == question];
  const effect = noop.useEffect(() => {
    if (closure_1) {
      React4.dismiss();
      const obj2 = { ref };
      const result = setAccessibilityFocus.setAccessibilityFocus(obj2);
    }
  }, items);
  let obj = { style: tmp3.screen, children: null };
  let obj2 = {
    style: tmp3.scroll,
    contentContainerStyle: tmp3.scrollContent,
    keyboardShouldPersistTaps: "handled",
    children: null,
  };
  const items1 = [tmp3.content];
  let thanks = tmp5;
  if (null == question) {
    thanks = tmp3.thanks;
  }
  const obj3 = { style: items1, children: null };
  items1[1] = thanks;
  const obj4 = { children: null };
  const obj5 = { style: null, children: null };
  if (null == question) {
    obj5.style = tmp3.successIcon;
    const obj6 = { size: "md", color: tmp(575).colors.ICON_FEEDBACK_POSITIVE };
    obj5.children = closure_8(ref(7731).CheckmarkSmallIcon, obj6);
    const items2 = [closure_8(closure_6, obj5), , ,];
    const obj7 = { ref, variant: "heading-lg/semibold", children: null };
    const intl2 = ref(1114).intl;
    obj7.children = intl2.string(ref(1114).t.kZbFIO);
    items2[1] = closure_8(ref(5855).Heading, obj7);
    const obj8 = { variant: "body-md/normal", color: "text-subtle", style: tmp3.thanksBody, children: thanksBody };
    items2[2] = closure_8(ref(5855).Text, obj8);
    const obj9 = { text: null, variant: "secondary", onPress: null };
    const intl3 = ref(1114).intl;
    obj9.text = intl3.string(ref(1114).t.cpT0Cq);
    obj9.onPress = onClose;
    items2[3] = closure_8(ref(5869).Button, obj9);
    obj4.children = items2;
    let tmp13 = ref;
    let tmp14 = obj4;
  } else {
    obj5.style = tmp3.progress;
    const obj10 = { variant: "body-sm/medium", color: "text-subtle", children: null };
    const intl = ref(1114).intl;
    const obj11 = { step: question };
    obj10.children = intl.format(tmp(2209).oVt9CC, obj11);
    const items3 = [closure_8(ref(5855).Text, obj10)];
    const obj12 = {
      style: tmp3.track,
      accessibilityElementsHidden: true,
      importantForAccessibility: "no-hide-descendants",
      children: null,
    };
    const obj13 = { style: 1 === question ? tmp3.first : tmp3.second };
    obj12.children = closure_8(closure_6, obj13);
    items3[1] = closure_8(closure_6, obj12);
    obj5.children = items3;
    const items4 = [closure_10(closure_6, obj5), children];
    obj4.children = items4;
    tmp13 = ref;
    tmp14 = obj4;
  }
  obj3.children = closure_10(closure_9, tmp14);
  obj2.children = closure_8(closure_6, obj3);
  const items5 = [closure_8(closure_5, obj2)];
  let tmp9Result = null;
  if (null != question) {
    tmp9Result = null;
    if (null != footer) {
      const obj14 = { style: tmp3.footer, children: null };
      const obj15 = { direction: "horizontal", spacing: tmp(575).space.PX_8, style: tmp3.actions, children: footer };
      obj14.children = closure_8(tmp13(5854).Stack, obj15);
      tmp9Result = closure_8(closure_6, obj14);
    }
  }
  items5[1] = tmp9Result;
  obj.children = items5;
  return closure_10(closure_6, obj);
}
export function SurveyModalHeader(title) {
  const obj = { title: title.title, icon: null };
  const obj2 = { style: closure_11().headerIcon, children: null };
  const tmp = closure_11();
  obj2.children = React5(ClipboardCheckIcon.ClipboardCheckIcon, {
    size: "sm",
    color: nativeDefault.colors.ICON_DEFAULT,
  });
  obj.icon = React5(timestampProducer, obj2);
  return React5(NavigatorHeader.NavigatorHeader, obj);
}
