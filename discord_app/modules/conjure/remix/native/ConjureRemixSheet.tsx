// discord_app/modules/conjure/remix/native/ConjureRemixSheet.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import ActionSheetActionCreators from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import AppsIcon from "../../../../design/components/Icon/native/redesign/generated/AppsIcon.tsx";
import TableRowIcon from "../../../../design/components/TableRow/native/TableRowIcon.native.tsx";
import ConjureRemix from "../ConjureRemix.tsx";
import conjureCopyDefaultNameDefault from "../conjureCopyDefaultName.tsx";
import ConjureServerPickerSheetDefault from "../../shared/native/ConjureServerPickerSheet.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import GuildStore from "../../../../stores/GuildStore.tsx";

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9 } = jsxProd);
const ConjureRemixSheet = "ConjureRemixSheet";
const ConjureRemixServerSheet = "ConjureRemixServerSheet";
const createStyles = fn(5151);
let closure_12 = createStyles.createStyles((arg0) => {
  const obj = {
    list: { gap: nativeDefault.space.PX_24, paddingBottom: arg0 + nativeDefault.space.PX_24 },
    footer: null,
    footerBody: null,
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
  return obj;
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/remix/native/ConjureRemixSheet.tsx");

export default function ConjureRemixSheet(project) {
  project = project.project;
  let str = project.mode;
  if (str === undefined) {
    str = "copy";
  }
  let onRemixed = project.onRemixed;
  const shareTicket = project.shareTicket;
  setDestination = undefined;
  noop = undefined;
  c7 = undefined;
  c9 = undefined;
  c10 = undefined;
  let memo;
  c12 = undefined;
  let stringResult1;
  let id;
  c15 = undefined;
  closure_16 = undefined;
  const tmp2 = shareTicket;
  const tmp3 = onRemixed(shareTicket[8])(project, project.currentGuildId, "ConjureRemixSheet");
  const guilds = tmp3.guilds;
  ({ destinationGuild, setDestination } = tmp3);
  [tmp5, c5] = setDestination(noop.useState(str), 2);
  const tmp6 = setDestination(
    noop.useState(() => conjureCopyDefaultNameDefault(project.name)),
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
  const tmp14 = onRemixed(shareTicket[10])();
  const height = tmp14.height;
  let num = 0;
  ({ ref, onLayout } = tmp14);
  if (undefined !== height) {
    num = height;
  }
  const tmp15Result = c12(num);
  items = [project, shareTicket];
  memo = obj.useMemo(() => ConjureRemix.createConjureRemix(project, undefined, shareTicket), items);
  const items1 = [memo];
  const effect = obj.useEffect(() => () => memo.dismiss(), items1);
  const intl = project(tmp2[12]).intl;
  const stringResult = intl.string(onRemixed(tmp2[13])["maL0+X"]);
  c12 = stringResult;
  const intl2 = project(tmp2[12]).intl;
  stringResult1 = intl2.string(tmp(tmp2[13])["0Vceid"]);
  const intl3 = project(tmp2[12]).intl;
  const stringResult2 = intl3.string(onRemixed(tmp2[13])["pgbZu+"]);
  id = undefined;
  if (destinationGuild != null) {
    id = destinationGuild.id;
  }
  if (id == null) {
    id = null;
  }
  const tmp12 = setDestination(noop.useState(null), 2);
  let result = project(tmp2[14]).conjureCopyKeepsUpdates(project, id, "copy" === tmp5);
  c15 = result;
  let tmp25 = 0 === tmp(tmp2[15])();
  if (tmp25) {
    tmp25 = !tmp8;
  }
  if (tmp25) {
    tmp25 = !tmp9[0];
  }
  const tmp19Result = project(tmp2[14]);
  const tmp26 = project(tmp2[11]).isValidCopyName(str2) && !tmp25;
  closure_16 = tmp26;
  if (tmp13 == null) {
    let stringResult3 = null;
    if (tmp25) {
      const intl4 = tmp19(tmp2[12]).intl;
      stringResult3 = intl4.string(tmp(tmp2[13])["lh+h/p"]);
    }
  }
  const intl5 = tmp19(tmp2[12]).intl;
  const items2 = [id, stringResult, guilds, stringResult1, setDestination];
  const tmp19Result2 = project(tmp2[11]);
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
      return setDestination(project(shareTicket[8]).CONJURE_REMIX_LIBRARY);
    };
    obj3.otherOption = obj4;
    obj2.content = React5(tmp, obj3);
    obj.showActionSheet(obj2);
  }, items2);
  const items3 = [tmp26, id, result, str2, onRemixed, project, memo];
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
            let num10 = 1;
            if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              onRemixed = tmp5;
              closure_129_0 = undefined;
              closure_129_1 = undefined;
              let projectId;
              let guildId;
              closure_129_4 = undefined;
              let tmp88 = closure_16;
              if (closure_16) {
                guild(true);
                _undefined(null);
                closure_129_0 = null;
                if (c15) {
                  const obj7 = { name: str2, copy: true };
                  let obj10 = obj7;
                } else {
                  obj10 = { name: str2 };
                }
                memo.confirm(id, obj10, (arg0, arg1) => {
                  let tmp = closure_2_15;
                  if (closure_2_15) {
                    tmp = null != arg1;
                  }
                  if (!tmp) {
                    closure_0 = arg0;
                    onRemixed(shareTicket[16]).hideActionSheet(c10);
                    closure_1(arg0, arg1);
                    const obj = onRemixed(shareTicket[16]);
                  }
                });
                c3 = num10;
                c4 = num10;
              }
            }
          } else {
            num10 = 1;
            if (1 === tmp5) {
              if (arg0 === num10) {
                c4 = 3;
                throw value;
              } else if (arg0 === 2) {
                c4 = 3;
                const obj11 = { value, done: true };
                return obj11;
              } else {
                closure_129_1 = value;
                tmp88 = null;
                if (null != closure_129_1) {
                  if (closure_129_1.ok) {
                    const result = _var(tmp2[14]).sendConjureCopyFirstMessage(
                      closure_130_0,
                      closure_129_1.projectId,
                      closure_130_14,
                    );
                    const obj3 = _var(tmp2[14]);
                  }
                  if (tmp88 != closure_129_0) {
                    if (closure_129_1.ok) {
                      c4 = 3;
                      return { value: "JSON", done: "JSON" };
                    } else {
                      _var(tmp2[20]).presentError(closure_129_1.message);
                      if (!closure_129_1.kept) {
                        const conjureProjectLeave = _var(tmp2[21]).requestConjureProjectLeave(closure_129_0, {
                          type: "remix_not_created",
                        });
                        const obj9 = _var(tmp2[21]);
                      }
                      c4 = 3;
                      const obj12 = { value: undefined, done: true };
                      return obj12;
                    }
                  } else if (closure_129_1.ok) {
                    projectId = closure_129_1.projectId;
                    guildId = closure_129_1.guildId;
                    guild = guild.getGuild(guildId);
                    let name;
                    if (guild != tmp88) {
                      name = guild.name;
                    }
                    _var = name;
                    if (name == tmp88) {
                      _var = "";
                    }
                    closure_130_9(_var);
                    c3 = 2;
                    c4 = num10;
                    const obj13 = { value: _var(tmp2[22]).publishConjureCopy(projectId, guildId), done: false };
                    return obj13;
                  } else {
                    closure_130_10(closure_129_1.message);
                    closure_130_8(closure_129_1.kept);
                    closure_130_7(false);
                    c4 = 3;
                    const obj14 = { value: undefined, done: true };
                    return obj14;
                  }
                }
              }
            } else if (arg0 === num10) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              const obj15 = { value, done: true };
              return obj15;
            } else {
              closure_129_4 = value;
              tmp88 = closure_129_4;
              if (null != closure_129_4) {
                onRemixed(tmp2[16]).hideActionSheet(closure_1_10);
                const obj16 = onRemixed(tmp2[16]);
                _var(tmp2[22]).openConjureCopy(guildId, closure_129_4.appChannelId);
                c4 = 3;
                let obj = { value: undefined, done: true };
                return obj;
              }
            }
            onRemixed(tmp2[16]).hideActionSheet(closure_1_10);
            closure_130_1(projectId, guildId);
            const obj5 = onRemixed(tmp2[16]);
          }
          c4 = 3;
        } catch (tmp82) {
          c4 = tmp;
          throw tmp82;
        }
      }
    }),
    items3,
  );
  let obj2 = { startExpanded: true, keyboardShouldPersistTaps: "handled", header: null, footer: null, children: null };
  let obj3 = { title: null, subtitle: null };
  const intl6 = tmp19(tmp2[12]).intl;
  obj3.title = intl6.formatToPlainString(onRemixed(tmp2[13]).vU1gB6, { projectName: project.name });
  const intl7 = tmp19(tmp2[12]).intl;
  obj3.subtitle = intl7.string(onRemixed(tmp2[13]).PrV2rD);
  obj2.header = closure_8(project(tmp2[24]).BottomSheetTitleHeader, obj3);
  let obj5 = { style: tmp15Result.footer, ref, onLayout, children: null };
  const obj6 = { bottom: true, style: tmp15Result.footerBody, children: null };
  let tmp31Result = null;
  if (null != tmp13) {
    let obj7 = { accessibilityRole: "alert", children: null };
    const obj8 = { variant: "body-xs/normal", color: "text-feedback-critical", children: tmp13 };
    obj7.children = tmp31(tmp19(tmp2[26]).Text, obj8);
    tmp31Result = tmp31(tmp32, obj7);
  }
  const items4 = [tmp31Result, ,];
  let tmp31Result3 = null;
  if (null != tmp11) {
    let obj9 = { accessibilityLiveRegion: "polite", children: null };
    let obj10 = { variant: "body-xs/normal", color: "text-muted", children: null };
    const intl8 = tmp19(tmp2[12]).intl;
    let obj11 = { projectName: str2.trim(), server: tmp11 };
    obj10.children = intl8.formatToPlainString(tmp(tmp2[13]).O25g5n, obj11);
    obj9.children = tmp31(tmp19(tmp2[26]).Text, obj10);
    tmp31Result3 = tmp31(tmp32, obj9);
  }
  items4[1] = tmp31Result3;
  let obj4 = { projectName: project.name };
  const stringResult4 = intl5.string(onRemixed(tmp2[13]).XWgAfc);
  items4[2] = closure_8(project(tmp2[27]).Button, {
    variant: "primary",
    size: "md",
    text: intl5.string(onRemixed(tmp2[13]).XWgAfc),
    loading: tmp8,
    disabled: !tmp26,
    onPress: callback1,
  });
  obj6.children = items4;
  obj5.children = c9(project(tmp2[25]).SafeAreaPaddingView, obj6);
  obj2.footer = closure_8(str2, obj5);
  let obj13 = { style: tmp15Result.list, children: null };
  let obj14 = { label: null, value: null, onChange: null, maxLength: null, disabled: null };
  const intl9 = tmp19(tmp2[12]).intl;
  obj14.label = intl9.string(onRemixed(tmp2[13])["7gI+sw"]);
  obj14.value = str2;
  obj14.onChange = tmp6[1];
  obj14.maxLength = project(tmp2[29]).MAX_PROJECT_NAME_LENGTH;
  obj14.disabled = tmp8;
  const items5 = [closure_8(project(tmp2[28]).TextInput, obj14), ,];
  let obj15 = { title: stringResult, hasIcons: true, children: null };
  if (null != destinationGuild) {
    let obj16 = { guild: destinationGuild, size: tmp19(tmp2[32]).GuildIconSizes.SMALL_32 };
    let tmp31Result4 = tmp31(tmp(tmp2[32]), obj16);
    const tmpResult = tmp(tmp2[32]);
  } else {
    const obj17 = { IconComponent: tmp19(tmp2[19]).AppsIcon };
    tmp31Result4 = tmp31(tmp19(tmp2[18]).TableRowIcon, obj17);
  }
  const obj18 = { icon: tmp31Result4, label: null, labelLineClamp: 1, arrow: true, disabled: null, onPress: null };
  let name;
  if (destinationGuild != null) {
    name = destinationGuild.name;
  }
  if (name == null) {
    name = stringResult1;
  }
  obj18.label = name;
  obj18.disabled = tmp8;
  obj18.onPress = callback;
  obj15.children = closure_8(project(tmp2[31]).TableRow, obj18);
  items5[1] = closure_8(project(tmp2[30]).TableRowGroup, obj15);
  const obj19 = {
    title: stringResult2,
    hasIcons: true,
    value: null,
    onChange: null,
    accessibilityLabel: null,
    children: null,
  };
  let str3 = "remix";
  if (result) {
    str3 = "copy";
  }
  obj19.value = str3;
  obj19.onChange = function onChange(arg0) {
    return _undefined(arg0);
  };
  obj19.accessibilityLabel = stringResult2;
  const obj20 = { value: "copy", icon: null, label: null, subLabel: null, disabled: null };
  let obj12 = {
    variant: "primary",
    size: "md",
    text: intl5.string(onRemixed(tmp2[13]).XWgAfc),
    loading: tmp8,
    disabled: !tmp26,
    onPress: callback1,
  };
  obj20.icon = closure_8(project(tmp2[18]).TableRowIcon, { IconComponent: project(tmp2[35]).CopyIcon });
  const intl10 = tmp19(tmp2[12]).intl;
  obj20.label = intl10.string(onRemixed(tmp2[13]).sx5jYE);
  const intl11 = tmp19(tmp2[12]).intl;
  obj20.subLabel = intl11.string(onRemixed(tmp2[13])["S+Fcvd"]);
  let changesType = tmp8;
  if (!tmp8) {
    changesType = tmp3.changesType;
  }
  obj20.disabled = changesType;
  const items6 = [closure_8(project(tmp2[34]).TableRadioRow, obj20)];
  const obj22 = { value: "remix", icon: null, label: null, subLabel: null, disabled: null };
  const obj21 = { IconComponent: project(tmp2[35]).CopyIcon };
  obj22.icon = closure_8(project(tmp2[18]).TableRowIcon, { IconComponent: project(tmp2[36]).MagicWandIcon });
  const intl12 = tmp19(tmp2[12]).intl;
  obj22.label = intl12.string(onRemixed(tmp2[13]).ZdvGpk);
  const intl13 = tmp19(tmp2[12]).intl;
  obj22.subLabel = intl13.string(onRemixed(tmp2[13]).EIh4da);
  obj22.disabled = tmp8;
  items6[1] = closure_8(project(tmp2[34]).TableRadioRow, obj22);
  obj19.children = items6;
  items5[2] = c9(project(tmp2[33]).TableRadioGroup, obj19);
  obj13.children = items5;
  obj2.children = c9(str2, obj13);
  return closure_8(project(tmp2[23]).ActionSheet, obj2);
}
export const CONJURE_REMIX_SHEET_KEY = "ConjureRemixSheet";
