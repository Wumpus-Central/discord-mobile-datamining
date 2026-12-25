// discord_app/modules/conjure/projects/native/ConjureProjectList.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import ActionSheetActionCreators from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import spring_spring from "../../../../design/animation/reanimated/spring/spring.tsx";
import springPresets from "../../../../design/animation/reanimated/spring/springPresets.tsx";
import timing_timing from "../../../../design/animation/reanimated/timing/timing.tsx";
import timingPresets from "../../../../design/animation/reanimated/timing/timingPresets.tsx";
import ConjureActionCreators from "../ConjureActionCreators.tsx";
import useIsUsingClientThemeDefault from "../../../client_themes/native/useIsUsingClientTheme.tsx";
import ConjureRemixSheet from "../../remix/native/ConjureRemixSheet.tsx";
import ConjureEffortPicker from "../../model_settings/native/ConjureEffortPicker.tsx";
import useConjureLandingModelCatalogDefault from "../../model_settings/useConjureLandingModelCatalog.tsx";
import ConjureLandingModelChoices from "../../create/ConjureLandingModelChoices.tsx";
import ChevronSmallDownIcon2 from "../../../../design/components/Icon/native/redesign/generated/ChevronSmallDownIcon.tsx";
import ChevronSmallUpIcon from "../../../../design/components/Icon/native/redesign/generated/ChevronSmallUpIcon.tsx";
import filterConjureProjectsByName from "../filterConjureProjectsByName.tsx";
import useAnimatedKeyboardHeightDefault from "../../../keyboard/native/useAnimatedKeyboardHeight.tsx";
import conjureStandaloneScenes from "../../builder/native/conjureStandaloneScenes.tsx";
import useConjureNativeHomeCreateDefault from "../../home/native/useConjureNativeHomeCreate.tsx";
import useConjureCollapsedProjectsDefault from "../../home/useConjureCollapsedProjects.tsx";
import ConjureServerProjectRowDefault from "ConjureServerProjectRow.tsx";
import useConjureServerProjectsDefault from "../../home/useConjureServerProjects.tsx";
import ConjureWorkVibeyardLinkSheet from "../../home/native/ConjureWorkVibeyardLinkSheet.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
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
  const tmp = closure_15();
  let num = 0;
  if (open) {
    num = 1;
  }
  const sharedValue = require("../../../../../_runtime/metro/01662__.js").useSharedValue(num);
  let obj = require("../../../../../_runtime/metro/01662__.js");
  sharedValue1 = require("../../../../../_runtime/metro/01662__.js").useSharedValue(0);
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
  const tmp2Result = require("../../../../../_runtime/metro/01662__.js");
  const items2 = [closure_17, sharedValue, sharedValue1];
  _require = undefined;
  importDefault = undefined;
  [tmp8, tmp9, tmp10] = items2;
  class ConjureProjectListTsx1 {
    constructor() {
      result = 2 * closure_0.get();
      obj = { height: null, opacity: null };
      bound = Math.min(result, 1);
      obj.height = bound * closure_1.get();
      obj.opacity = Math.max(result - 1, 0);
      return obj;
    }
  }
  const items3 = [tmp9, tmp10];
  ConjureProjectListTsx1.__closure = items3;
  ConjureProjectListTsx1.__workletHash = 14281768749176;
  ConjureProjectListTsx1.__initData = tmp8;
  const animatedStyle = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(ConjureProjectListTsx1);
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
  const intl = tmp2(tmp3[12]).intl;
  obj4.accessibilityLabel = intl.string(require("../../intl/ConjureUntranslated.messages.js").u0kEN9);
  obj3.children = closure_11(require("Search/SearchBar").SearchBar, obj4);
  obj2.children = closure_11(closure_9, obj3);
  return closure_11(require("../../../../../_runtime/metro/01662__.js").View, obj2);
}
function ShowMoreToggle(expanded) {
  expanded = expanded.expanded;
  const tmp = closure_15();
  closure_0 = tmp;
  if (expanded) {
    let ChevronSmallDownIcon = ChevronSmallUpIcon.ChevronSmallUpIcon;
    let tmp4 = require;
  } else {
    ChevronSmallDownIcon = ChevronSmallDownIcon2.ChevronSmallDownIcon;
    tmp4 = require;
  }
  const obj = {
    style(pressed) {
      let showMorePressed = pressed.pressed;
      items = [closure_0.showMore];
      if (showMorePressed) {
        showMorePressed = closure_0.showMorePressed;
      }
      items[1] = showMorePressed;
      return items;
    },
    hitSlop: rect,
    accessibilityRole: "button",
    accessibilityState: { expanded },
    onPress: expanded.onPress,
    children: null,
  };
  const obj2 = {
    style: tmp.showMoreIcon,
    "aria-hidden": true,
    children: closure_1_11(ChevronSmallDownIcon, { size: "sm", color: nativeDefault.colors.ICON_MUTED }),
  };
  items = [closure_1_11(React6, obj2)];
  const obj4 = { variant: "body-sm/medium", color: "text-muted", style: tmp.showMoreLabel, children: null };
  const intl = tmp4(1114).intl;
  const tmp9 = _modDef4499;
  obj4.children = intl.string(expanded ? tmp9["ErYwU+"] : tmp9.Im1k9X);
  items[1] = closure_1_11(tmp4(5925).Text, obj4);
  obj.children = items;
  return application_id(timestampProducer, obj);
}
function ProjectSection(titleLineClamp) {
  ({ title, projects, onOpen: require, onMore: importDefault, onShowLess: dependencyMap } = titleLineClamp);
  expanded = undefined;
  const tmp = closure_15();
  const tmp3 = useConjureCollapsedProjectsDefault(projects);
  ({ visibleProjects, collapsible, expanded } = tmp3);
  const setExpanded = tmp3.setExpanded;
  let tmp9Result = null;
  if (0 !== projects.length) {
    items = [tmp.section];
    let collapsibleSection = collapsible;
    if (collapsible) {
      collapsibleSection = tmp.collapsibleSection;
    }
    const obj = { style: null, children: null };
    items[1] = collapsibleSection;
    obj.style = items;
    const obj2 = {
      variant: "body-sm/medium",
      color: "text-subtle",
      accessibilityRole: "header",
      accessibilityLabel: title,
      lineClamp: titleLineClamp.titleLineClamp,
      style: tmp.sectionTitle,
      children: title,
    };
    const items1 = [closure_11(Text_Text.Text, obj2), ,];
    const obj3 = {
      style: tmp.rows,
      children: visibleProjects.map((project) =>
        closure_2_11(ConjureServerProjectRowDefault, { project, onPress, onMore }, project.id),
      ),
    };
    items1[1] = closure_11(closure_9, obj3);
    let tmp5Result = null;
    if (collapsible) {
      const obj4 = {
        expanded,
        onPress() {
          if (expanded) {
            dependencyMap();
          }
          setExpanded(!expanded);
        },
      };
      tmp5Result = closure_11(ShowMoreToggle, obj4);
    }
    items1[2] = tmp5Result;
    obj.children = items1;
    tmp9Result = closure_12(closure_9, obj);
  }
  return tmp9Result;
}
get_ActivityIndicator = fn(17);
({
  Pressable: closure_6,
  ScrollView: metroImportDefault,
  StyleSheet: closure_8,
  View: closure_9,
} = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: closure_11, jsxs: closure_12, Fragment: map1 } = jsxProd);
let rect = { top: nativeDefault.space.PX_8, bottom: nativeDefault.space.PX_12 };
let createStyles = fn(5398);
let obj = {
  root: { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST },
  body: { flex: 1 },
  bottomStack: { position: "absolute", left: 0, right: 0, bottom: 0 },
  heading: null,
  searchClip: null,
  searchContent: null,
  hero: null,
  workHero: null,
  workAction: null,
  workHeadingRow: null,
  workLogo: null,
  workHeadingText: null,
  workBrandLine: null,
  section: null,
  collapsibleSection: null,
  sectionTitle: null,
  rows: null,
  showMore: null,
  showMorePressed: null,
  showMoreIcon: null,
  showMoreLabel: null,
  listState: null,
  error: null,
  headerActions: null,
  composerAccessory: null,
};
let obj3 = { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
obj.heading = { marginBottom: nativeDefault.space.PX_8 };
obj.searchClip = { overflow: "hidden" };
let obj4 = { marginBottom: nativeDefault.space.PX_8 };
obj.searchContent = { paddingTop: nativeDefault.space.PX_16 };
let obj5 = { paddingTop: nativeDefault.space.PX_16 };
obj.hero = { paddingHorizontal: nativeDefault.space.PX_8 };
let obj6 = { paddingHorizontal: nativeDefault.space.PX_8 };
obj.workHero = { paddingHorizontal: nativeDefault.space.PX_8, gap: nativeDefault.space.PX_12 };
obj.workAction = { alignSelf: "flex-start" };
let obj7 = { paddingHorizontal: nativeDefault.space.PX_8, gap: nativeDefault.space.PX_12 };
obj.workHeadingRow = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
let size = {
  width: nativeDefault.space.PX_32,
  height: nativeDefault.space.PX_32,
  borderRadius: nativeDefault.radii.sm,
  backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_NOTIFICATION,
  alignItems: "center",
  justifyContent: "center",
};
obj.workLogo = size;
let obj8 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
obj.workHeadingText = { flex: 1, gap: nativeDefault.space.PX_4 };
let obj9 = { flex: 1, gap: nativeDefault.space.PX_4 };
obj.workBrandLine = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
let obj10 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
obj.section = { gap: nativeDefault.space.PX_8 };
obj.collapsibleSection = { paddingBottom: rect.bottom, marginBottom: -rect.bottom };
let obj11 = { gap: nativeDefault.space.PX_8 };
obj.sectionTitle = { paddingHorizontal: nativeDefault.space.PX_8 };
let obj12 = { paddingHorizontal: nativeDefault.space.PX_8 };
obj.rows = { gap: nativeDefault.space.PX_4 };
let obj13 = { gap: nativeDefault.space.PX_4 };
obj.showMore = {
  flexDirection: "row",
  alignItems: "center",
  minHeight: nativeDefault.space.PX_24,
  gap: nativeDefault.space.PX_12,
  paddingHorizontal: nativeDefault.space.PX_8,
  borderRadius: nativeDefault.radii.md,
};
let obj14 = {
  flexDirection: "row",
  alignItems: "center",
  minHeight: nativeDefault.space.PX_24,
  gap: nativeDefault.space.PX_12,
  paddingHorizontal: nativeDefault.space.PX_8,
  borderRadius: nativeDefault.radii.md,
};
obj.showMorePressed = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_MUTED };
let obj15 = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_MUTED };
obj.showMoreIcon = { width: nativeDefault.space.PX_40, alignItems: "center" };
obj.showMoreLabel = { flexShrink: 1 };
let obj16 = { width: nativeDefault.space.PX_40, alignItems: "center" };
obj.listState = { alignItems: "center", gap: nativeDefault.space.PX_12, paddingVertical: nativeDefault.space.PX_24 };
let obj17 = { alignItems: "center", gap: nativeDefault.space.PX_12, paddingVertical: nativeDefault.space.PX_24 };
obj.error = { paddingHorizontal: nativeDefault.space.PX_16, paddingBottom: nativeDefault.space.PX_8 };
let obj18 = { paddingHorizontal: nativeDefault.space.PX_16, paddingBottom: nativeDefault.space.PX_8 };
obj.headerActions = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
obj.composerAccessory = { flex: 1, flexDirection: "row", justifyContent: "flex-end" };
let closure_15 = createStyles.createStyles(obj);
createStyles = fn(5398);
let closure_16 = createStyles.createStyles((marginTop, height, bottom, arg3) => {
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
    paddingTop: nativeDefault.space.PX_24,
    paddingHorizontal: nativeDefault.space.PX_16,
    paddingBottom: null,
    gap: nativeDefault.space.PX_32,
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
let closure_17 = {
  code: "(function ConjureProjectListTsx1(){let[progress,contentHeight]=this.__closure;const phase=progress.get()*2;return{height:Math.min(phase,1)*contentHeight.get(),opacity:Math.max(phase-1,0)};})",
};
let closure_21 = {
  code: "(function ConjureProjectListTsx2(){let[keyboardHeight]=this.__closure;return{paddingBottom:keyboardHeight.get()};})",
};
let closure_22 = {
  code: "(function ConjureProjectListTsx3(){let[keyboardHeight,bottomInset,disclaimerHeight]=this.__closure;return{paddingBottom:Math.max(keyboardHeight.get(),bottomInset+disclaimerHeight)};})",
};
let closure_23 = {
  code: "(function ConjureProjectListTsx4(){let[dividerOpacity]=this.__closure;return{opacity:dividerOpacity.get()};})",
};
size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/projects/native/ConjureProjectList.tsx");

export default function ConjureProjectList(guildId) {
  guildId = guildId.guildId;
  _require = guildId;
  importDefault = undefined;
  let result1;
  _slicedToArray = undefined;
  let navigation;
  let participating;
  let shared;
  let ref;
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
  let callback8;
  first2 = undefined;
  onChange = undefined;
  let ref2;
  first3 = undefined;
  closure_24 = undefined;
  sending = undefined;
  let callback11;
  let callback13;
  const headerHeight = require("../../../../../_runtime/metro/07057__.js").useHeaderHeight();
  let obj = require("../../../../../_runtime/metro/07057__.js");
  [tmp6, c1] = navigation.useState(0);
  const callback = navigation.useCallback((nativeEvent) => _undefined2(nativeEvent.nativeEvent.layout.height), []);
  let tmp8 = callback3();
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
  const bottom = tmp9(1637)().bottom;
  let obj4 = require("client_themes/ClientThemesUtils");
  let bound = bottom;
  if (tmpResult.isIOS()) {
    const _Math = Math;
    bound = Math.max(0, bottom - tmp9(575).space.PX_12);
  }
  tmpResult = require("PlatformUtils");
  items = [open];
  const items1 = [guildId];
  const stateFromStores = require("initialize").useStateFromStores(items, () => GuildStore.getGuild(c0), items1);
  if (stateFromStores != null) {
    const name = stateFromStores.name;
  }
  let result = null != stateFromStores;
  if (result) {
    result = tmp(18960).isConjureStaffOnlyServer(stateFromStores);
    const tmpResult12 = tmp(18960);
  }
  const tmpResult11 = require("initialize");
  const tmpResult13 = require("conjureCreateForm");
  result1 = tmpResult13.isConjureEligibleGuild(
    require("useConjureProjects").useConjureEligibleGuilds("ConjureProjectList"),
    guildId,
  );
  const tmpResult14 = require("useConjureProjects");
  [tmp19, c4] = navigation.useState(0);
  let num = 0;
  const callback1 = obj2.useCallback((nativeEvent) => _undefined4(nativeEvent.nativeEvent.layout.height), []);
  if (result1) {
    num = 0;
    if (!result) {
      num = tmp19;
    }
  }
  const tmp21 = closure_16(headerHeight, tmp6, bound, num);
  const tmp22 = useAnimatedKeyboardHeightDefault();
  const tmp4Result = _slicedToArray(navigation.useState(0), 2);
  const items2 = [onChange, tmp22];
  _require = undefined;
  [tmp23, tmp24] = items2;
  class ConjureProjectListTsx2 {
    constructor() {
      obj = { paddingBottom: closure_0.get() };
      return obj;
    }
  }
  const items3 = [tmp24];
  ConjureProjectListTsx2.__closure = items3;
  ConjureProjectListTsx2.__workletHash = 5625378693885;
  ConjureProjectListTsx2.__initData = tmp23;
  const animatedStyle = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(ConjureProjectListTsx2);
  const tmpResult15 = require("../../../../../_runtime/metro/01662__.js");
  const items4 = [ref2, tmp22, bound, num];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  [tmp26, tmp27, tmp28, tmp29] = items4;
  class ConjureProjectListTsx3 {
    constructor() {
      obj = { paddingBottom: Math.max(closure_0.get(), closure_1 + closure_2) };
      return obj;
    }
  }
  const items5 = [tmp27, tmp28, tmp29];
  ConjureProjectListTsx3.__closure = items5;
  ConjureProjectListTsx3.__workletHash = 12965725992816;
  ConjureProjectListTsx3.__initData = tmp26;
  const animatedStyle1 = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(ConjureProjectListTsx3);
  const tmpResult16 = require("../../../../../_runtime/metro/01662__.js");
  navigation = require("useNavigation").useNavigation();
  const tmp32 = useConjureServerProjectsDefault(guildId);
  participating = tmp32.participating;
  shared = tmp32.shared;
  const fetchState = tmp32.fetchState;
  ref = obj2.useRef(null);
  const tmpResult17 = require("useNavigation");
  sharedValue = require("../../../../../_runtime/metro/01662__.js").useSharedValue(0);
  const items6 = [sharedValue];
  const callback2 = obj2.useCallback((nativeEvent) => {
    let num = 0;
    if (nativeEvent.nativeEvent.contentOffset.y > 8) {
      num = 1;
    }
    const result = sharedValue.set(spring_spring.withSpring(num, springPresets.Reanimated3DefaultSpringConfig));
  }, items6);
  const tmpResult18 = require("../../../../../_runtime/metro/01662__.js");
  const items7 = [first3, sharedValue];
  _require = undefined;
  [tmp36, tmp37] = items7;
  class ConjureProjectListTsx4 {
    constructor() {
      obj = { opacity: closure_0.get() };
      return obj;
    }
  }
  const items8 = [tmp37];
  ConjureProjectListTsx4.__closure = items8;
  ConjureProjectListTsx4.__workletHash = 11400051640540;
  ConjureProjectListTsx4.__initData = tmp36;
  const animatedStyle2 = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(ConjureProjectListTsx4);
  [open, closure_11] = navigation.useState(false);
  ref1 = obj2.useRef(null);
  [first1] = navigation.useState("");
  closure_14 = tmp44;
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
  closure_16 = tmp48;
  const items13 = [guildId];
  callback6 = obj2.useCallback((id) => {
    let str = project_list;
    if (project_list === undefined) {
      str = "project_list";
    }
    const result = conjureStandaloneScenes.pushServerProjectScreen(c0, id, str);
  }, items13);
  const items14 = [callback6];
  const callback7 = obj2.useCallback((id) => callback6(id.id), items14);
  const items15 = [guildId, callback6];
  memo2 = obj2.useMemo(() => conjureStandaloneScenes.projectOpener(c0, (arg0) => callback6(arg0, "remix")), items15);
  const items16 = [navigation, callback6];
  callback8 = obj2.useCallback((arg0) => {
    if (navigation.isFocused()) {
      callback6(arg0, "create");
    }
  }, items16);
  useConjureLandingModelCatalogDefault();
  [first2, onChange] = navigation.useState(null);
  const tmpResult19 = require("../../../../../_runtime/metro/01662__.js");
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
  const tmp56 = useConjureNativeHomeCreateDefault({ guildId, modelSettings: first2, onCreated: callback8 });
  [tmp60, tmp61] = navigation.useState(false);
  const callback10 = obj2.useCallback((arg0) => {
    const current = ref2.current;
    let replaceTextResult;
    if (current != null) {
      replaceTextResult = current.replaceText(arg0);
    }
    return replaceTextResult;
  }, []);
  const memo3 = obj2.useMemo(() => {
    const result = _undefined(_undefined3[38]).conjureHomeCarouselEntries();
    return result.slice(0, _undefined(_undefined3[39]).CONJURE_FEATURED_PROJECT_COUNT);
  }, []);
  [first3, closure_24] = navigation.useState(false);
  if (!sending) {
    sending = first3;
  }
  const items17 = [sending, guildId, first2, navigation, callback6];
  callback11 = obj2.useCallback(
    result1(function* () {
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
          return { value: "JSON", done: null };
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
              closure_0 = tmp5;
              closure_128_0 = undefined;
              if (sending) {
                c3 = 3;
              } else {
                const obj4 = { guildId, modelSettings: first2, onImporting };
                c2 = 1;
                c3 = 1;
                const obj5 = { value: tmp2(c2[40])(obj4), done: false };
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
    items17,
  );
  const items18 = [sending, guildId, callback8];
  const items19 = [first2];
  const callback12 = obj2.useCallback(() => {
    if (!sending) {
      const obj2 = { guildId: _undefined, onOpenProject: callback8 };
      const result = ConjureWorkVibeyardLinkSheet.showConjureWorkVibeyardLinkSheet(obj2);
    }
  }, items18);
  let string = obj2.useCallback(() => {
    const obj2 = { key: ConjureEffortPicker.CONJURE_EFFORT_PICKER_SHEET_KEY, content: null };
    let CONJURE_DEFAULT_TIER_SETTINGS = first2;
    if (first2 == null) {
      CONJURE_DEFAULT_TIER_SETTINGS = ConjureLandingModelChoices.CONJURE_DEFAULT_TIER_SETTINGS;
    }
    obj2.content = closure_2_11(ConjureEffortPicker.ConjureEffortPickerSheet, {
      initialSettings: CONJURE_DEFAULT_TIER_SETTINGS,
      onChange,
    });
    ActionSheetActionCreators.showActionSheet(obj2);
    const obj3 = { initialSettings: CONJURE_DEFAULT_TIER_SETTINGS, onChange };
  }, items19);
  const items20 = [guildId, memo2];
  callback13 = obj2.useCallback((project) => {
    const obj2 = {
      key: ConjureRemixSheet.CONJURE_REMIX_SHEET_KEY,
      content: closure_2_11(ConjureRemixSheetDefault, { project, currentGuildId: _undefined, onRemixed: memo2 }),
    };
    ActionSheetActionCreators.showActionSheet(obj2);
  }, items20);
  const items21 = [guildId, callback6, callback13];
  const callback14 = obj2.useCallback((project) => {
    _undefined = project;
    const obj2 = {
      key: _undefined(_undefined3[46]).CONJURE_PROJECT_MORE_SHEET_KEY,
      content: closure_11(_undefined2(_undefined3[46]), {
        project,
        guildId: _undefined,
        openChat() {
          return callback6(project.id);
        },
        onMakeCopy() {
          return callback13(closure_0);
        },
      }),
    };
    _undefined(_undefined3[42]).showActionSheet(obj2);
  }, items21);
  const items22 = [
    result1,
    participating.length > 0 || shared.length > 0,
    first3,
    navigation,
    callback11,
    open,
    tmp8.headerActions,
    callback3,
  ];
  const effect = obj2.useEffect(() => {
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
          const obj3 = { color: c1(headerActions[6]).colors.CONTROL_ICON_ONLY_ICON_DEFAULT };
          obj2.icon = closure_11(c0(headerActions[48]).MagnifyingGlassIcon, obj3);
          obj2.onPress = onPress;
          const intl = c0(headerActions[12]).intl;
          obj2.accessibilityLabel = intl.string(c1(headerActions[13]).u0kEN9);
          const obj4 = { expanded };
          obj2.accessibilityState = obj4;
          tmp3 = closure_11(c0(headerActions[47]).IconButton, obj2);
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
          const obj6 = { color: c1(headerActions[6]).colors.CONTROL_ICON_ONLY_ICON_DEFAULT };
          obj5.icon = closure_11(c0(headerActions[49]).FileUpIcon, obj6);
          obj5.onPress = onPress2;
          obj5.loading = first3;
          obj5.disabled = first3;
          const intl2 = c0(headerActions[12]).intl;
          obj5.accessibilityLabel = intl2.string(c1(headerActions[13])["p/k5i7"]);
          let tmp12 = closure_11(c0(headerActions[47]).IconButton, obj5);
        } else {
          tmp12 = null;
        }
        items[1] = tmp12;
        obj.children = items;
        return ref1(sharedValue, obj);
      };
    }
    navigation.setOptions({ headerRight: fn });
  }, items22);
  if (participating.length > 0 || shared.length > 0) {
    if (0 === memo.length) {
      if (0 === memo1.length) {
        let obj5 = { style: tmp8.listState, children: null };
        let obj6 = { variant: "body-md/normal", color: "text-muted", children: null };
        const intl3 = tmp(1114).intl;
        obj6.children = intl3.string(tmp9(4499).X37fkR);
        obj5.children = closure_11(tmp(5925).Text, obj6);
        let tmp73Result2 = closure_11(sharedValue, obj5);
      }
      const obj7 = { style: tmp8.root, children: null };
      if (tmp10) {
        let tmp82Result = tmp82(tmp9(10819), { absolute: true, mix: true });
        let tmp85 = tmp82;
      } else {
        let str3 = "default";
        if (result) {
          str3 = "work";
        }
        const obj8 = { variant: str3 };
        tmp82Result = tmp82(tmp9(19869), obj8);
        tmp85 = tmp82;
        const tmp9Result = tmp9(19869);
      }
      const items23 = [tmp82Result, , , ,];
      const obj9 = { style: null, children: null };
      const items24 = [tmp8.body, animatedStyle];
      obj9.style = items24;
      const obj10 = {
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
      ({ scroll: obj24.style, listContent: obj24.contentContainerStyle } = tmp21);
      const obj11 = { bottom: tmp6 + num + bound };
      obj10.scrollIndicatorInsets = obj11;
      obj10.onScroll = callback2;
      obj10.onScrollBeginDrag = callback9;
      const obj12 = { style: tmp8.heading, children: null };
      const obj13 = { style: null, accessible: true, accessibilityRole: "header", children: null };
      if (result) {
        const obj14 = { style: null, children: null };
        ({ workHero: obj30.style, workHeadingRow: obj27.style } = tmp8);
        const obj15 = { style: tmp8.workLogo, children: null };
        const obj16 = { size: "sm", color: tmp9(575).colors.ICON_OVERLAY_LIGHT, accessible: false };
        obj15.children = tmp85(tmp(10767).ClydeIcon, obj16);
        const items25 = [tmp85(tmp81, obj15)];
        const obj17 = { style: tmp8.workHeadingText, children: null };
        const obj18 = { style: tmp8.workBrandLine, children: null };
        const obj19 = { variant: "body-sm/semibold", color: "text-default", children: null };
        const intl5 = tmp(1114).intl;
        obj19.children = intl5.string(tmp9(4499)["4orqSc"]);
        const items26 = [tmp85(tmp(5925).Text, obj19), tmp85(tmp(7038).Badge, { type: "beta", variant: "secondary" })];
        obj18.children = items26;
        const items27 = [tmp80(tmp81, obj18)];
        let tmp85Result = null;
        if (null != name) {
          const obj20 = { variant: "body-xs/medium", color: "text-muted", lineClamp: 1, children: name };
          tmp85Result = tmp85(tmp(5925).Text, obj20);
        }
        items27[1] = tmp85Result;
        obj17.children = items27;
        items25[1] = tmp80(tmp81, obj17);
        obj13.children = items25;
        const items28 = [tmp80(tmp81, obj13), ,];
        const obj21 = { variant: "nitro-sm", color: "text-default", accessibilityRole: "header", children: null };
        const intl6 = tmp(1114).intl;
        obj21.children = intl6.string(tmp9(4499)["YTSE/0"]);
        items28[1] = tmp85(tmp(5925).Text, obj21);
        let tmp85Result7 = null;
        if (result1) {
          const obj22 = { style: tmp8.workAction, children: null };
          const obj23 = {
            variant: "secondary",
            size: "sm",
            icon: tmp85(tmp(6130).LinkIcon, { size: "xs" }),
            text: null,
            disabled: null,
            onPress: null,
          };
          const intl7 = tmp(1114).intl;
          obj23.text = intl7.string(tmp9(4499).pUwtr2);
          obj23.disabled = sending;
          obj23.onPress = callback12;
          obj22.children = tmp85(tmp(5939).Button, obj23);
          tmp85Result7 = tmp85(tmp81, obj22);
        }
        items28[2] = tmp85Result7;
        obj14.children = items28;
        let tmp88 = obj14;
      } else {
        obj13.style = tmp8.hero;
        const obj25 = { variant: "nitro-sm", color: "text-muted", children: null };
        const intl4 = tmp(1114).intl;
        obj25.children = intl4.string(tmp9(4499)["t5Ls6/"]);
        const items29 = [tmp85(tmp(5925).Text, obj25)];
        let tmp85Result8 = null;
        if (null != name) {
          const obj26 = { variant: "nitro-sm", color: "text-default", lineClamp: 2, children: name };
          tmp85Result8 = tmp85(tmp(5925).Text, obj26);
        }
        items29[1] = tmp85Result8;
        obj13.children = items29;
        tmp88 = obj13;
      }
      const items30 = [ref1(sharedValue, tmp88)];
      let tmp85Result9 = null;
      if (tmp48) {
        const obj28 = { open, onChange: tmp44, onBlur: callback5, ref: ref1 };
        tmp85Result9 = tmp85(memo2, obj28);
      }
      items30[1] = tmp85Result9;
      obj12.children = items30;
      const items31 = [ref1(sharedValue, obj12), , , ,];
      const obj29 = {
        title: tmp(19864).conjureHomeYourProjectsTitle(guildId, name),
        titleLineClamp: 1,
        projects: memo,
        onOpen: callback7,
        onMore: callback14,
        onShowLess: callback4,
      };
      items31[1] = tmp85(first2, obj29);
      const obj31 = { title: null, projects: null, onOpen: null, onMore: null, onShowLess: null };
      const intl8 = tmp(1114).intl;
      obj31.title = intl8.string(tmp9(4499)["0A2hXa"]);
      obj31.projects = memo1;
      obj31.onOpen = callback7;
      obj31.onMore = callback14;
      obj31.onShowLess = callback4;
      items31[2] = tmp85(first2, obj31);
      items31[3] = tmp73Result2;
      let tmp80Result = null;
      if (!result) {
        const obj32 = { style: tmp8.section, children: null };
        const obj33 = {
          variant: "body-sm/medium",
          color: "text-subtle",
          accessibilityRole: "header",
          style: tmp8.sectionTitle,
          children: null,
        };
        const intl9 = tmp(1114).intl;
        obj33.children = intl9.string(tmp9(4499).sJEboV);
        const items32 = [tmp85(tmp(5925).Text, obj33)];
        const obj34 = { inspirations: memo3, onCopyPrompt: null };
        let tmp96;
        if (result1) {
          tmp96 = callback10;
        }
        obj34.onCopyPrompt = tmp96;
        items32[1] = tmp85(tmp9(19870), obj34);
        obj32.children = items32;
        tmp80Result = tmp80(tmp81, obj32);
        const tmp9Result4 = tmp9(19870);
      }
      items31[4] = tmp80Result;
      obj10.children = items31;
      const items33 = [ref1(shared, obj10)];
      const obj35 = { style: null, pointerEvents: "none" };
      const items34 = [tmp21.scrollDivider, animatedStyle2];
      obj35.style = items34;
      items33[1] = tmp85(tmp9(1662).View, obj35);
      obj9.children = items33;
      items23[1] = ref1(tmp9(1662).View, obj9);
      const obj36 = { style: null, pointerEvents: "none", children: null };
      const items35 = [tmp8.bottomStack, animatedStyle1];
      obj36.style = items35;
      const obj37 = { scrimBase: gradientValue };
      const items36 = [tmp85(tmp(13724).ChatInputScrimGradient, obj37)];
      const obj38 = { style: tmp21.scrimSpacer };
      items36[1] = tmp85(sharedValue, obj38);
      obj36.children = items36;
      items23[2] = ref1(tmp9(1662).View, obj36);
      let tmp85Result10 = null;
      if (result1) {
        tmp85Result10 = null;
        if (tmp60) {
          const obj39 = {
            style: ref.absoluteFill,
            entering: tmp(1662).FadeIn,
            exiting: tmp(1662).FadeOut,
            children: null,
          };
          const obj40 = { onDismiss: callback9 };
          obj39.children = tmp85(tmp(5909).Backdrop, obj40);
          tmp85Result10 = tmp85(tmp9(1662).View, obj39);
        }
      }
      items23[3] = tmp85Result10;
      const obj41 = { style: null, children: null };
      const items37 = [tmp8.bottomStack, animatedStyle1];
      obj41.style = items37;
      const obj42 = { onLayout: callback, children: null };
      if (!result1) {
        obj42.children = null;
        const items38 = [tmp85(tmp81, obj42)];
        let tmp85Result11 = null;
        if (result1) {
          tmp85Result11 = null;
          if (!result) {
            const obj43 = {
              variant: "footnote/normal",
              color: "text-muted",
              style: tmp21.disclaimer,
              onLayout: callback1,
              children: null,
            };
            const intl11 = tmp(1114).intl;
            obj43.children = intl11.string(tmp9(4499).hebdhA);
            tmp85Result11 = tmp85(tmp(5925).Text, obj43);
          }
        }
        items38[1] = tmp85Result11;
        obj41.children = items38;
        items23[4] = tmp80(tmp99, obj41);
        obj7.children = items23;
        return tmp80(tmp81, obj7);
      } else {
        let tmp85Result12 = null;
        if (null != createError) {
          const obj44 = {
            variant: "body-sm/normal",
            color: "text-feedback-critical",
            style: tmp8.error,
            children: createError,
          };
          tmp85Result12 = tmp85(tmp(5925).Text, obj44);
        }
        const items39 = [tmp85Result12];
        let obj45 = {
          projectId: tmp(19852).CONJURE_HOME_DRAFT_KEY,
          canSend: true,
          running: false,
          onSendFiles: handleSend,
          sending,
          ref: ref2,
          onFocusChange: tmp61,
          placeholder: null,
          stackedAccessory: null,
        };
        let intl10 = tmp(1114).intl;
        let string2 = intl10.string;
        tmp9(4499);
        const tmp9Result6 = { children: null };
        obj45.placeholder = string2(result ? tmp9Result6.KIRJEJ : tmp9Result6.EuZPev);
        const obj46 = { style: tmp8.composerAccessory, children: null };
        string2 = tmp9(13697);
        const obj47 = {
          IconComponent: tmp(17541).FiltersHorizontalIcon,
          onPress: string,
          disabled: sending,
          accessibilityLabel: null,
        };
        intl10 = tmp(1114).intl;
        string = intl10.string;
        sending = string(tmp9(4499)["k2JN/p"]);
        obj47.accessibilityLabel = sending;
        tmp8 = tmp85(string2, obj47);
        obj46.children = tmp8;
        obj45.stackedAccessory = tmp85(tmp81, obj46);
        obj45 = tmp85(tmp9(19828), obj45);
        items39[1] = obj45;
        tmp9Result6.children = items39;
        tmp80(first1, tmp9Result6);
        const tmp104 = result ? tmp9Result6.KIRJEJ : tmp9Result6.EuZPev;
        const tmp9Result5 = tmp9(19828);
      }
      const tmpResult20 = tmp(19864);
    }
  }
  let tmp71 = tmp48;
  if (!(participating.length > 0 || shared.length > 0)) {
    tmp71 = "success" === fetchState;
  }
  tmp73Result2 = null;
  if (!tmp71) {
    const obj48 = { style: tmp8.listState, children: null };
    if ("error" === fetchState) {
      const obj49 = { children: null };
      const obj50 = { variant: "body-md/normal", color: "text-muted", children: null };
      let intl = tmp(1114).intl;
      obj50.children = intl.string(tmp9(4499).DJAPMO);
      const items40 = [tmp73(tmp(5925).Text, obj50)];
      const obj51 = { variant: "secondary", size: "sm", text: null, onPress: null };
      let intl2 = tmp(1114).intl;
      obj51.text = intl2.string(tmp9(4499)["WFJ/vb"]);
      obj51.onPress = function onPress() {
        return ConjureActionCreators.listGuildProjects(c0);
      };
      items40[1] = tmp73(tmp(5939).Button, obj51);
      obj49.children = items40;
      let tmp73Result = ref1(first1, obj49);
    } else {
      tmp73Result = tmp73(tmp(6867).ActivityIndicator, {});
    }
    obj48.children = tmp73Result;
    tmp73Result2 = tmp73(sharedValue, obj48);
  }
}
