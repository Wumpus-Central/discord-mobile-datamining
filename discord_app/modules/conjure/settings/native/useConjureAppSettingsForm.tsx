// discord_app/modules/conjure/settings/native/useConjureAppSettingsForm.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef4434 from "../../intl/ConjureUntranslated.messages.js";
import ActionSheetActionCreators from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import ChannelPickerActionSheetDefault from "../../../channel/native/ChannelPickerActionSheet.tsx";
import useConjureSettingPickerOptions from "../useConjureSettingPickerOptions.tsx";
import conjureSettingValues from "../conjureSettingValues.tsx";
import conjureSetupForm from "../conjureSetupForm.tsx";
import ConjureGuildPickerSheetDefault from "../../guild_pickers/native/ConjureGuildPickerSheet.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import GuildChannelStore from "../../../../stores/GuildChannelStore.tsx";
import GuildStore from "../../../../stores/GuildStore.tsx";
import PermissionStore from "../../../../stores/PermissionStore.tsx";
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
  noop = undefined;
  let found;
  ({ shortLinks, disabled, fallback } = def);
  const tmp = closure_17();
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
  let obj = guildId(504);
  const items2 = [PermissionStore];
  const items3 = [def.channel_filter, guildId];
  const stateFromStores1 = guildId(504).useStateFromStores(
    items2,
    () => {
      let num = 0;
      if (null != guildId) {
        num = 0;
        if ("category" === def.channel_filter) {
          num = PermissionStore.getGuildVersion(tmp);
        }
      }
      return num;
    },
    items3,
  );
  const items4 = [value];
  const memo = noop.useMemo(() => useConjureSettingPickerOptions.conjureSettingPickedIds(value), items4);
  let obj2 = guildId(504);
  const conjureChannelBotAccessWarning = guildId(11002).useConjureChannelBotAccessWarning(
    projectId,
    guildId,
    isPreview,
    memo,
  );
  if (null != guildId) {
    if (null != stateFromStores) {
      const result = guildId(7804).conjureSettingChannels(stateFromStores, def.channel_filter);
      c4 = result;
      noop = tmp21;
      found = result.find((id) => id.id === value);
      if (found == null) {
        found = null;
      }
      let obj4 = { style: tmp.linkedField, children: null };
      const obj5 = { label: def.label, subLabel: null, arrow: true, disabled: null, trailing: null, onPress: null };
      let tmp11Result;
      if (null != hint) {
        const obj6 = {
          variant: "body-xs/medium",
          color: "text-subtle",
          children: guildId(11012).conjureLinkedNodes(hint, "body-xs/medium", shortLinks),
        };
        tmp11Result = closure_13(guildId(5827).Text, obj6);
        const tmp2Result3 = guildId(11012);
      }
      obj5.subLabel = tmp11Result;
      obj5.disabled = disabled;
      if (null != found) {
        const tmp2Result4 = guildId(5924);
        let channelName = tmp2Result4.computeChannelName(found, UserStore, RelationshipStore, true);
      } else {
        let intl = guildId(1114).intl;
        const tmp14 = def(4434);
        channelName = intl.string(tmp21 ? tmp14.ZrW1En : tmp14.iZIF9m);
      }
      const obj7 = { hasIcons: false, children: null };
      const obj8 = { text: channelName };
      obj5.trailing = closure_13(guildId(6939).TableRowTrailingText, obj8);
      obj5.onPress = function onPress() {
        const obj2 = {
          header: { title: def.label },
          guild: null,
          channels: null,
          selectedChannel: null,
          noChannelOptionLabel: null,
          onSelect: null,
        };
        const obj = ActionSheetActionCreators;
        const obj3 = { title: def.label };
        obj2.guild = GuildStore.getGuild(guildId);
        obj2.channels = channels;
        obj2.selectedChannel = found;
        const intl = util.intl;
        const tmp3 = _modDef4434;
        const obj4 = { content: null, key: "ConjureSettingsChannelSheet", stackingBehavior: "stack" };
        obj2.noChannelOptionLabel = intl.string(closure_5 ? tmp3["6wd6aa"] : tmp3["jtBVV+"]);
        obj2.onSelect = function onSelect(id) {
          let str;
          if (id != null) {
            str = id.id;
          }
          if (str == null) {
            str = "";
          }
          return onChange(str);
        };
        obj4.content = state(ChannelPickerActionSheetDefault, obj2);
        obj.showActionSheet(obj4);
      };
      obj7.children = closure_13(guildId(6924).TableRow, obj5);
      const items5 = [closure_13(guildId(7015).TableRowGroup, obj7)];
      let tmp11Result2 = null;
      if (null != conjureChannelBotAccessWarning) {
        const obj9 = {
          variant: "body-xs/normal",
          color: "text-feedback-warning",
          children: conjureChannelBotAccessWarning,
        };
        tmp11Result2 = closure_13(guildId(5827).Text, obj9);
      }
      items5[1] = tmp11Result2;
      obj4.children = items5;
      return closure_14(found, obj4);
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
  let tmp4 = def(11002)(guildId, def);
  items = [value];
  const memo = noop.useMemo(() => useConjureSettingPickerOptions.conjureSettingPickedIds(value), items);
  const tmp = closure_17();
  let tmp6 = null;
  if ("channel" === def.type) {
    tmp6 = guildId;
  }
  let tmp7 = memo;
  if ("channel" !== def.type) {
    tmp7 = closure_16;
  }
  const conjureChannelBotAccessWarning = guildId(11002).useConjureChannelBotAccessWarning(
    projectId,
    tmp6,
    isPreview,
    tmp7,
  );
  let obj = guildId(11002);
  let tmp9 = null;
  if ("user" === def.type) {
    tmp9 = guildId;
  }
  const conjureMemberRequests = guildId(10978).useConjureMemberRequests(tmp9, memo);
  if (null != guildId) {
    if (null != tmp4) {
      const withSavedPicksResult = guildId(11002).withSavedPicks(tmp4, value, (id) => ({ id, label: id }));
      noop = withSavedPicksResult;
      closure_6 = tmp18;
      if (true === def.multiple) {
        const intl2 = guildId(1114).intl;
        let obj2 = { count: memo.length };
        let formatToPlainStringResult = intl2.formatToPlainString(tmp2(4434)["LPs/Pv"], obj2);
      } else {
        const found = withSavedPicksResult.find((id) => id.id === memo[0]);
        formatToPlainStringResult = undefined;
        if (found != null) {
          formatToPlainStringResult = found.label;
        }
        if (formatToPlainStringResult == null) {
          const intl = guildId(1114).intl;
          formatToPlainStringResult = intl.string(tmp2(4434).rn7w7I);
        }
      }
      let obj3 = { style: tmp.linkedField, children: null };
      const obj4 = { label: def.label, subLabel: null, arrow: true, disabled: null, trailing: null, onPress: null };
      let tmp15Result;
      if (null != hint) {
        const obj5 = {
          variant: "body-xs/medium",
          color: "text-subtle",
          children: guildId(11012).conjureLinkedNodes(hint, "body-xs/medium", shortLinks),
        };
        tmp15Result = closure_13(guildId(5827).Text, obj5);
        const tmp5Result4 = guildId(11012);
      }
      const obj6 = { hasIcons: false, children: null };
      obj4.subLabel = tmp15Result;
      obj4.disabled = disabled;
      const obj7 = { text: formatToPlainStringResult };
      obj4.trailing = closure_13(guildId(6939).TableRowTrailingText, obj7);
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
        obj3.content = state(ConjureGuildPickerSheetDefault, obj2);
        obj.showActionSheet(obj3);
      };
      obj6.children = closure_13(guildId(6924).TableRow, obj4);
      const items1 = [closure_13(guildId(7015).TableRowGroup, obj6)];
      let tmp15Result2 = null;
      if (null != conjureChannelBotAccessWarning) {
        const obj8 = {
          variant: "body-xs/normal",
          color: "text-feedback-warning",
          children: conjureChannelBotAccessWarning,
        };
        tmp15Result2 = closure_13(guildId(5827).Text, obj8);
      }
      items1[1] = tmp15Result2;
      obj3.children = items1;
      return closure_14(closure_6, obj3);
    }
  }
  return fallback;
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: map1, jsxs: closure_14, Fragment: closure_15 } = jsxProd);
let closure_16 = [];
const createStyles = fn(5299);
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
let closure_17 = createStyles.createStyles(obj2);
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
  let flag2 = projectId.inlineSaveErrorWhenScoped;
  if (flag2 === undefined) {
    flag2 = true;
  }
  closure_12 = undefined;
  c13 = undefined;
  c14 = undefined;
  let first3;
  c19 = undefined;
  c20 = undefined;
  c21 = undefined;
  c22 = undefined;
  c23 = undefined;
  c24 = undefined;
  c25 = undefined;
  c26 = undefined;
  closure_34 = undefined;
  closure_35 = undefined;
  let memo2;
  let result2;
  let key;
  c40 = undefined;
  closure_41 = undefined;
  function draftErrorOf(found6) {
    let result = null;
    if (closure_33) {
      result = conjureSetupForm.conjureSettingDraftError(found6, first[found6.key]);
    }
    if (null != result) {
      if ("min" === result.kind) {
        const intl3 = util.intl;
        const obj2 = { min: result.min };
        let formatToPlainStringResult = intl3.formatToPlainString(_modDef4434.kDApFd, obj2);
      } else if ("max" === result.kind) {
        const intl2 = util.intl;
        const obj3 = { max: result.max };
        formatToPlainStringResult = intl2.formatToPlainString(_modDef4434["5ft/Ii"], obj3);
      } else {
        const intl = util.intl;
        formatToPlainStringResult = intl.string(_modDef4434["0A2STI"]);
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
      const intl = projectId(onSaved[17]).intl;
      stringResult = intl.string(notifyAgent(onSaved[18])["4kCM6H"]);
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
          const intl2 = projectId(onSaved[17]).intl;
          const obj = { hosts: null };
          const hosts = def.hosts;
          obj.hosts = hosts.join(", ");
          formatToPlainStringResult = intl2.formatToPlainString(notifyAgent(onSaved[18]).Ww9HFO, obj);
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
          conjureLinkedNodesResult = projectId(onSaved[26]).conjureLinkedNodes(tmp, "body-sm/normal", shortLinks);
          const tmp64Result = projectId(onSaved[26]);
        }
        obj2.description = conjureLinkedNodesResult;
        let options1 = found.options;
        if (options1 == null) {
          options1 = [];
        }
        obj2.children = options1.map((label) =>
          c13(
            projectId(onSaved[27]).TableCheckboxRow,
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
                closure_18(null);
                c24((arg0) => {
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
        return _undefined(projectId(onSaved[25]).TableRowGroup, obj2, key);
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
          closure_18(null);
          c24((arg0) => {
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
        conjureLinkedNodesResult1 = projectId(onSaved[26]).conjureLinkedNodes(tmp, "body-sm/normal", shortLinks);
        const tmp54Result = projectId(onSaved[26]);
      }
      obj3.description = conjureLinkedNodesResult1;
      ({ label: obj8.accessibilityLabel, options } = found);
      if (options == null) {
        options = [];
      }
      obj3.children = options.map((label) =>
        _undefined(closure_0(onSaved[29]).TableRadioRow, { label: label.label, value: label.value }, label.value),
      );
      return _undefined(projectId(onSaved[28]).TableRadioGroup, obj3, key);
    } else {
      if ("checkbox" === found.type) {
        const obj4 = { label: found.label, subLabel: null, checked: null, disabled: null, onPress: null };
        let tmp39Result;
        if (null != tmp) {
          const obj5 = {
            variant: "body-xs/medium",
            color: "text-subtle",
            children: tmp40(onSaved[26]).conjureLinkedNodes(tmp, "body-xs/medium", tmp42),
          };
          tmp39Result = _undefined(tmp40(onSaved[36]).Text, obj5);
          const tmp40Result = tmp40(onSaved[26]);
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
          closure_18(null);
          c24((arg0) => {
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
        obj6.children = _undefined(projectId(onSaved[27]).TableCheckboxRow, obj4);
        let tmp39Result1 = _undefined(projectId(onSaved[25]).TableRowGroup, obj6, key);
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
          closure_18(null);
          c24((arg0) => {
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
          return closure_27(closure_0.key, arg0);
        };
        tmp39Result1 = _undefined(notifyAgent(onSaved[30]), obj7, found.key);
        const tmp31 = notifyAgent(onSaved[30]);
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
                closure_18(null);
                c24((arg0) => {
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
              tmp39Result1 = _undefined(closure_18, obj, key);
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
          closure_18(null);
          c24((arg0) => {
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
        tmp39Result1 = _undefined(c19, obj9, key);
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
    if ("text" === key.type) {
      const MAX_CONJURE_SETTING_VALUE_CHARS = projectId(onSaved[31]).MAX_CONJURE_SETTING_VALUE_CHARS;
    }
    let fieldKey;
    if (first3 != null) {
      fieldKey = first3.fieldKey;
    }
    if (fieldKey === key) {
      const message = first3.message;
    }
    if (closure_33) {
      const obj2 = {
        accessibilityLabel: projectId(onSaved[32]).conjureFieldAccessibilityLabel(key.label, true !== key.required),
        accessibilityHint: key.hint,
        required: true === key.required,
        description: null,
        maxLength: null,
        onChange: null,
        onFocus: null,
        onBlur: null,
        disabled: null,
      };
      let stringResult;
      if (true === key.requires_rebuild) {
        const intl3 = projectId(onSaved[17]).intl;
        stringResult = intl3.string(notifyAgent(onSaved[18])["4kCM6H"]);
      }
      obj2.description = stringResult;
      obj2.maxLength = MAX_CONJURE_SETTING_VALUE_CHARS;
      obj2.onChange = function onChange(arg0) {
        key = arg0;
        closure_18(null);
        key = key.key;
        c24((arg0) => {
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
      items = [_undefined(notifyAgent(onSaved[32]), obj4)];
      if (true === key.multiline) {
        const obj6 = {};
        const merged = Object.assign(obj2);
        obj6.errorMessage = message;
        let str12 = "";
        if (typeof obj === "string") {
          str12 = obj;
        }
        obj6.value = str12;
        let tmp77Result = _undefined(projectId(onSaved[33]).TextArea, obj6);
      } else {
        const obj8 = {};
        const merged1 = Object.assign(obj2);
        obj8.autoComplete = "off";
        obj8.autoCapitalize = "none";
        obj8.autoCorrect = false;
        let tmp59;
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
          tmp59 = str8;
        }
        obj8.keyboardType = tmp59;
        let tmp61;
        if (c21) {
          tmp61 = draftErrorOf(key);
        }
        if (tmp61 == null) {
          tmp61 = message;
        }
        obj8.errorMessage = tmp61;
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
        tmp77Result = _undefined(projectId(onSaved[34]).TextInput, obj8);
      }
      items[1] = tmp77Result;
      obj3.children = items;
      return _undefined2(onFocus, obj3, key);
    } else {
      if (true === key.multiline) {
        const obj9 = {
          label: key.label,
          description,
          maxLength: MAX_CONJURE_SETTING_VALUE_CHARS,
          errorMessage: null,
          value: null,
          onChange: null,
          onFocus: null,
          onBlur: null,
          disabled: null,
        };
        let stringResult1;
        if (c19) {
          if (closure_34.includes(key3)) {
            const intl2 = projectId(onSaved[17]).intl;
            stringResult1 = intl2.string(notifyAgent(onSaved[18])["PW1+MY"]);
          }
        }
        if (stringResult1 == null) {
          stringResult1 = message;
        }
        obj9.errorMessage = stringResult1;
        let str6 = "";
        if (typeof obj === "string") {
          str6 = obj;
        }
        obj9.value = str6;
        obj9.onChange = function onChange(arg0) {
          key = arg0;
          closure_18(null);
          key = key.key;
          c24((arg0) => {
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
        let tmp71Result = _undefined(projectId(onSaved[33]).TextArea, obj9, key);
        key3 = key.key;
      } else {
        const obj10 = { style: closure_5.linkedField, children: null };
        const obj11 = {
          label: key.label,
          autoComplete: "off",
          autoCapitalize: "none",
          autoCorrect: false,
          maxLength: MAX_CONJURE_SETTING_VALUE_CHARS,
          keyboardType: null,
          errorMessage: null,
          value: null,
          onChange: null,
          onFocus: null,
          onBlur: null,
          disabled: null,
        };
        let tmp8;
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
          tmp8 = str2;
        }
        obj11.keyboardType = tmp8;
        let stringResult2;
        if (c19) {
          if (closure_34.includes(key2)) {
            const intl = projectId(onSaved[17]).intl;
            stringResult2 = intl.string(notifyAgent(onSaved[18])["PW1+MY"]);
          }
        }
        if (stringResult2 == null) {
          stringResult2 = message;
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
          closure_18(null);
          key = key.key;
          c24((arg0) => {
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
        const items1 = [_undefined(projectId(onSaved[34]).TextInput, obj11)];
        let tmp21 = null;
        if (null != description) {
          const obj20 = { text: description, variant: "body-xs/normal", color: "text-muted" };
          tmp21 = _undefined(notifyAgent(onSaved[26]), obj20);
        }
        items1[1] = tmp21;
        obj10.children = items1;
        tmp71Result = _undefined2(onFocus, obj10, key);
        key2 = key.key;
      }
      return tmp71Result;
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
    let fieldKey;
    if (first3 != null) {
      fieldKey = first3.fieldKey;
    }
    if (fieldKey === value.name) {
      const message = first3.message;
    }
    if (closure_33) {
      const obj2 = {
        label,
        help: null,
        hosts: null,
        stored: null,
        replacing: null,
        onReplace: null,
        required: null,
        value: null,
        errorMessage: null,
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
      obj2.errorMessage = message;
      obj2.onChange = function onChange(arg0) {
        const name = arg0;
        closure_1_18(null);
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
      return _undefined(notifyAgent(onSaved[35]), obj2, value.name);
    } else {
      const tmp5 = hintFor(value.def);
      if (value.set) {
        if (true !== _undefined[value.name]) {
          const obj3 = { style: closure_5.secretRow, children: null };
          const obj4 = { style: closure_5.secretRowInfo, children: null };
          const obj5 = { variant: "body-sm/medium", color: "text-default", children: label };
          items = [
            _undefined(projectId(onSaved[36]).Text, obj5),
            _undefined(projectId(onSaved[36]).Text, {
              variant: "body-sm/normal",
              color: "text-muted",
              children:
                "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022",
            }),
          ];
          let tmp37 = null;
          if (null != tmp5) {
            const obj6 = { text: tmp5, variant: "body-xs/normal", color: "text-muted" };
            tmp37 = _undefined(notifyAgent(onSaved[26]), obj6);
          }
          items[2] = tmp37;
          obj4.children = items;
          const items1 = [_undefined2(onFocus, obj4)];
          const obj7 = {
            variant: "secondary",
            size: "sm",
            text: null,
            accessibilityLabel: null,
            disabled: null,
            onPress: null,
          };
          const intl2 = projectId(onSaved[17]).intl;
          obj7.text = intl2.string(notifyAgent(onSaved[18]).RsvBGf);
          const intl3 = projectId(onSaved[17]).intl;
          const obj8 = { label };
          obj7.accessibilityLabel = intl3.formatToPlainString(notifyAgent(onSaved[18]).WjoM7z, obj8);
          obj7.disabled = first2;
          obj7.onPress = function onPress() {
            return c14((arg0) => {
              const obj = {};
              const merged = Object.assign(arg0);
              obj[name.name] = true;
              return obj;
            });
          };
          items1[1] = _undefined(projectId(onSaved[37]).Button, obj7);
          obj3.children = items1;
          let tmp7Result = _undefined2(onFocus, obj3, value.name);
        }
        return tmp7Result;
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
      if (c19) {
        if (closure_34.includes(name)) {
          const intl = projectId(onSaved[17]).intl;
          stringResult = intl.string(notifyAgent(onSaved[18])["PW1+MY"]);
        }
      }
      if (stringResult == null) {
        stringResult = message;
      }
      obj9.errorMessage = stringResult;
      obj9.onChange = function onChange(arg0) {
        const name = arg0;
        closure_1_18(null);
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
      const items2 = [_undefined(projectId(onSaved[34]).TextInput, obj9)];
      let tmp24 = null;
      if (null != tmp5) {
        const obj10 = { text: tmp5, variant: "body-xs/normal", color: "text-muted" };
        tmp24 = _undefined(notifyAgent(onSaved[26]), obj10);
      }
      items2[1] = tmp24;
      obj.children = items2;
      tmp7Result = _undefined2(onFocus, obj, value.name);
    }
  }
  let tmp = first3();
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
  let items2 = [closure_12];
  const stateFromStores = projectId(onSaved[13]).useStateFromStores(items2, () =>
    ConjureSettingsStore.getSettings(projectId),
  );
  let tmp5 = onInputFocusChange(noop.useState({}), 2);
  const values = tmp5[0];
  closure_10 = tmp5[1];
  const tmp7 = onInputFocusChange(noop.useState({}), 2);
  const first1 = tmp7[0];
  closure_12 = tmp7[1];
  let obj2 = projectId(onSaved[13]);
  [c13, c14] = onInputFocusChange(noop.useState({}), 2);
  const tmp10 = onInputFocusChange(noop.useState(false), 2);
  const first2 = tmp10[0];
  closure_16 = tmp10[1];
  const tmp12 = onInputFocusChange(noop.useState(null), 2);
  first3 = tmp12[0];
  closure_18 = tmp12[1];
  const tmp9 = onInputFocusChange(noop.useState({}), 2);
  [c19, c20] = onInputFocusChange(noop.useState(false), 2);
  const tmp14 = onInputFocusChange(noop.useState(false), 2);
  [c21, c22] = onInputFocusChange(noop.useState(false), 2);
  const tmp15 = onInputFocusChange(noop.useState(false), 2);
  [c23, c24] = onInputFocusChange(noop.useState(null), 2);
  const tmp16 = onInputFocusChange(noop.useState(null), 2);
  [c25, c26] = onInputFocusChange(noop.useState({}), 2);
  closure_27 = noop.useCallback((arg0, arg1) => {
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
  const tmp17 = onInputFocusChange(noop.useState({}), 2);
  const guildId = projectId(onSaved[14]).useConjureSettingsGuildId(projectId, flag);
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
  let obj3 = projectId(onSaved[14]);
  let result = projectId(onSaved[15]).conjureSettingsRequestNamedKeys(projectId.scopeKeys);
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
    result1 = tmp2(tmp3[15]).conjureSettingsRequestSections(found1, stateFromStores);
    const tmp2Result = tmp2(tmp3[15]);
  }
  let found2 = found;
  if (found1.length > 0) {
    found2 = found.filter((key) => found1.includes(key.key));
  }
  let obj4 = projectId(onSaved[15]);
  closure_34 = projectId(onSaved[16]).conjureMissingRequiredSettings(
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
  const tmp2Result7 = projectId(onSaved[16]);
  let found3 = memo1;
  if (found1.length > 0) {
    found3 = memo1.filter((name) => found1.includes(name.name));
  }
  closure_35 = projectId(onSaved[16]).conjureMissingRequiredSettings(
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
      conjureSetupItemsResult = tmp2(tmp3[20]).conjureSetupItems(found1, stateFromStores, obj5);
      const tmp2Result9 = tmp2(tmp3[20]);
    }
  }
  const tmp2Result8 = projectId(onSaved[16]);
  let items6 = conjureSetupItemsResult;
  if (conjureSetupItemsResult == null) {
    items6 = [];
  }
  const found4 = items6.filter((needed) => needed.needed);
  result2 = projectId(onSaved[20]).conjureSetupNeededText(found4.map((label) => label.label));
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
  const found6 = found.find((key) => key.key === c23);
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
  c40 = someResult;
  const tmp29 = (null != memo2.values || null != memo2.secrets || null != key) && !someResult;
  closure_41 = tmp29;
  const items7 = [tmp29, key, someResult, notifyAgent, onSaved, projectId, first2, memo, result2, memo2];
  let message;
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
          return { value: "JSON", done: "+95" };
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
              if (c40) {
                c5 = 3;
                return { value: false, done: true };
              } else if (null != key) {
                _undefined(true);
                _undefined2(tmp41);
                c5 = 3;
                return { value: false, done: true };
              } else {
                if (closure_41) {
                  if (!first2) {
                    closure_16(true);
                    closure_18(null);
                    c3 = 2;
                    c4 = 3;
                    c5 = 1;
                    const obj4 = { value: projectId(tmp55[21]).submitProjectSettings(projectId, memo2), done: false };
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
            throw tmp55;
          } else if (2 === tmp8) {
            c3 = 1;
            closure_128_2 = tmp55;
            closure_129_18(projectId(tmp55[24]).parseConjureSettingsSaveError(closure_128_2, closure_129_28));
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
            const obj7 = { value, done: true };
            return obj7;
          } else {
            rebuildRequired = value.rebuildRequired;
            closure_128_1 = "" !== closure_129_37;
            const obj8 = { rebuildRequired, notifyAgent: closure_129_1, incomplete: closure_128_1 };
            const result = projectId(tmp55[22]).settleProjectSettingsSave(closure_129_0, obj8);
            closure_129_10({});
            closure_129_12({});
            closure_129_14({});
            closure_129_20(false);
            closure_129_22(false);
            if (closure_128_1) {
              const obj9 = { text: null, variant: "success" };
              const intl = projectId(tmp55[17]).intl;
              const obj11 = { items: closure_129_37 };
              obj9.text = intl.formatToPlainString(tmp4(tmp55[18])["xfz7+k"], obj11);
              projectId(tmp55[23]).showToast(obj9);
              const obj = projectId(tmp55[23]);
            } else if (closure_129_2 != null) {
              closure_129_2();
            }
            c3 = 0;
            closure_129_16(false);
            c5 = 3;
            const obj10 = projectId(tmp55[22]);
          }
        } catch (tmp55) {
          if (tmp5 === c3) {
            c5 = tmp3;
            throw tmp55;
          } else if (tmp2 === tmp57) {
            c4 = tmp2;
          } else {
            c4 = tmp;
          }
        }
      }
    }),
    items7,
  );
  if (first3 != null) {
    message = first3.message;
  }
  if (message == null) {
    message = null;
  }
  let tmp32 = null;
  if (null != message) {
    if (!tmp19) {
      let obj6 = { variant: "body-xs/normal", color: "text-feedback-critical", children: message };
      tmp32 = c13(tmp2(tmp3[36]).Text, obj6);
    } else {
      tmp32 = null;
    }
  }
  let obj7 = { style: found1.length > 0 ? tmp.setupForm : tmp.section, children: null };
  let tmp36 = null;
  if (null != note) {
    tmp36 = null;
    if ("" !== note) {
      let obj8 = { text: note, variant: "body-sm/normal", color: "text-default", shortLinks: tmp19 };
      tmp36 = c13(notifyAgent(tmp3[26]), obj8);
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
        let intl = tmp2(tmp3[17]).intl;
        obj9.children = intl.string(notifyAgent(tmp3[18]).lJJayk);
        tmp39 = c13(tmp2(tmp3[36]).Text, obj9);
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
        let intl2 = tmp2(tmp3[17]).intl;
        obj10.title = intl2.string(notifyAgent(tmp3[18])["xEfQj/"]);
        const secretKeys = result1.secretKeys;
        obj10.children = secretKeys.map(renderScoped);
        tmp44 = c13(notifyAgent(tmp3[38]), obj10);
        let tmp47 = notifyAgent(tmp3[38]);
      }
      const items9 = [tmp44];
      let tmp34Result3 = null;
      if (result1.valueKeys.length > 0) {
        let obj11 = { style: tmp.section, children: null };
        let tmp34Result = null;
        if (result1.sectioned) {
          const obj12 = { style: tmp.sectionHeader, children: null };
          const obj13 = { variant: "heading-sm/semibold", children: null };
          let intl3 = tmp2(tmp3[17]).intl;
          obj13.children = intl3.string(notifyAgent(tmp3[18])["I+6HlE"]);
          const items10 = [c13(tmp2(tmp3[36]).Heading, obj13)];
          const obj14 = { variant: "body-xs/normal", color: "text-muted", children: null };
          const intl4 = tmp2(tmp3[17]).intl;
          obj14.children = intl4.string(notifyAgent(tmp3[18]).ZyFI3A);
          items10[1] = c13(tmp2(tmp3[36]).Text, obj14);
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
      let tmp34Result4 = tmp34(first2, obj15);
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
      saveError: null,
      submit: null,
      validate: null,
    };
    items8[2] = tmp34Result4;
    items8[3] = tmp32;
    obj7.children = items8;
    obj16.fields = tmp34(tmp35, obj7);
    const obj17 = { style: tmp.section, children: null };
    const obj18 = { variant: "body-xs/normal", color: "text-muted", children: null };
    const intl5 = tmp2(tmp3[17]).intl;
    obj18.children = intl5.string(notifyAgent(tmp3[18]).jgDBJZ);
    const items12 = [c13(tmp2(tmp3[36]).Text, obj18), memo1.map(renderSecret), tmp32];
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
        let result3 = tmp2(tmp3[20]).conjureSetupFieldErrorText(found6.label, draftErrorOfResult);
        const tmp2Result11 = tmp2(tmp3[20]);
      }
      obj16.status = result3;
      obj16.statusIsError = null != draftErrorOfResult;
      obj16.canSave = tmp29;
      obj16.saving = first2;
      obj16.saveError = message;
      obj16.submit = callback;
      obj16.validate = function validate() {
        if (0 !== closure_34.length) {
          _undefined2(true);
          if (closure_33) {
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
      result3 = tmp2(tmp3[20]).conjureSetupStatusText(conjureSetupItemsResult);
      const tmp2Result12 = tmp2(tmp3[20]);
    }
  }
  tmp34Result4 = found.map(renderValueSetting);
}
