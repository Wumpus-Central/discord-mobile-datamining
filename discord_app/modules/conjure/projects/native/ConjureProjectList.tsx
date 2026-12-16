// discord_app/modules/conjure/projects/native/ConjureProjectList.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef4451 from "../../intl/ConjureUntranslated.messages.js";
import ActionSheetActionCreators from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import spring_spring from "../../../../design/animation/reanimated/spring/spring.tsx";
import springPresets from "../../../../design/animation/reanimated/spring/springPresets.tsx";
import timing_timing from "../../../../design/animation/reanimated/timing/timing.tsx";
import timingPresets from "../../../../design/animation/reanimated/timing/timingPresets.tsx";
import ConjureActionCreators from "../ConjureActionCreators.tsx";
import useIsUsingClientThemeDefault from "../../../client_themes/native/useIsUsingClientTheme.tsx";
import ConjureRemixSheet from "../../remix/native/ConjureRemixSheet.tsx";
import ChevronSmallDownIcon2 from "../../../../design/components/Icon/native/redesign/generated/ChevronSmallDownIcon.tsx";
import ChevronSmallUpIcon from "../../../../design/components/Icon/native/redesign/generated/ChevronSmallUpIcon.tsx";
import filterConjureProjectsByName from "../filterConjureProjectsByName.tsx";
import useAnimatedKeyboardHeightDefault from "../../../keyboard/native/useAnimatedKeyboardHeight.tsx";
import conjureStandaloneScenes from "../../builder/native/conjureStandaloneScenes.tsx";
import ConjureEffortPicker from "../../model_settings/native/ConjureEffortPicker.tsx";
import useConjureLandingModelCatalogDefault from "../../model_settings/useConjureLandingModelCatalog.tsx";
import ConjureLandingModelChoices from "../../create/ConjureLandingModelChoices.tsx";
import useConjureNativeHomeCreateDefault from "../../home/native/useConjureNativeHomeCreate.tsx";
import useConjureCollapsedProjectsDefault from "../../home/useConjureCollapsedProjects.tsx";
import ConjureServerProjectRowDefault from "ConjureServerProjectRow.tsx";
import useConjureServerProjectsDefault from "../../home/useConjureServerProjects.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import GatewayConnectionStore from "../../../gateway/GatewayConnectionStore.tsx";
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
  const tmp = closure_16();
  let num = 0;
  if (open) {
    num = 1;
  }
  const sharedValue = require("../../../../../_runtime/metro/01660__.js").useSharedValue(num);
  let obj = require("../../../../../_runtime/metro/01660__.js");
  sharedValue1 = require("../../../../../_runtime/metro/01660__.js").useSharedValue(0);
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
  const tmp2Result = require("../../../../../_runtime/metro/01660__.js");
  const items2 = [closure_18, sharedValue, sharedValue1];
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
  const animatedStyle = require("../../../../../_runtime/metro/01660__.js").useAnimatedStyle(ConjureProjectListTsx1);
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
  const intl = tmp2(tmp3[13]).intl;
  obj4.accessibilityLabel = intl.string(require("../../intl/ConjureUntranslated.messages.js").u0kEN9);
  obj3.children = closure_12(require("Search/SearchBar").SearchBar, obj4);
  obj2.children = closure_12(closure_9, obj3);
  return closure_12(require("../../../../../_runtime/metro/01660__.js").View, obj2);
}
function ShowMoreToggle(expanded) {
  expanded = expanded.expanded;
  const tmp = closure_16();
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
    children: application_id(ChevronSmallDownIcon, { size: "sm", color: nativeDefault.colors.ICON_MUTED }),
  };
  items = [application_id(React6, obj2)];
  const obj4 = { variant: "body-sm/medium", color: "text-muted", style: tmp.showMoreLabel, children: null };
  const intl = tmp4(1114).intl;
  const tmp9 = _modDef4451;
  obj4.children = intl.string(expanded ? tmp9["ErYwU+"] : tmp9.Im1k9X);
  items[1] = application_id(tmp4(5831).Text, obj4);
  obj.children = items;
  return state(timestampProducer, obj);
}
function ProjectSection(titleLineClamp) {
  ({ title, projects, onOpen: require, onMore: importDefault, onShowLess: dependencyMap } = titleLineClamp);
  expanded = undefined;
  const tmp = closure_16();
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
    const items1 = [closure_12(Text_Text.Text, obj2), ,];
    const obj3 = {
      style: tmp.rows,
      children: visibleProjects.map((project) =>
        application_id(ConjureServerProjectRowDefault, { project, onPress, onMore }, project.id),
      ),
    };
    items1[1] = closure_12(closure_9, obj3);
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
      tmp5Result = closure_12(ShowMoreToggle, obj4);
    }
    items1[2] = tmp5Result;
    obj.children = items1;
    tmp9Result = closure_13(closure_9, obj);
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
({ jsx: closure_12, jsxs: map1, Fragment: closure_14 } = jsxProd);
let rect = { top: nativeDefault.space.PX_8, bottom: nativeDefault.space.PX_12 };
let createStyles = fn(5310);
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
  noAccess: null,
  noAccessButton: null,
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
obj.noAccess = { gap: nativeDefault.space.PX_12, paddingHorizontal: nativeDefault.space.PX_8 };
obj.noAccessButton = { alignSelf: "flex-start" };
let obj14 = { gap: nativeDefault.space.PX_12, paddingHorizontal: nativeDefault.space.PX_8 };
obj.error = { paddingHorizontal: nativeDefault.space.PX_16, paddingBottom: nativeDefault.space.PX_8 };
let obj15 = { paddingHorizontal: nativeDefault.space.PX_16, paddingBottom: nativeDefault.space.PX_8 };
obj.headerActions = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
obj.composerAccessory = { flex: 1, flexDirection: "row", justifyContent: "flex-end" };
let closure_16 = createStyles.createStyles(obj);
createStyles = fn(5310);
let closure_17 = createStyles.createStyles((marginTop, height, bottom, arg3) => {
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
let closure_18 = {
  code: "(function ConjureProjectListTsx1(){let[progress,contentHeight]=this.__closure;const phase=progress.get()*2;return{height:Math.min(phase,1)*contentHeight.get(),opacity:Math.max(phase-1,0)};})",
};
let closure_22 = {
  code: "(function ConjureProjectListTsx2(){let[keyboardHeight]=this.__closure;return{paddingBottom:keyboardHeight.get()};})",
};
let closure_23 = {
  code: "(function ConjureProjectListTsx3(){let[keyboardHeight,bottomInset,disclaimerHeight]=this.__closure;return{paddingBottom:Math.max(keyboardHeight.get(),bottomInset+disclaimerHeight)};})",
};
let closure_24 = {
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
  const headerHeight = require("../../../../../_runtime/metro/06962__.js").useHeaderHeight();
  let obj = require("../../../../../_runtime/metro/06962__.js");
  [tmp6, c1] = navigation.useState(0);
  const callback = navigation.useCallback((nativeEvent) => _undefined2(nativeEvent.nativeEvent.layout.height), []);
  const tmp8 = closure_16();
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
  const bottom = tmp9(1635)().bottom;
  let obj4 = require("client_themes/ClientThemesUtils");
  let bound = bottom;
  if (tmpResult.isIOS()) {
    const _Math = Math;
    bound = Math.max(0, bottom - tmp9(575).space.PX_12);
  }
  tmpResult = require("PlatformUtils");
  const tmpResult11 = require("conjureCreateForm");
  let result = tmpResult11.isConjureEligibleGuild(
    require("useConjureProjects").useConjureEligibleGuilds("ConjureProjectList"),
    guildId,
  );
  asyncGeneratorStep = result;
  const tmpResult12 = require("useConjureProjects");
  [tmp17, c4] = navigation.useState(0);
  let num = 0;
  const callback1 = obj2.useCallback((nativeEvent) => _undefined4(nativeEvent.nativeEvent.layout.height), []);
  if (result) {
    num = tmp17;
  }
  const tmp19 = callback6(headerHeight, tmp6, bound, num);
  const tmp20 = useAnimatedKeyboardHeightDefault();
  const tmp4Result = _slicedToArray(navigation.useState(0), 2);
  items = [first3, tmp20];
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
  const animatedStyle = require("../../../../../_runtime/metro/01660__.js").useAnimatedStyle(ConjureProjectListTsx2);
  const tmpResult13 = require("../../../../../_runtime/metro/01660__.js");
  const items2 = [closure_23, tmp20, bound, num];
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
  const animatedStyle1 = require("../../../../../_runtime/metro/01660__.js").useAnimatedStyle(ConjureProjectListTsx3);
  const tmpResult14 = require("../../../../../_runtime/metro/01660__.js");
  navigation = require("useNavigation").useNavigation();
  const tmpResult15 = require("useNavigation");
  const items4 = [closure_11];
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
  const tmpResult16 = require("initialize");
  sharedValue = require("../../../../../_runtime/metro/01660__.js").useSharedValue(0);
  const items6 = [sharedValue];
  const callback2 = obj2.useCallback((nativeEvent) => {
    let num = 0;
    if (nativeEvent.nativeEvent.contentOffset.y > 8) {
      num = 1;
    }
    const result = sharedValue.set(spring_spring.withSpring(num, springPresets.Reanimated3DefaultSpringConfig));
  }, items6);
  const tmpResult17 = require("../../../../../_runtime/metro/01660__.js");
  const items7 = [sending, sharedValue];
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
  const animatedStyle2 = require("../../../../../_runtime/metro/01660__.js").useAnimatedStyle(ConjureProjectListTsx4);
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
  const tmpResult18 = require("../../../../../_runtime/metro/01660__.js");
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
    const result = _undefined(_undefined3[38]).conjureHomeCarouselEntries();
    return result.slice(0, _undefined(_undefined3[39]).CONJURE_FEATURED_PROJECT_COUNT);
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
          return { value: "IconComponent", done: "IconComponent" };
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
    obj2.content = application_id(ConjureEffortPicker.ConjureEffortPickerSheet, {
      initialSettings: CONJURE_DEFAULT_TIER_SETTINGS,
      onChange,
    });
    ActionSheetActionCreators.showActionSheet(obj2);
    const obj3 = { initialSettings: CONJURE_DEFAULT_TIER_SETTINGS, onChange };
  }, items19);
  callback13 = obj2.useCallback((project) => {
    const obj2 = {
      key: ConjureRemixSheet.CONJURE_REMIX_SHEET_KEY,
      content: application_id(ConjureRemixSheetDefault, { project, currentGuildId: _undefined, onRemixed: memo2 }),
    };
    ActionSheetActionCreators.showActionSheet(obj2);
  }, items20);
  const items21 = [guildId, callback6, callback13];
  const callback14 = obj2.useCallback((project) => {
    _undefined = project;
    const obj2 = {
      key: _undefined(_undefined3[45]).CONJURE_PROJECT_MORE_SHEET_KEY,
      content: ref1(_undefined2(_undefined3[45]), {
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
    _undefined(_undefined3[41]).showActionSheet(obj2);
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
          const obj3 = { color: c1(headerActions[7]).colors.CONTROL_ICON_ONLY_ICON_DEFAULT };
          obj2.icon = ref1(c0(headerActions[47]).MagnifyingGlassIcon, obj3);
          obj2.onPress = onPress;
          const intl = c0(headerActions[13]).intl;
          obj2.accessibilityLabel = intl.string(c1(headerActions[14]).u0kEN9);
          const obj4 = { expanded };
          obj2.accessibilityState = obj4;
          tmp3 = ref1(c0(headerActions[46]).IconButton, obj2);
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
          const obj6 = { color: c1(headerActions[7]).colors.CONTROL_ICON_ONLY_ICON_DEFAULT };
          obj5.icon = ref1(c0(headerActions[48]).FileUpIcon, obj6);
          obj5.onPress = onPress2;
          obj5.loading = first3;
          obj5.disabled = first3;
          const intl2 = c0(headerActions[13]).intl;
          obj5.accessibilityLabel = intl2.string(c1(headerActions[14])["p/k5i7"]);
          let tmp12 = ref1(c0(headerActions[46]).IconButton, obj5);
        } else {
          tmp12 = null;
        }
        items[1] = tmp12;
        obj.children = items;
        return first1(sharedValue, obj);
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
        obj6.children = intl3.string(tmp9(4451).X37fkR);
        obj5.children = ref1(tmp(5831).Text, obj6);
        let tmp73Result2 = ref1(sharedValue, obj5);
      }
      const obj7 = { style: tmp8.root, children: null };
      if (tmp10) {
        let tmp82Result = tmp82(tmp9(10700), { absolute: true, mix: true });
        let tmp84 = tmp82;
      } else {
        tmp82Result = tmp82(tmp9(19657), {});
        tmp84 = tmp82;
      }
      const items23 = [tmp82Result, , , ,];
      const obj8 = { style: null, children: null };
      const items24 = [tmp8.body, animatedStyle];
      obj8.style = items24;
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
      ({ scroll: obj23.style, listContent: obj23.contentContainerStyle } = tmp19);
      const obj10 = { bottom: tmp6 + num + bound };
      obj9.scrollIndicatorInsets = obj10;
      obj9.onScroll = callback2;
      obj9.onScrollBeginDrag = callback9;
      const obj11 = { style: tmp8.heading, children: null };
      const obj12 = { style: tmp8.hero, accessible: true, accessibilityRole: "header", children: null };
      const obj13 = { variant: "nitro-sm", color: "text-muted", children: null };
      const intl4 = tmp(1114).intl;
      obj13.children = intl4.string(tmp9(4451)["t5Ls6/"]);
      const items25 = [tmp84(tmp(5831).Text, obj13)];
      let tmp84Result = null;
      if (null != stateFromStores) {
        const obj14 = { variant: "nitro-sm", color: "text-default", lineClamp: 2, children: stateFromStores };
        tmp84Result = tmp84(tmp(5831).Text, obj14);
      }
      items25[1] = tmp84Result;
      obj12.children = items25;
      const items26 = [first1(sharedValue, obj12)];
      let tmp84Result5 = null;
      if (tmp47) {
        const obj15 = { open, onChange: tmp43, onBlur: callback5, ref: ref1 };
        tmp84Result5 = tmp84(first2, obj15);
      }
      items26[1] = tmp84Result5;
      obj11.children = items26;
      const items27 = [first1(sharedValue, obj11), , , , ,];
      let tmp80Result = null;
      if (!result) {
        tmp80Result = null;
        if (stateFromStores1) {
          const obj16 = { style: tmp8.noAccess, children: null };
          const obj17 = { variant: "body-md/normal", color: "text-default", children: null };
          const intl5 = tmp(1114).intl;
          obj17.children = intl5.string(tmp9(4451)["+aodaP"]);
          const items28 = [tmp84(tmp(5831).Text, obj17)];
          const obj18 = { style: tmp8.noAccessButton, children: null };
          const obj19 = { variant: "primary", text: null, onPress: null };
          const intl6 = tmp(1114).intl;
          obj19.text = intl6.string(tmp9(4451).q5uYqG);
          obj19.onPress = function onPress() {
            return _undefined2(_undefined3[54])(undefined, { focusComposer: true });
          };
          obj18.children = tmp84(tmp(5845).Button, obj19);
          items28[1] = tmp84(tmp81, obj18);
          obj16.children = items28;
          tmp80Result = tmp80(tmp81, obj16);
        }
      }
      items27[1] = tmp80Result;
      const obj20 = {
        title: tmp(19654).conjureHomeYourProjectsTitle(guildId, stateFromStores),
        titleLineClamp: 1,
        projects: memo,
        onOpen: callback7,
        onMore: callback14,
        onShowLess: callback4,
      };
      items27[2] = tmp84(ref2, obj20);
      const obj21 = { title: null, projects: null, onOpen: null, onMore: null, onShowLess: null };
      const intl7 = tmp(1114).intl;
      obj21.title = intl7.string(tmp9(4451)["0A2hXa"]);
      obj21.projects = memo1;
      obj21.onOpen = callback7;
      obj21.onMore = callback14;
      obj21.onShowLess = callback4;
      items27[3] = tmp84(ref2, obj21);
      items27[4] = tmp73Result2;
      const obj22 = { style: tmp8.section, children: null };
      const obj24 = {
        variant: "body-sm/medium",
        color: "text-subtle",
        accessibilityRole: "header",
        style: tmp8.sectionTitle,
        children: null,
      };
      const intl8 = tmp(1114).intl;
      obj24.children = intl8.string(tmp9(4451).sJEboV);
      const items29 = [tmp84(tmp(5831).Text, obj24)];
      const obj25 = { inspirations: memo3, onCopyPrompt: null };
      let tmp92;
      const tmp85 = shared;
      const tmpResult20 = tmp(19654);
      if (result) {
        tmp92 = callback10;
      }
      obj25.onCopyPrompt = tmp92;
      items29[1] = tmp84(tmp9(19658), obj25);
      class ConjureProjectListTsx2 {
        constructor() {
          obj = { paddingBottom: closure_0.get() };
          return obj;
        }
      }
      items27[5] = first1(sharedValue, obj22);
      obj9.children = items27;
      const items30 = [first1(tmp85, obj9)];
      const obj26 = { style: null, pointerEvents: "none" };
      const items31 = [tmp19.scrollDivider, animatedStyle2];
      obj26.style = items31;
      items30[1] = tmp84(tmp9(1660).View, obj26);
      obj8.children = items30;
      items23[1] = first1(tmp9(1660).View, obj8);
      const obj27 = { style: null, pointerEvents: "none", children: null };
      const items32 = [tmp8.bottomStack, animatedStyle1];
      obj27.style = items32;
      class ConjureProjectListTsx3 {
        constructor() {
          obj = { paddingBottom: Math.max(closure_0.get(), closure_1 + closure_2) };
          return obj;
        }
      }
      const items33 = [tmp84(tmp(13391).ChatInputScrimGradient, { scrimBase: null })];
      const obj29 = { style: tmp19.scrimSpacer };
      items33[1] = tmp84(sharedValue, obj29);
      obj27.children = items33;
      items23[2] = first1(tmp9(1660).View, obj27);
      let tmp84Result6 = null;
      if (tmp59) {
        const obj30 = {
          style: ref.absoluteFill,
          entering: tmp(1660).FadeIn,
          exiting: tmp(1660).FadeOut,
          children: null,
        };
        const obj31 = { onDismiss: callback9 };
        obj30.children = tmp84(tmp(5815).Backdrop, obj31);
        tmp84Result6 = tmp84(tmp9(1660).View, obj30);
      }
      items23[3] = tmp84Result6;
      const obj32 = { style: null, children: null };
      const items34 = [tmp8.bottomStack, animatedStyle1];
      obj32.style = items34;
      const obj33 = { onLayout: callback, children: null };
      let tmp80Result2 = null;
      if (result) {
        let tmp84Result7 = null;
        if (null != createError) {
          const obj34 = {
            variant: "body-sm/normal",
            color: "text-feedback-critical",
            style: tmp8.error,
            children: createError,
          };
          tmp84Result7 = tmp84(tmp(5831).Text, obj34);
        }
        const obj35 = { children: null };
        const items35 = [tmp84Result7];
        const obj36 = {
          projectId: tmp(19642).CONJURE_HOME_DRAFT_KEY,
          canSend: true,
          running: false,
          onSendFiles: handleSend,
          sending,
          ref: ref2,
          onFocusChange: tmp60,
          placeholder: null,
          stackedAccessory: null,
        };
        const intl9 = tmp(1114).intl;
        obj36.placeholder = intl9.string(tmp9(4451).EuZPev);
        const obj37 = { style: tmp8.composerAccessory, children: null };
        const obj38 = { IconComponent: null, onPress: null, disabled: null, accessibilityLabel: null };
        const tmp96 = closure_14;
        const tmp9Result3 = tmp9(19619);
        obj38.IconComponent = tmp(17193).FiltersHorizontalIcon;
        obj38.onPress = callback12;
        obj38.disabled = sending;
        const intl10 = tmp(1114).intl;
        obj38.accessibilityLabel = intl10.string(tmp9(4451)["k2JN/p"]);
        obj37.children = tmp84(tmp9(13364), obj38);
        obj36.stackedAccessory = tmp84(tmp81, obj37);
        items35[1] = tmp84(tmp9Result3, obj36);
        obj35.children = items35;
        tmp80Result2 = tmp80(tmp96, obj35);
        const tmp9Result4 = tmp9(13364);
      }
      obj33.children = tmp80Result2;
      const items36 = [tmp84(sharedValue, obj33)];
      let tmp84Result8 = null;
      if (result) {
        const obj39 = {
          variant: "footnote/normal",
          color: "text-muted",
          style: tmp19.disclaimer,
          onLayout: callback1,
          children: null,
        };
        const intl11 = tmp(1114).intl;
        obj39.children = intl11.string(tmp9(4451).hebdhA);
        tmp84Result8 = tmp84(tmp(5831).Text, obj39);
      }
      items36[1] = tmp84Result8;
      obj32.children = items36;
      items23[4] = first1(tmp9(1660).View, obj32);
      obj7.children = items23;
      return first1(sharedValue, obj7);
    }
  }
  let tmp71 = tmp47;
  if (!(participating.length > 0 || shared.length > 0)) {
    tmp71 = "success" === fetchState;
  }
  tmp73Result2 = null;
  if (!tmp71) {
    const obj40 = { style: tmp8.listState, children: null };
    if ("error" === fetchState) {
      const obj41 = { children: null };
      const obj42 = { variant: "body-md/normal", color: "text-muted", children: null };
      let intl = tmp(1114).intl;
      obj42.children = intl.string(tmp9(4451).DJAPMO);
      const items37 = [tmp73(tmp(5831).Text, obj42)];
      const obj43 = { variant: "secondary", size: "sm", text: null, onPress: null };
      let intl2 = tmp(1114).intl;
      obj43.text = intl2.string(tmp9(4451)["WFJ/vb"]);
      obj43.onPress = function onPress() {
        return ConjureActionCreators.listGuildProjects(c0);
      };
      items37[1] = tmp73(tmp(5845).Button, obj43);
      obj41.children = items37;
      let tmp73Result = first1(closure_14, obj41);
    } else {
      tmp73Result = tmp73(tmp(6772).ActivityIndicator, {});
    }
    obj40.children = tmp73Result;
    tmp73Result2 = tmp73(sharedValue, obj40);
  }
}
