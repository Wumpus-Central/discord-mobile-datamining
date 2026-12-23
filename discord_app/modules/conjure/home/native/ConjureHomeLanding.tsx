// discord_app/modules/conjure/home/native/ConjureHomeLanding.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import Link from "../../../../../_runtime/01510_Link.js";
import ActionSheetActionCreators from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import ConjureEffortPicker from "../../model_settings/native/ConjureEffortPicker.tsx";
import ConjureLandingModelChoices from "../../create/ConjureLandingModelChoices.tsx";
import conjureStandaloneScenes from "../../builder/native/conjureStandaloneScenes.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
get_ActivityIndicator = fn(17);
({ ScrollView: hasOwnProperty, View: closure_6 } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8 } = jsxProd);
const PX_32 = nativeDefault.space.PX_32;
const createStyles = fn(5396);
let obj2 = {
  root: { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW },
  scroll: { flex: 1 },
  content: null,
  hero: null,
  badgeRow: null,
  carousel: null,
  showcase: null,
  showcaseTitle: null,
  error: null,
  composerAccessory: null,
};
let obj3 = { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
obj2.content = { paddingTop: nativeDefault.space.PX_32, paddingBottom: nativeDefault.space.PX_32, gap: PX_32 };
let obj4 = { paddingTop: nativeDefault.space.PX_32, paddingBottom: nativeDefault.space.PX_32, gap: PX_32 };
obj2.hero = { gap: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_32 };
obj2.badgeRow = { flexDirection: "row" };
let obj6 = { marginBottom: null };
const diff = nativeDefault.space.PX_48 - PX_32;
obj6.marginBottom = diff - fn(19818).CONJURE_HOME_CAROUSEL_ROOM_BELOW;
obj2.carousel = obj6;
let obj5 = { gap: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_32 };
obj2.showcase = { gap: nativeDefault.space.PX_16 };
let obj7 = { gap: nativeDefault.space.PX_16 };
obj2.showcaseTitle = { paddingHorizontal: nativeDefault.space.PX_16 };
let obj8 = { paddingHorizontal: nativeDefault.space.PX_16 };
obj2.error = { paddingHorizontal: nativeDefault.space.PX_16, paddingBottom: nativeDefault.space.PX_8 };
let obj9 = { paddingHorizontal: nativeDefault.space.PX_16, paddingBottom: nativeDefault.space.PX_8 };
obj2.composerAccessory = {
  flex: 1,
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  gap: nativeDefault.space.PX_8,
};
let closure_9 = createStyles.createStyles(obj2);
let closure_10 = {
  code: "(function ConjureHomeLandingTsx1(){let[keyboardHeight,safeAreaBottom]=this.__closure;return{paddingBottom:Math.max(keyboardHeight.get(),safeAreaBottom)};})",
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/home/native/ConjureHomeLanding.tsx");

export default function ConjureHomeLanding(focusRequest) {
  focusRequest = focusRequest.focusRequest;
  if (focusRequest === undefined) {
    focusRequest = null;
  }
  _require = undefined;
  let first;
  dependencyMap = undefined;
  _slicedToArray = undefined;
  let ref;
  first1 = undefined;
  onChange = undefined;
  const tmp2 = closure_9();
  const navigation = require("useNavigation").useNavigation();
  _require = navigation;
  let obj = require("useNavigation");
  const tmp7 = first(19491)();
  items = [closure_10, tmp7, first(1637)().bottom];
  _require = undefined;
  first = undefined;
  [tmp8, tmp9, tmp10] = items;
  class ConjureHomeLandingTsx1 {
    constructor() {
      obj = { paddingBottom: Math.max(closure_0.get(), closure_1) };
      return obj;
    }
  }
  const items1 = [tmp9, tmp10];
  ConjureHomeLandingTsx1.__closure = items1;
  ConjureHomeLandingTsx1.__workletHash = 1190769444170;
  ConjureHomeLandingTsx1.__initData = tmp8;
  const animatedStyle = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(ConjureHomeLandingTsx1);
  const tmp13 = _slicedToArray(ref.useState(require("conjureTarget").CONJURE_TARGET_USER), 2);
  first = tmp13[0];
  let obj2 = require("../../../../../_runtime/metro/01662__.js");
  const conjureEligibleGuilds = require("useConjureProjects").useConjureEligibleGuilds("ConjureHomeLanding");
  let CONJURE_TARGET_USER = first;
  if (first !== require("conjureTarget").CONJURE_TARGET_USER) {
    CONJURE_TARGET_USER = first;
    if (!conjureEligibleGuilds.some((id) => id.id === first)) {
      CONJURE_TARGET_USER = tmp3(19833).CONJURE_TARGET_USER;
    }
  }
  let tmp15 = null;
  if (CONJURE_TARGET_USER !== require("conjureTarget").CONJURE_TARGET_USER) {
    tmp15 = CONJURE_TARGET_USER;
  }
  dependencyMap = obj3.useRef(0);
  const tmp3Result = require("useConjureProjects");
  [tmp17, c3] = ref.useState(true);
  const callback = obj3.useCallback((nativeEvent) => {
    _undefined2(nativeEvent.nativeEvent.contentOffset.y < ref.current);
  }, []);
  const callback1 = obj3.useCallback((nativeEvent) => {
    const layout = nativeEvent.nativeEvent.layout;
    closure_2.current = layout.y + layout.height;
  }, []);
  ref = obj3.useRef(null);
  const callback2 = obj3.useCallback(() => {
    const current = ref.current;
    let blurResult;
    if (current != null) {
      blurResult = current.blur();
    }
    return blurResult;
  }, []);
  const items2 = [navigation];
  const callback3 = obj3.useCallback((projectId) => {
    if (_undefined.isFocused()) {
      const obj2 = { projectId, entryPoint: "create" };
      _undefined.dispatch(Link.StackActions.replace(conjureStandaloneScenes.ConjureScreenScenes.CHAT, obj2));
    }
  }, items2);
  first(11313)();
  [first1, onChange] = ref.useState(null);
  const items3 = [first1];
  const callback4 = obj3.useCallback(() => {
    const obj2 = { key: ConjureEffortPicker.CONJURE_EFFORT_PICKER_SHEET_KEY, content: null };
    let CONJURE_DEFAULT_TIER_SETTINGS = first1;
    if (first1 == null) {
      CONJURE_DEFAULT_TIER_SETTINGS = ConjureLandingModelChoices.CONJURE_DEFAULT_TIER_SETTINGS;
    }
    obj2.content = metroImportDefault(ConjureEffortPicker.ConjureEffortPickerSheet, {
      initialSettings: CONJURE_DEFAULT_TIER_SETTINGS,
      onChange,
    });
    ActionSheetActionCreators.showActionSheet(obj2);
    const obj3 = { initialSettings: CONJURE_DEFAULT_TIER_SETTINGS, onChange };
  }, items3);
  const tmp27 = first(19834)({ guildId: tmp15, modelSettings: first1, onCreated: callback3 });
  ({ sending, createError } = tmp27);
  const obj4 = { style: null, children: null };
  const items4 = [tmp2.root, animatedStyle];
  obj4.style = items4;
  const items5 = [closure_7(first(19839), {}), , ,];
  const obj5 = {
    style: tmp2.scroll,
    contentContainerStyle: tmp2.content,
    keyboardShouldPersistTaps: "handled",
    onScrollBeginDrag: callback2,
    onTouchEnd: callback2,
    onScroll: callback,
    scrollEventThrottle: 100,
    children: null,
  };
  const obj6 = { style: tmp2.hero, children: null };
  const obj7 = { style: tmp2.badgeRow, children: null };
  const obj8 = { type: null, variant: "primary" };
  const obj9 = { text: null };
  const intl = tmp3(1114).intl;
  obj9.text = intl.string(first(4497).y6T1Nu);
  obj8.type = obj9;
  obj7.children = closure_7(require("Badge").Badge, obj8);
  const items6 = [closure_7(onChange, obj7), ,];
  const obj10 = { variant: "display-md", color: "text-strong", accessibilityRole: "header", children: null };
  const intl2 = tmp3(1114).intl;
  obj10.children = intl2.string(first(4497).doYpEy);
  items6[1] = closure_7(require("Text/Text").Text, obj10);
  const obj11 = { variant: "body-sm/normal", color: "text-strong", children: null };
  const intl3 = tmp3(1114).intl;
  obj11.children = intl3.string(first(4497).BH58fD);
  items6[2] = closure_7(require("Text/Text").Text, obj11);
  obj6.children = items6;
  const items7 = [closure_8(onChange, obj6), ,];
  const tmp12Result = _slicedToArray(ref.useState(true), 2);
  const tmp30 = onChange;
  items7[1] = closure_7(onChange, {
    style: tmp2.carousel,
    onLayout: callback1,
    children: closure_7(first(19818), { onScreen: tmp17 }),
  });
  const obj13 = { style: tmp2.showcase, children: null };
  const obj14 = {
    variant: "heading-lg/medium",
    color: "text-strong",
    accessibilityRole: "header",
    style: tmp2.showcaseTitle,
    children: null,
  };
  const intl4 = tmp3(1114).intl;
  obj14.children = intl4.string(first(4497).IiQEVd);
  const items8 = [closure_7(require("Text/Text").Text, obj14), closure_7(first(19840), {})];
  obj13.children = items8;
  items7[2] = closure_8(onChange, obj13);
  obj5.children = items7;
  items5[1] = closure_8(first1, obj5);
  let tmp29Result = null;
  if (null != createError) {
    const obj15 = {
      variant: "body-sm/normal",
      color: "text-feedback-critical",
      style: tmp2.error,
      children: createError,
    };
    tmp29Result = closure_7(tmp3(5923).Text, obj15);
  }
  items5[2] = tmp29Result;
  const obj16 = {
    projectId: null,
    canSend: true,
    running: false,
    onSendFiles: null,
    sending: null,
    focusRequest: null,
    ref: null,
    placeholder: null,
    stackedAccessory: null,
  };
  const obj12 = { style: tmp2.carousel, onLayout: callback1, children: closure_7(first(19818), { onScreen: tmp17 }) };
  obj16.projectId = require("ConjureHomeTypes").CONJURE_HOME_DRAFT_KEY;
  obj16.onSendFiles = tmp27.handleSend;
  obj16.sending = sending;
  obj16.focusRequest = focusRequest;
  obj16.ref = ref;
  const intl5 = tmp3(1114).intl;
  obj16.placeholder = intl5.string(first(4497).Hy0OLY);
  const obj17 = { style: tmp2.composerAccessory, children: null };
  const items9 = [
    closure_7(first(19842), { target: CONJURE_TARGET_USER, guilds: conjureEligibleGuilds, onChange: tmp13[1] }),
  ];
  const obj18 = { IconComponent: null, onPress: null, disabled: null, accessibilityLabel: null };
  const tmp6Result = first(19811);
  obj18.IconComponent = require("FiltersHorizontalIcon").FiltersHorizontalIcon;
  obj18.onPress = callback4;
  obj18.disabled = sending;
  const intl6 = tmp3(1114).intl;
  obj18.accessibilityLabel = intl6.string(first(4497)["k2JN/p"]);
  items9[1] = closure_7(first(13687), obj18);
  obj17.children = items9;
  obj16.stackedAccessory = closure_8(tmp30, obj17);
  items5[3] = closure_7(tmp6Result, obj16);
  obj4.children = items5;
  return closure_8(first(1662).View, obj4);
}
