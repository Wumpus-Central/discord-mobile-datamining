// discord_app/modules/conjure/settings/native/useConjureAppSettingsForm.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef4451 from "../../intl/ConjureUntranslated.messages.js";
import ActionSheetActionCreators from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import ChannelPickerActionSheetDefault from "../../../channel/native/ChannelPickerActionSheet.tsx";
import conjureSettingValues from "../conjureSettingValues.tsx";
import useConjureSettingPickerOptions from "../useConjureSettingPickerOptions.tsx";
import conjureSetupForm from "../conjureSetupForm.tsx";
import ConjureGuildPickerSheetDefault from "../../guild_pickers/native/ConjureGuildPickerSheet.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import GuildChannelStore from "../../../../stores/GuildChannelStore.tsx";
import GuildStore from "../../../../stores/GuildStore.tsx";
import RelationshipStore from "../../../../stores/RelationshipStore.tsx";
import UserStore from "../../../../stores/UserStore.tsx";
import ConjureSettingsStore from "../ConjureSettingsStore.tsx";

require = fn;
function ConjureChannelSettingRow(def) {
  ({ projectId, isPreview, guildId } = def);
  def = def.def;
  ({ hint, value } = def);
  dependencyMap = value;
  const onChange = def.onChange;
  c4 = undefined;
  let found;
  ({ shortLinks, disabled, fallback } = def);
  const tmp = closure_16();
  items = [GuildChannelStore];
  const items1 = [guildId];
  const stateFromStores = guildId(504).useStateFromStores(
    items,
    () => {
      channels = null;
      if (null != guildId) {
        channels = GuildChannelStore.getChannels(tmp);
      }
      return channels;
    },
    items1,
  );
  const items2 = [value];
  const memo = found.useMemo(() => useConjureSettingPickerOptions.conjureSettingPickedIds(value), items2);
  guildId(19300);
  if (null != guildId) {
    if (null != stateFromStores) {
      const result = guildId(7807).conjureSettingChannels(stateFromStores, def.channel_filter);
      c4 = result;
      found = result.find((id) => id.id === value);
      if (found == null) {
        found = null;
      }
      let obj2 = { style: tmp.linkedField, children: null };
      let obj3 = { label: def.label, subLabel: null, arrow: true, disabled: null, trailing: null, onPress: null };
      let tmp11Result;
      if (null != hint) {
        let obj4 = {
          variant: "body-xs/medium",
          color: "text-subtle",
          children: guildId(19305).conjureLinkedNodes(hint, "body-xs/medium", shortLinks),
        };
        tmp11Result = closure_12(guildId(5831).Text, obj4);
        const tmp2Result3 = guildId(19305);
      }
      obj3.subLabel = tmp11Result;
      obj3.disabled = disabled;
      if (null != found) {
        const tmp2Result4 = guildId(5927);
        let channelName = tmp2Result4.computeChannelName(found, UserStore, RelationshipStore, true);
      } else {
        let intl = guildId(1114).intl;
        channelName = intl.string(def(4451).iZIF9m);
      }
      const obj5 = { hasIcons: false, children: null };
      const obj6 = { text: channelName };
      obj3.trailing = closure_12(guildId(6942).TableRowTrailingText, obj6);
      obj3.onPress = function onPress() {
        const obj2 = { content: null, key: "ConjureSettingsChannelSheet", stackingBehavior: "stack" };
        const obj3 = {
          header: { title: def.label },
          guild: null,
          channels: null,
          selectedChannel: null,
          noChannelOptionLabel: null,
          onSelect: null,
        };
        const obj = ActionSheetActionCreators;
        const obj4 = { title: def.label };
        obj3.guild = GuildStore.getGuild(guildId);
        obj3.channels = channels;
        obj3.selectedChannel = found;
        const intl = util.intl;
        obj3.noChannelOptionLabel = intl.string(_modDef4451["jtBVV+"]);
        obj3.onSelect = function onSelect(id) {
          let str;
          if (id != null) {
            str = id.id;
          }
          if (str == null) {
            str = "";
          }
          return onChange(str);
        };
        obj2.content = application_id(ChannelPickerActionSheetDefault, obj3);
        obj.showActionSheet(obj2);
      };
      obj5.children = closure_12(guildId(6927).TableRow, obj3);
      const items3 = [closure_12(guildId(7018).TableRowGroup, obj5)];
      let tmp11Result2 = null;
      if (tmp7) {
        const obj7 = { variant: "body-xs/normal", color: "text-feedback-warning", children: null };
        const intl2 = guildId(1114).intl;
        obj7.children = intl2.string(def(4451).BudgU2);
        tmp11Result2 = closure_12(guildId(5831).Text, obj7);
      }
      items3[1] = tmp11Result2;
      obj2.children = items3;
      return closure_13(View, obj2);
    }
  }
  return fallback;
}
function ConjurePickerSettingRow(def) {
  ({ projectId, isPreview, guildId } = def);
  def = def.def;
  ({ hint, value } = def);
  dependencyMap = value;
  const onChange = def.onChange;
  noop = undefined;
  closure_6 = undefined;
  ({ shortLinks, disabled, fallback } = def);
  let tmp4 = def(19300)(guildId, def);
  items = [value];
  const memo = noop.useMemo(() => useConjureSettingPickerOptions.conjureSettingPickedIds(value), items);
  const tmp = closure_16();
  let tmp6 = null;
  if ("channel" === def.type) {
    tmp6 = guildId;
  }
  let tmp7 = memo;
  if ("channel" !== def.type) {
    tmp7 = closure_15;
  }
  const conjureChannelBotAccessWarning = guildId(19300).useConjureChannelBotAccessWarning(
    projectId,
    tmp6,
    isPreview,
    tmp7,
  );
  let obj = guildId(19300);
  let tmp9 = null;
  if ("user" === def.type) {
    tmp9 = guildId;
  }
  const conjureMemberRequests = guildId(19288).useConjureMemberRequests(tmp9, memo);
  if (null != guildId) {
    if (null != tmp4) {
      const withSavedPicksResult = guildId(19300).withSavedPicks(tmp4, value, (id) => ({ id, label: id }));
      noop = withSavedPicksResult;
      closure_6 = tmp18;
      if (true === def.multiple) {
        const intl2 = guildId(1114).intl;
        let obj2 = { count: memo.length };
        let formatToPlainStringResult = intl2.formatToPlainString(tmp2(4451)["LPs/Pv"], obj2);
      } else {
        const found = withSavedPicksResult.find((id) => id.id === memo[0]);
        formatToPlainStringResult = undefined;
        if (found != null) {
          formatToPlainStringResult = found.label;
        }
        if (formatToPlainStringResult == null) {
          const intl = guildId(1114).intl;
          formatToPlainStringResult = intl.string(tmp2(4451).rn7w7I);
        }
      }
      let obj3 = { style: tmp.linkedField, children: null };
      const obj4 = { label: def.label, subLabel: null, arrow: true, disabled: null, trailing: null, onPress: null };
      let tmp15Result;
      if (null != hint) {
        const obj5 = {
          variant: "body-xs/medium",
          color: "text-subtle",
          children: guildId(19305).conjureLinkedNodes(hint, "body-xs/medium", shortLinks),
        };
        tmp15Result = closure_12(guildId(5831).Text, obj5);
        const tmp5Result4 = guildId(19305);
      }
      const obj6 = { hasIcons: false, children: null };
      obj4.subLabel = tmp15Result;
      obj4.disabled = disabled;
      const obj7 = { text: formatToPlainStringResult };
      obj4.trailing = closure_12(guildId(6942).TableRowTrailingText, obj7);
      obj4.onPress = function onPress() {
        const obj2 = {
          guildId,
          type: def.type,
          channelFilter: def.channel_filter,
          title: def.label,
          maxPicks: null,
          selected: null,
          onSubmit: null,
        };
        let num = 1;
        const obj = ActionSheetActionCreators;
        if (closure_6) {
          num = useConjureSettingPickerOptions.MAX_CONJURE_SETTING_PICKS;
        }
        const obj3 = { content: null, key: "ConjureSettingsPickerSheet", stackingBehavior: "stack" };
        obj2.maxPicks = num;
        obj2.selected = _undefined.filter((id) => memo.includes(id.id));
        obj2.onSubmit = function onSubmit(arr) {
          const mapped = arr.map((id) => id.id);
          let tmp3 = mapped;
          if (!closure_1_6) {
            let str = mapped[0];
            if (str == null) {
              str = "";
            }
            tmp3 = str;
          }
          onChange(tmp3);
        };
        obj3.content = application_id(ConjureGuildPickerSheetDefault, obj2);
        obj.showActionSheet(obj3);
      };
      obj6.children = closure_12(guildId(6927).TableRow, obj4);
      const items1 = [closure_12(guildId(7018).TableRowGroup, obj6)];
      let tmp15Result2 = null;
      if (conjureChannelBotAccessWarning) {
        const obj8 = { variant: "body-xs/normal", color: "text-feedback-warning", children: null };
        const intl3 = guildId(1114).intl;
        obj8.children = intl3.string(tmp2(4451).BudgU2);
        tmp15Result2 = closure_12(guildId(5831).Text, obj8);
      }
      items1[1] = tmp15Result2;
      obj3.children = items1;
      return closure_13(closure_6, obj3);
    }
  }
  return fallback;
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_12, jsxs: map1, Fragment: closure_14 } = jsxProd);
let closure_15 = [];
const createStyles = fn(5310);
let obj2 = {
  linkedField: { gap: nativeDefault.space.PX_4 },
  setupField: null,
  section: null,
  setupForm: null,
  sectionHeader: null,
  secretRow: null,
  secretRowInfo: null,
};
let obj3 = { gap: nativeDefault.space.PX_4 };
obj2.setupField = { gap: nativeDefault.space.PX_8 };
let obj4 = { gap: nativeDefault.space.PX_8 };
obj2.section = { gap: nativeDefault.space.PX_16 };
let obj5 = { gap: nativeDefault.space.PX_16 };
obj2.setupForm = { gap: nativeDefault.space.PX_24 };
let obj6 = { gap: nativeDefault.space.PX_24 };
obj2.sectionHeader = { gap: nativeDefault.space.PX_4 };
let obj7 = { gap: nativeDefault.space.PX_4 };
obj2.secretRow = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  gap: nativeDefault.space.PX_8,
};
let obj8 = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  gap: nativeDefault.space.PX_8,
};
obj2.secretRowInfo = { flex: 1, gap: nativeDefault.space.PX_4 };
let closure_16 = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/settings/native/useConjureAppSettingsForm.tsx");

export default function useConjureAppSettingsForm(projectId) {
  projectId = projectId.projectId;
  ({ note, notifyAgent } = projectId);
  if (notifyAgent === undefined) {
    notifyAgent = false;
  }
  const onSaved = projectId.onSaved;
  let flag = projectId.isPreview;
  if (flag === undefined) {
    flag = false;
  }
  const onInputFocusChange = projectId.onInputFocusChange;
  let first1;
  c13 = undefined;
  c14 = undefined;
  closure_16 = undefined;
  c17 = undefined;
  c18 = undefined;
  c19 = undefined;
  c20 = undefined;
  c21 = undefined;
  c22 = undefined;
  c23 = undefined;
  c24 = undefined;
  c25 = undefined;
  closure_33 = undefined;
  closure_34 = undefined;
  let memo2;
  let result2;
  let key;
  c39 = undefined;
  closure_40 = undefined;
  function draftErrorOf(found6) {
    let result = null;
    if (closure_32) {
      result = conjureSetupForm.conjureSettingDraftError(found6, first[found6.key]);
    }
    if (null != result) {
      if ("min" === result.kind) {
        const intl3 = util.intl;
        const obj2 = { min: result.min };
        let formatToPlainStringResult = intl3.formatToPlainString(_modDef4451.kDApFd, obj2);
      } else if ("max" === result.kind) {
        const intl2 = util.intl;
        const obj3 = { max: result.max };
        formatToPlainStringResult = intl2.formatToPlainString(_modDef4451["5ft/Ii"], obj3);
      } else {
        const intl = util.intl;
        formatToPlainStringResult = intl.string(_modDef4451["0A2STI"]);
      }
      return formatToPlainStringResult;
    }
  }
  function hintFor(def) {
    let hint;
    if (def != null) {
      hint = def.hint;
    }
    let hint1;
    if (null != hint) {
      if ("" !== def.hint) {
        hint1 = def.hint;
      }
    }
    items = [hint1, ,];
    let requires_rebuild;
    if (def != null) {
      requires_rebuild = def.requires_rebuild;
    }
    let stringResult;
    if (true === requires_rebuild) {
      const intl = projectId(onSaved[16]).intl;
      stringResult = intl.string(notifyAgent(onSaved[17])["4kCM6H"]);
    }
    items[1] = stringResult;
    let type;
    if (def != null) {
      type = def.type;
    }
    let formatToPlainStringResult;
    if ("secret" === type) {
      if (null != def.hosts) {
        if (def.hosts.length > 0) {
          const intl2 = projectId(onSaved[16]).intl;
          const obj = { hosts: null };
          const hosts = def.hosts;
          obj.hosts = hosts.join(", ");
          formatToPlainStringResult = intl2.formatToPlainString(notifyAgent(onSaved[17]).Ww9HFO, obj);
        }
      }
    }
    items[2] = formatToPlainStringResult;
    found = items.filter((item) => null != item);
    let joined;
    if (0 !== found.length) {
      joined = found.join(" ");
    }
    return joined;
  }
  function renderValueSetting(found) {
    projectId = found;
    let tmp = hintFor(found);
    if ("select" === found.type) {
      if (true === found.multiple) {
        items = first[found.key];
        if (items == null) {
          let tmp61;
          if (stateFromStores != null) {
            tmp61 = stateFromStores.values[found.key];
          }
          items = tmp61;
        }
        const _Array = Array;
        if (!Array.isArray(items)) {
          items = [];
        }
        const obj2 = { title: found.label, description: null, hasIcons: false, children: null };
        let conjureLinkedNodesResult;
        if (null != tmp) {
          conjureLinkedNodesResult = projectId(onSaved[24]).conjureLinkedNodes(tmp, "body-sm/normal", shortLinks);
          const tmp64Result = projectId(onSaved[24]);
        }
        obj2.description = conjureLinkedNodesResult;
        let options1 = found.options;
        if (options1 == null) {
          options1 = [];
        }
        obj2.children = options1.map((label) =>
          closure_12(
            projectId(onSaved[25]).TableCheckboxRow,
            {
              label: label.label,
              checked: items.includes(label.value),
              disabled,
              onPress(arg0) {
                if (arg0) {
                  items = [];
                  items[HermesBuiltin.arraySpread(arr, 0)] = label.value;
                  found = items;
                } else {
                  found = arr.filter((item) => item !== found.value);
                }
                c17(false);
                c23((arg0) => {
                  let tmp = null;
                  if (arg0 !== key) {
                    tmp = arg0;
                  }
                  return tmp;
                });
                closure_10((arg0) => {
                  const obj = {};
                  const merged = Object.assign(arg0);
                  obj[key] = found;
                  return obj;
                });
              },
            },
            label.value,
          ),
        );
        return closure_12(projectId(onSaved[23]).TableRowGroup, obj2, key);
      }
    }
    if ("select" === found.type) {
      let tmp50 = first[found.key];
      if (tmp50 == null) {
        let tmp52;
        if (stateFromStores != null) {
          tmp52 = stateFromStores.values[found.key];
        }
        tmp50 = tmp52;
      }
      let tmp56;
      if (typeof tmp50 === "string") {
        tmp56 = tmp50;
      }
      const obj3 = {
        hasIcons: false,
        defaultValue: tmp56,
        onChange(arg0) {
          closure_0 = arg0;
          c17(false);
          c23((arg0) => {
            let tmp = null;
            if (arg0 !== key) {
              tmp = arg0;
            }
            return tmp;
          });
          closure_10((arg0) => {
            const obj = {};
            const merged = Object.assign(arg0);
            obj[key] = found;
            return obj;
          });
        },
        title: found.label,
        description: null,
        accessibilityLabel: null,
        children: null,
      };
      let conjureLinkedNodesResult1;
      if (null != tmp) {
        conjureLinkedNodesResult1 = projectId(onSaved[24]).conjureLinkedNodes(tmp, "body-sm/normal", shortLinks);
        const tmp54Result = projectId(onSaved[24]);
      }
      obj3.description = conjureLinkedNodesResult1;
      ({ label: obj8.accessibilityLabel, options } = found);
      if (options == null) {
        options = [];
      }
      obj3.children = options.map((label) =>
        closure_1_12(closure_0(onSaved[27]).TableRadioRow, { label: label.label, value: label.value }, label.value),
      );
      return closure_12(projectId(onSaved[26]).TableRadioGroup, obj3, key);
    } else {
      if ("checkbox" === found.type) {
        const obj4 = { label: found.label, subLabel: null, checked: null, disabled: null, onPress: null };
        let tmp39Result;
        if (null != tmp) {
          const obj5 = {
            variant: "body-xs/medium",
            color: "text-subtle",
            children: tmp40(onSaved[24]).conjureLinkedNodes(tmp, "body-xs/medium", tmp42),
          };
          tmp39Result = closure_12(tmp40(onSaved[33]).Text, obj5);
          const tmp40Result = tmp40(onSaved[24]);
        }
        obj4.subLabel = tmp39Result;
        let tmp46 = first[found.key];
        if (tmp46 == null) {
          let tmp47;
          if (stateFromStores != null) {
            tmp47 = stateFromStores.values[found.key];
          }
          tmp46 = tmp47;
        }
        const obj6 = { hasIcons: false, children: null };
        obj4.checked = true === tmp46;
        obj4.disabled = first2;
        obj4.onPress = function onPress(arg0) {
          closure_0 = arg0;
          c17(false);
          c23((arg0) => {
            let tmp = null;
            if (arg0 !== key) {
              tmp = arg0;
            }
            return tmp;
          });
          closure_10((arg0) => {
            const obj = {};
            const merged = Object.assign(arg0);
            obj[key] = found;
            return obj;
          });
        };
        obj6.children = closure_12(projectId(onSaved[25]).TableCheckboxRow, obj4);
        let tmp39Result1 = closure_12(projectId(onSaved[23]).TableRowGroup, obj6, key);
      } else if ("game" === found.type) {
        const obj7 = {
          def: found,
          hint: tmp,
          shortLinks,
          value: null,
          pickingEmpty: null,
          disabled: null,
          onChange: null,
          onPickingEmptyChange: null,
        };
        let tmp34 = first[found.key];
        if (tmp34 == null) {
          let tmp36;
          if (stateFromStores != null) {
            tmp36 = stateFromStores.values[found.key];
          }
          tmp34 = tmp36;
        }
        obj7.value = tmp34;
        obj7.pickingEmpty = true === _undefined3[found.key];
        obj7.disabled = first2;
        obj7.onChange = function onChange(arg0) {
          closure_0 = arg0;
          c17(false);
          c23((arg0) => {
            let tmp = null;
            if (arg0 !== key) {
              tmp = arg0;
            }
            return tmp;
          });
          closure_10((arg0) => {
            const obj = {};
            const merged = Object.assign(arg0);
            obj[key] = found;
            return obj;
          });
        };
        obj7.onPickingEmptyChange = function onPickingEmptyChange(arg0) {
          return closure_26(closure_0.key, arg0);
        };
        tmp39Result1 = closure_12(notifyAgent(onSaved[28]), obj7, found.key);
        const tmp31 = notifyAgent(onSaved[28]);
      } else {
        if ("role" !== found.type) {
          if ("user" !== found.type) {
            if ("channel" === found.type) {
              let obj = {
                projectId,
                isPreview: flag,
                guildId,
                def: found,
                hint: tmp,
                shortLinks,
                value: null,
                disabled: null,
                onChange: null,
                fallback: null,
              };
              let tmp11 = first[found.key];
              if (tmp11 == null) {
                let tmp13;
                if (stateFromStores != null) {
                  tmp13 = stateFromStores.values[found.key];
                }
                tmp11 = tmp13;
              }
              obj.value = tmp11;
              obj.disabled = first2;
              obj.onChange = function onChange(arg0) {
                closure_0 = arg0;
                c17(false);
                c23((arg0) => {
                  let tmp = null;
                  if (arg0 !== key) {
                    tmp = arg0;
                  }
                  return tmp;
                });
                closure_10((arg0) => {
                  const obj = {};
                  const merged = Object.assign(arg0);
                  obj[key] = found;
                  return obj;
                });
              };
              obj.fallback = renderTextSetting(found, tmp);
              tmp39Result1 = closure_12(c17, obj, key);
            } else {
              tmp39Result1 = renderTextSetting(found, tmp);
            }
          }
        }
        const obj9 = {
          projectId,
          isPreview: flag,
          guildId,
          def: found,
          hint: tmp,
          shortLinks,
          value: null,
          disabled: null,
          onChange: null,
          fallback: null,
        };
        let tmp23 = first[found.key];
        if (tmp23 == null) {
          let tmp25;
          if (stateFromStores != null) {
            tmp25 = stateFromStores.values[found.key];
          }
          tmp23 = tmp25;
        }
        obj9.value = tmp23;
        obj9.disabled = first2;
        obj9.onChange = function onChange(arg0) {
          closure_0 = arg0;
          c17(false);
          c23((arg0) => {
            let tmp = null;
            if (arg0 !== key) {
              tmp = arg0;
            }
            return tmp;
          });
          closure_10((arg0) => {
            const obj = {};
            const merged = Object.assign(arg0);
            obj[key] = found;
            return obj;
          });
        };
        obj9.fallback = renderTextSetting(found, tmp);
        tmp39Result1 = closure_12(c18, obj9, key);
      }
      return tmp39Result1;
    }
  }
  function renderTextSetting(key, description) {
    key = key.key;
    let obj = first[key.key];
    if (obj == null) {
      let tmp;
      if (stateFromStores != null) {
        tmp = stateFromStores.values[key.key];
      }
      obj = tmp;
    }
    if (closure_32) {
      const obj2 = {
        accessibilityLabel: projectId(onSaved[29]).conjureFieldAccessibilityLabel(key.label, true !== key.required),
        accessibilityHint: key.hint,
        required: true === key.required,
        description: null,
        onChange: null,
        onFocus: null,
        onBlur: null,
        disabled: null,
      };
      let stringResult;
      if (true === key.requires_rebuild) {
        const intl3 = projectId(onSaved[16]).intl;
        stringResult = intl3.string(notifyAgent(onSaved[17])["4kCM6H"]);
      }
      obj2.description = stringResult;
      obj2.onChange = function onChange(arg0) {
        key = arg0;
        c17(false);
        key = key.key;
        c23((arg0) => {
          let tmp = null;
          if (arg0 !== key) {
            tmp = arg0;
          }
          return tmp;
        });
        closure_10((arg0) => {
          const obj = {};
          const merged = Object.assign(arg0);
          obj[key] = found;
          return obj;
        });
      };
      obj2.onFocus = onFocus;
      obj2.onBlur = onBlur;
      obj2.disabled = first2;
      const obj3 = { style: closure_5.setupField, children: null };
      const obj4 = { label: null, help: null, optional: null };
      ({ label: obj7.label, hint: obj7.help } = key);
      obj4.optional = true !== key.required;
      items = [closure_12(notifyAgent(onSaved[29]), obj4)];
      if (true === key.multiline) {
        const obj6 = {};
        const merged = Object.assign(obj2);
        let str12 = "";
        if (typeof obj === "string") {
          str12 = obj;
        }
        obj6.value = str12;
        let tmp73Result = closure_12(projectId(onSaved[30]).TextArea, obj6);
      } else {
        const obj8 = {};
        const merged1 = Object.assign(obj2);
        obj8.autoComplete = "off";
        obj8.autoCapitalize = "none";
        obj8.autoCorrect = false;
        let tmp55;
        if ("number" === key.type) {
          let str8 = "numbers-and-punctuation";
          if (null != key.min) {
            str8 = "numbers-and-punctuation";
            if (key.min >= 0) {
              if (null == key.step) {
                let str9 = "number-pad";
              } else {
                const _Number2 = Number;
                str9 = "decimal-pad";
              }
              str8 = str9;
            }
          }
          tmp55 = str8;
        }
        obj8.keyboardType = tmp55;
        let tmp57;
        if (c20) {
          tmp57 = draftErrorOf(key);
        }
        obj8.errorMessage = tmp57;
        const _Array2 = Array;
        if (Array.isArray(obj)) {
          let str10 = obj.join(", ");
        } else {
          str10 = "";
          if (null != obj) {
            const _String2 = String;
            str10 = String(obj);
          }
        }
        obj8.value = str10;
        tmp73Result = closure_12(projectId(onSaved[31]).TextInput, obj8);
      }
      items[1] = tmp73Result;
      obj3.children = items;
      return _undefined(onFocus, obj3, key);
    } else {
      if (true === key.multiline) {
        const obj9 = {
          label: key.label,
          description,
          errorMessage: null,
          value: null,
          onChange: null,
          onFocus: null,
          onBlur: null,
          disabled: null,
        };
        let stringResult1;
        if (c18) {
          if (closure_33.includes(key3)) {
            const intl2 = projectId(onSaved[16]).intl;
            stringResult1 = intl2.string(notifyAgent(onSaved[17])["PW1+MY"]);
          }
        }
        obj9.errorMessage = stringResult1;
        let str6 = "";
        if (typeof obj === "string") {
          str6 = obj;
        }
        obj9.value = str6;
        obj9.onChange = function onChange(arg0) {
          key = arg0;
          c17(false);
          key = key.key;
          c23((arg0) => {
            let tmp = null;
            if (arg0 !== key) {
              tmp = arg0;
            }
            return tmp;
          });
          closure_10((arg0) => {
            const obj = {};
            const merged = Object.assign(arg0);
            obj[key] = found;
            return obj;
          });
        };
        obj9.onFocus = onFocus;
        obj9.onBlur = onBlur;
        obj9.disabled = first2;
        let tmp67Result = closure_12(projectId(onSaved[30]).TextArea, obj9, key);
        key3 = key.key;
      } else {
        const obj10 = { style: closure_5.linkedField, children: null };
        const obj11 = {
          label: key.label,
          autoComplete: "off",
          autoCapitalize: "none",
          autoCorrect: false,
          keyboardType: null,
          errorMessage: null,
          value: null,
          onChange: null,
          onFocus: null,
          onBlur: null,
          disabled: null,
        };
        let tmp4;
        if ("number" === key.type) {
          let str2 = "numbers-and-punctuation";
          if (null != key.min) {
            str2 = "numbers-and-punctuation";
            if (key.min >= 0) {
              if (null == key.step) {
                let str3 = "number-pad";
              } else {
                const _Number = Number;
                str3 = "decimal-pad";
              }
              str2 = str3;
            }
          }
          tmp4 = str2;
        }
        obj11.keyboardType = tmp4;
        let stringResult2;
        if (c18) {
          if (closure_33.includes(key2)) {
            const intl = projectId(onSaved[16]).intl;
            stringResult2 = intl.string(notifyAgent(onSaved[17])["PW1+MY"]);
          }
        }
        obj11.errorMessage = stringResult2;
        const _Array = Array;
        if (Array.isArray(obj)) {
          let str4 = obj.join(", ");
        } else {
          str4 = "";
          if (null != obj) {
            const _String = String;
            str4 = String(obj);
          }
        }
        obj11.value = str4;
        obj11.onChange = function onChange(arg0) {
          key = arg0;
          c17(false);
          key = key.key;
          c23((arg0) => {
            let tmp = null;
            if (arg0 !== key) {
              tmp = arg0;
            }
            return tmp;
          });
          closure_10((arg0) => {
            const obj = {};
            const merged = Object.assign(arg0);
            obj[key] = found;
            return obj;
          });
        };
        obj11.onFocus = onFocus;
        obj11.onBlur = onBlur;
        obj11.disabled = first2;
        const items1 = [closure_12(projectId(onSaved[31]).TextInput, obj11)];
        let tmp17 = null;
        if (null != description) {
          const obj20 = { text: description, variant: "body-xs/normal", color: "text-muted" };
          tmp17 = closure_12(notifyAgent(onSaved[24]), obj20);
        }
        items1[1] = tmp17;
        obj10.children = items1;
        tmp67Result = _undefined(onFocus, obj10, key);
        key2 = key.key;
      }
      return tmp67Result;
    }
  }
  function renderSecret(value) {
    closure_0 = value;
    const def = value.def;
    let label;
    if (def != null) {
      label = def.label;
    }
    if (label == null) {
      label = value.name;
    }
    if (closure_32) {
      const obj2 = {
        label,
        help: null,
        hosts: null,
        stored: null,
        replacing: null,
        onReplace: null,
        required: null,
        value: null,
        onChange: null,
        onFocus: null,
        onBlur: null,
        disabled: null,
      };
      const def2 = value.def;
      let hint;
      if (def2 != null) {
        hint = def2.hint;
      }
      obj2.help = hint;
      const def3 = value.def;
      let hosts;
      if (def3 != null) {
        hosts = def3.hosts;
      }
      obj2.hosts = hosts;
      obj2.stored = value.set;
      obj2.replacing = true === _undefined[value.name];
      obj2.onReplace = function onReplace() {
        return c14((arg0) => {
          const obj = {};
          const merged = Object.assign(arg0);
          obj[name.name] = true;
          return obj;
        });
      };
      const def4 = value.def;
      let required;
      if (def4 != null) {
        required = def4.required;
      }
      obj2.required = true === required;
      let str3 = first1[value.name];
      if (str3 == null) {
        str3 = "";
      }
      obj2.value = str3;
      obj2.onChange = function onChange(arg0) {
        const name = arg0;
        _undefined(false);
        closure_1_12((arg0) => {
          const obj = {};
          const merged = Object.assign(arg0);
          obj[name.name] = name;
          return obj;
        });
      };
      obj2.onFocus = onFocus;
      obj2.onBlur = onBlur;
      obj2.disabled = first2;
      return closure_12(notifyAgent(onSaved[32]), obj2, value.name);
    } else {
      const tmp3 = hintFor(value.def);
      if (value.set) {
        if (true !== _undefined[value.name]) {
          const obj3 = { style: closure_5.secretRow, children: null };
          const obj4 = { style: closure_5.secretRowInfo, children: null };
          const obj5 = { variant: "body-sm/medium", color: "text-default", children: label };
          items = [
            closure_12(projectId(onSaved[33]).Text, obj5),
            closure_12(projectId(onSaved[33]).Text, {
              variant: "body-sm/normal",
              color: "text-muted",
              children:
                "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022",
            }),
          ];
          let tmp35 = null;
          if (null != tmp3) {
            const obj6 = { text: tmp3, variant: "body-xs/normal", color: "text-muted" };
            tmp35 = closure_12(notifyAgent(onSaved[24]), obj6);
          }
          items[2] = tmp35;
          obj4.children = items;
          const items1 = [_undefined(onFocus, obj4)];
          const obj7 = {
            variant: "secondary",
            size: "sm",
            text: null,
            accessibilityLabel: null,
            disabled: null,
            onPress: null,
          };
          const intl2 = projectId(onSaved[16]).intl;
          obj7.text = intl2.string(notifyAgent(onSaved[17]).RsvBGf);
          const intl3 = projectId(onSaved[16]).intl;
          const obj8 = { label };
          obj7.accessibilityLabel = intl3.formatToPlainString(notifyAgent(onSaved[17]).WjoM7z, obj8);
          obj7.disabled = first2;
          obj7.onPress = function onPress() {
            return c14((arg0) => {
              const obj = {};
              const merged = Object.assign(arg0);
              obj[name.name] = true;
              return obj;
            });
          };
          items1[1] = closure_12(projectId(onSaved[34]).Button, obj7);
          obj3.children = items1;
          let tmp5Result = _undefined(onFocus, obj3, value.name);
        }
        return tmp5Result;
      }
      let obj = { style: closure_5.linkedField, children: null };
      const obj9 = {
        label,
        placeholder: null,
        secureTextEntry: true,
        autoComplete: "off",
        autoCapitalize: "none",
        autoCorrect: false,
        value: null,
        errorMessage: null,
        onChange: null,
        onFocus: null,
        onBlur: null,
        disabled: null,
      };
      let str;
      if (value.set) {
        str = "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022";
      }
      obj9.placeholder = str;
      let str2 = first1[value.name];
      if (str2 == null) {
        str2 = "";
      }
      obj9.value = str2;
      let name = value.name;
      let stringResult;
      if (c18) {
        if (closure_33.includes(name)) {
          const intl = projectId(onSaved[16]).intl;
          stringResult = intl.string(notifyAgent(onSaved[17])["PW1+MY"]);
        }
      }
      obj9.errorMessage = stringResult;
      obj9.onChange = function onChange(arg0) {
        const name = arg0;
        _undefined(false);
        closure_1_12((arg0) => {
          const obj = {};
          const merged = Object.assign(arg0);
          obj[name.name] = name;
          return obj;
        });
      };
      obj9.onFocus = onFocus;
      obj9.onBlur = onBlur;
      obj9.disabled = first2;
      const items2 = [closure_12(projectId(onSaved[31]).TextInput, obj9)];
      let tmp22 = null;
      if (null != tmp3) {
        const obj10 = { text: tmp3, variant: "body-xs/normal", color: "text-muted" };
        tmp22 = closure_12(notifyAgent(onSaved[24]), obj10);
      }
      items2[1] = tmp22;
      obj.children = items2;
      tmp5Result = _undefined(onFocus, obj, value.name);
    }
  }
  let tmp = closure_16();
  noop = tmp;
  items = [onInputFocusChange];
  const onFocus = noop.useCallback(() => {
    let tmpResult;
    if (onInputFocusChange != null) {
      tmpResult = tmp(true);
    }
    return tmpResult;
  }, items);
  let items1 = [onInputFocusChange];
  const onBlur = noop.useCallback(() => {
    let tmpResult;
    if (onInputFocusChange != null) {
      tmpResult = tmp(false);
    }
    return tmpResult;
  }, items1);
  let items2 = [first1];
  const stateFromStores = projectId(onSaved[12]).useStateFromStores(items2, () =>
    ConjureSettingsStore.getSettings(projectId),
  );
  let tmp5 = onInputFocusChange(noop.useState({}), 2);
  const values = tmp5[0];
  closure_10 = tmp5[1];
  const tmp7 = onInputFocusChange(noop.useState({}), 2);
  first1 = tmp7[0];
  closure_12 = tmp7[1];
  let obj2 = projectId(onSaved[12]);
  [c13, c14] = onInputFocusChange(noop.useState({}), 2);
  const tmp10 = onInputFocusChange(noop.useState(false), 2);
  const first2 = tmp10[0];
  closure_16 = tmp10[1];
  const tmp9 = onInputFocusChange(noop.useState({}), 2);
  [tmp13, c17] = onInputFocusChange(noop.useState(false), 2);
  const tmp12 = onInputFocusChange(noop.useState(false), 2);
  [c18, c19] = onInputFocusChange(noop.useState(false), 2);
  const tmp14 = onInputFocusChange(noop.useState(false), 2);
  [c20, c21] = onInputFocusChange(noop.useState(false), 2);
  const tmp15 = onInputFocusChange(noop.useState(false), 2);
  [c22, c23] = onInputFocusChange(noop.useState(null), 2);
  const tmp16 = onInputFocusChange(noop.useState(null), 2);
  [c24, c25] = onInputFocusChange(noop.useState({}), 2);
  closure_26 = noop.useCallback((arg0, arg1) => {
    closure_0 = arg0;
    closure_1 = arg1;
    _undefined4((arg0) => {
      let tmp3 = arg0;
      if (arg0[closure_0] !== closure_1) {
        const obj = {};
        const merged = Object.assign(arg0);
        obj[tmp] = tmp2;
        tmp3 = obj;
      }
      return tmp3;
    });
  }, []);
  const items3 = [stateFromStores];
  const memo = noop.useMemo(() => {
    let schema;
    if (stateFromStores != null) {
      schema = stateFromStores.schema;
    }
    if (schema == null) {
      schema = [];
    }
    return schema;
  }, items3);
  let tmp17 = onInputFocusChange(noop.useState({}), 2);
  const guildId = projectId(onSaved[13]).useConjureSettingsGuildId(projectId, flag);
  const items4 = [memo, stateFromStores];
  const memo1 = noop.useMemo(() => {
    let secrets;
    if (stateFromStores != null) {
      secrets = stateFromStores.secrets;
    }
    if (secrets == null) {
      secrets = [];
    }
    return secrets.map((item) => {
      const obj = {};
      const merged = Object.assign(item);
      obj.def = memo.find((key) => {
        let tmp = key.key === item.name;
        if (tmp) {
          tmp = "secret" === key.type;
        }
        return tmp;
      });
      return obj;
    });
  }, items4);
  let found = memo.filter((type) => "secret" !== type.type);
  const map = new Map(
    memo1.map((name) => {
      items = [name.name, name];
      return items;
    }),
  );
  let obj3 = projectId(onSaved[13]);
  let result = projectId(onSaved[14]).conjureSettingsRequestNamedKeys(projectId.scopeKeys);
  const found1 = result.filter((item) => {
    closure_0 = item;
    let someResult = found.some((key) => key.key === closure_0);
    if (!someResult) {
      someResult = map.has(item);
    }
    return someResult;
  });
  const shortLinks = tmp19;
  let result1 = null;
  if (null != stateFromStores) {
    result1 = tmp2(tmp3[14]).conjureSettingsRequestSections(found1, stateFromStores);
    const tmp2Result = tmp2(tmp3[14]);
  }
  let found2 = found;
  if (found1.length > 0) {
    found2 = found.filter((key) => found1.includes(key.key));
  }
  let obj4 = projectId(onSaved[14]);
  closure_33 = projectId(onSaved[15]).conjureMissingRequiredSettings(
    found2.map((def) => {
      const obj = { def, value: null };
      let tmp = first[def.key];
      if (tmp == null) {
        let tmp2;
        if (stateFromStores != null) {
          tmp2 = stateFromStores.values[def.key];
        }
        tmp = tmp2;
      }
      obj.value = tmp;
      return obj;
    }),
  );
  const tmp2Result7 = projectId(onSaved[15]);
  let found3 = memo1;
  if (found1.length > 0) {
    found3 = memo1.filter((name) => found1.includes(name.name));
  }
  closure_34 = projectId(onSaved[15]).conjureMissingRequiredSettings(
    found3.flatMap((def) => {
      if (null == def.def) {
        items = [];
      } else {
        const obj = { def: def.def, value: first1[def.name], secretStored: def.set };
        items = [obj];
      }
      return items;
    }),
  );
  const items5 = [memo, first1, stateFromStores, values];
  memo2 = obj.useMemo(() => {
    const obj = {};
    const entries = Object.entries(first1);
    while (tmp2 !== undefined) {
      let tmp5 = _slicedToArray(tmp3, 2);
      [tmp6, str] = tmp5;
      if ("" !== str.trim()) {
        obj[tmp6] = str.trim();
      }
      continue;
    }
    const obj2 = {};
    tmp2 = entries[Symbol.iterator]();
    const merged = Object.assign(conjureSettingValues.conjureSettingValuesSubmission(stateFromStores, first));
    const merged1 = Object.assign(conjureSettingValues.conjureSecretsSubmission(memo, obj));
    return obj2;
  }, items5);
  let conjureSetupItemsResult = null;
  if (found1.length > 0) {
    conjureSetupItemsResult = null;
    if (null != stateFromStores) {
      let obj5 = { values, secrets: first1 };
      conjureSetupItemsResult = tmp2(tmp3[19]).conjureSetupItems(found1, stateFromStores, obj5);
      const tmp2Result9 = tmp2(tmp3[19]);
    }
  }
  const tmp2Result8 = projectId(onSaved[15]);
  let items6 = conjureSetupItemsResult;
  if (conjureSetupItemsResult == null) {
    items6 = [];
  }
  const found4 = items6.filter((needed) => needed.needed);
  result2 = projectId(onSaved[19]).conjureSetupNeededText(found4.map((label) => label.label));
  let items13;
  if (result1 != null) {
    items13 = result1.valueKeys;
  }
  if (items13 == null) {
    items13 = [];
  }
  const mapped = items13.map((item) => {
    closure_0 = item;
    return found.find((key) => key.key === closure_0);
  });
  const found5 = mapped.find((item) => {
    let tmp = null != item;
    if (tmp) {
      tmp = null != draftErrorOf(item);
    }
    return tmp;
  });
  key = null;
  if (null != found5) {
    key = found5.key;
  }
  const found6 = found.find((key) => key.key === c22);
  if (null != found6) {
    const draftErrorOfResult = draftErrorOf(found6);
  }
  let someResult = memo.some((type) => {
    let tmp = "game" === type.type;
    if (tmp) {
      tmp = true === _undefined3[type.key];
    }
    return tmp;
  });
  c39 = someResult;
  const tmp29 = (null != memo2.values || null != memo2.secrets || null != key) && !someResult;
  closure_40 = tmp29;
  const items7 = [tmp29, key, someResult, notifyAgent, onSaved, projectId, first2, result2, memo2];
  let tmp31 = null;
  const callback = obj.useCallback(
    flag(function* () {
      if (c5 === 2) {
        c5 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp7 === 3) {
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
          c5 = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              projectId = tmp8;
              let rebuildRequired;
              closure_128_1 = undefined;
              if (c39) {
                c5 = 3;
                return { value: false, done: true };
              } else if (null != key) {
                _undefined2(true);
                _undefined3(tmp34);
                c5 = 3;
                return { value: false, done: true };
              } else {
                if (closure_40) {
                  if (!first2) {
                    closure_16(true);
                    _undefined(false);
                    c3 = 2;
                    c4 = 3;
                    c5 = 1;
                    const obj4 = { value: projectId(tmp48[20]).submitProjectSettings(projectId, memo2), done: false };
                    return obj4;
                  }
                }
                c5 = 3;
                return { value: true, done: true };
              }
            }
          } else if (1 === tmp8) {
            c3 = 0;
            closure_129_16(false);
            throw tmp48;
          } else if (2 === tmp8) {
            c3 = 1;
            closure_129_17(true);
            c3 = 0;
            closure_129_16(false);
            c5 = 3;
            return { value: false, done: true };
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            closure_129_16(false);
            c5 = 3;
            const obj6 = { value, done: true };
            return obj6;
          } else {
            rebuildRequired = value.rebuildRequired;
            closure_128_1 = "" !== closure_129_36;
            const obj7 = { rebuildRequired, notifyAgent: closure_129_1, incomplete: closure_128_1 };
            const result = projectId(tmp48[21]).settleProjectSettingsSave(closure_129_0, obj7);
            closure_129_10({});
            closure_129_12({});
            closure_129_14({});
            closure_129_19(false);
            closure_129_21(false);
            if (closure_128_1) {
              const obj8 = { text: null, variant: "success" };
              const intl = projectId(tmp48[16]).intl;
              const obj10 = { items: closure_129_36 };
              obj8.text = intl.formatToPlainString(tmp4(tmp48[17])["xfz7+k"], obj10);
              projectId(tmp48[22]).showToast(obj8);
              const obj = projectId(tmp48[22]);
            } else if (closure_129_2 != null) {
              closure_129_2();
            }
            c3 = 0;
            closure_129_16(false);
            c5 = 3;
            const obj9 = projectId(tmp48[21]);
          }
        } catch (tmp48) {
          if (tmp5 === c3) {
            c5 = tmp3;
            throw tmp48;
          } else if (tmp2 === tmp50) {
            c4 = tmp2;
          } else {
            c4 = tmp;
          }
        }
      }
    }),
    items7,
  );
  if (tmp13) {
    let obj6 = { variant: "body-xs/normal", color: "text-feedback-critical", children: null };
    let intl = tmp2(tmp3[16]).intl;
    obj6.children = intl.string(notifyAgent(tmp3[17])["A5TC+K"]);
    tmp31 = closure_12(tmp2(tmp3[33]).Text, obj6);
  }
  let obj7 = { style: found1.length > 0 ? tmp.setupForm : tmp.section, children: null };
  let tmp36 = null;
  if (null != note) {
    tmp36 = null;
    if ("" !== note) {
      let obj8 = { text: note, variant: "body-sm/normal", color: "text-default", shortLinks: tmp19 };
      tmp36 = closure_12(notifyAgent(tmp3[24]), obj8);
    }
  }
  const items8 = [tmp36, , ,];
  let tmp39 = null;
  if (null != stateFromStores) {
    tmp39 = null;
    if (0 === found.length) {
      tmp39 = null;
      if (0 === memo1.length) {
        let obj9 = { variant: "body-sm/normal", color: "text-muted", children: null };
        let intl2 = tmp2(tmp3[16]).intl;
        obj9.children = intl2.string(notifyAgent(tmp3[17]).lJJayk);
        tmp39 = closure_12(tmp2(tmp3[33]).Text, obj9);
      }
    }
  }
  items8[1] = tmp39;
  if (found1.length > 0) {
    if (null != result1) {
      function renderScoped(item) {
        closure_0 = item;
        value = map.get(item);
        if (null != value) {
          return renderSecret(value);
        } else {
          found = found.find((key) => key.key === closure_0);
          let tmp4 = null;
          if (null != found) {
            tmp4 = renderValueSetting(found);
          }
          return tmp4;
        }
      }
      let tmp44 = null;
      if (result1.secretKeys.length > 0) {
        let obj10 = { title: null, children: null };
        let intl3 = tmp2(tmp3[16]).intl;
        obj10.title = intl3.string(notifyAgent(tmp3[17])["xEfQj/"]);
        const secretKeys = result1.secretKeys;
        obj10.children = secretKeys.map(renderScoped);
        tmp44 = closure_12(notifyAgent(tmp3[35]), obj10);
        let tmp47 = notifyAgent(tmp3[35]);
      }
      const items9 = [tmp44];
      let tmp34Result3 = null;
      if (result1.valueKeys.length > 0) {
        let obj11 = { style: tmp.section, children: null };
        let tmp34Result = null;
        if (result1.sectioned) {
          const obj12 = { style: tmp.sectionHeader, children: null };
          const obj13 = { variant: "heading-sm/semibold", children: null };
          const intl4 = tmp2(tmp3[16]).intl;
          obj13.children = intl4.string(notifyAgent(tmp3[17])["I+6HlE"]);
          const items10 = [closure_12(tmp2(tmp3[33]).Heading, obj13)];
          const obj14 = { variant: "body-xs/normal", color: "text-muted", children: null };
          const intl5 = tmp2(tmp3[16]).intl;
          obj14.children = intl5.string(notifyAgent(tmp3[17]).ZyFI3A);
          items10[1] = closure_12(tmp2(tmp3[33]).Text, obj14);
          obj12.children = items10;
          tmp34Result = tmp34(tmp35, obj12);
        }
        const items11 = [tmp34Result];
        const valueKeys2 = result1.valueKeys;
        items11[1] = valueKeys2.map(renderScoped);
        obj11.children = items11;
        tmp34Result3 = tmp34(tmp35, obj11);
      }
      const obj15 = { children: null };
      items9[1] = tmp34Result3;
      obj15.children = items9;
      let tmp34Result4 = tmp34(c14, obj15);
    }
    const obj16 = {
      fields: null,
      secretFields: null,
      loaded: null,
      valueCount: null,
      secretCount: null,
      isScoped: null,
      progress: null,
      status: null,
      statusIsError: null,
      canSave: null,
      saving: null,
      submit: null,
      validate: null,
    };
    items8[2] = tmp34Result4;
    items8[3] = tmp31;
    obj7.children = items8;
    obj16.fields = tmp34(tmp35, obj7);
    const obj17 = { style: tmp.section, children: null };
    const obj18 = { variant: "body-xs/normal", color: "text-muted", children: null };
    const intl6 = tmp2(tmp3[16]).intl;
    obj18.children = intl6.string(notifyAgent(tmp3[17]).jgDBJZ);
    const items12 = [closure_12(tmp2(tmp3[33]).Text, obj18), memo1.map(renderSecret), tmp31];
    obj17.children = items12;
    obj16.secretFields = tmp34(tmp35, obj17);
    obj16.loaded = null != stateFromStores;
    obj16.valueCount = found.length;
    obj16.secretCount = memo1.length;
    obj16.isScoped = tmp19;
    let tmp54 = null;
    if (null != conjureSetupItemsResult) {
      const obj19 = {
        filled: conjureSetupItemsResult.filter((filled) => filled.filled).length,
        total: conjureSetupItemsResult.length,
      };
      tmp54 = obj19;
    }
    obj16.progress = tmp54;
    if (null != found6) {
      if (null != draftErrorOfResult) {
        let result3 = tmp2(tmp3[19]).conjureSetupFieldErrorText(found6.label, draftErrorOfResult);
        const tmp2Result11 = tmp2(tmp3[19]);
      }
      obj16.status = result3;
      obj16.statusIsError = null != draftErrorOfResult;
      obj16.canSave = tmp29;
      obj16.saving = first2;
      obj16.submit = callback;
      obj16.validate = function validate() {
        if (0 !== closure_33.length) {
          _undefined2(true);
          if (closure_32) {
            let str = "fields";
          } else {
            str = "secretFields";
          }
          let tmp2 = str;
        } else {
          tmp2 = null;
        }
        return tmp2;
      };
      return obj16;
    }
    result3 = null;
    if (null != conjureSetupItemsResult) {
      result3 = tmp2(tmp3[19]).conjureSetupStatusText(conjureSetupItemsResult);
      const tmp2Result12 = tmp2(tmp3[19]);
    }
  }
  tmp34Result4 = found.map(renderValueSetting);
}
