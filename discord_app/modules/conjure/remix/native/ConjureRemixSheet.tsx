// discord_app/modules/conjure/remix/native/ConjureRemixSheet.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _mod1659 from "../../../../../_runtime/metro/01659__.js";
import ActionSheetActionCreators from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import timing_timing from "../../../../design/animation/reanimated/timing/timing.tsx";
import AppsIcon from "../../../../design/components/Icon/native/redesign/generated/AppsIcon.tsx";
import TableRowIcon from "../../../../design/components/TableRow/native/TableRowIcon.native.tsx";
import ConjureRemix from "../ConjureRemix.tsx";
import conjureCopyDefaultNameDefault from "../conjureCopyDefaultName.tsx";
import openConjureDestination from "../../destinations/openConjureDestination.native.tsx";
import ConjureServerPickerSheetDefault from "../../shared/native/ConjureServerPickerSheet.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8 } = jsxProd);
const ConjureRemixSheet = "ConjureRemixSheet";
const ConjureRemixServerSheet = "ConjureRemixServerSheet";
const createStyles = fn(5244);
let closure_11 = createStyles.createStyles((arg0) => {
  const obj = {
    list: { gap: nativeDefault.space.PX_24, paddingBottom: arg0 + nativeDefault.space.PX_24 },
    footer: null,
    footerBody: null,
    permissions: null,
    permissionsScreen: null,
    progressScreen: null,
  };
  const obj2 = { gap: nativeDefault.space.PX_24, paddingBottom: arg0 + nativeDefault.space.PX_24 };
  obj.footer = {
    backgroundColor: nativeDefault.colors.MOBILE_ACTIONSHEET_BACKGROUND,
    paddingHorizontal: nativeDefault.space.PX_16,
    paddingTop: nativeDefault.space.PX_16,
  };
  const obj3 = {
    backgroundColor: nativeDefault.colors.MOBILE_ACTIONSHEET_BACKGROUND,
    paddingHorizontal: nativeDefault.space.PX_16,
    paddingTop: nativeDefault.space.PX_16,
  };
  obj.footerBody = { gap: nativeDefault.space.PX_16 };
  const obj4 = { gap: nativeDefault.space.PX_16 };
  obj.permissions = { gap: nativeDefault.space.PX_8 };
  const obj5 = { gap: nativeDefault.space.PX_8 };
  obj.permissionsScreen = { gap: nativeDefault.space.PX_16, paddingBottom: arg0 + nativeDefault.space.PX_24 };
  const obj6 = { gap: nativeDefault.space.PX_16, paddingBottom: arg0 + nativeDefault.space.PX_24 };
  obj.progressScreen = { paddingBottom: arg0 + nativeDefault.space.PX_24 };
  return obj;
});
let closure_12 = {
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
  const onRemixed = project.onRemixed;
  importDefault = onRemixed;
  const shareTicket = project.shareTicket;
  setDestination = undefined;
  let first;
  c9 = undefined;
  let memo;
  let onPress;
  closure_14 = undefined;
  let phase;
  c16 = undefined;
  let stringResult1;
  let id;
  closure_19 = undefined;
  closure_20 = undefined;
  const tmp2 = shareTicket;
  const tmp3 = require("useConjureRemixDestination")(project, project.currentGuildId, "ConjureRemixSheet");
  const guilds = tmp3.guilds;
  ({ destinationGuild, setDestination } = tmp3);
  const tmp4 = setDestination(first.useState(str), 2);
  first = tmp4[0];
  closure_6 = tmp4[1];
  const tmp6 = setDestination(
    first.useState(() => conjureCopyDefaultNameDefault(_undefined.name)),
    2,
  );
  const str2 = tmp6[0];
  const tmp7 = setDestination(first.useState(false), 2);
  closure_8 = tmp7[1];
  [tmp9, c9] = setDestination(first.useState(null), 2);
  const tmp8 = setDestination(first.useState(null), 2);
  ({ permissions, loading } = require("useConjureRemixPermissions")(project.id));
  const tmp11 = setDestination(first.useState("details"), 2);
  closure_10 = tmp11[1];
  const tmp10 = require("useConjureRemixPermissions")(project.id);
  const sharedValue = require("../../../../../_runtime/metro/01659__.js").useSharedValue(0);
  let obj2 = require("../../../../../_runtime/metro/01659__.js");
  items = [memo, sharedValue, 32];
  _require = undefined;
  importDefault = undefined;
  [tmp14, tmp15, tmp16] = items;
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
  const items1 = [tmp15, tmp16];
  ConjureRemixSheetTsx1.__closure = items1;
  ConjureRemixSheetTsx1.__workletHash = 11450531526791;
  ConjureRemixSheetTsx1.__initData = tmp14;
  const animatedStyle = require("../../../../../_runtime/metro/01659__.js").useAnimatedStyle(ConjureRemixSheetTsx1);
  let obj3 = require("../../../../../_runtime/metro/01659__.js");
  ({ ref, onLayout, height } = require("useMeasuredLayout")());
  let num = 0;
  if (undefined !== height) {
    num = height;
  }
  const tmp19Result = sharedValue(num);
  const items2 = [project, shareTicket];
  memo = obj.useMemo(() => ConjureRemix.createConjureRemix(c0, undefined, shareTicket), items2);
  const items3 = [memo];
  const effect = obj.useEffect(() => () => memo.dismiss(), items3);
  onPress = obj.useCallback(() => {
    _undefined2(shareTicket[13]).hideActionSheet(c9);
  }, []);
  const items4 = [onPress, onRemixed];
  const callback1 = obj.useCallback((destination) => {
    callback();
    if (null == destination.destination) {
      _undefined2(destination.projectId, destination.guildId);
    } else {
      const result = openConjureDestination.openConjureDestination(destination.destination, {
        transitionToGuildFirst: true,
      });
    }
  }, items4);
  const tmp25 = require("useConjureRemixFlow")({ remix: memo, onComplete: callback1 });
  closure_14 = tmp25;
  phase = tmp25.phase;
  const intl = tmp12(tmp2[16]).intl;
  const stringResult = intl.string(require("../../intl/ConjureUntranslated.messages.js")["maL0+X"]);
  c16 = stringResult;
  const intl2 = tmp12(tmp2[16]).intl;
  stringResult1 = intl2.string(tmp(tmp2[17])["0Vceid"]);
  const intl3 = tmp12(tmp2[16]).intl;
  const stringResult2 = intl3.string(require("../../intl/ConjureUntranslated.messages.js")["pgbZu+"]);
  id = undefined;
  if (destinationGuild != null) {
    id = destinationGuild.id;
  }
  if (id == null) {
    id = null;
  }
  const tmp18 = require("useMeasuredLayout")();
  let result = require("conjureCopyPlan").conjureCopyKeepsUpdates(project, id, "copy" === first);
  let tmp31 = 0 === tmp(tmp2[19])();
  if (tmp31) {
    tmp31 = "running" !== phase.kind;
  }
  if (tmp31) {
    tmp31 = !tmp7[0];
  }
  const tmp12Result = require("conjureCopyPlan");
  const tmp32 = require("ConjureRemix").isValidCopyName(str2) && !tmp31;
  closure_19 = tmp32;
  if (tmp9 == null) {
    let stringResult3 = null;
    if (tmp31) {
      const intl4 = tmp12(tmp2[16]).intl;
      stringResult3 = intl4.string(tmp(tmp2[17])["lh+h/p"]);
    }
  }
  if (result) {
    if (null != id) {
      let HC4Z7C = tmp(tmp2[17]).eayJhs;
    } else {
      HC4Z7C = tmp(tmp2[17]).HC4Z7C;
    }
  } else {
    let tmp37 = null != destinationGuild;
    if (tmp37) {
      tmp37 = permissions.length > 0;
    }
    let tmp38 = tmp37;
    if (tmp37) {
      tmp38 = "permissions" === tmp11[0];
    }
    const items5 = [sharedValue];
    closure_20 = obj.useCallback((arg0) => {
      closure_10(arg0);
      let num = -32;
      if ("permissions" === arg0) {
        num = 32;
      }
      const obj = _mod1659;
      const withTimingResult = timing_timing.withTiming(num, { duration: 0 });
      const result = sharedValue.set(
        obj.withSequence(withTimingResult, timing_timing.withTiming(0, { duration: 200 })),
      );
    }, items5);
    const items6 = [id, stringResult, guilds, stringResult1, setDestination];
    const callback2 = obj.useCallback(() => {
      const obj2 = { key: ConjureRemixServerSheet, stackingBehavior: "stack", content: null };
      const obj3 = {
        sheetKey: ConjureRemixServerSheet,
        title,
        guilds,
        selectedGuildId: id,
        onPick(id) {
          return setDestination(id.id);
        },
        otherOption: null,
      };
      const obj4 = { label: stringResult1, icon: null, selected: null, onPick: null };
      const obj = ActionSheetActionCreators;
      const tmp = ConjureServerPickerSheetDefault;
      obj4.icon = metroImportDefault(TableRowIcon.TableRowIcon, { IconComponent: AppsIcon.AppsIcon });
      obj4.selected = null == id;
      obj4.onPick = function onPick() {
        return setDestination(c0(shareTicket[7]).CONJURE_REMIX_LIBRARY);
      };
      obj3.otherOption = obj4;
      obj2.content = metroImportDefault(tmp, obj3);
      obj.showActionSheet(obj2);
    }, items6);
    const items7 = [tmp32, tmp25, project, id, str2, first];
    if ("running" === phase.kind) {
      let obj4 = { startExpanded: true, children: null };
      let obj5 = { style: tmp19Result.progressScreen, children: null };
      const obj6 = { project, title: null, subtitle: null, steps: null };
      ({ title: obj39.title, subtitle: obj39.subtitle, steps: obj39.steps } = phase);
      obj5.children = str2(tmp(tmp2[25]), obj6);
      obj4.children = str2(closure_6, obj5);
      let tmp59Result3 = str2(tmp12(tmp2[24]).ActionSheet, obj4);
    } else if ("failed" === phase.kind) {
      const obj7 = { startExpanded: true, footer: null, children: null };
      const obj8 = { style: tmp19Result.footer, ref, onLayout, children: null };
      const obj9 = { bottom: true, style: tmp19Result.footerBody, children: null };
      const obj10 = { variant: "primary", size: "md", text: null, onPress: null };
      const intl14 = tmp12(tmp2[16]).intl;
      obj10.text = intl14.string(tmp(tmp2[17])["3PvN9Y"]);
      obj10.onPress = function onPress() {
        callback();
        _undefined2(phase.projectId, phase.guildId);
      };
      const items8 = [str2(tmp12(tmp2[27]).Button, obj10)];
      const obj11 = { variant: "secondary", size: "md", text: null, onPress: null };
      const intl15 = tmp12(tmp2[16]).intl;
      obj11.text = intl15.string(tmp12(tmp2[16]).t.cpT0Cq);
      obj11.onPress = onPress;
      items8[1] = str2(tmp12(tmp2[27]).Button, obj11);
      obj9.children = items8;
      obj8.children = closure_8(tmp12(tmp2[26]).SafeAreaPaddingView, obj9);
      obj7.footer = str2(closure_6, obj8);
      const obj12 = { style: tmp19Result.progressScreen, children: null };
      const obj13 = { project, title: null, subtitle: null, steps: null, error: null };
      ({ title: obj36.title, subtitle: obj36.subtitle, steps: obj36.steps, error: obj36.error } = phase);
      obj12.children = str2(tmp(tmp2[25]), obj13);
      obj7.children = str2(closure_6, obj12);
      tmp59Result3 = str2(tmp12(tmp2[24]).ActionSheet, obj7);
    } else {
      const obj14 = {
        startExpanded: true,
        keyboardShouldPersistTaps: "handled",
        header: null,
        footer: null,
        children: null,
      };
      const obj15 = { title: null, subtitle: null };
      const intl16 = tmp12(tmp2[16]).intl;
      obj15.title = intl16.string(tmp(tmp2[17]).XWgAfc);
      const intl17 = tmp12(tmp2[16]).intl;
      const obj16 = { projectName: project.name };
      obj15.subtitle = intl17.formatToPlainString(tmp(tmp2[17]).PrV2rD, obj16);
      obj14.header = str2(tmp12(tmp2[28]).BottomSheetTitleHeader, obj15);
      const obj17 = { style: tmp19Result.footer, ref, onLayout, children: null };
      const obj18 = { bottom: true, style: tmp19Result.footerBody, children: null };
      let tmp59Result = null;
      if (null != tmp9) {
        const obj19 = { accessibilityRole: "alert", children: null };
        const obj20 = { variant: "body-xs/normal", color: "text-feedback-critical", children: tmp9 };
        obj19.children = tmp59(tmp12(tmp2[29]).Text, obj20);
        tmp59Result = tmp59(tmp60, obj19);
      }
      const items9 = [tmp59Result, ,];
      if (tmp37) {
        if (!tmp38) {
          let obj21 = { variant: "primary", size: "md", text: null, disabled: null, onPress: null };
          const intl5 = tmp12(tmp2[16]).intl;
          obj21.text = intl5.string(tmp12(tmp2[16]).t.PDTjLN);
          let tmp44 = !tmp32;
          if (tmp32) {
            tmp44 = loading;
          }
          obj21.disabled = tmp44;
          obj21.onPress = function onPress() {
            return closure_20("permissions");
          };
        }
        items9[1] = tmp59(tmp43, obj21);
        const obj22 = { variant: "secondary", size: "md", text: null, onPress: null };
        const intl6 = tmp12(tmp2[16]).intl;
        const string = intl6.string;
        const t = tmp12(tmp2[16]).t;
        if (tmp38) {
          obj22.text = string(t["13/7kX"]);
          obj22.onPress = function onPress() {
            return closure_20("details");
          };
          let tmp46 = obj22;
        } else {
          obj22.text = string(t["ETE/oC"]);
          obj22.onPress = onPress;
          tmp46 = obj22;
        }
        items9[2] = tmp59(tmp12(tmp2[27]).Button, tmp46);
        obj18.children = items9;
        obj17.children = tmp61(tmp12(tmp2[26]).SafeAreaPaddingView, obj18);
        obj14.footer = tmp59(tmp60, obj17);
        const obj23 = { style: animatedStyle, children: null };
        if (tmp38) {
          if (null != destinationGuild) {
            const obj24 = { style: tmp19Result.permissionsScreen, children: null };
            const obj25 = { variant: "body-md/normal", color: "text-subtle", children: null };
            const intl12 = tmp12(tmp2[16]).intl;
            const obj26 = { projectName: str2.trim(), server: destinationGuild.name };
            obj25.children = intl12.formatToPlainString(tmp(tmp2[17])["j6ScA+"], obj26);
            const items10 = [tmp59(tmp12(tmp2[29]).Text, obj25)];
            const obj27 = { style: tmp19Result.permissions, children: null };
            const obj28 = {
              variant: "body-sm/medium",
              color: "text-subtle",
              accessibilityRole: "header",
              children: null,
            };
            const intl13 = tmp12(tmp2[16]).intl;
            obj28.children = intl13.string(tmp(tmp2[17]).BQlj3j);
            const items11 = [tmp59(tmp12(tmp2[29]).Text, obj28)];
            const obj29 = { permissions };
            items11[1] = tmp59(tmp(tmp2[30]), obj29);
            obj27.children = items11;
            items10[1] = tmp61(tmp60, obj27);
            obj24.children = items10;
            let obj30 = obj24;
          }
          obj23.children = tmp61(tmp60, obj30);
          obj14.children = tmp59(tmp47, obj23);
          tmp59Result3 = tmp59(tmp12(tmp2[24]).ActionSheet, obj14);
        }
        obj30 = { style: tmp19Result.list, children: null };
        const obj31 = { label: null, value: null, onChange: null, maxLength: null };
        const intl7 = tmp12(tmp2[16]).intl;
        obj31.label = intl7.string(tmp(tmp2[17])["7gI+sw"]);
        obj31.value = str2;
        obj31.onChange = tmp6[1];
        obj31.maxLength = tmp12(tmp2[32]).MAX_PROJECT_NAME_LENGTH;
        const items12 = [tmp59(tmp12(tmp2[31]).TextInput, obj31), ,];
        const obj32 = { title: stringResult, description: null, hasIcons: true, children: null };
        const intl8 = tmp12(tmp2[16]).intl;
        if ("guild" === project.install_scope) {
          let y16i9W = tmp(tmp2[17]).y16i9W;
        } else {
          y16i9W = tmp(tmp2[17])["NG/E0J"];
        }
        const obj33 = { projectName: project.name };
        obj32.description = intl8.formatToPlainString(y16i9W, obj33);
        if (null != destinationGuild) {
          const obj34 = { guild: destinationGuild, size: tmp12(tmp2[35]).GuildIconSizes.SMALL_32 };
          let tmp59Result4 = tmp59(tmp(tmp2[35]), obj34);
          const tmpResult = tmp(tmp2[35]);
        } else {
          const obj35 = { IconComponent: tmp12(tmp2[23]).AppsIcon };
          tmp59Result4 = tmp59(tmp12(tmp2[22]).TableRowIcon, obj35);
        }
        const obj37 = { icon: tmp59Result4, label: null, labelLineClamp: 1, arrow: true, onPress: null };
        let name;
        if (destinationGuild != null) {
          name = destinationGuild.name;
        }
        if (name == null) {
          name = stringResult1;
        }
        obj37.label = name;
        obj37.onPress = callback2;
        obj32.children = tmp59(tmp12(tmp2[34]).TableRow, obj37);
        items12[1] = tmp59(tmp12(tmp2[33]).TableRowGroup, obj32);
        const obj38 = {
          title: stringResult2,
          hasIcons: true,
          value: null,
          onChange: null,
          accessibilityLabel: null,
          children: null,
        };
        let str7 = "remix";
        if (result) {
          str7 = "copy";
        }
        obj38.value = str7;
        obj38.onChange = function onChange(arg0) {
          return closure_6(arg0);
        };
        obj38.accessibilityLabel = stringResult2;
        const obj40 = { value: "copy", icon: null, label: null, subLabel: null, disabled: null };
        const obj41 = { IconComponent: tmp12(tmp2[38]).CopyIcon };
        obj40.icon = tmp59(tmp12(tmp2[22]).TableRowIcon, obj41);
        const intl9 = tmp12(tmp2[16]).intl;
        obj40.label = intl9.string(tmp(tmp2[17]).sx5jYE);
        const intl10 = tmp12(tmp2[16]).intl;
        obj40.subLabel = intl10.string(tmp(tmp2[17])["S+Fcvd"]);
        obj40.disabled = tmp3.changesType;
        const items13 = [tmp59(tmp12(tmp2[37]).TableRadioRow, obj40)];
        const obj42 = { value: "remix", icon: null, label: null, subLabel: null };
        const obj43 = { IconComponent: tmp12(tmp2[39]).MagicWandIcon };
        obj42.icon = tmp59(tmp12(tmp2[22]).TableRowIcon, obj43);
        const intl11 = tmp12(tmp2[16]).intl;
        obj42.label = intl11.string(tmp(tmp2[17]).ZdvGpk);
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
        obj42.subLabel = tmp52(tmp(tmp2[17]).EIh4da);
        items13[1] = tmp59(tmp12(tmp2[37]).TableRadioRow, obj42);
        obj38.children = items13;
        items12[2] = tmp61(tmp12(tmp2[36]).TableRadioGroup, obj38);
        obj30.children = items12;
      }
      const obj44 = { variant: "primary", size: "md", text: tmp34Result, disabled: null, onPress: null };
      let tmp45 = !tmp32;
      if (tmp32) {
        tmp45 = loading;
      }
      obj44.disabled = tmp45;
      obj44.onPress = tmp41;
      obj21 = obj44;
    }
    return tmp59Result3;
  }
}
export const CONJURE_REMIX_SHEET_KEY = "ConjureRemixSheet";
