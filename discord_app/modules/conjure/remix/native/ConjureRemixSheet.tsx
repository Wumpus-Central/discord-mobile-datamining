// discord_app/modules/conjure/remix/native/ConjureRemixSheet.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _mod1659 from "../../../../../_runtime/metro/01659__.js";
import ActionSheetActionCreators from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import timing_timing from "../../../../design/animation/reanimated/timing/timing.tsx";
import AppsIcon from "../../../../design/components/Icon/native/redesign/generated/AppsIcon.tsx";
import TableRowIcon from "../../../../design/components/TableRow/native/TableRowIcon.native.tsx";
import ConjureRemix from "../ConjureRemix.tsx";
import conjureCopyDefaultNameDefault from "../conjureCopyDefaultName.tsx";
import ConjureServerPickerSheetDefault from "../../shared/native/ConjureServerPickerSheet.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import GuildStore from "../../../../stores/GuildStore.tsx";

const require = globalThis.__r;

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9 } = jsxProd);
const ConjureRemixSheet = "ConjureRemixSheet";
const ConjureRemixServerSheet = "ConjureRemixServerSheet";
const createStyles = fn(5244);
let closure_12 = createStyles.createStyles((arg0) => {
  const obj = {
    list: { gap: nativeDefault.space.PX_24, paddingBottom: arg0 + nativeDefault.space.PX_24 },
    footer: null,
    footerBody: null,
    permissions: null,
    permissionsScreen: null,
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
  return obj;
});
let closure_13 = {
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
  noop = undefined;
  c7 = undefined;
  c9 = undefined;
  c10 = undefined;
  let memo;
  c14 = undefined;
  let stringResult1;
  let id;
  c17 = undefined;
  closure_18 = undefined;
  closure_19 = undefined;
  const tmp2 = shareTicket;
  const tmp3 = require("useConjureRemixDestination")(project, project.currentGuildId, "ConjureRemixSheet");
  const guilds = tmp3.guilds;
  ({ destinationGuild, setDestination } = tmp3);
  [tmp5, c5] = setDestination(noop.useState(str), 2);
  const tmp6 = setDestination(
    noop.useState(() => conjureCopyDefaultNameDefault(_undefined.name)),
    2,
  );
  const str2 = tmp6[0];
  const tmp4 = setDestination(noop.useState(str), 2);
  [tmp8, c7] = setDestination(noop.useState(false), 2);
  const tmp9 = setDestination(noop.useState(false), 2);
  closure_8 = tmp9[1];
  const tmp7 = setDestination(noop.useState(false), 2);
  [tmp11, c9] = setDestination(noop.useState(null), 2);
  const tmp10 = setDestination(noop.useState(null), 2);
  [tmp13, c10] = setDestination(noop.useState(null), 2);
  const tmp12 = setDestination(noop.useState(null), 2);
  ({ permissions, loading } = require("useConjureRemixPermissions")(project.id));
  const tmp15 = setDestination(noop.useState("details"), 2);
  closure_11 = tmp15[1];
  let tmp14 = require("useConjureRemixPermissions")(project.id);
  const sharedValue = require("../../../../../_runtime/metro/01659__.js").useSharedValue(0);
  let obj2 = require("../../../../../_runtime/metro/01659__.js");
  items = [memo, sharedValue, 32];
  _require = undefined;
  importDefault = undefined;
  [tmp18, tmp19, tmp20] = items;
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
  const items1 = [tmp19, tmp20];
  ConjureRemixSheetTsx1.__closure = items1;
  ConjureRemixSheetTsx1.__workletHash = 11450531526791;
  ConjureRemixSheetTsx1.__initData = tmp18;
  const animatedStyle = require("../../../../../_runtime/metro/01659__.js").useAnimatedStyle(ConjureRemixSheetTsx1);
  const tmp22 = require("useMeasuredLayout")();
  const height = tmp22.height;
  let num = 0;
  ({ ref, onLayout } = tmp22);
  if (undefined !== height) {
    num = height;
  }
  const tmp23Result = sharedValue(num);
  const items2 = [project, shareTicket];
  memo = obj.useMemo(() => ConjureRemix.createConjureRemix(c0, undefined, shareTicket), items2);
  const items3 = [memo];
  const effect = obj.useEffect(() => () => memo.dismiss(), items3);
  const intl = tmp16(tmp2[14]).intl;
  const stringResult = intl.string(require("../../intl/ConjureUntranslated.messages.js")["maL0+X"]);
  c14 = stringResult;
  const intl2 = tmp16(tmp2[14]).intl;
  stringResult1 = intl2.string(tmp(tmp2[15])["0Vceid"]);
  const intl3 = tmp16(tmp2[14]).intl;
  const stringResult2 = intl3.string(require("../../intl/ConjureUntranslated.messages.js")["pgbZu+"]);
  id = undefined;
  if (destinationGuild != null) {
    id = destinationGuild.id;
  }
  if (id == null) {
    id = null;
  }
  let obj3 = require("../../../../../_runtime/metro/01659__.js");
  let result = require("conjureCopyPlan").conjureCopyKeepsUpdates(project, id, "copy" === tmp5);
  c17 = result;
  const tmp32 = 0 === require("useConjureAppSlotsLeft")() && !tmp8 && !tmp9[0];
  const tmp16Result = require("conjureCopyPlan");
  const tmp33 = require("ConjureRemix").isValidCopyName(str2) && !tmp32;
  closure_18 = tmp33;
  if (tmp13 == null) {
    let stringResult3 = null;
    if (tmp32) {
      const intl4 = tmp16(tmp2[14]).intl;
      stringResult3 = intl4.string(tmp(tmp2[15])["lh+h/p"]);
    }
  }
  const intl5 = tmp16(tmp2[14]).intl;
  if (null != id) {
    let HC4Z7C = tmp(tmp2[15]).eayJhs;
  } else {
    HC4Z7C = tmp(tmp2[15]).HC4Z7C;
  }
  let tmp36 = null != destinationGuild;
  const tmp16Result2 = require("ConjureRemix");
  if (tmp36) {
    tmp36 = permissions.length > 0;
  }
  let tmp37 = tmp36;
  if (tmp36) {
    tmp37 = "permissions" === tmp15[0];
  }
  const items4 = [sharedValue];
  closure_19 = obj.useCallback((arg0) => {
    closure_11(arg0);
    let num = -32;
    if ("permissions" === arg0) {
      num = 32;
    }
    const obj = _mod1659;
    const withTimingResult = timing_timing.withTiming(num, { duration: 0 });
    const result = sharedValue.set(obj.withSequence(withTimingResult, timing_timing.withTiming(0, { duration: 200 })));
  }, items4);
  const items5 = [id, stringResult, guilds, stringResult1, setDestination];
  const callback = obj.useCallback(() => {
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
    obj4.icon = React5(TableRowIcon.TableRowIcon, { IconComponent: AppsIcon.AppsIcon });
    obj4.selected = null == id;
    obj4.onPick = function onPick() {
      return setDestination(c0(shareTicket[8]).CONJURE_REMIX_LIBRARY);
    };
    obj3.otherOption = obj4;
    obj2.content = React5(tmp, obj3);
    obj.showActionSheet(obj2);
  }, items5);
  const items6 = [tmp33, id, result, str2, onRemixed, project, memo];
  const callback1 = obj.useCallback(
    guilds(function* () {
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
          return { value: "JSON", done: "JSON" };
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
              const obj5 = { value, done: true };
              return obj5;
            } else {
              _undefined2 = tmp5;
              closure_129_0 = undefined;
              closure_129_1 = undefined;
              closure_129_2 = undefined;
              let projectId;
              let guildId;
              closure_129_5 = undefined;
              if (closure_18) {
                guild(true);
                _undefined(null);
                closure_129_0 = null;
                let hasProfileWidgetResult = c17;
                if (c17) {
                  hasProfileWidgetResult = null == id;
                }
                if (hasProfileWidgetResult) {
                  hasProfileWidgetResult = _var(tmp2[23]).hasProfileWidget(_var);
                  const obj16 = _var(tmp2[23]);
                }
                closure_129_1 = hasProfileWidgetResult;
                if (c17) {
                  const obj10 = { name: str2, copy: true };
                  let obj15 = obj10;
                } else {
                  obj15 = { name: str2 };
                }
                memo.confirm(id, obj15, (arg0, arg1) => {
                  let tmp = closure_2_17;
                  if (closure_2_17) {
                    tmp = null != arg1;
                  }
                  if (!tmp) {
                    closure_0 = arg0;
                    c1(shareTicket[19]).hideActionSheet(c10);
                    closure_1(arg0, arg1);
                    const obj = c1(shareTicket[19]);
                  }
                });
                c3 = 1;
                c4 = 1;
              }
            }
          } else {
            if (1 === tmp5) {
              if (arg0 === 1) {
                c4 = 3;
                throw value;
              } else if (arg0 === 2) {
                c4 = 3;
                const obj17 = { value, done: true };
                return obj17;
              } else {
                closure_129_2 = value;
                if (null != closure_129_2) {
                  if (closure_129_2.ok) {
                    const result = _var(tmp2[16]).sendConjureCopyFirstMessage(
                      closure_130_0,
                      closure_129_2.projectId,
                      closure_130_16,
                    );
                    let tmp14 = closure_130_17;
                    if (!closure_130_17) {
                      tmp14 = null == closure_129_2.guildId;
                    }
                    if (!tmp14) {
                      const result1 = _var(tmp2[24]).allowConjureRemixPermissions(
                        closure_129_2.projectId,
                        closure_130_0.id,
                      );
                      const obj4 = _var(tmp2[24]);
                    }
                    const obj3 = _var(tmp2[16]);
                  }
                  if (null != closure_129_0) {
                    if (!closure_129_2.ok) {
                      _var(tmp2[26]).presentError(closure_129_2.message);
                      if (!closure_129_2.kept) {
                        const conjureProjectLeave = _var(tmp2[27]).requestConjureProjectLeave(closure_129_0, {
                          type: "remix_not_created",
                        });
                        const obj12 = _var(tmp2[27]);
                      }
                      c4 = 3;
                      const obj11 = _var(tmp2[26]);
                    }
                    if (closure_129_1) {
                      const result2 = _var(tmp2[25]).showConjureCopyWidgetSetupSheet(closure_129_2.projectId);
                      const obj14 = _var(tmp2[25]);
                    } else {
                      let tmp101 = closure_130_17;
                      if (closure_130_17) {
                        tmp101 = null == closure_129_2.guildId;
                      }
                      if (tmp101) {
                        _var(tmp2[24]).openConjureCopy(closure_129_2.projectId, null);
                        const obj13 = _var(tmp2[24]);
                      }
                    }
                  } else if (closure_129_2.ok) {
                    projectId = closure_129_2.projectId;
                    guildId = closure_129_2.guildId;
                    if (closure_130_17) {
                      if (null != guildId) {
                        guild = guild.getGuild(guildId);
                        let name;
                        if (guild != null) {
                          name = guild.name;
                        }
                        _var = name;
                        if (name == null) {
                          _var = "";
                        }
                        closure_130_9(_var);
                        c3 = 2;
                        c4 = 1;
                        const obj18 = {
                          value: _var(tmp2[24]).publishConjureCopy(projectId, guildId, closure_130_0.id),
                          done: false,
                        };
                        return obj18;
                      }
                    }
                  } else {
                    closure_130_10(closure_129_2.message);
                    closure_130_8(closure_129_2.kept);
                    closure_130_7(false);
                    c4 = 3;
                    const obj19 = { value: undefined, done: true };
                    return obj19;
                  }
                }
                const result3 = _var(tmp2[25]).showConjureCopyWidgetSetupSheet(projectId);
                const obj8 = _var(tmp2[25]);
              }
            } else if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              const obj20 = { value, done: true };
              return obj20;
            } else {
              closure_129_5 = value;
              if (null != closure_129_5) {
                _undefined2(tmp2[19]).hideActionSheet(closure_1_10);
                const obj21 = _undefined2(tmp2[19]);
                _var(tmp2[24]).openConjureCopy(projectId, guildId, closure_129_5.appChannelId);
                c4 = 3;
                let obj = { value: undefined, done: true };
                return obj;
              }
            }
            _undefined2(tmp2[19]).hideActionSheet(closure_1_10);
            closure_130_1(projectId, guildId);
            if (!closure_129_1) {
              let tmp51 = closure_130_17;
              if (closure_130_17) {
                tmp51 = null == guildId;
              }
              if (tmp51) {
                _var(tmp2[24]).openConjureCopy(projectId, null);
                const obj7 = _var(tmp2[24]);
              }
            }
            const obj6 = _undefined2(tmp2[19]);
          }
          c4 = 3;
        } catch (tmp129) {
          c4 = tmp;
          throw tmp129;
        }
      }
    }),
    items6,
  );
  let obj4 = { startExpanded: true, keyboardShouldPersistTaps: "handled", header: null, footer: null, children: null };
  let obj5 = { title: null, subtitle: null };
  const intl6 = tmp16(tmp2[14]).intl;
  obj5.title = intl6.string(require("../../intl/ConjureUntranslated.messages.js").XWgAfc);
  const intl7 = tmp16(tmp2[14]).intl;
  obj5.subtitle = intl7.formatToPlainString(require("../../intl/ConjureUntranslated.messages.js").PrV2rD, {
    projectName: project.name,
  });
  obj4.header = closure_8(require("BottomSheetTitleHeader").BottomSheetTitleHeader, obj5);
  let obj7 = { style: tmp23Result.footer, ref, onLayout, children: null };
  let obj8 = { bottom: true, style: tmp23Result.footerBody, children: null };
  let tmp40Result = null;
  if (null != tmp13) {
    const obj9 = { accessibilityRole: "alert", children: null };
    let obj10 = { variant: "body-xs/normal", color: "text-feedback-critical", children: tmp13 };
    obj9.children = tmp40(tmp16(tmp2[31]).Text, obj10);
    tmp40Result = tmp40(tmp41, obj9);
  }
  const items7 = [tmp40Result, , ,];
  let tmp40Result3 = null;
  if (null != tmp11) {
    let obj11 = { accessibilityLiveRegion: "polite", children: null };
    let obj12 = { variant: "body-xs/normal", color: "text-muted", children: null };
    const intl8 = tmp16(tmp2[14]).intl;
    let obj13 = { projectName: str2.trim(), server: tmp11 };
    obj12.children = intl8.formatToPlainString(tmp(tmp2[15]).O25g5n, obj13);
    obj11.children = tmp40(tmp16(tmp2[31]).Text, obj12);
    tmp40Result3 = tmp40(tmp41, obj11);
  }
  items7[1] = tmp40Result3;
  if (tmp36) {
    if (!tmp37) {
      let obj14 = { variant: "primary", size: "md", text: null, disabled: null, onPress: null };
      const intl9 = tmp16(tmp2[14]).intl;
      obj14.text = intl9.string(tmp16(tmp2[14]).t.PDTjLN);
      let tmp46 = !tmp33;
      if (tmp33) {
        tmp46 = loading;
      }
      obj14.disabled = tmp46;
      obj14.onPress = function onPress() {
        return closure_19("permissions");
      };
    }
    items7[2] = tmp40(tmp45, obj14);
    let obj15 = { variant: "secondary", size: "md", text: null, disabled: null, onPress: null };
    const intl10 = tmp16(tmp2[14]).intl;
    const string = intl10.string;
    const t = tmp16(tmp2[14]).t;
    if (tmp37) {
      obj15.text = string(t["13/7kX"]);
      obj15.disabled = tmp8;
      obj15.onPress = function onPress() {
        return closure_19("details");
      };
      let tmp48 = obj15;
    } else {
      obj15.text = string(t["ETE/oC"]);
      obj15.disabled = tmp8;
      obj15.onPress = function onPress() {
        return _undefined2(shareTicket[19]).hideActionSheet(c10);
      };
      tmp48 = obj15;
    }
    items7[3] = tmp40(tmp16(tmp2[32]).Button, tmp48);
    obj8.children = items7;
    obj7.children = tmp42(tmp16(tmp2[30]).SafeAreaPaddingView, obj8);
    obj4.footer = tmp40(tmp41, obj7);
    let obj16 = { style: animatedStyle, children: null };
    if (tmp37) {
      if (null != destinationGuild) {
        let obj17 = { style: tmp23Result.permissionsScreen, children: null };
        let obj18 = { variant: "body-md/normal", color: "text-subtle", children: null };
        const intl16 = tmp16(tmp2[14]).intl;
        let obj19 = { projectName: str2.trim(), server: destinationGuild.name };
        obj18.children = intl16.formatToPlainString(tmp(tmp2[15])["j6ScA+"], obj19);
        const items8 = [tmp40(tmp16(tmp2[31]).Text, obj18)];
        let obj20 = { style: tmp23Result.permissions, children: null };
        let obj21 = { variant: "body-sm/medium", color: "text-subtle", accessibilityRole: "header", children: null };
        const intl17 = tmp16(tmp2[14]).intl;
        obj21.children = intl17.string(tmp(tmp2[15]).BQlj3j);
        const items9 = [tmp40(tmp16(tmp2[31]).Text, obj21)];
        const obj22 = { permissions };
        items9[1] = tmp40(tmp(tmp2[33]), obj22);
        obj20.children = items9;
        items8[1] = tmp42(tmp41, obj20);
        obj17.children = items8;
        let obj23 = obj17;
      }
      obj16.children = tmp42(tmp41, obj23);
      obj4.children = tmp40(tmp49, obj16);
      return tmp40(tmp16(tmp2[28]).ActionSheet, obj4);
    }
    obj23 = { style: tmp23Result.list, children: null };
    const obj24 = { label: null, value: null, onChange: null, maxLength: null, disabled: null };
    const intl11 = tmp16(tmp2[14]).intl;
    obj24.label = intl11.string(tmp(tmp2[15])["7gI+sw"]);
    obj24.value = str2;
    obj24.onChange = tmp6[1];
    obj24.maxLength = tmp16(tmp2[35]).MAX_PROJECT_NAME_LENGTH;
    obj24.disabled = tmp8;
    const items10 = [tmp40(tmp16(tmp2[34]).TextInput, obj24), ,];
    const obj25 = { title: stringResult, description: null, hasIcons: true, children: null };
    const intl12 = tmp16(tmp2[14]).intl;
    if ("guild" === project.install_scope) {
      let y16i9W = tmp(tmp2[15]).y16i9W;
    } else {
      y16i9W = tmp(tmp2[15])["NG/E0J"];
    }
    const obj26 = { projectName: project.name };
    obj25.description = intl12.formatToPlainString(y16i9W, obj26);
    if (null != destinationGuild) {
      const obj27 = { guild: destinationGuild, size: tmp16(tmp2[38]).GuildIconSizes.SMALL_32 };
      let tmp40Result4 = tmp40(tmp(tmp2[38]), obj27);
      const tmpResult = tmp(tmp2[38]);
    } else {
      const obj28 = { IconComponent: tmp16(tmp2[22]).AppsIcon };
      tmp40Result4 = tmp40(tmp16(tmp2[21]).TableRowIcon, obj28);
    }
    const obj29 = { icon: tmp40Result4, label: null, labelLineClamp: 1, arrow: true, disabled: null, onPress: null };
    let name;
    if (destinationGuild != null) {
      name = destinationGuild.name;
    }
    if (name == null) {
      name = stringResult1;
    }
    obj29.label = name;
    obj29.disabled = tmp8;
    obj29.onPress = callback;
    obj25.children = tmp40(tmp16(tmp2[37]).TableRow, obj29);
    items10[1] = tmp40(tmp16(tmp2[36]).TableRowGroup, obj25);
    const obj30 = {
      title: stringResult2,
      hasIcons: true,
      value: null,
      onChange: null,
      accessibilityLabel: null,
      children: null,
    };
    let str5 = "remix";
    if (result) {
      str5 = "copy";
    }
    obj30.value = str5;
    obj30.onChange = function onChange(arg0) {
      return _undefined3(arg0);
    };
    obj30.accessibilityLabel = stringResult2;
    const obj31 = { value: "copy", icon: null, label: null, subLabel: null, disabled: null };
    const obj32 = { IconComponent: tmp16(tmp2[41]).CopyIcon };
    obj31.icon = tmp40(tmp16(tmp2[21]).TableRowIcon, obj32);
    const intl13 = tmp16(tmp2[14]).intl;
    obj31.label = intl13.string(tmp(tmp2[15]).sx5jYE);
    const intl14 = tmp16(tmp2[14]).intl;
    obj31.subLabel = intl14.string(tmp(tmp2[15])["S+Fcvd"]);
    let changesType = tmp8;
    if (!tmp8) {
      changesType = tmp3.changesType;
    }
    obj31.disabled = changesType;
    const items11 = [tmp40(tmp16(tmp2[40]).TableRadioRow, obj31)];
    const obj33 = { value: "remix", icon: null, label: null, subLabel: null, disabled: null };
    const obj34 = { IconComponent: tmp16(tmp2[42]).MagicWandIcon };
    obj33.icon = tmp40(tmp16(tmp2[21]).TableRowIcon, obj34);
    const intl15 = tmp16(tmp2[14]).intl;
    obj33.label = intl15.string(tmp(tmp2[15]).ZdvGpk);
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
    obj33.subLabel = tmp54(tmp(tmp2[15]).EIh4da);
    obj33.disabled = tmp8;
    items11[1] = tmp40(tmp16(tmp2[40]).TableRadioRow, obj33);
    obj30.children = items11;
    items10[2] = tmp42(tmp16(tmp2[39]).TableRadioGroup, obj30);
    obj23.children = items10;
  }
  const obj35 = {
    variant: "primary",
    size: "md",
    text: intl5.string(HC4Z7C),
    loading: tmp8,
    disabled: null,
    onPress: null,
  };
  let tmp47 = !tmp33;
  if (tmp33) {
    tmp47 = loading;
  }
  obj35.disabled = tmp47;
  obj35.onPress = callback1;
  obj14 = obj35;
}
export const CONJURE_REMIX_SHEET_KEY = "ConjureRemixSheet";
