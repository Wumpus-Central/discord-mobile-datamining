// discord_app/modules/conjure/remix/native/ConjureRemixSheet.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _mod1662 from "../../../../../_runtime/metro/01662__.js";
import AccessibilityAnnouncer2 from "../../../../../discord_common/js/packages/design/components/AccessibilityAnnouncer/AccessibilityAnnouncer.android.tsx";
import timing_timing from "../../../../design/animation/reanimated/timing/timing.tsx";
import ConjureActionCreators from "../../projects/ConjureActionCreators.tsx";
import ExpressiveGradient from "../../../../design/components/ExpressiveGradient/native/ExpressiveGradient.native.tsx";
import useConjureRemixDestination from "../useConjureRemixDestination.tsx";
import ConjureRemix from "../ConjureRemix.tsx";
import conjureCopyDefaultName from "../conjureCopyDefaultName.tsx";
import openConjureDestination from "../../destinations/openConjureDestination.native.tsx";
import conjureCopyPlan from "../conjureCopyPlan.tsx";
import conjureTarget from "../../create/conjureTarget.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import ConjureProjectStore from "../../projects/ConjureProjectStore.tsx";

const require = globalThis.__r;
const conjureCopyDefaultNameDefault = conjureCopyDefaultName;

require = fn;
function SheetGradientBackground(arg0) {
  const obj = {};
  const merged = Object.assign(arg0);
  obj.children = React5(ExpressiveGradient.ExpressiveGradient, {
    offsetBottom: 0.25,
    color: "blue",
    backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
  });
  return React5(View, obj);
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9, Fragment: closure_10 } = jsxProd);
const ConjureRemixSheet = "ConjureRemixSheet";
const createStyles = fn(5398);
let closure_12 = createStyles.createStyles((arg0) => {
  const obj = {
    screen: null,
    topSection: null,
    appIdentity: null,
    appIdentityText: null,
    actionSection: null,
    destinationRow: null,
    adaptNote: null,
    footer: null,
    footerBody: null,
    permissions: null,
    permissionsScreen: null,
    progressScreen: null,
  };
  const obj2 = { gap: nativeDefault.space.PX_24, minHeight: null, paddingTop: null, paddingBottom: null };
  const sum = nativeDefault.space.PX_192 + nativeDefault.space.PX_160;
  obj2.minHeight = sum + nativeDefault.space.PX_16 + arg0;
  obj2.paddingTop = nativeDefault.space.PX_8;
  obj2.paddingBottom = arg0 + nativeDefault.space.PX_16;
  obj.screen = obj2;
  obj.topSection = { gap: nativeDefault.space.PX_16 };
  const obj3 = { gap: nativeDefault.space.PX_16 };
  obj.appIdentity = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
  const obj4 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
  obj.appIdentityText = { flex: 1, gap: nativeDefault.space.PX_4 };
  const obj5 = { flex: 1, gap: nativeDefault.space.PX_4 };
  obj.actionSection = { gap: nativeDefault.space.PX_8 };
  const obj6 = { gap: nativeDefault.space.PX_8 };
  obj.destinationRow = {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: nativeDefault.space.PX_12,
    paddingVertical: nativeDefault.space.PX_8,
    paddingHorizontal: nativeDefault.space.PX_12,
    borderWidth: 1,
    borderColor: nativeDefault.colors.BORDER_SUBTLE,
    borderRadius: nativeDefault.radii.md,
    backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
  };
  const obj7 = {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: nativeDefault.space.PX_12,
    paddingVertical: nativeDefault.space.PX_8,
    paddingHorizontal: nativeDefault.space.PX_12,
    borderWidth: 1,
    borderColor: nativeDefault.colors.BORDER_SUBTLE,
    borderRadius: nativeDefault.radii.md,
    backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
  };
  obj.adaptNote = { paddingHorizontal: nativeDefault.space.PX_4 };
  const obj8 = { paddingHorizontal: nativeDefault.space.PX_4 };
  obj.footer = {
    backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
    paddingHorizontal: nativeDefault.space.PX_16,
    paddingTop: nativeDefault.space.PX_12,
  };
  const obj9 = {
    backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
    paddingHorizontal: nativeDefault.space.PX_16,
    paddingTop: nativeDefault.space.PX_12,
  };
  obj.footerBody = { gap: nativeDefault.space.PX_10 };
  const obj10 = { gap: nativeDefault.space.PX_10 };
  obj.permissions = { gap: nativeDefault.space.PX_8 };
  const obj11 = { gap: nativeDefault.space.PX_8 };
  obj.permissionsScreen = {
    gap: nativeDefault.space.PX_16,
    paddingTop: nativeDefault.space.PX_8,
    paddingBottom: arg0 + nativeDefault.space.PX_16,
  };
  const obj12 = {
    gap: nativeDefault.space.PX_16,
    paddingTop: nativeDefault.space.PX_8,
    paddingBottom: arg0 + nativeDefault.space.PX_16,
  };
  obj.progressScreen = { paddingBottom: arg0 + nativeDefault.space.PX_24 };
  return obj;
});
let closure_14 = {
  code: "(function ConjureRemixSheetTsx1(){let[slideOffset,SLIDE_DISTANCE]=this.__closure;return{opacity:1-Math.abs(slideOffset.get())/SLIDE_DISTANCE,transform:[{translateX:slideOffset.get()}]};})",
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/remix/native/ConjureRemixSheet.tsx");

export default function ConjureRemixSheet(project) {
  project = project.project;
  _require = project;
  let str = project.mode;
  if (str === undefined) {
    str = "copy";
  }
  ({ currentGuildId, onRemixed } = project);
  importDefault = onRemixed;
  const closeParentSheet = project.closeParentSheet;
  const shareTicket = project.shareTicket;
  setDestination = undefined;
  closure_6 = undefined;
  let first;
  closure_8 = undefined;
  closure_9 = undefined;
  let stateFromStores;
  let str2;
  c12 = undefined;
  let first1;
  closure_14 = undefined;
  c15 = undefined;
  loading = undefined;
  c17 = undefined;
  c18 = undefined;
  c19 = undefined;
  let sharedValue;
  let memo;
  closure_22 = undefined;
  let onClose;
  closure_24 = undefined;
  let phase;
  c26 = undefined;
  let memo1;
  closure_28 = undefined;
  let callback4;
  let callback5;
  closure_31 = undefined;
  let tmp2 = closeParentSheet;
  const tmp3 = require("useConjureRemixDestination")(project, currentGuildId, "ConjureRemixSheet");
  ({ destination, destinationGuild, setDestination } = tmp3);
  let id;
  ({ guilds, changesType } = tmp3);
  if (destinationGuild != null) {
    id = destinationGuild.id;
  }
  if (id == null) {
    id = null;
  }
  closure_6 = tmp5;
  const owner = tmp(tmp2[10])(project, true).owner;
  const tmp7 = setDestination(id.useState(null), 2);
  first = tmp7[0];
  closure_8 = tmp7[1];
  closure_9 = tmp9;
  const effect = obj.useEffect(() => {
    if ("unattempted" === first.getOwnedProjectsFetchState()) {
      closure_0(closeParentSheet[11]).listMyProjects();
      const obj = closure_0(closeParentSheet[11]);
    }
  }, []);
  items = [id, project.guild_id];
  const effect1 = obj.useEffect(() => {
    let tmp2 = null != id;
    if (tmp2) {
      tmp2 = id !== closure_0.guild_id;
    }
    if (tmp2) {
      tmp2 = "unattempted" === ConjureProjectStore.getGuildProjectsFetchState(id);
    }
    if (tmp2) {
      ConjureActionCreators.listGuildProjects(id);
    }
  }, items);
  const tmp12 = _require;
  const items1 = [first];
  const items2 = [null != destination, null != first && first.serverId === id, project, id];
  stateFromStores = require("initialize").useStateFromStores(
    items1,
    () => {
      let tmp = closure_6;
      if (closure_6) {
        tmp = !closure_9;
      }
      if (!tmp) {
        return tmp;
      } else {
        const obj = conjureCopyDefaultName;
        const ownedProjects = ConjureProjectStore.getOwnedProjects();
        if (null != id) {
          let sharedProjects = ConjureProjectStore.getSharedProjects(id);
        } else {
          sharedProjects = [];
        }
        const result = obj.hasConjureCopyNameCollision(closure_0, id, ownedProjects, sharedProjects);
      }
    },
    items2,
  );
  const items3 = [null != first && first.serverId === id, first, project.name, stateFromStores];
  str2 = obj.useMemo(() => {
    if (closure_9) {
      let name = first.name;
    } else {
      name = conjureCopyDefaultNameDefault(closure_0.name, stateFromStores);
    }
    return name;
  }, items3);
  if (!changesType) {
    c12 = null;
    const items4 = [null];
    const effect2 = obj.useEffect(() => {
      if (null != c12) {
        const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
        AccessibilityAnnouncer.announce(tmp, "polite");
      }
    }, items4);
    const tmp6Result = tmp6(obj.useState(""), 2);
    first1 = tmp6Result[0];
    closure_14 = tmp6Result[1];
    [tmp18, c15] = tmp6(obj.useState(null), 2);
    const tmp6Result4 = tmp6(obj.useState(null), 2);
    ({ permissions, loading } = tmp(tmp2[17])(project.id));
    let str6 = "overview";
    if ("remix" === str) {
      str6 = "overview";
      if (tmp5) {
        str6 = "customize";
      }
    }
    const tmp19 = tmp(tmp2[17])(project.id);
    [tmp22, c17] = tmp6(obj.useState(str6), 2);
    let str7 = "copy";
    if ("remix" === str) {
      str7 = "remix";
    }
    const tmp6Result5 = tmp6(obj.useState(str6), 2);
    [c18, c19] = tmp6(obj.useState(str7), 2);
    const tmp6Result6 = tmp6(obj.useState(str7), 2);
    sharedValue = tmp12(tmp2[18]).useSharedValue(0);
    const tmp12Result = tmp12(tmp2[18]);
    const items5 = [closure_14, sharedValue, 32];
    _require = undefined;
    importDefault = undefined;
    [tmp27, tmp28, tmp29] = items5;
    class ConjureRemixSheetTsx1 {
      constructor() {
        obj = { opacity: 1 - Math.abs(closure_0.get()) / closure_1, transform: null };
        obj1 = { translateX: closure_0.get() };
        items = [];
        items[0] = obj1;
        obj.transform = items;
        return obj;
      }
    }
    const items6 = [tmp28, tmp29];
    ConjureRemixSheetTsx1.__closure = items6;
    ConjureRemixSheetTsx1.__workletHash = 11450531526791;
    ConjureRemixSheetTsx1.__initData = tmp27;
    const animatedStyle = tmp12(tmp2[18]).useAnimatedStyle(ConjureRemixSheetTsx1);
    const tmp12Result4 = tmp12(tmp2[18]);
    ({ ref, onLayout, height } = tmp(tmp2[19])());
    let num4 = 0;
    if (undefined !== height) {
      num4 = height;
    }
    const tmp32Result = c12(num4);
    const items7 = [project, shareTicket];
    memo = obj.useMemo(() => ConjureRemix.createConjureRemix(closure_0, undefined, shareTicket), items7);
    closure_22 = obj.useRef(true);
    const effect3 = obj.useEffect(() => {
      closure_22.current = true;
      return () => {
        closure_1_22.current = false;
      };
    }, []);
    const items8 = [memo];
    const effect4 = obj.useEffect(() => () => memo.dismiss(), items8);
    onClose = obj.useCallback(() => {
      _undefined(closeParentSheet[21]).hideActionSheet(str2);
    }, []);
    const items9 = [onClose, closeParentSheet, onRemixed];
    const callback1 = obj.useCallback((destination) => {
      callback();
      if (closeParentSheet != null) {
        closeParentSheet();
      }
      if (null == destination.destination) {
        _undefined(destination.projectId, destination.guildId);
      } else {
        const result = openConjureDestination.openConjureDestination(destination.destination, {
          transitionToGuildFirst: true,
        });
      }
    }, items9);
    let obj3 = { remix: memo, onComplete: callback1 };
    const tmp39 = tmp(tmp2[23])(obj3);
    closure_24 = tmp39;
    phase = tmp39.phase;
    let tmp40 = 0 === tmp(tmp2[24])();
    if (tmp40) {
      tmp40 = "running" !== phase.kind;
    }
    if (tmp40) {
      tmp40 = !tmp9;
    }
    let isValidCopyNameResult = tmp5;
    if (tmp5) {
      isValidCopyNameResult = tmp12(tmp2[20]).isValidCopyName(str2);
      const tmp12Result5 = tmp12(tmp2[20]);
    }
    if (isValidCopyNameResult) {
      isValidCopyNameResult = !tmp40;
    }
    c26 = isValidCopyNameResult;
    if (tmp18 == null) {
      let stringResult = null;
      if (tmp40) {
        const intl2 = tmp12(tmp2[14]).intl;
        stringResult = intl2.string(tmp(tmp2[15])["lh+h/p"]);
      }
    }
    const items10 = [project.name];
    memo1 = obj.useMemo(() => conjureCopyPlan.conjureCopyChangesMaxLength(closure_0.name), items10);
    let tmp44 = null;
    if (null != destination) {
      let CONJURE_TARGET_USER = id;
      if (id == null) {
        CONJURE_TARGET_USER = tmp12(tmp2[26]).CONJURE_TARGET_USER;
      }
      tmp44 = CONJURE_TARGET_USER;
    }
    const items11 = [setDestination];
    const items12 = [memo1];
    const callback2 = obj.useCallback((arg0) => {
      let CONJURE_REMIX_LIBRARY = arg0;
      if (arg0 === conjureTarget.CONJURE_TARGET_USER) {
        CONJURE_REMIX_LIBRARY = useConjureRemixDestination.CONJURE_REMIX_LIBRARY;
      }
      return setDestination(CONJURE_REMIX_LIBRARY);
    }, items11);
    let tmp47 = null != destinationGuild;
    const callback3 = obj.useCallback((arr) => closure_14(arr.slice(0, memo1)), items12);
    if (tmp47) {
      tmp47 = permissions.length > 0;
    }
    closure_28 = tmp47;
    if ("permissions" !== tmp22) {
      let str10 = tmp22;
    } else {
      str10 = "overview";
    }
    const items13 = [sharedValue];
    callback4 = obj.useCallback((arg0, arg1) => {
      _undefined2(arg0);
      let num = -32;
      if ("forward" === arg1) {
        num = 32;
      }
      const obj = _mod1662;
      const withTimingResult = timing_timing.withTiming(num, { duration: 0 });
      const result = sharedValue.set(
        obj.withSequence(withTimingResult, timing_timing.withTiming(0, { duration: 200 })),
      );
    }, items13);
    _require = shareTicket((source) => {
      c3 = 0;
      c4 = 0;
      return (function* (arg0) {
        if (c4 === 2) {
          c4 = 3;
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
            c4 = 2;
            if (0 === c3) {
              if (arg0 === 1) {
                c4 = 3;
                throw value;
              } else if (arg0 === 2) {
                c4 = 3;
                const obj3 = { value, done: true };
                return obj3;
              } else {
                closure_2 = tmp5;
                closure_1 = tmp2;
                closure_129_0 = undefined;
                if (closure_1_26) {
                  closure_1_15(null);
                  const obj4 = { source, serverId, name, changes: null, autoUpdates: null };
                  str2 = "";
                  if ("copy" !== tmp40) {
                    str2 = first1;
                  }
                  obj4.changes = str2;
                  obj4.autoUpdates = "copy" === tmp40;
                  c3 = 1;
                  c4 = 1;
                  const obj5 = { value: closure_1_24.start(obj4), done: false };
                  return obj5;
                } else {
                  c4 = 3;
                }
              }
            } else if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 !== 2) {
              closure_129_0 = value;
              let ok;
              if (closure_129_0 != null) {
                ok = closure_129_0.ok;
              }
              if (false === ok) {
                if (ref.current) {
                  closure_1_15(closure_129_0.message);
                  let tmp16 = null;
                  if (closure_129_0.kept) {
                    const obj6 = { serverId, name };
                    tmp16 = obj6;
                  }
                  closure_1_8(tmp16);
                } else {
                  const obj7 = { text: closure_129_0.message, variant: "critical" };
                  source(closeParentSheet[28]).showConjureCopyToast(obj7);
                  c4 = 3;
                  const obj8 = { value: undefined, done: true };
                  return obj8;
                }
              }
            }
            c4 = 3;
            const obj9 = { value, done: true };
            return obj9;
          } catch (tmp29) {
            c4 = tmp;
            throw tmp29;
          }
        }
      })();
    });
    const items14 = [isValidCopyNameResult, tmp39, project, id, str2, first1];
    callback5 = obj.useCallback(function () {
      const self = this;
      const apply = closure_0.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    }, items14);
    const items15 = [isValidCopyNameResult, callback4, callback5, loading, tmp47];
    closure_31 = obj.useCallback((arg0) => {
      if (c26) {
        if (!loading) {
          if (closure_28) {
            _undefined3(arg0);
            callback4("permissions", "forward");
          } else {
            callback5(arg0);
          }
          return tmp6;
        }
      }
    }, items15);
    if ("running" === phase.kind) {
      let obj4 = { startExpanded: true, children: null };
      let obj5 = { style: tmp32Result.progressScreen, children: null };
      let obj6 = { project, title: null, subtitle: null, steps: null };
      ({ title: obj53.title, subtitle: obj53.subtitle, steps: obj53.steps } = phase);
      obj5.children = closure_8(tmp(tmp2[30]), obj6);
      obj4.children = closure_8(closure_6, obj5);
      return closure_8(tmp12(tmp2[29]).ActionSheet, obj4);
    } else if ("failed" === phase.kind) {
      let obj7 = { startExpanded: true, footer: null, children: null };
      let obj8 = { style: tmp32Result.footer, ref, onLayout, children: null };
      let obj9 = { bottom: true, style: tmp32Result.footerBody, children: null };
      const obj10 = { variant: "primary", size: "md", text: null, onPress: null };
      const intl13 = tmp12(tmp2[14]).intl;
      obj10.text = intl13.string(tmp(tmp2[15])["3PvN9Y"]);
      obj10.onPress = function onPress() {
        callback();
        _undefined(phase.projectId, phase.guildId);
      };
      const items16 = [closure_8(tmp12(tmp2[32]).Button, obj10)];
      const obj11 = { variant: "secondary", size: "md", text: null, onPress: null };
      const intl14 = tmp12(tmp2[14]).intl;
      obj11.text = intl14.string(tmp12(tmp2[14]).t.cpT0Cq);
      obj11.onPress = onClose;
      items16[1] = closure_8(tmp12(tmp2[32]).Button, obj11);
      obj9.children = items16;
      obj8.children = closure_9(tmp12(tmp2[31]).SafeAreaPaddingView, obj9);
      obj7.footer = closure_8(closure_6, obj8);
      const obj12 = { style: tmp32Result.progressScreen, children: null };
      const obj13 = { project, title: null, subtitle: null, steps: null, error: null };
      ({ title: obj50.title, subtitle: obj50.subtitle, steps: obj50.steps, error: obj50.error } = phase);
      obj12.children = closure_8(tmp(tmp2[30]), obj13);
      obj7.children = closure_8(closure_6, obj12);
      return closure_8(tmp12(tmp2[29]).ActionSheet, obj7);
    } else {
      const intl15 = tmp12(tmp2[14]).intl;
      const intl16 = tmp12(tmp2[14]).intl;
      const stringResult1 = intl15.string(tmp(tmp2[15]).YvPDPG);
      const intl17 = tmp12(tmp2[14]).intl;
      const stringResult3 = intl17.string(tmp(tmp2[15])["ttKjC/"]);
      const obj14 = { style: tmp32Result.appIdentity, children: null };
      const obj15 = { project, size: "card" };
      const items17 = [closure_8(tmp(tmp2[33]), obj15)];
      const obj16 = { style: tmp32Result.appIdentityText, children: null };
      const obj17 = { variant: "body-md/semibold", color: "text-strong", children: project.name };
      const items18 = [closure_8(tmp12(tmp2[34]).Text, obj17)];
      let tmp74Result = null;
      if (null != owner) {
        const obj18 = { creator: owner, guildId: currentGuildId, surface: null, onClose: null, showDivider: false };
        const tmpResult = tmp(tmp2[35]);
        obj18.surface = tmp12(tmp2[36]).getConjureContextualComposerSurfaceForProject(project, currentGuildId);
        obj18.onClose = onClose;
        tmp74Result = tmp74(tmpResult, obj18);
        const tmp12Result6 = tmp12(tmp2[36]);
      }
      items18[1] = tmp74Result;
      obj16.children = items18;
      items17[1] = closure_9(closure_6, obj16);
      obj14.children = items17;
      const tmp72Result = closure_9(closure_6, obj14);
      const obj19 = {
        startExpanded: true,
        keyboardShouldPersistTaps: "handled",
        backgroundComponent: first1,
        footer: null,
        children: null,
      };
      const obj20 = { style: tmp32Result.footer, ref, onLayout, children: null };
      const obj21 = { bottom: true, style: tmp32Result.footerBody, children: null };
      let tmp74Result3 = null;
      if (null != tmp18) {
        const obj22 = { accessibilityRole: "alert", children: null };
        const obj23 = { variant: "body-xs/normal", color: "text-feedback-critical", children: tmp18 };
        obj22.children = tmp74(tmp12(tmp2[34]).Text, obj23);
        tmp74Result3 = tmp74(tmp73, obj22);
      }
      const items19 = [tmp74Result3];
      class ConjureRemixSheetTsx1 {
        constructor() {
          obj = { opacity: 1 - Math.abs(closure_0.get()) / closure_1, transform: null };
          obj1 = { translateX: closure_0.get() };
          items = [];
          items[0] = obj1;
          obj.transform = items;
          return obj;
        }
      }
      if (tmp57) {
        const obj24 = { variant: "primary", size: "md", text: stringResult3, disabled: null, onPress: null };
        let tmp60 = !isValidCopyNameResult;
        if (isValidCopyNameResult) {
          tmp60 = loading;
        }
        const obj25 = { children: null };
        obj24.disabled = tmp60;
        obj24.onPress = function onPress() {
          return closure_31("copy");
        };
        const items20 = [tmp74(tmp12(tmp2[32]).Button, obj24)];
        const obj26 = { variant: "secondary", size: "md", text: null, disabled: null, onPress: null };
        const intl5 = tmp12(tmp2[14]).intl;
        obj26.text = intl5.string(tmp(tmp2[15]).k163Pt);
        obj26.disabled = !tmp5;
        obj26.onPress = function onPress() {
          return callback4("customize", "forward");
        };
        items20[1] = tmp74(tmp12(tmp2[32]).Button, obj26);
        obj25.children = items20;
        let obj31 = obj25;
      } else if ("customize" === str10) {
        const obj27 = { variant: "primary", size: "md", text: stringResult3, disabled: null, onPress: null };
        let tmp59 = !isValidCopyNameResult;
        if (isValidCopyNameResult) {
          tmp59 = loading;
        }
        const obj28 = { children: null };
        obj27.disabled = tmp59;
        obj27.onPress = function onPress() {
          return closure_31("remix");
        };
        const items21 = [tmp74(tmp12(tmp2[32]).Button, obj27)];
        const obj29 = { variant: "secondary", size: "md", text: null, onPress: null };
        const intl4 = tmp12(tmp2[14]).intl;
        obj29.text = intl4.string(tmp12(tmp2[14]).t["13/7kX"]);
        obj29.onPress = function onPress() {
          return callback4("overview", "back");
        };
        items21[1] = tmp74(tmp12(tmp2[32]).Button, obj29);
        obj28.children = items21;
        obj31 = obj28;
      } else {
        const obj30 = { variant: "primary", size: "md", text: stringResult3, disabled: null, onPress: null };
        let tmp58 = !isValidCopyNameResult;
        if (isValidCopyNameResult) {
          tmp58 = loading;
        }
        obj31 = { children: null };
        obj30.disabled = tmp58;
        obj30.onPress = function onPress() {
          return callback5(c18);
        };
        const items22 = [tmp74(tmp12(tmp2[32]).Button, obj30)];
        const obj32 = { variant: "secondary", size: "md", text: null, onPress: null };
        const intl3 = tmp12(tmp2[14]).intl;
        obj32.text = intl3.string(tmp12(tmp2[14]).t["13/7kX"]);
        obj32.onPress = function onPress() {
          let str = "overview";
          if ("remix" === c18) {
            str = "customize";
          }
          return callback4(str, "back");
        };
        items22[1] = tmp74(tmp12(tmp2[32]).Button, obj32);
        obj31.children = items22;
      }
      items19[1] = closure_9(stateFromStores, obj31);
      obj21.children = items19;
      obj20.children = closure_9(tmp12(tmp2[31]).SafeAreaPaddingView, obj21);
      obj19.footer = closure_8(closure_6, obj20);
      const obj33 = { style: animatedStyle, children: null };
      if (tmp57) {
        const obj34 = { style: tmp32Result.screen, children: null };
        const obj35 = { style: tmp32Result.topSection, children: null };
        const obj36 = { variant: "heading-xl/semibold", color: "text-strong", children: stringResult1 };
        const items23 = [tmp74(tmp12(tmp2[34]).Heading, obj36), tmp72Result];
        obj35.children = items23;
        const items24 = [tmp72(tmp73, obj35)];
        const obj37 = { style: tmp32Result.actionSection, children: null };
        const obj38 = { variant: "body-sm/medium", color: "text-strong", children: null };
        const intl11 = tmp12(tmp2[14]).intl;
        obj38.children = intl11.string(tmp(tmp2[15]).XGobu3);
        const items25 = [tmp74(tmp12(tmp2[34]).Text, obj38), ,];
        const obj39 = { style: tmp32Result.destinationRow, children: null };
        const obj40 = { variant: "body-sm/medium", color: "text-subtle", children: null };
        const intl12 = tmp12(tmp2[14]).intl;
        obj40.children = intl12.string(tmp(tmp2[15]).SA8547);
        const items26 = [tmp74(tmp12(tmp2[34]).Text, obj40)];
        const obj41 = { target: tmp44, guilds, onChange: callback2 };
        items26[1] = tmp74(tmp(tmp2[37]), obj41);
        obj39.children = items26;
        items25[1] = tmp72(tmp73, obj39);
        let tmp74Result4 = null;
        if (null != null) {
          const obj42 = { style: tmp32Result.adaptNote, children: null };
          const obj43 = { variant: "body-xs/normal", color: "text-subtle", children: null };
          obj42.children = tmp74(tmp12(tmp2[34]).Text, obj43);
          tmp74Result4 = tmp74(tmp73, obj42);
        }
        items25[2] = tmp74Result4;
        obj37.children = items25;
        items24[1] = tmp72(tmp73, obj37);
        obj34.children = items24;
        let tmp72Result2 = tmp72(tmp73, obj34);
      } else if ("customize" === str10) {
        const obj44 = { style: tmp32Result.screen, children: null };
        const obj45 = { style: tmp32Result.topSection, children: null };
        const obj46 = { variant: "heading-xl/semibold", color: "text-strong", children: stringResult2 };
        const items27 = [tmp74(tmp12(tmp2[34]).Heading, obj46), tmp72Result];
        obj45.children = items27;
        const items28 = [tmp72(tmp73, obj45)];
        const obj47 = { label: null, placeholder: null, value: null, onChange: null, maxLength: null };
        const intl9 = tmp12(tmp2[14]).intl;
        obj47.label = intl9.string(tmp(tmp2[15])["ubBv3/"]);
        const intl10 = tmp12(tmp2[14]).intl;
        obj47.placeholder = intl10.string(tmp(tmp2[15]).Da7zsg);
        obj47.value = first1;
        obj47.onChange = callback3;
        let tmp62;
        if (first1.length > memo1 - 500) {
          tmp62 = memo1;
        }
        obj47.maxLength = tmp62;
        items28[1] = tmp74(tmp12(tmp2[38]).TextArea, obj47);
        obj44.children = items28;
        tmp72Result2 = tmp72(tmp73, obj44);
      } else {
        tmp72Result2 = null;
        if (null != destinationGuild) {
          const obj48 = { style: tmp32Result.permissionsScreen, children: null };
          const obj49 = { variant: "heading-lg/semibold", color: "text-strong", children: null };
          const intl6 = tmp12(tmp2[14]).intl;
          obj49.children = intl6.string(tmp(tmp2[15]).XWgAfc);
          const items29 = [tmp74(tmp12(tmp2[34]).Heading, obj49), ,];
          const obj51 = { variant: "body-md/normal", color: "text-subtle", children: null };
          const intl7 = tmp12(tmp2[14]).intl;
          const obj52 = { projectName: str2.trim(), server: destinationGuild.name };
          obj51.children = intl7.formatToPlainString(tmp(tmp2[15])["j6ScA+"], obj52);
          items29[1] = tmp74(tmp12(tmp2[34]).Text, obj51);
          const obj54 = { style: tmp32Result.permissions, children: null };
          const obj55 = {
            variant: "body-sm/medium",
            color: "text-subtle",
            accessibilityRole: "header",
            children: null,
          };
          const intl8 = tmp12(tmp2[14]).intl;
          obj55.children = intl8.string(tmp(tmp2[15]).BQlj3j);
          const items30 = [tmp74(tmp12(tmp2[34]).Text, obj55)];
          const obj56 = { permissions };
          items30[1] = tmp74(tmp(tmp2[39]), obj56);
          obj54.children = items30;
          items29[2] = tmp72(tmp73, obj54);
          obj48.children = items29;
          tmp72Result2 = tmp72(tmp73, obj48);
        }
      }
      obj33.children = tmp72Result2;
      obj19.children = closure_8(tmp(tmp2[18]).View, obj33);
      return closure_8(tmp12(tmp2[29]).ActionSheet, obj19);
    }
    const tmp31 = tmp(tmp2[19])();
  } else {
    const intl = tmp12(tmp2[14]).intl;
    if (null != destinationGuild) {
      let A7bjPh = tmp(tmp2[15]).q0sZ1o;
    } else {
      A7bjPh = tmp(tmp2[15]).A7bjPh;
    }
    intl.string(A7bjPh);
  }
}
export const CONJURE_REMIX_SHEET_KEY = "ConjureRemixSheet";
