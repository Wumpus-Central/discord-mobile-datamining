// discord_app/modules/conjure/projects/native/ConjureProjectList.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef1659 from "../../../../../_runtime/metro/01659__.js";
import _modDef4381 from "../../intl/ConjureUntranslated.messages.js";
import RootNavigationRef from "../../../main_tabs_v2/RootNavigationRef.native.tsx";
import ActionSheetActionCreators from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import spring_spring from "../../../../design/animation/reanimated/spring/spring.tsx";
import springPresets from "../../../../design/animation/reanimated/spring/springPresets.tsx";
import timing_timing from "../../../../design/animation/reanimated/timing/timing.tsx";
import timingPresets from "../../../../design/animation/reanimated/timing/timingPresets.tsx";
import ConjureActionCreators from "../ConjureActionCreators.tsx";
import useIsUsingClientThemeDefault from "../../../client_themes/native/useIsUsingClientTheme.tsx";
import ConjureRemixSheet from "../../remix/native/ConjureRemixSheet.tsx";
import filterConjureProjectsByName from "../filterConjureProjectsByName.tsx";
import useAnimatedKeyboardHeightDefault from "../../../keyboard/native/useAnimatedKeyboardHeight.tsx";
import conjureStandaloneScenes from "../../builder/native/conjureStandaloneScenes.tsx";
import ConjureEffortPicker from "../../model_settings/native/ConjureEffortPicker.tsx";
import useConjureNativeHomeCreateDefault from "../../home/native/useConjureNativeHomeCreate.tsx";
import ConjureLandingModelChoices from "../../create/ConjureLandingModelChoices.tsx";
import useConjureCollapsedProjectsDefault from "../../home/useConjureCollapsedProjects.tsx";
import ConjureServerProjectRowDefault from "ConjureServerProjectRow.tsx";
import useConjureServerProjectsDefault from "../../home/useConjureServerProjects.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import GatewayConnectionStore from "../../../gateway/GatewayConnectionStore.tsx";
import UserSettingsProtoStore from "../../../user_settings/UserSettingsProtoStore.tsx";
import GuildStore from "../../../../stores/GuildStore.tsx";

const require = globalThis.__r;
const ConjureRemixSheetDefault = ConjureRemixSheet;

require = fn;
function ExpandingSearchBar(open) {
  open = open.open;
  _require = open;
  importDefault = undefined;
  let sharedValue1;
  ({ onChange, onBlur, ref } = open);
  const tmp = closure_17();
  let num = 0;
  if (open) {
    num = 1;
  }
  const sharedValue = require("../../../../../_runtime/metro/01659__.js").useSharedValue(num);
  let obj = require("../../../../../_runtime/metro/01659__.js");
  sharedValue1 = require("../../../../../_runtime/metro/01659__.js").useSharedValue(0);
  items = [open, sharedValue];
  const effect = noop.useEffect(() => {
    let num = 0;
    if (c0) {
      num = 1;
    }
    const result = _undefined2.set(timing_timing.withTiming(num, timingPresets.timingFast));
  }, items);
  const items1 = [sharedValue1];
  const callback = noop.useCallback((nativeEvent) => sharedValue1.set(nativeEvent.nativeEvent.layout.height), items1);
  const tmp2Result = require("../../../../../_runtime/metro/01659__.js");
  const items2 = [closure_19, sharedValue, sharedValue1];
  _require = undefined;
  importDefault = undefined;
  [tmp8, tmp9, tmp10] = items2;
  class ConjureProjectListTsx1 {
    constructor() {
      obj = { height: null, opacity: null };
      value = closure_0.get();
      obj.height = value * closure_1.get();
      obj.opacity = closure_0.get();
      return obj;
    }
  }
  const items3 = [tmp9, tmp10];
  ConjureProjectListTsx1.__closure = items3;
  ConjureProjectListTsx1.__workletHash = 7355711429035;
  ConjureProjectListTsx1.__initData = tmp8;
  const animatedStyle = require("../../../../../_runtime/metro/01659__.js").useAnimatedStyle(ConjureProjectListTsx1);
  const obj2 = {
    style: null,
    pointerEvents: null,
    accessibilityElementsHidden: null,
    importantForAccessibility: null,
    children: null,
  };
  const items4 = [tmp.searchClip, animatedStyle];
  obj2.style = items4;
  let str = "none";
  if (open) {
    str = "auto";
  }
  obj2.pointerEvents = str;
  obj2.accessibilityElementsHidden = !open;
  let str2 = "no-hide-descendants";
  if (open) {
    str2 = "auto";
  }
  obj2.importantForAccessibility = str2;
  const obj3 = { style: tmp.searchContent, onLayout: callback, children: null };
  const obj4 = { ref, size: "md", onChange, onBlur, accessibilityLabel: null };
  const intl = tmp2(tmp3[14]).intl;
  obj4.accessibilityLabel = intl.string(require("../../intl/ConjureUntranslated.messages.js").u0kEN9);
  obj3.children = closure_13(require("Search/SearchBar").SearchBar, obj4);
  obj2.children = closure_13(closure_9, obj3);
  return closure_13(require("../../../../../_runtime/metro/01659__.js").View, obj2);
}
function ShowMoreToggle(expanded) {
  expanded = expanded.expanded;
  _require = undefined;
  const tmp = closure_17();
  const sharedValue = require("../../../../../_runtime/metro/01659__.js").useSharedValue(0);
  _require = sharedValue;
  items = [sharedValue];
  const items1 = [sharedValue];
  const callback = noop.useCallback(() => _undefined.set(timing_timing.withTiming(1, timingPresets.timingFast)), items);
  const callback1 = noop.useCallback(
    () => _undefined.set(timing_timing.withTiming(0, timingPresets.timingFast)),
    items1,
  );
  const obj = require("../../../../../_runtime/metro/01659__.js");
  const items2 = [closure_21, sharedValue, 0.5];
  _require = undefined;
  importDefault = undefined;
  [tmp7, tmp8, tmp9] = items2;
  class ConjureProjectListTsx2 {
    constructor() {
      obj = { opacity: 1 - closure_0.get() * (1 - closure_1) };
      return obj;
    }
  }
  const items3 = [tmp8, tmp9];
  ConjureProjectListTsx2.__closure = items3;
  ConjureProjectListTsx2.__workletHash = 845232683805;
  ConjureProjectListTsx2.__initData = tmp7;
  const obj3 = {
    style: tmp.showMore,
    hitSlop: rect,
    accessibilityRole: "button",
    accessibilityState: { expanded },
    onPress: expanded.onPress,
    onPressIn: callback,
    onPressOut: callback1,
    children: null,
  };
  const animatedStyle = require("../../../../../_runtime/metro/01659__.js").useAnimatedStyle(ConjureProjectListTsx2);
  const obj4 = { style: animatedStyle, children: null };
  const intl = tmp2(1113).intl;
  const tmp13 = _modDef4381;
  const obj2 = require("../../../../../_runtime/metro/01659__.js");
  obj4.children = closure_13(require("Text/Text").Text, {
    variant: "body-sm/medium",
    color: "text-muted",
    children: intl.string(expanded ? tmp13["ErYwU+"] : tmp13.Im1k9X),
  });
  obj3.children = closure_13(_modDef1659.View, obj4);
  return closure_13(closure_6, obj3);
}
function ProjectSection(title) {
  ({ projects, onOpen: require, onMore: importDefault, onShowLess: dependencyMap } = title);
  expanded = undefined;
  const tmp = closure_17();
  const tmp3 = useConjureCollapsedProjectsDefault(projects);
  ({ visibleProjects, expanded } = tmp3);
  const setExpanded = tmp3.setExpanded;
  let tmp8Result = null;
  if (0 !== projects.length) {
    const obj2 = { style: tmp.section, children: null };
    const obj3 = {
      variant: "body-sm/medium",
      color: "text-subtle",
      accessibilityRole: "header",
      style: tmp.sectionTitle,
      children: title.title,
    };
    items = [closure_13(Text_Text.Text, obj3), ,];
    const obj4 = {
      style: tmp.rows,
      children: visibleProjects.map((project) =>
        state(ConjureServerProjectRowDefault, { project, onPress, onMore }, project.id),
      ),
    };
    items[1] = closure_13(closure_9, obj4);
    let tmp10Result = null;
    if (tmp4) {
      const obj = {
        expanded,
        onPress() {
          if (expanded) {
            dependencyMap();
          }
          setExpanded(!expanded);
        },
      };
      tmp10Result = closure_13(ShowMoreToggle, obj);
    }
    items[2] = tmp10Result;
    obj2.children = items;
    tmp8Result = closure_14(closure_9, obj2);
  }
  return tmp8Result;
}
get_ActivityIndicator = fn(17);
({
  Pressable: closure_6,
  ScrollView: metroImportDefault,
  StyleSheet: closure_8,
  View: closure_9,
} = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: map1, jsxs: closure_14, Fragment: closure_15 } = jsxProd);
let rect = { top: nativeDefault.space.PX_8, bottom: nativeDefault.space.PX_8 };
let createStyles = fn(5244);
let obj = {
  root: { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST },
  body: { flex: 1 },
  bottomStack: { position: "absolute", left: 0, right: 0, bottom: 0 },
  heading: null,
  searchClip: null,
  searchContent: null,
  hero: null,
  section: null,
  sectionTitle: null,
  rows: null,
  showMore: null,
  listState: null,
  noAccess: null,
  noAccessButton: null,
  error: null,
  headerActions: null,
  composerAccessory: null,
};
let obj3 = { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
obj.heading = { paddingTop: nativeDefault.space.PX_8 };
obj.searchClip = { overflow: "hidden" };
let obj4 = { paddingTop: nativeDefault.space.PX_8 };
obj.searchContent = { paddingTop: nativeDefault.space.PX_16 };
let obj5 = { paddingTop: nativeDefault.space.PX_16 };
obj.hero = { paddingHorizontal: nativeDefault.space.PX_8 };
let obj6 = { paddingHorizontal: nativeDefault.space.PX_8 };
obj.section = { gap: nativeDefault.space.PX_8 };
let obj7 = { gap: nativeDefault.space.PX_8 };
obj.sectionTitle = { paddingHorizontal: nativeDefault.space.PX_8 };
let obj8 = { paddingHorizontal: nativeDefault.space.PX_8 };
obj.rows = { gap: nativeDefault.space.PX_4 };
let obj9 = { gap: nativeDefault.space.PX_4 };
obj.showMore = { alignSelf: "flex-start", paddingHorizontal: nativeDefault.space.PX_8 };
let obj10 = { alignSelf: "flex-start", paddingHorizontal: nativeDefault.space.PX_8 };
obj.listState = { alignItems: "center", gap: nativeDefault.space.PX_12, paddingVertical: nativeDefault.space.PX_24 };
let obj11 = { alignItems: "center", gap: nativeDefault.space.PX_12, paddingVertical: nativeDefault.space.PX_24 };
obj.noAccess = { gap: nativeDefault.space.PX_12, paddingHorizontal: nativeDefault.space.PX_8 };
obj.noAccessButton = { alignSelf: "flex-start" };
let obj12 = { gap: nativeDefault.space.PX_12, paddingHorizontal: nativeDefault.space.PX_8 };
obj.error = { paddingHorizontal: nativeDefault.space.PX_16, paddingBottom: nativeDefault.space.PX_8 };
let obj13 = { paddingHorizontal: nativeDefault.space.PX_16, paddingBottom: nativeDefault.space.PX_8 };
obj.headerActions = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
obj.composerAccessory = { flex: 1, flexDirection: "row", justifyContent: "flex-end" };
let closure_17 = createStyles.createStyles(obj);
createStyles = fn(5244);
let closure_18 = createStyles.createStyles((marginTop, height, bottom, arg3) => {
  const obj = {
    scroll: { flex: 1, marginTop },
    scrollDivider: null,
    listContent: null,
    scrimSpacer: null,
    disclaimer: null,
  };
  rect = {
    position: "absolute",
    top: marginTop,
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: nativeDefault.colors.BORDER_SUBTLE,
  };
  obj.scrollDivider = rect;
  const obj2 = {
    paddingTop: nativeDefault.space.PX_8,
    paddingHorizontal: nativeDefault.space.PX_16,
    paddingBottom: null,
    gap: nativeDefault.space.PX_24,
  };
  const sum = height + arg3 + bottom;
  obj2.paddingBottom = sum + nativeDefault.space.PX_24;
  obj.listContent = obj2;
  obj.scrimSpacer = { height };
  const rect1 = {
    position: "absolute",
    left: 0,
    right: 0,
    bottom,
    paddingHorizontal: nativeDefault.space.PX_16,
    textAlign: "center",
  };
  obj.disclaimer = rect1;
  return obj;
});
let closure_19 = {
  code: "(function ConjureProjectListTsx1(){let[progress,contentHeight]=this.__closure;return{height:progress.get()*contentHeight.get(),opacity:progress.get()};})",
};
let closure_21 = {
  code: "(function ConjureProjectListTsx2(){let[pressed,SHOW_MORE_PRESSED_OPACITY]=this.__closure;return{opacity:1-pressed.get()*(1-SHOW_MORE_PRESSED_OPACITY)};})",
};
let closure_24 = {
  code: "(function ConjureProjectListTsx3(){let[keyboardHeight]=this.__closure;return{paddingBottom:keyboardHeight.get()};})",
};
let closure_25 = {
  code: "(function ConjureProjectListTsx4(){let[keyboardHeight,bottomInset,disclaimerHeight]=this.__closure;return{paddingBottom:Math.max(keyboardHeight.get(),bottomInset+disclaimerHeight)};})",
};
let closure_26 = {
  code: "(function ConjureProjectListTsx5(){let[dividerOpacity]=this.__closure;return{opacity:dividerOpacity.get()};})",
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/projects/native/ConjureProjectList.tsx");

export default function ConjureProjectList(guildId) {
  guildId = guildId.guildId;
  _require = guildId;
  importDefault = undefined;
  asyncGeneratorStep = undefined;
  _slicedToArray = undefined;
  let navigation;
  let participating;
  let shared;
  let sharedValue;
  open = undefined;
  closure_11 = undefined;
  let ref1;
  first1 = undefined;
  closure_14 = undefined;
  let callback3;
  closure_16 = undefined;
  let callback6;
  let memo2;
  first2 = undefined;
  onChange = undefined;
  let ref2;
  first3 = undefined;
  closure_23 = undefined;
  sending = undefined;
  let callback11;
  let callback13;
  let ref;
  const headerHeight = require("../../../../../_runtime/metro/06892__.js").useHeaderHeight();
  let obj = require("../../../../../_runtime/metro/06892__.js");
  [tmp6, c1] = navigation.useState(0);
  const callback = navigation.useCallback((nativeEvent) => _undefined(nativeEvent.nativeEvent.layout.height), []);
  const tmp8 = callback6();
  dependencyMap = tmp8;
  const tmp5 = _slicedToArray(navigation.useState(0), 2);
  const tmp10 = useIsUsingClientThemeDefault();
  const token = require("useToken").useToken(nativeDefault.colors.BACKGROUND_BASE_LOWEST);
  let obj3 = require("useToken");
  let gradientValue = require("client_themes/ClientThemesUtils").useGradientValue(
    require("client_themes/ClientThemesUtils").GradientPercentage.END,
  );
  if (gradientValue == null) {
    gradientValue = token;
  }
  const bottom = tmp9(1634)().bottom;
  let obj4 = require("client_themes/ClientThemesUtils");
  let bound = bottom;
  if (tmpResult.isIOS()) {
    const _Math = Math;
    bound = Math.max(0, bottom - tmp9(575).space.PX_12);
  }
  tmpResult = require("PlatformUtils");
  const tmpResult10 = require("conjureCreateForm");
  let result = tmpResult10.isConjureEligibleGuild(
    require("useConjureProjects").useConjureEligibleGuilds("ConjureProjectList"),
    guildId,
  );
  asyncGeneratorStep = result;
  const tmpResult11 = require("useConjureProjects");
  [tmp17, c4] = navigation.useState(0);
  let num = 0;
  const callback1 = obj2.useCallback((nativeEvent) => _undefined3(nativeEvent.nativeEvent.layout.height), []);
  if (result) {
    num = tmp17;
  }
  const tmp19 = memo2(headerHeight, tmp6, bound, num);
  const tmp20 = useAnimatedKeyboardHeightDefault();
  const tmp4Result = _slicedToArray(navigation.useState(0), 2);
  items = [sending, tmp20];
  _require = undefined;
  [tmp21, tmp22] = items;
  class ConjureProjectListTsx3 {
    constructor() {
      obj = { paddingBottom: closure_0.get() };
      return obj;
    }
  }
  const items1 = [tmp22];
  ConjureProjectListTsx3.__closure = items1;
  ConjureProjectListTsx3.__workletHash = 9770395691228;
  ConjureProjectListTsx3.__initData = tmp21;
  const animatedStyle = require("../../../../../_runtime/metro/01659__.js").useAnimatedStyle(ConjureProjectListTsx3);
  const tmpResult12 = require("../../../../../_runtime/metro/01659__.js");
  const items2 = [callback11, tmp20, bound, num];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  [tmp24, tmp25, tmp26, tmp27] = items2;
  class ConjureProjectListTsx4 {
    constructor() {
      obj = { paddingBottom: Math.max(closure_0.get(), closure_1 + closure_2) };
      return obj;
    }
  }
  const items3 = [tmp25, tmp26, tmp27];
  ConjureProjectListTsx4.__closure = items3;
  ConjureProjectListTsx4.__workletHash = 9524180877655;
  ConjureProjectListTsx4.__initData = tmp24;
  const animatedStyle1 = require("../../../../../_runtime/metro/01659__.js").useAnimatedStyle(ConjureProjectListTsx4);
  const tmpResult13 = require("../../../../../_runtime/metro/01659__.js");
  navigation = require("useNavigation").useNavigation();
  const tmpResult14 = require("useNavigation");
  const items4 = [ref1];
  const items5 = [guildId];
  const stateFromStores = require("initialize").useStateFromStores(
    items4,
    () => {
      const guild = GuildStore.getGuild(closure_0);
      let name;
      if (guild != null) {
        name = guild.name;
      }
      return name;
    },
    items5,
  );
  const tmp31 = useConjureServerProjectsDefault(guildId);
  participating = tmp31.participating;
  shared = tmp31.shared;
  const fetchState = tmp31.fetchState;
  ref = obj2.useRef(null);
  const tmpResult15 = require("initialize");
  sharedValue = require("../../../../../_runtime/metro/01659__.js").useSharedValue(0);
  const items6 = [sharedValue];
  const callback2 = obj2.useCallback((nativeEvent) => {
    let num = 0;
    if (nativeEvent.nativeEvent.contentOffset.y > 8) {
      num = 1;
    }
    const result = sharedValue.set(spring_spring.withSpring(num, springPresets.Reanimated3DefaultSpringConfig));
  }, items6);
  const tmpResult16 = require("../../../../../_runtime/metro/01659__.js");
  const items7 = [callback13, sharedValue];
  _require = undefined;
  [tmp35, tmp36] = items7;
  class ConjureProjectListTsx5 {
    constructor() {
      obj = { opacity: closure_0.get() };
      return obj;
    }
  }
  const items8 = [tmp36];
  ConjureProjectListTsx5.__closure = items8;
  ConjureProjectListTsx5.__workletHash = 14043531395837;
  ConjureProjectListTsx5.__initData = tmp35;
  const animatedStyle2 = require("../../../../../_runtime/metro/01659__.js").useAnimatedStyle(ConjureProjectListTsx5);
  [open, closure_11] = navigation.useState(false);
  ref1 = obj2.useRef(null);
  [first1] = navigation.useState("");
  closure_14 = tmp43;
  const items9 = [open];
  callback3 = obj2.useCallback(() => {
    if (first) {
      const current3 = ref1.current;
      if (current3 != null) {
        current3.blur();
      }
      const current4 = ref1.current;
      if (current4 != null) {
        current4.setText("");
      }
      closure_14("");
      closure_11(false);
    } else {
      closure_11(true);
      const current = ref.current;
      if (current != null) {
        current.scrollTo({ y: 0 });
      }
      const current2 = ref1.current;
      if (current2 != null) {
        current2.focus();
      }
    }
  }, items9);
  const callback4 = obj2.useCallback(() => {
    const current = ref.current;
    let scrollToResult;
    if (current != null) {
      scrollToResult = current.scrollTo({ y: 0 });
    }
    return scrollToResult;
  }, []);
  const items10 = [first1];
  const items11 = [participating, first1];
  const callback5 = obj2.useCallback(() => {
    if ("" === first1.trim()) {
      closure_11(false);
    }
  }, items10);
  const memo = obj2.useMemo(
    () => filterConjureProjectsByName.filterConjureProjectsByName(participating, first1),
    items11,
  );
  const items12 = [shared, first1];
  const memo1 = obj2.useMemo(() => filterConjureProjectsByName.filterConjureProjectsByName(shared, first1), items12);
  closure_16 = tmp47;
  const items13 = [guildId];
  callback6 = obj2.useCallback((id) => {
    let str = project_list;
    if (project_list === undefined) {
      str = "project_list";
    }
    const result = conjureStandaloneScenes.pushServerProjectScreen(closure_0, id, str);
  }, items13);
  const items14 = [callback6];
  const callback7 = obj2.useCallback((id) => callback6(id.id), items14);
  const items15 = [guildId, callback6];
  memo2 = obj2.useMemo(
    () => conjureStandaloneScenes.projectOpener(closure_0, (arg0) => callback6(arg0, "remix")),
    items15,
  );
  const items16 = [navigation, callback6];
  const callback8 = obj2.useCallback((arg0) => {
    if (navigation.isFocused()) {
      callback6(arg0, "create");
    }
  }, items16);
  [first2, onChange] = navigation.useState(null);
  const tmpResult17 = require("../../../../../_runtime/metro/01659__.js");
  ({ sending, createError, handleSend } = useConjureNativeHomeCreateDefault({
    guildId,
    modelSettings: first2,
    onCreated: callback8,
  }));
  ref2 = obj2.useRef(null);
  const callback9 = obj2.useCallback(() => {
    const current = ref2.current;
    let blurResult;
    if (current != null) {
      blurResult = current.blur();
    }
    return blurResult;
  }, []);
  const tmp54 = useConjureNativeHomeCreateDefault({ guildId, modelSettings: first2, onCreated: callback8 });
  [tmp58, tmp59] = navigation.useState(false);
  const callback10 = obj2.useCallback((arg0) => {
    const current = ref2.current;
    let replaceTextResult;
    if (current != null) {
      replaceTextResult = current.replaceText(arg0);
    }
    return replaceTextResult;
  }, []);
  const memo3 = obj2.useMemo(() => {
    const result = currentGuildId(_undefined2[36]).conjureHomeCarouselEntries();
    return result.slice(0, currentGuildId(_undefined2[37]).CONJURE_FEATURED_PROJECT_COUNT);
  }, []);
  const tmp4Result9 = _slicedToArray(navigation.useState(false), 2);
  const items17 = [open];
  const stateFromStores1 = require("initialize").useStateFromStores(items17, () => first.isConnected());
  [first3, closure_23] = navigation.useState(false);
  if (!sending) {
    sending = first3;
  }
  const items18 = [sending, guildId, first2, navigation, callback6];
  callback11 = obj2.useCallback(
    asyncGeneratorStep(async () => {
      if (c3 === 2) {
        c3 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp4 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "JSON", done: "JSON" };
        }
      } else {
        try {
          c3 = 2;
          if (0 === c2) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              const guildId = tmp5;
              closure_128_0 = undefined;
              if (sending) {
                c3 = 3;
              } else {
                const obj4 = { guildId, modelSettings: first2, onImporting };
                c2 = 1;
                c3 = 1;
                const obj5 = { value: tmp2(c2[38])(obj4), done: false };
                return obj5;
              }
            }
          } else if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 !== 2) {
            closure_128_0 = value;
            let isFocusedResult = null != closure_128_0;
            if (isFocusedResult) {
              isFocusedResult = closure_129_5.isFocused();
            }
            if (isFocusedResult) {
              closure_129_17(closure_128_0, "create");
            }
          }
          c3 = 3;
          const obj = { value, done: true };
          return obj;
        } catch (tmp22) {
          c3 = tmp;
          throw tmp22;
        }
      }
    }),
    items18,
  );
  const items19 = [first2];
  const items20 = [guildId, memo2];
  const callback12 = obj2.useCallback(() => {
    const obj2 = { key: ConjureEffortPicker.CONJURE_EFFORT_PICKER_SHEET_KEY, content: null };
    let CONJURE_DEFAULT_TIER_SETTINGS = first2;
    if (first2 == null) {
      CONJURE_DEFAULT_TIER_SETTINGS = ConjureLandingModelChoices.CONJURE_DEFAULT_TIER_SETTINGS;
    }
    const obj3 = {
      initialSettings: CONJURE_DEFAULT_TIER_SETTINGS,
      tiers: ConjureLandingModelChoices.CONJURE_LANDING_TIER_SEATS,
      choices: null,
      onChange: null,
    };
    const obj = ActionSheetActionCreators;
    obj3.choices = ConjureLandingModelChoices.landingModelChoices();
    obj3.onChange = onChange;
    obj2.content = state(ConjureEffortPicker.ConjureEffortPickerSheet, obj3);
    obj.showActionSheet(obj2);
    const tmpResult = ConjureLandingModelChoices;
  }, items19);
  callback13 = obj2.useCallback((project) => {
    const obj2 = {
      key: ConjureRemixSheet.CONJURE_REMIX_SHEET_KEY,
      content: state(ConjureRemixSheetDefault, { project, currentGuildId, onRemixed: memo2 }),
    };
    ActionSheetActionCreators.showActionSheet(obj2);
  }, items20);
  let obj5 = { latest: null, route: "t", loading: -1 };
  const tmpResult18 = require("initialize");
  obj5.loading = new Set();
  ref = obj2.useRef(obj5);
  const effect = obj2.useEffect(() => {
    function forgetIfLeft() {
      let key;
      if (rootNavigationRef != null) {
        const currentRoute = rootNavigationRef.getCurrentRoute();
        if (currentRoute != null) {
          key = currentRoute.key;
        }
      }
      if (key !== current.route) {
        current.latest = null;
      }
    }
    const current = ref.current;
    const rootNavigationRef = RootNavigationRef.getRootNavigationRef();
    if (rootNavigationRef != null) {
      rootNavigationRef.addListener("state", forgetIfLeft);
    }
    return () => {
      if (rootNavigationRef != null) {
        rootNavigationRef.removeListener("state", forgetIfLeft);
      }
      current.latest = null;
    };
  }, []);
  _require = asyncGeneratorStep(async (guildId) => {
    c5 = 0;
    c6 = 0;
    c4 = 0;
    return (async (arg0) => {
      if (c6 === 2) {
        c6 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp7 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          let obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "JSON", done: "JSON" };
        }
      } else {
        try {
          c6 = 2;
          if (0 === focused) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              let obj3 = { value, done: true };
              return obj3;
            } else {
              dependencyMap = tmp3;
              closure_1 = tmp5;
              closure_129_0 = guildId;
              closure_129_1 = undefined;
              closure_129_2 = undefined;
              const current = ref.current;
              closure_129_1 = current;
              current.latest = guildId.id;
              const rootNavigationRef = guildId(tmp3[43]).getRootNavigationRef();
              let key;
              if (rootNavigationRef != null) {
                const currentRoute = rootNavigationRef.getCurrentRoute();
                if (currentRoute != null) {
                  key = currentRoute.key;
                }
              }
              current.route = key;
              const loading3 = current.loading;
              if (loading3.has(guildId.id)) {
                c6 = 3;
              } else {
                const loading4 = current.loading;
                loading4.add(guildId.id);
                c4 = 1;
                const obj4 = {
                  project: guildId,
                  guildId,
                  muted: null,
                  openChat: null,
                  onRemix: null,
                  onMove: null,
                  onOpenSettings: null,
                };
                const obj5 = guildId(tmp3[44]);
                obj4.muted = guildId(tmp3[45]).isConjureProjectMuted(settings.settings, guildId.id);
                obj4.openChat = function openChat() {
                  return callback6(guildId.id);
                };
                obj4.onRemix = function onRemix() {
                  return callback13(guildId);
                };
                obj4.onMove = function onMove() {
                  return c1(19186)({
                    projectId: guildId.id,
                    onMakeCopy() {
                      return closure_2_26(closure_1_0);
                    },
                  });
                };
                obj4.onOpenSettings = function onOpenSettings() {
                  const obj2 = { key: closure_0(19121).CONJURE_SETTINGS_SHEET_KEY, content: null };
                  const obj3 = { projectId: guildId.id, guildId: null, initialTab: "project", isPreview: true };
                  let guild_id = guildId.guild_id;
                  const obj = closure_0(5671);
                  if (guild_id == null) {
                    guild_id = closure_0;
                  }
                  obj3.guildId = guild_id;
                  obj2.content = first1(c1(19121), obj3);
                  return obj.showActionSheet(obj2);
                };
                focused = 2;
                c6 = 1;
                const obj6 = { value: obj5.loadConjureProjectActions(obj4), done: false };
                return obj6;
              }
              const obj11 = guildId(tmp3[43]);
            }
          } else if (1 === tmp8) {
            c4 = 0;
            const loading2 = closure_129_1.loading;
            loading2.delete(closure_129_0.id);
            throw closure_3;
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 !== 2) {
            closure_129_2 = value;
            c4 = 0;
            const loading5 = closure_129_1.loading;
            loading5.delete(closure_129_0.id);
            let isFocusedResult = closure_129_1.latest === closure_129_0.id;
            if (isFocusedResult) {
              isFocusedResult = focused.isFocused();
            }
            if (isFocusedResult) {
              const obj8 = { key: "ConjureProjectActions", header: null, hasIcons: true, options: null };
              const obj9 = { title: closure_129_0.name };
              obj8.header = obj9;
              obj8.options = closure_129_2.map((label) => ({
                label: label.label,
                IconComponent: label.IconComponent,
                isDestructive: label.destructive,
                onPress: label.action,
              }));
              const result = guildId(tmp3[48]).showSimpleActionSheet(obj8);
              let obj = guildId(tmp3[48]);
            }
          }
          c4 = 0;
          const loading = closure_129_1.loading;
          loading.delete(closure_129_0.id);
          c6 = 3;
          const obj10 = { value, done: true };
          return obj10;
        } catch (tmp38) {
          closure_3 = tmp38;
          if (tmp4 === c4) {
            c6 = tmp2;
            throw tmp38;
          } else {
            focused = tmp;
          }
        }
      }
    })();
  });
  const items21 = [guildId, navigation, callback6, callback13];
  const callback14 = obj2.useCallback(function () {
    const self = this;
    const apply = closure_0.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  }, items21);
  const items22 = [
    result,
    participating.length > 0 || shared.length > 0,
    first3,
    navigation,
    callback11,
    open,
    tmp8.headerActions,
    callback3,
  ];
  const effect1 = obj2.useEffect(() => {
    if (closure_16) {
      const fn = () => {
        const obj = { style: headerActions.headerActions, children: null };
        let tmp3 = null;
        if (closure_1_16) {
          const obj2 = {
            variant: "icon-only",
            icon: null,
            onPress: null,
            accessibilityLabel: null,
            accessibilityState: null,
          };
          const obj3 = { color: c1(headerActions[8]).colors.CONTROL_ICON_ONLY_ICON_DEFAULT };
          obj2.icon = first1(closure_0(headerActions[50]).MagnifyingGlassIcon, obj3);
          obj2.onPress = onPress;
          const intl = closure_0(headerActions[14]).intl;
          obj2.accessibilityLabel = intl.string(c1(headerActions[15]).u0kEN9);
          const obj4 = { expanded };
          obj2.accessibilityState = obj4;
          tmp3 = first1(closure_0(headerActions[49]).IconButton, obj2);
        }
        items = [tmp3];
        if (first3) {
          const obj5 = {
            variant: "icon-only",
            icon: null,
            onPress: null,
            loading: null,
            disabled: null,
            accessibilityLabel: null,
          };
          const obj6 = { color: c1(headerActions[8]).colors.CONTROL_ICON_ONLY_ICON_DEFAULT };
          obj5.icon = first1(closure_0(headerActions[51]).FileUpIcon, obj6);
          obj5.onPress = onPress2;
          obj5.loading = first3;
          obj5.disabled = first3;
          const intl2 = closure_0(headerActions[14]).intl;
          obj5.accessibilityLabel = intl2.string(c1(headerActions[15])["p/k5i7"]);
          let tmp12 = first1(closure_0(headerActions[49]).IconButton, obj5);
        } else {
          tmp12 = null;
        }
        items[1] = tmp12;
        obj.children = items;
        return closure_14(sharedValue, obj);
      };
    }
    navigation.setOptions({ headerRight: fn });
  }, items22);
  if (participating.length > 0 || shared.length > 0) {
    if (0 === memo.length) {
      if (0 === memo1.length) {
        let obj6 = { style: tmp8.listState, children: null };
        const obj7 = { variant: "body-md/normal", color: "text-muted", children: null };
        const intl3 = tmp(1113).intl;
        obj7.children = intl3.string(tmp9(4381).X37fkR);
        obj6.children = first1(tmp(5762).Text, obj7);
        let tmp74Result2 = first1(sharedValue, obj6);
      }
      let obj8 = { style: tmp8.root, children: null };
      if (tmp10) {
        let tmp83Result = tmp83(tmp9(10621), { absolute: true, mix: true });
        let tmp85 = tmp83;
      } else {
        tmp83Result = tmp83(tmp9(19510), {});
        tmp85 = tmp83;
      }
      const items23 = [tmp83Result, , , ,];
      let obj9 = { style: null, children: null };
      const items24 = [tmp8.body, animatedStyle];
      obj9.style = items24;
      let obj10 = {
        ref,
        style: null,
        contentContainerStyle: null,
        scrollIndicatorInsets: null,
        keyboardShouldPersistTaps: "handled",
        keyboardDismissMode: "on-drag",
        onScroll: null,
        scrollEventThrottle: 16,
        onScrollBeginDrag: null,
        children: null,
      };
      ({ scroll: obj24.style, listContent: obj24.contentContainerStyle } = tmp19);
      let obj11 = { bottom: tmp6 + num + bound };
      obj10.scrollIndicatorInsets = obj11;
      obj10.onScroll = callback2;
      obj10.onScrollBeginDrag = callback9;
      const obj12 = { style: tmp8.heading, children: null };
      const obj13 = { style: tmp8.hero, accessible: true, accessibilityRole: "header", children: null };
      const obj14 = { variant: "nitro-sm", color: "text-muted", children: null };
      const intl4 = tmp(1113).intl;
      obj14.children = intl4.string(tmp9(4381)["t5Ls6/"]);
      const items25 = [tmp85(tmp(5762).Text, obj14)];
      let tmp85Result = null;
      if (null != stateFromStores) {
        const obj15 = { variant: "nitro-sm", color: "text-default", lineClamp: 2, children: stateFromStores };
        tmp85Result = tmp85(tmp(5762).Text, obj15);
      }
      items25[1] = tmp85Result;
      obj13.children = items25;
      const items26 = [closure_14(sharedValue, obj13)];
      let tmp85Result5 = null;
      if (tmp47) {
        const obj16 = { open, onChange: tmp43, onBlur: callback5, ref: ref1 };
        tmp85Result5 = tmp85(onChange, obj16);
      }
      items26[1] = tmp85Result5;
      obj12.children = items26;
      const items27 = [closure_14(sharedValue, obj12), , , , ,];
      let tmp81Result = null;
      if (!result) {
        tmp81Result = null;
        if (stateFromStores1) {
          const obj17 = { style: tmp8.noAccess, children: null };
          const obj18 = { variant: "body-md/normal", color: "text-default", children: null };
          const intl5 = tmp(1113).intl;
          obj18.children = intl5.string(tmp9(4381)["+aodaP"]);
          const items28 = [tmp85(tmp(5762).Text, obj18)];
          const obj19 = { style: tmp8.noAccessButton, children: null };
          const obj20 = { variant: "primary", text: null, onPress: null };
          const intl6 = tmp(1113).intl;
          obj20.text = intl6.string(tmp9(4381).q5uYqG);
          obj20.onPress = function onPress() {
            return _undefined(_undefined2[57])(undefined, { focusComposer: true });
          };
          obj19.children = tmp85(tmp(5776).Button, obj20);
          items28[1] = tmp85(tmp82, obj19);
          obj17.children = items28;
          tmp81Result = tmp81(tmp82, obj17);
        }
      }
      items27[1] = tmp81Result;
      const obj21 = { title: null, projects: null, onOpen: null, onMore: null, onShowLess: null };
      const intl7 = tmp(1113).intl;
      obj21.title = intl7.string(tmp9(4381).edgGBJ);
      obj21.projects = memo;
      obj21.onOpen = callback7;
      obj21.onMore = callback14;
      obj21.onShowLess = callback4;
      items27[2] = tmp85(closure_23, obj21);
      const obj22 = { title: null, projects: null, onOpen: null, onMore: null, onShowLess: null };
      const intl8 = tmp(1113).intl;
      obj22.title = intl8.string(tmp9(4381)["0A2hXa"]);
      obj22.projects = memo1;
      obj22.onOpen = callback7;
      obj22.onMore = callback14;
      obj22.onShowLess = callback4;
      items27[3] = tmp85(closure_23, obj22);
      items27[4] = tmp74Result2;
      const obj23 = { style: tmp8.section, children: null };
      const obj25 = {
        variant: "body-sm/medium",
        color: "text-subtle",
        accessibilityRole: "header",
        style: tmp8.sectionTitle,
        children: null,
      };
      const intl9 = tmp(1113).intl;
      obj25.children = intl9.string(tmp9(4381).sJEboV);
      const items29 = [tmp85(tmp(5762).Text, obj25)];
      const obj26 = { inspirations: memo3, onCopyPrompt: null };
      let tmp93;
      if (result) {
        tmp93 = callback10;
      }
      obj26.onCopyPrompt = tmp93;
      items29[1] = tmp85(tmp9(19511), obj26);
      class ConjureProjectListTsx3 {
        constructor() {
          obj = { paddingBottom: closure_0.get() };
          return obj;
        }
      }
      items27[5] = closure_14(sharedValue, obj23);
      obj10.children = items27;
      const items30 = [closure_14(shared, obj10)];
      const obj27 = { style: null, pointerEvents: "none" };
      const items31 = [tmp19.scrollDivider, animatedStyle2];
      obj27.style = items31;
      items30[1] = tmp85(tmp9(1659).View, obj27);
      obj9.children = items30;
      items23[1] = closure_14(tmp9(1659).View, obj9);
      const obj28 = { style: null, pointerEvents: "none", children: null };
      const items32 = [tmp8.bottomStack, animatedStyle1];
      obj28.style = items32;
      class ConjureProjectListTsx4 {
        constructor() {
          obj = { paddingBottom: Math.max(closure_0.get(), closure_1 + closure_2) };
          return obj;
        }
      }
      const items33 = [tmp85(tmp(13254).ChatInputScrimGradient, { scrimBase: null })];
      const obj30 = { style: tmp19.scrimSpacer };
      items33[1] = tmp85(sharedValue, obj30);
      obj28.children = items33;
      items23[2] = closure_14(tmp9(1659).View, obj28);
      let tmp85Result6 = null;
      if (tmp58) {
        const obj31 = {
          style: ref.absoluteFill,
          entering: tmp(1659).FadeIn,
          exiting: tmp(1659).FadeOut,
          children: null,
        };
        const obj32 = { onDismiss: callback9 };
        obj31.children = tmp85(tmp(5746).Backdrop, obj32);
        tmp85Result6 = tmp85(tmp9(1659).View, obj31);
      }
      items23[3] = tmp85Result6;
      const obj33 = { style: null, children: null };
      const items34 = [tmp8.bottomStack, animatedStyle1];
      obj33.style = items34;
      const obj34 = { onLayout: callback, children: null };
      let tmp81Result2 = null;
      if (result) {
        let tmp85Result7 = null;
        if (null != createError) {
          const obj35 = {
            variant: "body-sm/normal",
            color: "text-feedback-critical",
            style: tmp8.error,
            children: createError,
          };
          tmp85Result7 = tmp85(tmp(5762).Text, obj35);
        }
        const obj36 = { children: null };
        const items35 = [tmp85Result7];
        const obj37 = {
          projectId: tmp(19493).CONJURE_HOME_DRAFT_KEY,
          canSend: true,
          running: false,
          onSendFiles: handleSend,
          sending,
          ref: ref2,
          onFocusChange: tmp59,
          placeholder: null,
          stackedAccessory: null,
        };
        const intl10 = tmp(1113).intl;
        obj37.placeholder = intl10.string(tmp9(4381).EuZPev);
        const obj38 = { style: tmp8.composerAccessory, children: null };
        const obj39 = { IconComponent: null, onPress: null, disabled: null, accessibilityLabel: null };
        const tmp97 = callback3;
        const tmp9Result3 = tmp9(19470);
        obj39.IconComponent = tmp(17095).FiltersHorizontalIcon;
        obj39.onPress = callback12;
        obj39.disabled = sending;
        const intl11 = tmp(1113).intl;
        obj39.accessibilityLabel = intl11.string(tmp9(4381)["k2JN/p"]);
        obj38.children = tmp85(tmp9(13227), obj39);
        obj37.stackedAccessory = tmp85(tmp82, obj38);
        items35[1] = tmp85(tmp9Result3, obj37);
        obj36.children = items35;
        tmp81Result2 = tmp81(tmp97, obj36);
        const tmp9Result4 = tmp9(13227);
      }
      obj34.children = tmp81Result2;
      const items36 = [tmp85(sharedValue, obj34)];
      let tmp85Result8 = null;
      if (result) {
        const obj40 = {
          variant: "footnote/normal",
          color: "text-muted",
          style: tmp19.disclaimer,
          onLayout: callback1,
          children: null,
        };
        const intl12 = tmp(1113).intl;
        obj40.children = intl12.string(tmp9(4381).hebdhA);
        tmp85Result8 = tmp85(tmp(5762).Text, obj40);
      }
      items36[1] = tmp85Result8;
      obj33.children = items36;
      items23[4] = closure_14(tmp9(1659).View, obj33);
      obj8.children = items23;
      return closure_14(sharedValue, obj8);
    }
  }
  let tmp72 = tmp47;
  if (!(participating.length > 0 || shared.length > 0)) {
    tmp72 = "success" === fetchState;
  }
  tmp74Result2 = null;
  if (!tmp72) {
    const obj41 = { style: tmp8.listState, children: null };
    if ("error" === fetchState) {
      const obj42 = { children: null };
      const obj43 = { variant: "body-md/normal", color: "text-muted", children: null };
      let intl = tmp(1113).intl;
      obj43.children = intl.string(tmp9(4381).DJAPMO);
      const items37 = [tmp74(tmp(5762).Text, obj43)];
      const obj44 = { variant: "secondary", size: "sm", text: null, onPress: null };
      let intl2 = tmp(1113).intl;
      obj44.text = intl2.string(tmp9(4381)["WFJ/vb"]);
      obj44.onPress = function onPress() {
        return ConjureActionCreators.listGuildProjects(closure_0);
      };
      items37[1] = tmp74(tmp(5776).Button, obj44);
      obj42.children = items37;
      let tmp74Result = closure_14(callback3, obj42);
    } else {
      tmp74Result = tmp74(tmp(6702).ActivityIndicator, {});
    }
    obj41.children = tmp74Result;
    tmp74Result2 = tmp74(sharedValue, obj41);
  }
}
