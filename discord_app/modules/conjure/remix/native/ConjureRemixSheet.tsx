// discord_app/modules/conjure/remix/native/ConjureRemixSheet.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _mod1662 from "../../../../../_runtime/metro/01662__.js";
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
const createStyles = fn(5398);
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
  const closeParentSheet = project.closeParentSheet;
  const shareTicket = project.shareTicket;
  setDestination = undefined;
  c10 = undefined;
  let memo;
  let onPress;
  closure_15 = undefined;
  let phase;
  c17 = undefined;
  let stringResult1;
  let id;
  closure_20 = undefined;
  closure_21 = undefined;
  const tmp2 = closeParentSheet;
  const tmp3 = require("useConjureRemixDestination")(project, project.currentGuildId, "ConjureRemixSheet");
  const guilds = tmp3.guilds;
  ({ destinationGuild, changesType, setDestination } = tmp3);
  const tmp4 = guilds(setDestination.useState(str), 2);
  const first = tmp4[0];
  closure_7 = tmp4[1];
  const tmp6 = guilds(
    setDestination.useState(() => conjureCopyDefaultNameDefault(_undefined.name)),
    2,
  );
  const str2 = tmp6[0];
  const tmp7 = guilds(setDestination.useState(false), 2);
  closure_9 = tmp7[1];
  [tmp9, c10] = guilds(setDestination.useState(null), 2);
  const tmp8 = guilds(setDestination.useState(null), 2);
  ({ permissions, loading } = require("useConjureRemixPermissions")(project.id));
  const tmp11 = guilds(setDestination.useState("details"), 2);
  closure_11 = tmp11[1];
  const tmp12 = _require;
  const tmp10 = require("useConjureRemixPermissions")(project.id);
  const sharedValue = require("../../../../../_runtime/metro/01662__.js").useSharedValue(0);
  let obj2 = require("../../../../../_runtime/metro/01662__.js");
  items = [sharedValue, sharedValue, 32];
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
  const animatedStyle = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(ConjureRemixSheetTsx1);
  let obj3 = require("../../../../../_runtime/metro/01662__.js");
  ({ ref, onLayout, height } = require("useMeasuredLayout")());
  let num = 0;
  if (undefined !== height) {
    num = height;
  }
  const tmp19Result = closure_11(num);
  const items2 = [project, shareTicket];
  memo = obj.useMemo(() => ConjureRemix.createConjureRemix(c0, undefined, shareTicket), items2);
  const items3 = [memo];
  const effect = obj.useEffect(() => () => memo.dismiss(), items3);
  onPress = obj.useCallback(() => {
    _undefined2(closeParentSheet[13]).hideActionSheet(closure_9);
  }, []);
  const items4 = [onPress, closeParentSheet, onRemixed];
  const callback1 = obj.useCallback((destination) => {
    callback();
    if (closeParentSheet != null) {
      closeParentSheet();
    }
    if (null == destination.destination) {
      _undefined2(destination.projectId, destination.guildId);
    } else {
      const result = openConjureDestination.openConjureDestination(destination.destination, {
        transitionToGuildFirst: true,
      });
    }
  }, items4);
  const tmp25 = require("useConjureRemixFlow")({ remix: memo, onComplete: callback1 });
  closure_15 = tmp25;
  phase = tmp25.phase;
  const intl = tmp12(tmp2[16]).intl;
  const stringResult = intl.string(require("../../intl/ConjureUntranslated.messages.js")["maL0+X"]);
  c17 = stringResult;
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
  let result = tmp12(tmp2[18]).conjureCopyKeepsUpdates(project, id, "copy" === first);
  let tmp31 = 0 === tmp(tmp2[19])();
  if (tmp31) {
    tmp31 = "running" !== phase.kind;
  }
  if (tmp31) {
    tmp31 = !tmp7[0];
  }
  const tmp12Result = tmp12(tmp2[18]);
  const tmp32 = tmp12(tmp2[12]).isValidCopyName(str2) && !tmp31;
  closure_20 = tmp32;
  if (tmp9 == null) {
    let stringResult3 = null;
    if (tmp31) {
      const intl4 = tmp12(tmp2[16]).intl;
      stringResult3 = intl4.string(tmp(tmp2[17])["lh+h/p"]);
    }
  }
  const intl5 = tmp12(tmp2[16]).intl;
  if (result) {
    if (null != id) {
      let HC4Z7C = tmp(tmp2[17]).eayJhs;
    } else {
      HC4Z7C = tmp(tmp2[17]).HC4Z7C;
    }
  } else {
    tmp(tmp2[17]);
    if (!changesType) {
      let tmp40 = tmp39;
      if (null != destinationGuild && permissions.length > 0) {
        tmp40 = "permissions" === tmp11[0];
      }
      const items5 = [sharedValue];
      closure_21 = obj.useCallback((arg0) => {
        closure_11(arg0);
        let num = -32;
        if ("permissions" === arg0) {
          num = 32;
        }
        const obj = _mod1662;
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
          return setDestination(c0(closeParentSheet[7]).CONJURE_REMIX_LIBRARY);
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
        ({ title: obj43.title, subtitle: obj43.subtitle, steps: obj43.steps } = phase);
        obj5.children = closure_7(tmp(tmp2[25]), obj6);
        obj4.children = closure_7(first, obj5);
        let tmp61Result4 = closure_7(tmp12(tmp2[24]).ActionSheet, obj4);
      } else if ("failed" === phase.kind) {
        const obj7 = { startExpanded: true, footer: null, children: null };
        const obj8 = { style: tmp19Result.footer, ref, onLayout, children: null };
        const obj9 = { bottom: true, style: tmp19Result.footerBody, children: null };
        const obj10 = { variant: "primary", size: "md", text: null, onPress: null };
        const intl16 = tmp12(tmp2[16]).intl;
        obj10.text = intl16.string(tmp(tmp2[17])["3PvN9Y"]);
        obj10.onPress = function onPress() {
          callback();
          _undefined2(phase.projectId, phase.guildId);
        };
        const items8 = [closure_7(tmp12(tmp2[27]).Button, obj10)];
        const obj11 = { variant: "secondary", size: "md", text: null, onPress: null };
        const intl17 = tmp12(tmp2[16]).intl;
        obj11.text = intl17.string(tmp12(tmp2[16]).t.cpT0Cq);
        obj11.onPress = onPress;
        items8[1] = closure_7(tmp12(tmp2[27]).Button, obj11);
        obj9.children = items8;
        obj8.children = str2(tmp12(tmp2[26]).SafeAreaPaddingView, obj9);
        obj7.footer = closure_7(first, obj8);
        const obj12 = { style: tmp19Result.progressScreen, children: null };
        const obj13 = { project, title: null, subtitle: null, steps: null, error: null };
        ({ title: obj40.title, subtitle: obj40.subtitle, steps: obj40.steps, error: obj40.error } = phase);
        obj12.children = closure_7(tmp(tmp2[25]), obj13);
        obj7.children = closure_7(first, obj12);
        tmp61Result4 = closure_7(tmp12(tmp2[24]).ActionSheet, obj7);
      } else {
        const obj14 = {
          startExpanded: true,
          keyboardShouldPersistTaps: "handled",
          header: null,
          footer: null,
          children: null,
        };
        const obj15 = { title: null, subtitle: null };
        const intl18 = tmp12(tmp2[16]).intl;
        obj15.title = intl18.string(tmp(tmp2[17]).XWgAfc);
        const intl19 = tmp12(tmp2[16]).intl;
        const obj16 = { projectName: project.name };
        obj15.subtitle = intl19.formatToPlainString(tmp(tmp2[17]).PrV2rD, obj16);
        obj14.header = closure_7(tmp12(tmp2[28]).BottomSheetTitleHeader, obj15);
        const obj17 = { style: tmp19Result.footer, ref, onLayout, children: null };
        const obj18 = { bottom: true, style: tmp19Result.footerBody, children: null };
        let tmp61Result = null;
        if (null != tmp9) {
          const obj19 = { accessibilityRole: "alert", children: null };
          const obj20 = { variant: "body-xs/normal", color: "text-feedback-critical", children: tmp9 };
          obj19.children = tmp61(tmp12(tmp2[29]).Text, obj20);
          tmp61Result = tmp61(tmp62, obj19);
        }
        const items9 = [tmp61Result, ,];
        if (tmp39) {
          if (!tmp40) {
            let obj21 = { variant: "primary", size: "md", text: null, disabled: null, onPress: null };
            const intl7 = tmp12(tmp2[16]).intl;
            obj21.text = intl7.string(tmp12(tmp2[16]).t.PDTjLN);
            let tmp46 = !tmp32;
            if (tmp32) {
              tmp46 = loading;
            }
            obj21.disabled = tmp46;
            obj21.onPress = function onPress() {
              return closure_21("permissions");
            };
          }
          items9[1] = tmp61(tmp45, obj21);
          const obj22 = { variant: "secondary", size: "md", text: null, onPress: null };
          const intl8 = tmp12(tmp2[16]).intl;
          const string = intl8.string;
          const t = tmp12(tmp2[16]).t;
          if (tmp40) {
            obj22.text = string(t["13/7kX"]);
            obj22.onPress = function onPress() {
              return closure_21("details");
            };
            let tmp48 = obj22;
          } else {
            obj22.text = string(t["ETE/oC"]);
            obj22.onPress = onPress;
            tmp48 = obj22;
          }
          items9[2] = tmp61(tmp12(tmp2[27]).Button, tmp48);
          obj18.children = items9;
          obj17.children = tmp63(tmp12(tmp2[26]).SafeAreaPaddingView, obj18);
          obj14.footer = tmp61(tmp62, obj17);
          const obj23 = { style: animatedStyle, children: null };
          if (tmp40) {
            if (null != destinationGuild) {
              const obj24 = { style: tmp19Result.permissionsScreen, children: null };
              const obj25 = { variant: "body-md/normal", color: "text-subtle", children: null };
              const intl14 = tmp12(tmp2[16]).intl;
              const obj26 = { projectName: str2.trim(), server: destinationGuild.name };
              obj25.children = intl14.formatToPlainString(tmp(tmp2[17])["j6ScA+"], obj26);
              const items10 = [tmp61(tmp12(tmp2[29]).Text, obj25)];
              const obj28 = { style: tmp19Result.permissions, children: null };
              const obj29 = {
                variant: "body-sm/medium",
                color: "text-subtle",
                accessibilityRole: "header",
                children: null,
              };
              const intl15 = tmp12(tmp2[16]).intl;
              obj29.children = intl15.string(tmp(tmp2[17]).BQlj3j);
              const items11 = [tmp61(tmp12(tmp2[29]).Text, obj29)];
              const obj30 = { permissions };
              items11[1] = tmp61(tmp(tmp2[30]), obj30);
              obj28.children = items11;
              items10[1] = tmp63(tmp62, obj28);
              obj24.children = items10;
              let obj31 = obj24;
            }
            obj23.children = tmp63(tmp62, obj31);
            obj14.children = tmp61(tmp49, obj23);
            tmp61Result4 = tmp61(tmp12(tmp2[24]).ActionSheet, obj14);
          }
          obj31 = { style: tmp19Result.list, children: null };
          const obj32 = { label: null, value: null, onChange: null, maxLength: null };
          const intl9 = tmp12(tmp2[16]).intl;
          obj32.label = intl9.string(tmp(tmp2[17])["7gI+sw"]);
          obj32.value = str2;
          obj32.onChange = tmp6[1];
          obj32.maxLength = tmp12(tmp2[32]).MAX_PROJECT_NAME_LENGTH;
          const items12 = [tmp61(tmp12(tmp2[31]).TextInput, obj32), , ,];
          const obj33 = { title: stringResult, description: null, hasIcons: true, children: null };
          const intl10 = tmp12(tmp2[16]).intl;
          if ("guild" === project.install_scope) {
            let y16i9W = tmp(tmp2[17]).y16i9W;
          } else {
            y16i9W = tmp(tmp2[17])["NG/E0J"];
          }
          const obj34 = { projectName: project.name };
          obj33.description = intl10.formatToPlainString(y16i9W, obj34);
          if (null != destinationGuild) {
            const obj35 = { guild: destinationGuild, size: tmp12(tmp2[35]).GuildIconSizes.SMALL_32 };
            let tmp61Result5 = tmp61(tmp(tmp2[35]), obj35);
            const tmpResult2 = tmp(tmp2[35]);
          } else {
            const obj36 = { IconComponent: tmp12(tmp2[23]).AppsIcon };
            tmp61Result5 = tmp61(tmp12(tmp2[22]).TableRowIcon, obj36);
          }
          const obj37 = { icon: tmp61Result5, label: null, labelLineClamp: 1, arrow: true, onPress: null };
          let name;
          if (destinationGuild != null) {
            name = destinationGuild.name;
          }
          if (name == null) {
            name = stringResult1;
          }
          obj37.label = name;
          obj37.onPress = callback2;
          obj33.children = tmp61(tmp12(tmp2[34]).TableRow, obj37);
          items12[1] = tmp61(tmp12(tmp2[33]).TableRowGroup, obj33);
          let tmp61Result6 = null;
          if (null != null) {
            const obj38 = { accessibilityLiveRegion: "polite", children: null };
            const obj39 = { variant: "body-xs/normal", color: "text-feedback-warning", children: null };
            obj38.children = tmp61(tmp12(tmp2[29]).Text, obj39);
            tmp61Result6 = tmp61(tmp62, obj38);
          }
          items12[2] = tmp61Result6;
          const obj41 = {
            title: stringResult2,
            hasIcons: true,
            value: null,
            onChange: null,
            accessibilityLabel: null,
            children: null,
          };
          let str8 = "remix";
          if (result) {
            str8 = "copy";
          }
          obj41.value = str8;
          obj41.onChange = function onChange(arg0) {
            return closure_7(arg0);
          };
          obj41.accessibilityLabel = stringResult2;
          const obj42 = { value: "copy", icon: null, label: null, subLabel: null, disabled: null };
          const obj44 = { IconComponent: tmp12(tmp2[38]).CopyIcon };
          obj42.icon = tmp61(tmp12(tmp2[22]).TableRowIcon, obj44);
          const intl11 = tmp12(tmp2[16]).intl;
          obj42.label = intl11.string(tmp(tmp2[17]).sx5jYE);
          const intl12 = tmp12(tmp2[16]).intl;
          obj42.subLabel = intl12.string(tmp(tmp2[17])["S+Fcvd"]);
          obj42.disabled = changesType;
          const items13 = [tmp61(tmp12(tmp2[37]).TableRadioRow, obj42)];
          const obj45 = { value: "remix", icon: null, label: null, subLabel: null };
          const obj46 = { IconComponent: tmp12(tmp2[39]).MagicWandIcon };
          obj45.icon = tmp61(tmp12(tmp2[22]).TableRowIcon, obj46);
          const intl13 = tmp12(tmp2[16]).intl;
          obj45.label = intl13.string(tmp(tmp2[17]).ZdvGpk);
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
          obj45.subLabel = obj27.string(tmp(tmp2[17]).EIh4da);
          items13[1] = tmp61(tmp12(tmp2[37]).TableRadioRow, obj45);
          obj41.children = items13;
          items12[3] = tmp63(tmp12(tmp2[36]).TableRadioGroup, obj41);
          obj31.children = items12;
        }
        const obj47 = { variant: "primary", size: "md", text: tmp36, disabled: null, onPress: null };
        let tmp47 = !tmp32;
        if (tmp32) {
          tmp47 = loading;
        }
        obj47.disabled = tmp47;
        obj47.onPress = tmp43;
        obj21 = obj47;
      }
      return tmp61Result4;
    } else {
      const intl6 = tmp12(tmp2[16]).intl;
      if ("guild" === project.install_scope) {
        let Olyu9M = tmp(tmp2[17])["e4/NHU"];
      } else {
        Olyu9M = tmp(tmp2[17]).Olyu9M;
      }
      const obj48 = {
        projectName: project.name,
        warningHook(arg0) {
          return arg0;
        },
      };
      intl6.format(Olyu9M, obj48);
    }
  }
}
export const CONJURE_REMIX_SHEET_KEY = "ConjureRemixSheet";
