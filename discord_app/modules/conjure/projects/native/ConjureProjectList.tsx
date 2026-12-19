// discord_app/modules/conjure/projects/native/ConjureProjectList.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef4434 from "../../intl/ConjureUntranslated.messages.js";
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
  const sharedValue = require("../../../../../_runtime/metro/01661__.js").useSharedValue(num);
  let obj = require("../../../../../_runtime/metro/01661__.js");
  sharedValue1 = require("../../../../../_runtime/metro/01661__.js").useSharedValue(0);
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
  const tmp2Result = require("../../../../../_runtime/metro/01661__.js");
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
  const animatedStyle = require("../../../../../_runtime/metro/01661__.js").useAnimatedStyle(ConjureProjectListTsx1);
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
  return closure_11(require("../../../../../_runtime/metro/01661__.js").View, obj2);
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
  const tmp9 = _modDef4434;
  obj4.children = intl.string(expanded ? tmp9["ErYwU+"] : tmp9.Im1k9X);
  items[1] = closure_1_11(tmp4(5827).Text, obj4);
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
let createStyles = fn(5299);
let obj = {
  root: { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST },
  body: { flex: 1 },
  bottomStack: { position: "absolute", left: 0, right: 0, bottom: 0 },
  heading: null,
  searchClip: null,
  searchContent: null,
  hero: null,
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
obj.section = { gap: nativeDefault.space.PX_8 };
obj.collapsibleSection = { paddingBottom: rect.bottom, marginBottom: -rect.bottom };
let obj7 = { gap: nativeDefault.space.PX_8 };
obj.sectionTitle = { paddingHorizontal: nativeDefault.space.PX_8 };
let obj8 = { paddingHorizontal: nativeDefault.space.PX_8 };
obj.rows = { gap: nativeDefault.space.PX_4 };
let obj9 = { gap: nativeDefault.space.PX_4 };
obj.showMore = {
  flexDirection: "row",
  alignItems: "center",
  minHeight: nativeDefault.space.PX_24,
  gap: nativeDefault.space.PX_12,
  paddingHorizontal: nativeDefault.space.PX_8,
  borderRadius: nativeDefault.radii.md,
};
let obj10 = {
  flexDirection: "row",
  alignItems: "center",
  minHeight: nativeDefault.space.PX_24,
  gap: nativeDefault.space.PX_12,
  paddingHorizontal: nativeDefault.space.PX_8,
  borderRadius: nativeDefault.radii.md,
};
obj.showMorePressed = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_MUTED };
let obj11 = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_MUTED };
obj.showMoreIcon = { width: nativeDefault.space.PX_40, alignItems: "center" };
obj.showMoreLabel = { flexShrink: 1 };
let obj12 = { width: nativeDefault.space.PX_40, alignItems: "center" };
obj.listState = { alignItems: "center", gap: nativeDefault.space.PX_12, paddingVertical: nativeDefault.space.PX_24 };
let obj13 = { alignItems: "center", gap: nativeDefault.space.PX_12, paddingVertical: nativeDefault.space.PX_24 };
obj.error = { paddingHorizontal: nativeDefault.space.PX_16, paddingBottom: nativeDefault.space.PX_8 };
let obj14 = { paddingHorizontal: nativeDefault.space.PX_16, paddingBottom: nativeDefault.space.PX_8 };
obj.headerActions = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
obj.composerAccessory = { flex: 1, flexDirection: "row", justifyContent: "flex-end" };
let closure_15 = createStyles.createStyles(obj);
createStyles = fn(5299);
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
  first2 = undefined;
  onChange = undefined;
  let ref2;
  first3 = undefined;
  closure_23 = undefined;
  sending = undefined;
  let callback11;
  let callback13;
  const headerHeight = require("../../../../../_runtime/metro/06959__.js").useHeaderHeight();
  let obj = require("../../../../../_runtime/metro/06959__.js");
  [tmp6, c1] = navigation.useState(0);
  const callback = navigation.useCallback((nativeEvent) => _undefined2(nativeEvent.nativeEvent.layout.height), []);
  const tmp8 = callback3();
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
  const bottom = tmp9(1636)().bottom;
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
  const callback1 = obj2.useCallback((nativeEvent) => _undefined4(nativeEvent.nativeEvent.layout.height), []);
  if (result) {
    num = tmp17;
  }
  const tmp19 = closure_16(headerHeight, tmp6, bound, num);
  const tmp20 = useAnimatedKeyboardHeightDefault();
  const tmp4Result = _slicedToArray(navigation.useState(0), 2);
  items = [ref2, tmp20];
  _require = undefined;
  [tmp21, tmp22] = items;
  class ConjureProjectListTsx2 {
    constructor() {
      obj = { paddingBottom: closure_0.get() };
      return obj;
    }
  }
  const items1 = [tmp22];
  ConjureProjectListTsx2.__closure = items1;
  ConjureProjectListTsx2.__workletHash = 5625378693885;
  ConjureProjectListTsx2.__initData = tmp21;
  const animatedStyle = require("../../../../../_runtime/metro/01661__.js").useAnimatedStyle(ConjureProjectListTsx2);
  const tmpResult12 = require("../../../../../_runtime/metro/01661__.js");
  const items2 = [first3, tmp20, bound, num];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  [tmp24, tmp25, tmp26, tmp27] = items2;
  class ConjureProjectListTsx3 {
    constructor() {
      obj = { paddingBottom: Math.max(closure_0.get(), closure_1 + closure_2) };
      return obj;
    }
  }
  const items3 = [tmp25, tmp26, tmp27];
  ConjureProjectListTsx3.__closure = items3;
  ConjureProjectListTsx3.__workletHash = 12965725992816;
  ConjureProjectListTsx3.__initData = tmp24;
  const animatedStyle1 = require("../../../../../_runtime/metro/01661__.js").useAnimatedStyle(ConjureProjectListTsx3);
  const tmpResult13 = require("../../../../../_runtime/metro/01661__.js");
  navigation = require("useNavigation").useNavigation();
  const tmpResult14 = require("useNavigation");
  const items4 = [open];
  const items5 = [guildId];
  const stateFromStores = require("initialize").useStateFromStores(
    items4,
    () => {
      const guild = GuildStore.getGuild(c0);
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
  sharedValue = require("../../../../../_runtime/metro/01661__.js").useSharedValue(0);
  const items6 = [sharedValue];
  const callback2 = obj2.useCallback((nativeEvent) => {
    let num = 0;
    if (nativeEvent.nativeEvent.contentOffset.y > 8) {
      num = 1;
    }
    const result = sharedValue.set(spring_spring.withSpring(num, springPresets.Reanimated3DefaultSpringConfig));
  }, items6);
  const tmpResult16 = require("../../../../../_runtime/metro/01661__.js");
  const items7 = [closure_23, sharedValue];
  _require = undefined;
  [tmp35, tmp36] = items7;
  class ConjureProjectListTsx4 {
    constructor() {
      obj = { opacity: closure_0.get() };
      return obj;
    }
  }
  const items8 = [tmp36];
  ConjureProjectListTsx4.__closure = items8;
  ConjureProjectListTsx4.__workletHash = 11400051640540;
  ConjureProjectListTsx4.__initData = tmp35;
  const animatedStyle2 = require("../../../../../_runtime/metro/01661__.js").useAnimatedStyle(ConjureProjectListTsx4);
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
    const result = conjureStandaloneScenes.pushServerProjectScreen(c0, id, str);
  }, items13);
  const items14 = [callback6];
  const callback7 = obj2.useCallback((id) => callback6(id.id), items14);
  const items15 = [guildId, callback6];
  memo2 = obj2.useMemo(() => conjureStandaloneScenes.projectOpener(c0, (arg0) => callback6(arg0, "remix")), items15);
  const items16 = [navigation, callback6];
  const callback8 = obj2.useCallback((arg0) => {
    if (navigation.isFocused()) {
      callback6(arg0, "create");
    }
  }, items16);
  useConjureLandingModelCatalogDefault();
  [first2, onChange] = navigation.useState(null);
  const tmpResult17 = require("../../../../../_runtime/metro/01661__.js");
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
  const tmp55 = useConjureNativeHomeCreateDefault({ guildId, modelSettings: first2, onCreated: callback8 });
  [tmp59, tmp60] = navigation.useState(false);
  const callback10 = obj2.useCallback((arg0) => {
    const current = ref2.current;
    let replaceTextResult;
    if (current != null) {
      replaceTextResult = current.replaceText(arg0);
    }
    return replaceTextResult;
  }, []);
  const memo3 = obj2.useMemo(() => {
    const result = _undefined(_undefined3[37]).conjureHomeCarouselEntries();
    return result.slice(0, _undefined(_undefined3[38]).CONJURE_FEATURED_PROJECT_COUNT);
  }, []);
  [first3, closure_23] = navigation.useState(false);
  if (!sending) {
    sending = first3;
  }
  const items17 = [sending, guildId, first2, navigation, callback6];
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
          return { value: "JSON", done: "+95" };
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
                const obj5 = { value: tmp2(c2[39])(obj4), done: false };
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
  const items18 = [first2];
  const items19 = [guildId, memo2];
  const callback12 = obj2.useCallback(() => {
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
  }, items18);
  callback13 = obj2.useCallback((project) => {
    const obj2 = {
      key: ConjureRemixSheet.CONJURE_REMIX_SHEET_KEY,
      content: closure_2_11(ConjureRemixSheetDefault, { project, currentGuildId: _undefined, onRemixed: memo2 }),
    };
    ActionSheetActionCreators.showActionSheet(obj2);
  }, items19);
  const items20 = [guildId, callback6, callback13];
  const callback14 = obj2.useCallback((project) => {
    _undefined = project;
    const obj2 = {
      key: _undefined(_undefined3[44]).CONJURE_PROJECT_MORE_SHEET_KEY,
      content: closure_11(_undefined2(_undefined3[44]), {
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
    _undefined(_undefined3[40]).showActionSheet(obj2);
  }, items20);
  const items21 = [
    result,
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
          obj2.icon = closure_11(c0(headerActions[46]).MagnifyingGlassIcon, obj3);
          obj2.onPress = onPress;
          const intl = c0(headerActions[12]).intl;
          obj2.accessibilityLabel = intl.string(c1(headerActions[13]).u0kEN9);
          const obj4 = { expanded };
          obj2.accessibilityState = obj4;
          tmp3 = closure_11(c0(headerActions[45]).IconButton, obj2);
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
          obj5.icon = closure_11(c0(headerActions[47]).FileUpIcon, obj6);
          obj5.onPress = onPress2;
          obj5.loading = first3;
          obj5.disabled = first3;
          const intl2 = c0(headerActions[12]).intl;
          obj5.accessibilityLabel = intl2.string(c1(headerActions[13])["p/k5i7"]);
          let tmp12 = closure_11(c0(headerActions[45]).IconButton, obj5);
        } else {
          tmp12 = null;
        }
        items[1] = tmp12;
        obj.children = items;
        return ref1(sharedValue, obj);
      };
    }
    navigation.setOptions({ headerRight: fn });
  }, items21);
  if (participating.length > 0 || shared.length > 0) {
    if (0 === memo.length) {
      if (0 === memo1.length) {
        let obj5 = { style: tmp8.listState, children: null };
        let obj6 = { variant: "body-md/normal", color: "text-muted", children: null };
        const intl3 = tmp(1114).intl;
        obj6.children = intl3.string(tmp9(4434).X37fkR);
        obj5.children = closure_11(tmp(5827).Text, obj6);
        let tmp72Result2 = closure_11(sharedValue, obj5);
      }
      const obj7 = { style: tmp8.root, children: null };
      if (tmp10) {
        let tmp81Result = tmp81(tmp9(10701), { absolute: true, mix: true });
        let tmp83 = tmp81;
      } else {
        tmp81Result = tmp81(tmp9(19729), {});
        tmp83 = tmp81;
      }
      const items22 = [tmp81Result, , , ,];
      const obj8 = { style: null, children: null };
      const items23 = [tmp8.body, animatedStyle];
      obj8.style = items23;
      const obj9 = {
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
      ({ scroll: obj22.style, listContent: obj22.contentContainerStyle } = tmp19);
      const obj10 = { bottom: tmp6 + num + bound };
      obj9.scrollIndicatorInsets = obj10;
      obj9.onScroll = callback2;
      obj9.onScrollBeginDrag = callback9;
      const obj11 = { style: tmp8.heading, children: null };
      const obj12 = { style: tmp8.hero, accessible: true, accessibilityRole: "header", children: null };
      const obj13 = { variant: "nitro-sm", color: "text-muted", children: null };
      const intl4 = tmp(1114).intl;
      obj13.children = intl4.string(tmp9(4434)["t5Ls6/"]);
      const items24 = [tmp83(tmp(5827).Text, obj13)];
      let tmp83Result = null;
      if (null != stateFromStores) {
        const obj14 = { variant: "nitro-sm", color: "text-default", lineClamp: 2, children: stateFromStores };
        tmp83Result = tmp83(tmp(5827).Text, obj14);
      }
      items24[1] = tmp83Result;
      obj12.children = items24;
      const items25 = [ref1(sharedValue, obj12)];
      let tmp83Result5 = null;
      if (tmp47) {
        const obj15 = { open, onChange: tmp43, onBlur: callback5, ref: ref1 };
        tmp83Result5 = tmp83(memo2, obj15);
      }
      items25[1] = tmp83Result5;
      obj11.children = items25;
      const items26 = [ref1(sharedValue, obj11), , , ,];
      const obj16 = {
        title: tmp(19726).conjureHomeYourProjectsTitle(guildId, stateFromStores),
        titleLineClamp: 1,
        projects: memo,
        onOpen: callback7,
        onMore: callback14,
        onShowLess: callback4,
      };
      items26[1] = tmp83(onChange, obj16);
      const obj17 = { title: null, projects: null, onOpen: null, onMore: null, onShowLess: null };
      const intl5 = tmp(1114).intl;
      obj17.title = intl5.string(tmp9(4434)["0A2hXa"]);
      obj17.projects = memo1;
      obj17.onOpen = callback7;
      obj17.onMore = callback14;
      obj17.onShowLess = callback4;
      items26[2] = tmp83(onChange, obj17);
      items26[3] = tmp72Result2;
      const obj18 = { style: tmp8.section, children: null };
      const obj19 = {
        variant: "body-sm/medium",
        color: "text-subtle",
        accessibilityRole: "header",
        style: tmp8.sectionTitle,
        children: null,
      };
      const intl6 = tmp(1114).intl;
      obj19.children = intl6.string(tmp9(4434).sJEboV);
      const items27 = [tmp83(tmp(5827).Text, obj19)];
      const obj20 = { inspirations: memo3, onCopyPrompt: null };
      let tmp90;
      const tmp84 = shared;
      const tmpResult18 = tmp(19726);
      if (result) {
        tmp90 = callback10;
      }
      obj20.onCopyPrompt = tmp90;
      items27[1] = tmp83(tmp9(19730), obj20);
      obj18.children = items27;
      items26[4] = ref1(sharedValue, obj18);
      obj9.children = items26;
      class ConjureProjectListTsx2 {
        constructor() {
          obj = { paddingBottom: closure_0.get() };
          return obj;
        }
      }
      tmp91[0] = ref1(tmp84, obj9);
      const obj21 = { style: null, pointerEvents: "none" };
      const items28 = [tmp19.scrollDivider, animatedStyle2];
      obj21.style = items28;
      tmp91[1] = tmp83(tmp9(1661).View, obj21);
      obj8.children = tmp91;
      items22[1] = ref1(tmp9(1661).View, obj8);
      const obj23 = { style: null, pointerEvents: "none", children: null };
      const items29 = [tmp8.bottomStack, animatedStyle1];
      obj23.style = items29;
      const obj24 = { scrimBase: gradientValue };
      const items30 = [tmp83(tmp(13551).ChatInputScrimGradient, obj24)];
      class ConjureProjectListTsx3 {
        constructor() {
          obj = { paddingBottom: Math.max(closure_0.get(), closure_1 + closure_2) };
          return obj;
        }
      }
      tmp92[0] = tmp19.scrimSpacer;
      items30[1] = tmp83(sharedValue, tmp92);
      obj23.children = items30;
      items22[2] = ref1(tmp9(1661).View, obj23);
      let tmp83Result6 = null;
      if (result) {
        tmp83Result6 = null;
        if (tmp59) {
          const obj25 = {
            style: ref.absoluteFill,
            entering: tmp(1661).FadeIn,
            exiting: tmp(1661).FadeOut,
            children: null,
          };
          const obj26 = { onDismiss: callback9 };
          obj25.children = tmp83(tmp(5811).Backdrop, obj26);
          tmp83Result6 = tmp83(tmp9(1661).View, obj25);
        }
      }
      items22[3] = tmp83Result6;
      const obj27 = { style: null, children: null };
      const items31 = [tmp8.bottomStack, animatedStyle1];
      obj27.style = items31;
      const obj28 = { onLayout: callback, children: null };
      let tmp79Result = null;
      if (result) {
        let tmp83Result7 = null;
        if (null != createError) {
          const obj29 = {
            variant: "body-sm/normal",
            color: "text-feedback-critical",
            style: tmp8.error,
            children: createError,
          };
          tmp83Result7 = tmp83(tmp(5827).Text, obj29);
        }
        const obj30 = { children: null };
        const items32 = [tmp83Result7];
        const obj31 = {
          projectId: tmp(19714).CONJURE_HOME_DRAFT_KEY,
          canSend: true,
          running: false,
          onSendFiles: handleSend,
          sending,
          ref: ref2,
          onFocusChange: tmp60,
          placeholder: null,
          stackedAccessory: null,
        };
        const intl7 = tmp(1114).intl;
        obj31.placeholder = intl7.string(tmp9(4434).EuZPev);
        const obj32 = { style: tmp8.composerAccessory, children: null };
        const obj33 = { IconComponent: null, onPress: null, disabled: null, accessibilityLabel: null };
        const tmp96 = first1;
        const tmp9Result3 = tmp9(19691);
        obj33.IconComponent = tmp(17403).FiltersHorizontalIcon;
        obj33.onPress = callback12;
        obj33.disabled = sending;
        const intl8 = tmp(1114).intl;
        obj33.accessibilityLabel = intl8.string(tmp9(4434)["k2JN/p"]);
        obj32.children = tmp83(tmp9(13524), obj33);
        obj31.stackedAccessory = tmp83(tmp80, obj32);
        items32[1] = tmp83(tmp9Result3, obj31);
        obj30.children = items32;
        tmp79Result = tmp79(tmp96, obj30);
        const tmp9Result4 = tmp9(13524);
      }
      obj28.children = tmp79Result;
      const items33 = [tmp83(sharedValue, obj28)];
      let tmp83Result8 = null;
      if (result) {
        const obj34 = {
          variant: "footnote/normal",
          color: "text-muted",
          style: tmp19.disclaimer,
          onLayout: callback1,
          children: null,
        };
        const intl9 = tmp(1114).intl;
        obj34.children = intl9.string(tmp9(4434).hebdhA);
        tmp83Result8 = tmp83(tmp(5827).Text, obj34);
      }
      items33[1] = tmp83Result8;
      obj27.children = items33;
      items22[4] = ref1(tmp9(1661).View, obj27);
      obj7.children = items22;
      return ref1(sharedValue, obj7);
    }
  }
  let tmp70 = tmp47;
  if (!(participating.length > 0 || shared.length > 0)) {
    tmp70 = "success" === fetchState;
  }
  tmp72Result2 = null;
  if (!tmp70) {
    const obj35 = { style: tmp8.listState, children: null };
    if ("error" === fetchState) {
      const obj36 = { children: null };
      const obj37 = { variant: "body-md/normal", color: "text-muted", children: null };
      let intl = tmp(1114).intl;
      obj37.children = intl.string(tmp9(4434).DJAPMO);
      const items34 = [tmp72(tmp(5827).Text, obj37)];
      const obj38 = { variant: "secondary", size: "sm", text: null, onPress: null };
      let intl2 = tmp(1114).intl;
      obj38.text = intl2.string(tmp9(4434)["WFJ/vb"]);
      obj38.onPress = function onPress() {
        return ConjureActionCreators.listGuildProjects(c0);
      };
      items34[1] = tmp72(tmp(5841).Button, obj38);
      obj36.children = items34;
      let tmp72Result = ref1(first1, obj36);
    } else {
      tmp72Result = tmp72(tmp(6769).ActivityIndicator, {});
    }
    obj35.children = tmp72Result;
    tmp72Result2 = tmp72(sharedValue, obj35);
  }
}
