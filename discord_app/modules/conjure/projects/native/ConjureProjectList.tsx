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
import useAnimatedKeyboardHeightDefault from "../../../keyboard/native/useAnimatedKeyboardHeight.tsx";
import ChevronSmallDownIcon2 from "../../../../design/components/Icon/native/redesign/generated/ChevronSmallDownIcon.tsx";
import ChevronSmallUpIcon from "../../../../design/components/Icon/native/redesign/generated/ChevronSmallUpIcon.tsx";
import filterConjureProjectsByName from "../filterConjureProjectsByName.tsx";
import conjureStandaloneScenes from "../../builder/native/conjureStandaloneScenes.tsx";
import useConjureCollapsedProjectsDefault from "../../home/useConjureCollapsedProjects.tsx";
import ConjureServerProjectRowDefault from "ConjureServerProjectRow.tsx";
import useConjureServerProjectsDefault from "../../home/useConjureServerProjects.tsx";
import ConjureWorkVibeyardLinkSheet from "../../home/native/ConjureWorkVibeyardLinkSheet.tsx";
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
  const tmp = closure_14();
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
  const items2 = [closure_16, sharedValue, sharedValue1];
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
  const intl = tmp2(tmp3[11]).intl;
  obj4.accessibilityLabel = intl.string(require("../../intl/ConjureUntranslated.messages.js").u0kEN9);
  obj3.children = closure_10(require("Search/SearchBar").SearchBar, obj4);
  obj2.children = closure_10(closure_8, obj3);
  return closure_10(require("../../../../../_runtime/metro/01662__.js").View, obj2);
}
function ShowMoreToggle(expanded) {
  expanded = expanded.expanded;
  const tmp = closure_14();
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
    children: refs(ChevronSmallDownIcon, { size: "sm", color: nativeDefault.colors.ICON_MUTED }),
  };
  items = [refs(React5, obj2)];
  const obj4 = { variant: "body-sm/medium", color: "text-muted", style: tmp.showMoreLabel, children: null };
  const intl = tmp4(1114).intl;
  const tmp9 = _modDef4499;
  obj4.children = intl.string(expanded ? tmp9["ErYwU+"] : tmp9.Im1k9X);
  items[1] = refs(tmp4(5926).Text, obj4);
  obj.children = items;
  return closure_1_11(hasOwnProperty, obj);
}
function ProjectSection(titleLineClamp) {
  ({ title, projects, onOpen: require, onMore: importDefault, onShowLess: dependencyMap } = titleLineClamp);
  expanded = undefined;
  const tmp = closure_14();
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
    const items1 = [closure_10(Text_Text.Text, obj2), ,];
    const obj3 = {
      style: tmp.rows,
      children: visibleProjects.map((project) =>
        refs(ConjureServerProjectRowDefault, { project, onPress, onMore }, project.id),
      ),
    };
    items1[1] = closure_10(closure_8, obj3);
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
      tmp5Result = closure_10(ShowMoreToggle, obj4);
    }
    items1[2] = tmp5Result;
    obj.children = items1;
    tmp9Result = closure_11(closure_8, obj);
  }
  return tmp9Result;
}
get_ActivityIndicator = fn(17);
({
  Pressable: hasOwnProperty,
  ScrollView: closure_6,
  StyleSheet: metroImportDefault,
  View: closure_8,
} = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: closure_10, jsxs: closure_11, Fragment: closure_12 } = jsxProd);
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
  headerActions: null,
};
let obj3 = { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
obj.heading = { marginBottom: nativeDefault.space.PX_8 };
obj.searchClip = { overflow: "hidden" };
let obj4 = { marginBottom: nativeDefault.space.PX_8 };
obj.searchContent = { paddingTop: nativeDefault.space.PX_16 };
let obj5 = { paddingTop: nativeDefault.space.PX_16 };
obj.hero = { paddingHorizontal: nativeDefault.space.PX_8, gap: nativeDefault.space.PX_8 };
let obj6 = { paddingHorizontal: nativeDefault.space.PX_8, gap: nativeDefault.space.PX_8 };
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
obj.headerActions = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
let closure_14 = createStyles.createStyles(obj);
createStyles = fn(5398);
let closure_15 = createStyles.createStyles((marginTop, height, bottom, arg3) => {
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
let closure_16 = {
  code: "(function ConjureProjectListTsx1(){let[progress,contentHeight]=this.__closure;const phase=progress.get()*2;return{height:Math.min(phase,1)*contentHeight.get(),opacity:Math.max(phase-1,0)};})",
};
let closure_20 = {
  code: "(function ConjureProjectListTsx2(){let[keyboardHeight]=this.__closure;return{paddingBottom:keyboardHeight.get()};})",
};
let closure_21 = {
  code: "(function ConjureProjectListTsx3(){let[keyboardHeight,bottomInset,disclaimerHeight]=this.__closure;return{paddingBottom:Math.max(keyboardHeight.get(),bottomInset+disclaimerHeight)};})",
};
let closure_22 = {
  code: "(function ConjureProjectListTsx4(){let[dividerOpacity]=this.__closure;return{opacity:dividerOpacity.get()};})",
};
size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/projects/native/ConjureProjectList.tsx");

export default function ConjureProjectList(guildId) {
  guildId = guildId.guildId;
  _require = guildId;
  importDefault = undefined;
  _slicedToArray = undefined;
  let navigation;
  let participating;
  let shared;
  let ref;
  let sharedValue;
  open = undefined;
  closure_10 = undefined;
  let ref1;
  first1 = undefined;
  closure_13 = undefined;
  let callback3;
  closure_15 = undefined;
  let callback6;
  let memo2;
  let callback8;
  let first2;
  let ref2;
  let callback12;
  const headerHeight = require("../../../../../_runtime/metro/07058__.js").useHeaderHeight();
  let obj = require("../../../../../_runtime/metro/07058__.js");
  [tmp6, c1] = navigation.useState(0);
  const callback = navigation.useCallback((nativeEvent) => _undefined2(nativeEvent.nativeEvent.layout.height), []);
  const tmp8 = callback3();
  dependencyMap = tmp8;
  const tmp5 = _slicedToArray(navigation.useState(0), 2);
  const tmp10 = useIsUsingClientThemeDefault();
  const token = require("useToken").useToken(nativeDefault.colors.BACKGROUND_BASE_LOWEST);
  const obj3 = require("useToken");
  let gradientValue = require("client_themes/ClientThemesUtils").useGradientValue(
    require("client_themes/ClientThemesUtils").GradientPercentage.END,
  );
  if (gradientValue == null) {
    gradientValue = token;
  }
  const bottom = tmp9(1637)().bottom;
  const obj4 = require("client_themes/ClientThemesUtils");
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
    result = tmp(19071).isConjureStaffOnlyServer(stateFromStores);
    const tmpResult12 = tmp(19071);
  }
  const tmpResult11 = require("initialize");
  const tmpResult13 = require("conjureCreateForm");
  const result1 = tmpResult13.isConjureEligibleGuild(
    require("useConjureProjects").useConjureEligibleGuilds("ConjureProjectList"),
    guildId,
  );
  const tmpResult14 = require("useConjureProjects");
  [tmp19, c3] = navigation.useState(0);
  let num = 0;
  const callback1 = obj2.useCallback((nativeEvent) => _undefined4(nativeEvent.nativeEvent.layout.height), []);
  if (result1) {
    num = 0;
    if (!result) {
      num = tmp19;
    }
  }
  const tmp21 = closure_15(headerHeight, tmp6, bound, num);
  const tmp22 = useAnimatedKeyboardHeightDefault();
  const tmp4Result = _slicedToArray(navigation.useState(0), 2);
  const items2 = [ref2, tmp22];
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
  const items4 = [callback12, tmp22, bound, num];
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
  const items7 = [closure_22, sharedValue];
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
  [open, closure_10] = navigation.useState(false);
  ref1 = obj2.useRef(null);
  [first1] = navigation.useState("");
  closure_13 = tmp44;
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
      closure_13("");
      closure_10(false);
    } else {
      closure_10(true);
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
      closure_10(false);
    }
  }, items10);
  const memo = obj2.useMemo(
    () => filterConjureProjectsByName.filterConjureProjectsByName(participating, first1),
    items11,
  );
  const items12 = [shared, first1];
  const memo1 = obj2.useMemo(() => filterConjureProjectsByName.filterConjureProjectsByName(shared, first1), items12);
  closure_15 = tmp48;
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
  const items16 = [navigation];
  callback8 = obj2.useCallback((projectId) => {
    if (navigation.isFocused()) {
      const obj = { projectId, entryPoint: "create" };
      navigation.push(conjureStandaloneScenes.ConjureScreenScenes.CHAT, obj);
    }
  }, items16);
  const tmpResult19 = require("../../../../../_runtime/metro/01662__.js");
  [tmp54, tmp55] = navigation.useState(null);
  const tmp4Result9 = _slicedToArray(navigation.useState(false), 2);
  first2 = tmp4Result9[0];
  ref2 = obj2.useRef(null);
  const callback9 = obj2.useCallback(() => {
    const current = ref2.current;
    let blurResult;
    if (current != null) {
      blurResult = current.blur();
    }
    return blurResult;
  }, []);
  const tmp4Result8 = _slicedToArray(navigation.useState(null), 2);
  [tmp61, tmp62] = navigation.useState(false);
  const callback10 = obj2.useCallback((arg0) => {
    const current = ref2.current;
    let replaceTextResult;
    if (current != null) {
      replaceTextResult = current.replaceText(arg0);
    }
    return replaceTextResult;
  }, []);
  const items17 = [guildId, callback8, first2];
  const memo3 = obj2.useMemo(() => {
    const result = _undefined(_undefined3[35]).conjureHomeCarouselEntries();
    return result.slice(0, _undefined(_undefined3[36]).CONJURE_FEATURED_PROJECT_COUNT);
  }, []);
  const items18 = [guildId, memo2];
  const callback11 = obj2.useCallback(() => {
    if (!first2) {
      const obj2 = { guildId: _undefined, onOpenProject: callback8 };
      const result = ConjureWorkVibeyardLinkSheet.showConjureWorkVibeyardLinkSheet(obj2);
    }
  }, items17);
  callback12 = obj2.useCallback((project) => {
    const obj2 = {
      key: ConjureRemixSheet.CONJURE_REMIX_SHEET_KEY,
      content: refs(ConjureRemixSheetDefault, { project, currentGuildId: _undefined, onRemixed: memo2 }),
    };
    ActionSheetActionCreators.showActionSheet(obj2);
  }, items18);
  const items19 = [guildId, callback6, callback12];
  const callback13 = obj2.useCallback((project) => {
    _undefined = project;
    const obj2 = {
      key: _undefined(_undefined3[40]).CONJURE_PROJECT_MORE_SHEET_KEY,
      content: closure_10(_undefined2(_undefined3[40]), {
        project,
        guildId: _undefined,
        openChat() {
          return callback6(project.id);
        },
        onMakeCopy() {
          return callback12(closure_0);
        },
      }),
    };
    _undefined(_undefined3[38]).showActionSheet(obj2);
  }, items19);
  const items20 = [participating.length > 0 || shared.length > 0, navigation, open, tmp8.headerActions, callback3];
  const effect = obj2.useEffect(() => {
    let fn;
    if (closure_15) {
      fn = () => {
        const obj = { style: headerActions.headerActions, children: null };
        const obj2 = {
          variant: "icon-only",
          icon: c1(headerActions[42]),
          onPress,
          accessibilityLabel: null,
          accessibilityState: null,
        };
        const intl = c0(headerActions[11]).intl;
        obj2.accessibilityLabel = intl.string(c1(headerActions[12]).u0kEN9);
        obj2.accessibilityState = { expanded };
        obj.children = closure_10(c0(headerActions[41]).IconButton, obj2);
        return closure_10(sharedValue, obj);
      };
    }
    navigation.setOptions({ headerRight: fn });
  }, items20);
  if (participating.length > 0 || shared.length > 0) {
    if (0 === memo.length) {
      if (0 === memo1.length) {
        const obj5 = { style: tmp8.listState, children: null };
        const obj6 = { variant: "body-md/normal", color: "text-muted", children: null };
        const intl3 = tmp(1114).intl;
        obj6.children = intl3.string(tmp9(4499).X37fkR);
        obj5.children = closure_10(tmp(5926).Text, obj6);
        let tmp71Result2 = closure_10(sharedValue, obj5);
      }
      const obj7 = { style: tmp8.root, children: null };
      if (tmp10) {
        let tmp80Result = tmp80(tmp9(10820), { absolute: true, mix: true });
        let tmp83 = tmp80;
      } else {
        let str3 = "default";
        if (result) {
          str3 = "work";
        }
        const obj8 = { variant: str3 };
        tmp80Result = tmp80(tmp9(15220), obj8);
        tmp83 = tmp80;
        const tmp9Result = tmp9(15220);
      }
      const items21 = [tmp80Result, , , ,];
      const obj9 = { style: null, children: null };
      const items22 = [tmp8.body, animatedStyle];
      obj9.style = items22;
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
      const obj13 = { style: null, children: null };
      if (result) {
        obj13.style = tmp8.workHero;
        const obj14 = { style: tmp8.workHeadingRow, accessible: true, accessibilityRole: "header", children: null };
        const obj15 = { style: tmp8.workLogo, children: null };
        const obj16 = { size: "sm", color: tmp9(575).colors.ICON_OVERLAY_LIGHT, accessible: false };
        obj15.children = tmp83(tmp(10768).ClydeIcon, obj16);
        const items23 = [tmp83(tmp79, obj15)];
        const obj17 = { style: tmp8.workHeadingText, children: null };
        const obj18 = { style: tmp8.workBrandLine, children: null };
        const obj19 = { variant: "body-sm/semibold", color: "text-default", children: null };
        const intl6 = tmp(1114).intl;
        obj19.children = intl6.string(tmp9(4499)["4orqSc"]);
        const items24 = [tmp83(tmp(5926).Text, obj19), tmp83(tmp(7039).Badge, { type: "beta", variant: "secondary" })];
        obj18.children = items24;
        const items25 = [tmp78(tmp79, obj18)];
        let tmp83Result = null;
        if (null != name) {
          const obj20 = { variant: "body-xs/medium", color: "text-muted", lineClamp: 1, children: name };
          tmp83Result = tmp83(tmp(5926).Text, obj20);
        }
        items25[1] = tmp83Result;
        obj17.children = items25;
        items23[1] = tmp78(tmp79, obj17);
        obj14.children = items23;
        const items26 = [tmp78(tmp79, obj14), ,];
        const obj21 = { variant: "nitro-sm", color: "text-default", accessibilityRole: "header", children: null };
        const intl7 = tmp(1114).intl;
        obj21.children = intl7.string(tmp9(4499)["YTSE/0"]);
        items26[1] = tmp83(tmp(5926).Text, obj21);
        let tmp83Result8 = null;
        if (result1) {
          const obj22 = { style: tmp8.workAction, children: null };
          const obj23 = {
            variant: "secondary",
            size: "sm",
            icon: tmp83(tmp(6131).LinkIcon, { size: "xs" }),
            text: null,
            disabled: null,
            onPress: null,
          };
          const intl8 = tmp(1114).intl;
          obj23.text = intl8.string(tmp9(4499).pUwtr2);
          obj23.disabled = first2;
          obj23.onPress = callback11;
          obj22.children = tmp83(tmp(5940).Button, obj23);
          tmp83Result8 = tmp83(tmp79, obj22);
        }
        items26[2] = tmp83Result8;
        obj13.children = items26;
        let tmp87 = obj13;
      } else {
        obj13.style = tmp8.hero;
        const obj25 = { variant: "nitro-sm", color: "text-muted", children: null };
        const intl4 = tmp(1114).intl;
        obj25.children = intl4.string(tmp9(4499)["t5Ls6/"]);
        const items27 = [tmp83(tmp(5926).Text, obj25)];
        let tmp83Result9 = null;
        if (null != name) {
          const obj26 = { variant: "nitro-sm", color: "text-default", lineClamp: 2, children: name };
          tmp83Result9 = tmp83(tmp(5926).Text, obj26);
        }
        const obj27 = { accessible: true, accessibilityRole: "header", children: null };
        items27[1] = tmp83Result9;
        obj27.children = items27;
        const items28 = [tmp78(tmp79, obj27)];
        let tmp83Result10 = null;
        if (!tmp48) {
          const obj28 = { variant: "body-sm/normal", color: "text-muted", children: null };
          const intl5 = tmp(1114).intl;
          obj28.children = intl5.string(tmp9(4499).pSeyOn);
          tmp83Result10 = tmp83(tmp(5926).Text, obj28);
        }
        items28[1] = tmp83Result10;
        obj13.children = items28;
        tmp87 = obj13;
      }
      const items29 = [ref1(sharedValue, tmp87)];
      let tmp83Result11 = null;
      if (tmp48) {
        const obj29 = { open, onChange: tmp44, onBlur: callback5, ref: ref1 };
        tmp83Result11 = tmp83(memo2, obj29);
      }
      items29[1] = tmp83Result11;
      obj12.children = items29;
      const items30 = [ref1(sharedValue, obj12), , , ,];
      const obj30 = {
        title: tmp(19947).conjureHomeYourProjectsTitle(guildId),
        titleLineClamp: 1,
        projects: memo,
        onOpen: callback7,
        onMore: callback13,
        onShowLess: callback4,
      };
      items30[1] = tmp83(first2, obj30);
      const obj31 = { title: null, projects: null, onOpen: null, onMore: null, onShowLess: null };
      const intl9 = tmp(1114).intl;
      obj31.title = intl9.string(tmp9(4499)["0A2hXa"]);
      obj31.projects = memo1;
      obj31.onOpen = callback7;
      obj31.onMore = callback13;
      obj31.onShowLess = callback4;
      items30[2] = tmp83(first2, obj31);
      items30[3] = tmp71Result2;
      let tmp78Result = null;
      if (!result) {
        const obj32 = { style: tmp8.section, children: null };
        const obj33 = {
          variant: "body-sm/medium",
          color: "text-subtle",
          accessibilityRole: "header",
          style: tmp8.sectionTitle,
          children: null,
        };
        const intl10 = tmp(1114).intl;
        obj33.children = intl10.string(tmp9(4499).sJEboV);
        const items31 = [tmp83(tmp(5926).Text, obj33)];
        const obj34 = { inspirations: memo3, onCopyPrompt: null };
        let tmp95;
        if (result1) {
          tmp95 = callback10;
        }
        obj34.onCopyPrompt = tmp95;
        items31[1] = tmp83(tmp9(19950), obj34);
        obj32.children = items31;
        tmp78Result = tmp78(tmp79, obj32);
        const tmp9Result4 = tmp9(19950);
      }
      items30[4] = tmp78Result;
      obj10.children = items30;
      const items32 = [ref1(shared, obj10)];
      const obj35 = { style: null, pointerEvents: "none" };
      const items33 = [tmp21.scrollDivider, animatedStyle2];
      obj35.style = items33;
      items32[1] = tmp83(tmp9(1662).View, obj35);
      obj9.children = items32;
      items21[1] = ref1(tmp9(1662).View, obj9);
      const obj36 = { style: null, pointerEvents: "none", children: null };
      const items34 = [tmp8.bottomStack, animatedStyle1];
      obj36.style = items34;
      const obj37 = { scrimBase: gradientValue };
      const items35 = [tmp83(tmp(13912).ChatInputScrimGradient, obj37)];
      const obj38 = { style: tmp21.scrimSpacer };
      items35[1] = tmp83(sharedValue, obj38);
      obj36.children = items35;
      items21[2] = ref1(tmp9(1662).View, obj36);
      let tmp83Result12 = null;
      if (result1) {
        tmp83Result12 = null;
        if (tmp61) {
          const obj39 = {
            style: ref.absoluteFill,
            entering: tmp(1662).FadeIn,
            exiting: tmp(1662).FadeOut,
            children: null,
          };
          const obj40 = { onDismiss: callback9 };
          obj39.children = tmp83(tmp(5910).Backdrop, obj40);
          tmp83Result12 = tmp83(tmp9(1662).View, obj39);
        }
      }
      items21[3] = tmp83Result12;
      const obj41 = { style: null, children: null };
      const items36 = [tmp8.bottomStack, animatedStyle1];
      class ConjureProjectListTsx2 {
        constructor() {
          obj = { paddingBottom: closure_0.get() };
          return obj;
        }
      }
      const obj42 = { onLayout: callback, children: null };
      if (!result1) {
        obj42.children = null;
        const items37 = [tmp83(tmp79, obj42)];
        let tmp83Result13 = null;
        if (result1) {
          tmp83Result13 = null;
          if (!result) {
            const obj43 = {
              variant: "footnote/normal",
              color: "text-muted",
              style: tmp21.disclaimer,
              onLayout: callback1,
              children: null,
            };
            const intl12 = tmp(1114).intl;
            obj43.children = intl12.string(tmp9(4499).hebdhA);
            tmp83Result13 = tmp83(tmp(5926).Text, obj43);
          }
        }
        items37[1] = tmp83Result13;
        obj41.children = items37;
        items21[4] = tmp78(tmp98, obj41);
        obj7.children = items21;
        return tmp78(tmp79, obj7);
      } else {
        const obj44 = {
          target: guildId,
          guilds: null,
          modelSettings: null,
          onChangeModelSettings: null,
          onCreated: null,
          onSendingChange: null,
          composerReady: null,
          ref: null,
          onFocusChange: null,
          placeholder: null,
        };
        if (null != stateFromStores) {
          const items38 = [stateFromStores];
          let items39 = items38;
        } else {
          items39 = [];
        }
        obj44.guilds = items39;
        obj44.modelSettings = tmp54;
        obj44.onChangeModelSettings = tmp55;
        obj44.onCreated = callback8;
        obj44.onSendingChange = tmp4Result9[1];
        obj44.composerReady = result1;
        obj44.ref = ref2;
        obj44.onFocusChange = tmp62;
        const intl11 = tmp(1114).intl;
        const tmp9Result6 = tmp9(4499);
        obj44.placeholder = intl11.string(result ? tmp9Result6.KIRJEJ : tmp9Result6.EuZPev);
        tmp83(tmp9(11393), obj44);
        const tmp9Result5 = tmp9(11393);
      }
      const tmpResult20 = tmp(19947);
    }
  }
  let tmp69 = tmp48;
  if (!(participating.length > 0 || shared.length > 0)) {
    tmp69 = "success" === fetchState;
  }
  tmp71Result2 = null;
  if (!tmp69) {
    const obj45 = { style: tmp8.listState, children: null };
    if ("error" === fetchState) {
      const obj46 = { children: null };
      const obj47 = { variant: "body-md/normal", color: "text-muted", children: null };
      let intl = tmp(1114).intl;
      obj47.children = intl.string(tmp9(4499).DJAPMO);
      const items40 = [tmp71(tmp(5926).Text, obj47)];
      const obj48 = { variant: "secondary", size: "sm", text: null, onPress: null };
      const intl2 = tmp(1114).intl;
      obj48.text = intl2.string(tmp9(4499)["WFJ/vb"]);
      obj48.onPress = function onPress() {
        return ConjureActionCreators.listGuildProjects(c0);
      };
      items40[1] = tmp71(tmp(5940).Button, obj48);
      obj46.children = items40;
      let tmp71Result = ref1(first1, obj46);
    } else {
      tmp71Result = tmp71(tmp(6868).ActivityIndicator, {});
    }
    obj45.children = tmp71Result;
    tmp71Result2 = tmp71(sharedValue, obj45);
  }
}
