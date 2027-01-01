// discord_app/modules/conjure/settings/native/useConjureAppSettingsForm.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import AccessibilityAnnouncer2 from "../../../../../discord_common/js/packages/design/components/AccessibilityAnnouncer/AccessibilityAnnouncer.android.tsx";
import mergeProps from "../../../../design/utils/native/mergeProps.native.tsx";
import ActionSheetActionCreators from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import setAccessibilityFocus from "../../../a11y/native/setAccessibilityFocus.android.tsx";
import MoreHorizontalIcon from "../../../../design/components/Icon/native/redesign/generated/MoreHorizontalIcon.tsx";
import IconButton from "../../../../design/components/Button/native/IconButton.native.tsx";
import ChannelPickerActionSheetDefault from "../../../channel/native/ChannelPickerActionSheet.tsx";
import useConjureSettingPickerOptions from "../useConjureSettingPickerOptions.tsx";
import conjureSettingValues from "../conjureSettingValues.tsx";
import conjureSetupForm from "../conjureSetupForm.tsx";
import ConjureGuildPickerSheetDefault from "../../guild_pickers/native/ConjureGuildPickerSheet.tsx";
import _objectWithoutProperties from "../../../../../_runtime/metro/00109__objectWithoutProperties.js";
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
function _toPropertyKey(obj) {
  let StringResult = obj;
  if (typeof obj === "object") {
    StringResult = obj;
    if (obj) {
      const _Symbol = Symbol;
      if (undefined !== obj[Symbol.toPrimitive]) {
        const call = tmp3.call;
        if (typeof call === "unknown") {
          let callResult = tmp3("string");
        } else {
          callResult = call(obj, "string");
        }
        StringResult = callResult;
        if (typeof callResult === "object") {
          const _TypeError = TypeError;
          const typeError = new TypeError("@@toPrimitive must return a primitive value.");
          throw typeError;
        }
      } else {
        const _String = String;
        StringResult = String(obj);
      }
    }
  }
  let text = StringResult;
  if (typeof StringResult !== "symbol") {
    text = `${tmp}`;
  }
  return text;
}
function ConjureChannelSettingRow(def) {
  ({ projectId, isPreview, guildId } = def);
  def = def.def;
  ({ hint, value } = def);
  dependencyMap = value;
  const onChange = def.onChange;
  c4 = undefined;
  closure_5 = undefined;
  let found;
  ({ shortLinks, disabled, fallback } = def);
  const tmp = closure_19();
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
  const memo = found.useMemo(() => useConjureSettingPickerOptions.conjureSettingPickedIds(value), items4);
  let obj2 = guildId(504);
  const conjureChannelBotAccessWarning = guildId(11191).useConjureChannelBotAccessWarning(
    projectId,
    guildId,
    isPreview,
    memo,
    def.channel_access,
  );
  if (null != guildId) {
    if (null != stateFromStores) {
      const result = guildId(7906).conjureSettingChannels(stateFromStores, def.channel_filter);
      c4 = result;
      closure_5 = tmp21;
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
          children: guildId(11199).conjureLinkedNodes(hint, "body-xs/medium", shortLinks),
        };
        tmp11Result = closure_14(guildId(5926).Text, obj6);
        const tmp2Result3 = guildId(11199);
      }
      obj5.subLabel = tmp11Result;
      obj5.disabled = disabled;
      if (null != found) {
        const tmp2Result4 = guildId(6023);
        let channelName = tmp2Result4.computeChannelName(found, UserStore, RelationshipStore, true);
      } else {
        let intl = guildId(1114).intl;
        const tmp14 = def(4499);
        channelName = intl.string(tmp21 ? tmp14.ZrW1En : tmp14.iZIF9m);
      }
      const obj7 = { hasIcons: false, children: null };
      const obj8 = { text: channelName };
      obj5.trailing = closure_14(guildId(7038).TableRowTrailingText, obj8);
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
        const tmp3 = _modDef4499;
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
        obj4.content = gesture(ChannelPickerActionSheetDefault, obj2);
        obj.showActionSheet(obj4);
      };
      obj7.children = closure_14(guildId(7023).TableRow, obj5);
      const items5 = [closure_14(guildId(7114).TableRowGroup, obj7)];
      let tmp11Result2 = null;
      if (null != conjureChannelBotAccessWarning) {
        const obj9 = {
          variant: "body-xs/normal",
          color: "text-feedback-warning",
          children: conjureChannelBotAccessWarning,
        };
        tmp11Result2 = closure_14(guildId(5926).Text, obj9);
      }
      items5[1] = tmp11Result2;
      obj4.children = items5;
      return closure_15(View, obj4);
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
  c5 = undefined;
  noop = undefined;
  ({ shortLinks, disabled, fallback } = def);
  let tmp4 = def(11191)(guildId, def);
  items = [value];
  const memo = noop.useMemo(() => useConjureSettingPickerOptions.conjureSettingPickedIds(value), items);
  const tmp = closure_19();
  let tmp6 = null;
  if ("channel" === def.type) {
    tmp6 = guildId;
  }
  let tmp7 = memo;
  if ("channel" !== def.type) {
    tmp7 = closure_18;
  }
  let channel_access;
  if ("channel" === def.type) {
    channel_access = def.channel_access;
  }
  const conjureChannelBotAccessWarning = guildId(11191).useConjureChannelBotAccessWarning(
    projectId,
    tmp6,
    isPreview,
    tmp7,
    channel_access,
  );
  let obj = guildId(11191);
  let tmp10 = null;
  if ("user" === def.type) {
    tmp10 = guildId;
  }
  const conjureMemberRequests = guildId(11166).useConjureMemberRequests(tmp10, memo);
  if (null != guildId) {
    if (null != tmp4) {
      const withSavedPicksResult = guildId(11191).withSavedPicks(tmp4, value, (id) => ({ id, label: id }));
      c5 = withSavedPicksResult;
      noop = tmp19;
      if (true === def.multiple) {
        const intl2 = guildId(1114).intl;
        let obj2 = { count: memo.length };
        let formatToPlainStringResult = intl2.formatToPlainString(tmp2(4499)["LPs/Pv"], obj2);
      } else {
        const found = withSavedPicksResult.find((id) => id.id === memo[0]);
        formatToPlainStringResult = undefined;
        if (found != null) {
          formatToPlainStringResult = found.label;
        }
        if (formatToPlainStringResult == null) {
          const intl = guildId(1114).intl;
          formatToPlainStringResult = intl.string(tmp2(4499).rn7w7I);
        }
      }
      let obj3 = { style: tmp.linkedField, children: null };
      const obj4 = { label: def.label, subLabel: null, arrow: true, disabled: null, trailing: null, onPress: null };
      let tmp16Result;
      if (null != hint) {
        const obj5 = {
          variant: "body-xs/medium",
          color: "text-subtle",
          children: guildId(11199).conjureLinkedNodes(hint, "body-xs/medium", shortLinks),
        };
        tmp16Result = closure_14(guildId(5926).Text, obj5);
        const tmp5Result4 = guildId(11199);
      }
      const obj6 = { hasIcons: false, children: null };
      obj4.subLabel = tmp16Result;
      obj4.disabled = disabled;
      const obj7 = { text: formatToPlainStringResult };
      obj4.trailing = closure_14(guildId(7038).TableRowTrailingText, obj7);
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
        obj3.content = gesture(ConjureGuildPickerSheetDefault, obj2);
        obj.showActionSheet(obj3);
      };
      obj6.children = closure_14(guildId(7023).TableRow, obj4);
      const items1 = [closure_14(guildId(7114).TableRowGroup, obj6)];
      let tmp16Result2 = null;
      if (null != conjureChannelBotAccessWarning) {
        const obj8 = {
          variant: "body-xs/normal",
          color: "text-feedback-warning",
          children: conjureChannelBotAccessWarning,
        };
        tmp16Result2 = closure_14(guildId(5926).Text, obj8);
      }
      items1[1] = tmp16Result2;
      obj3.children = items1;
      return closure_15(View, obj3);
    }
  }
  return fallback;
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_14, jsxs: closure_15, Fragment: closure_16 } = jsxProd);
let closure_18 = [];
const createStyles = fn(5398);
let obj2 = {
  linkedField: { gap: nativeDefault.space.PX_4 },
  setupField: null,
  section: null,
  setupForm: null,
  sectionHeader: null,
  secretField: null,
  secretHeader: null,
  secretSaved: null,
  secretInputRow: null,
  secretInput: null,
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
obj2.secretField = { gap: nativeDefault.space.PX_8 };
let obj8 = { gap: nativeDefault.space.PX_8 };
obj2.secretHeader = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  gap: nativeDefault.space.PX_8,
};
let obj9 = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  gap: nativeDefault.space.PX_8,
};
obj2.secretSaved = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
let obj10 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
obj2.secretInputRow = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
obj2.secretInput = { flex: 1 };
let closure_19 = createStyles.createStyles(obj2);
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
  noop = undefined;
  values = undefined;
  closure_10 = undefined;
  first1 = undefined;
  closure_12 = undefined;
  c13 = undefined;
  c14 = undefined;
  first2 = undefined;
  closure_16 = undefined;
  first3 = undefined;
  closure_18 = undefined;
  let ref;
  first4 = undefined;
  closure_21 = undefined;
  first5 = undefined;
  closure_23 = undefined;
  c24 = undefined;
  c25 = undefined;
  c26 = undefined;
  c27 = undefined;
  c28 = undefined;
  c29 = undefined;
  c30 = undefined;
  c31 = undefined;
  let items7;
  let result2;
  let memo3;
  let result3;
  let key;
  let someResult2;
  closure_47 = undefined;
  function draftErrorOf(found6) {
    let result = null;
    if (closure_39) {
      result = conjureSetupForm.conjureSettingDraftError(found6, first[found6.key]);
    }
    if (null != result) {
      if ("min" === result.kind) {
        const intl3 = util.intl;
        const obj2 = { min: result.min };
        let formatToPlainStringResult = intl3.formatToPlainString(_modDef4499.kDApFd, obj2);
      } else if ("max" === result.kind) {
        const intl2 = util.intl;
        const obj3 = { max: result.max };
        formatToPlainStringResult = intl2.formatToPlainString(_modDef4499["5ft/Ii"], obj3);
      } else {
        const intl = util.intl;
        formatToPlainStringResult = intl.string(_modDef4499["0A2STI"]);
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
      const intl = projectId(onSaved[19]).intl;
      stringResult = intl.string(notifyAgent(onSaved[20])["4kCM6H"]);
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
          const intl2 = projectId(onSaved[19]).intl;
          const obj = { hosts: null };
          const hosts = def.hosts;
          obj.hosts = hosts.join(", ");
          formatToPlainStringResult = intl2.formatToPlainString(notifyAgent(onSaved[20]).Ww9HFO, obj);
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
          conjureLinkedNodesResult = projectId(onSaved[28]).conjureLinkedNodes(tmp, "body-sm/normal", shortLinks);
          const tmp64Result = projectId(onSaved[28]);
        }
        obj2.description = conjureLinkedNodesResult;
        let options1 = found.options;
        if (options1 == null) {
          options1 = [];
        }
        obj2.children = options1.map((label) =>
          c14(
            projectId(onSaved[29]).TableCheckboxRow,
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
                closure_23(null);
                c29((arg0) => {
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
        return _undefined2(projectId(onSaved[27]).TableRowGroup, obj2, key);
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
          closure_23(null);
          c29((arg0) => {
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
        conjureLinkedNodesResult1 = projectId(onSaved[28]).conjureLinkedNodes(tmp, "body-sm/normal", shortLinks);
        const tmp54Result = projectId(onSaved[28]);
      }
      obj3.description = conjureLinkedNodesResult1;
      ({ label: obj8.accessibilityLabel, options } = found);
      if (options == null) {
        options = [];
      }
      obj3.children = options.map((label) =>
        _undefined2(closure_0(onSaved[31]).TableRadioRow, { label: label.label, value: label.value }, label.value),
      );
      return _undefined2(projectId(onSaved[30]).TableRadioGroup, obj3, key);
    } else {
      if ("checkbox" === found.type) {
        const obj4 = { label: found.label, subLabel: null, checked: null, disabled: null, onPress: null };
        let tmp39Result;
        if (null != tmp) {
          const obj5 = {
            variant: "body-xs/medium",
            color: "text-subtle",
            children: tmp40(onSaved[28]).conjureLinkedNodes(tmp, "body-xs/medium", tmp42),
          };
          tmp39Result = _undefined2(tmp40(onSaved[39]).Text, obj5);
          const tmp40Result = tmp40(onSaved[28]);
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
        obj4.disabled = first4;
        obj4.onPress = function onPress(arg0) {
          closure_0 = arg0;
          closure_23(null);
          c29((arg0) => {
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
        obj6.children = _undefined2(projectId(onSaved[29]).TableCheckboxRow, obj4);
        let tmp39Result1 = _undefined2(projectId(onSaved[27]).TableRowGroup, obj6, key);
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
        obj7.pickingEmpty = true === _undefined4[found.key];
        obj7.disabled = first4;
        obj7.onChange = function onChange(arg0) {
          closure_0 = arg0;
          closure_23(null);
          c29((arg0) => {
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
          return closure_32(closure_0.key, arg0);
        };
        tmp39Result1 = _undefined2(notifyAgent(onSaved[32]), obj7, found.key);
        const tmp31 = notifyAgent(onSaved[32]);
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
              obj.disabled = first4;
              obj.onChange = function onChange(arg0) {
                closure_0 = arg0;
                closure_23(null);
                c29((arg0) => {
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
              tmp39Result1 = _undefined2(first4, obj, key);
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
        obj9.disabled = first4;
        obj9.onChange = function onChange(arg0) {
          closure_0 = arg0;
          closure_23(null);
          c29((arg0) => {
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
        tmp39Result1 = _undefined2(closure_21, obj9, key);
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
      const MAX_CONJURE_SETTING_VALUE_CHARS = projectId(onSaved[33]).MAX_CONJURE_SETTING_VALUE_CHARS;
    }
    let fieldKey;
    if (first5 != null) {
      fieldKey = first5.fieldKey;
    }
    if (fieldKey === key) {
      const message = first5.message;
    }
    if (closure_39) {
      const obj2 = {
        accessibilityLabel: projectId(onSaved[34]).conjureFieldAccessibilityLabel(key.label, true !== key.required),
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
        const intl3 = projectId(onSaved[19]).intl;
        stringResult = intl3.string(notifyAgent(onSaved[20])["4kCM6H"]);
      }
      obj2.description = stringResult;
      obj2.maxLength = MAX_CONJURE_SETTING_VALUE_CHARS;
      obj2.onChange = function onChange(arg0) {
        key = arg0;
        closure_23(null);
        key = key.key;
        c29((arg0) => {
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
      obj2.disabled = first4;
      const obj3 = { style: closure_5.setupField, children: null };
      const obj4 = { label: null, help: null, optional: null };
      ({ label: obj7.label, hint: obj7.help } = key);
      obj4.optional = true !== key.required;
      items = [_undefined2(notifyAgent(onSaved[34]), obj4)];
      if (true === key.multiline) {
        const obj6 = {};
        const merged = Object.assign(obj2);
        obj6.errorMessage = message;
        let str12 = "";
        if (typeof obj === "string") {
          str12 = obj;
        }
        obj6.value = str12;
        let tmp77Result = _undefined2(projectId(onSaved[35]).TextArea, obj6);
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
        if (c26) {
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
        tmp77Result = _undefined2(projectId(onSaved[36]).TextInput, obj8);
      }
      items[1] = tmp77Result;
      obj3.children = items;
      return first2(onBlur, obj3, key);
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
        if (c24) {
          if (items7.includes(key3)) {
            const intl2 = projectId(onSaved[19]).intl;
            stringResult1 = intl2.string(notifyAgent(onSaved[20])["PW1+MY"]);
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
          closure_23(null);
          key = key.key;
          c29((arg0) => {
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
        obj9.disabled = first4;
        let tmp71Result = _undefined2(projectId(onSaved[35]).TextArea, obj9, key);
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
        if (c24) {
          if (items7.includes(key2)) {
            const intl = projectId(onSaved[19]).intl;
            stringResult2 = intl.string(notifyAgent(onSaved[20])["PW1+MY"]);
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
          closure_23(null);
          key = key.key;
          c29((arg0) => {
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
        obj11.disabled = first4;
        const items1 = [_undefined2(projectId(onSaved[36]).TextInput, obj11)];
        let tmp21 = null;
        if (null != description) {
          const obj20 = { text: description, variant: "body-xs/normal", color: "text-muted" };
          tmp21 = _undefined2(notifyAgent(onSaved[28]), obj20);
        }
        items1[1] = tmp21;
        obj10.children = items1;
        tmp71Result = first2(onBlur, obj10, key);
        key2 = key.key;
      }
      return tmp71Result;
    }
  }
  function renderSecret(value) {
    const def = value.def;
    let label;
    if (def != null) {
      label = def.label;
    }
    if (label == null) {
      label = value.name;
    }
    let fieldKey;
    if (first5 != null) {
      fieldKey = first5.fieldKey;
    }
    if (fieldKey === value.name) {
      const message = first5.message;
    }
    if (closure_39) {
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
      let str4 = first1[value.name];
      if (str4 == null) {
        str4 = "";
      }
      obj2.value = str4;
      obj2.errorMessage = message;
      obj2.onChange = function onChange(arg0) {
        const name = arg0;
        closure_1_23(null);
        closure_1_12((arg0) => {
          const obj = {};
          const merged = Object.assign(arg0);
          obj[name.name] = name;
          return obj;
        });
      };
      obj2.onFocus = onFocus;
      obj2.onBlur = onBlur;
      obj2.disabled = first4;
      return _undefined2(notifyAgent(onSaved[37]), obj2, value.name);
    } else {
      const tmp5 = hintFor(value.def);
      if (value.set) {
        if (true !== _undefined[value.name]) {
          const intl2 = projectId(onSaved[19]).intl;
          const obj3 = { label };
          const accessibilityLabel = intl2.formatToPlainString(notifyAgent(onSaved[20]).aMAdSg, obj3);
          const obj4 = { label: null, disabled: null, action: null };
          const intl3 = projectId(onSaved[19]).intl;
          obj4.label = intl3.string(notifyAgent(onSaved[20]).RsvBGf);
          obj4.disabled = first4;
          obj4.action = function action() {
            return c14((arg0) => {
              const obj = {};
              const merged = Object.assign(arg0);
              obj[name.name] = true;
              return obj;
            });
          };
          items = [obj4];
          const obj5 = { label: null, variant: "destructive", disabled: null, action: null };
          const intl4 = projectId(onSaved[19]).intl;
          obj5.label = intl4.string(notifyAgent(onSaved[20]).hEo6kV);
          obj5.disabled = first4;
          obj5.action = function action() {
            closure_23(null);
            closure_16((arg0) => {
              const obj = {};
              const merged = Object.assign(arg0);
              obj[name.name] = true;
              return obj;
            });
            closure_18({ name: value.name, action: "undo" });
            const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
            const intl = util.intl;
            AccessibilityAnnouncer.announce(intl.string(_modDef4499.XEVR69), "polite");
          };
          items[1] = obj5;
          const obj6 = { style: closure_5.secretField, children: null };
          const obj7 = { style: closure_5.secretHeader, children: null };
          const obj8 = { variant: "body-sm/medium", color: "text-default", children: label };
          const items1 = [_undefined2(projectId(onSaved[39]).Text, obj8)];
          let tmp42Result = null;
          if (true !== first2[value.name]) {
            const obj9 = { style: closure_5.secretSaved, children: null };
            const obj10 = { size: "xs", color: notifyAgent(onSaved[13]).colors.ICON_FEEDBACK_POSITIVE };
            const items2 = [_undefined2(projectId(onSaved[40]).CircleCheckIcon, obj10)];
            const obj11 = { variant: "body-xs/semibold", color: "text-feedback-positive", children: null };
            const intl5 = projectId(onSaved[19]).intl;
            obj11.children = intl5.string(notifyAgent(onSaved[20])["6KzZZY"]);
            items2[1] = _undefined2(projectId(onSaved[39]).Text, obj11);
            obj9.children = items2;
            tmp42Result = first2(onBlur, obj9);
          }
          items1[1] = tmp42Result;
          obj7.children = items1;
          const items3 = [first2(onBlur, obj7), , ,];
          const obj12 = { style: closure_5.secretInputRow, children: null };
          const obj13 = { style: closure_5.secretInput, children: null };
          const obj14 = { accessibilityLabel: label, secureTextEntry: true, disabled: true, value: null };
          let str3 = "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022";
          if (true === first2[value.name]) {
            str3 = "";
          }
          obj14.value = str3;
          obj13.children = _undefined2(projectId(onSaved[36]).TextInput, obj14);
          const items4 = [_undefined2(onBlur, obj13)];
          if (true === first2[value.name]) {
            const obj15 = {
              ref(arg0) {
                ref.current["" + value.name + ":undo"] = arg0;
              },
              variant: "secondary",
              size: "md",
              text: null,
              accessibilityLabel: null,
              disabled: null,
              onPress: null,
            };
            const intl6 = projectId(onSaved[19]).intl;
            obj15.text = intl6.string(projectId(onSaved[19]).t.KyUKhT);
            const intl7 = projectId(onSaved[19]).intl;
            const obj16 = { label };
            obj15.accessibilityLabel = intl7.formatToPlainString(notifyAgent(onSaved[20]).bj3iqT, obj16);
            obj15.disabled = first4;
            obj15.onPress = function onPress() {
              closure_23(null);
              closure_16((arg0) => {
                items = [name.name];
                return flag(arg0, items.map(first3));
              });
              closure_18({ name: value.name, action: "menu" });
            };
            let tmp60Result = _undefined2(projectId(onSaved[41]).Button, obj15);
          } else {
            const obj17 = {
              items,
              enabled: !first4,
              children(ref) {
                const merged = Object.assign(ref, Object.assign({ ref: 0 }));
                const obj = {
                  ref: mergeProps.mergeRefs(ref.ref, (arg0) => {
                    ref.current["" + name.name + ":menu"] = arg0;
                  }),
                  variant: "secondary",
                  size: "md",
                  icon: gesture(MoreHorizontalIcon.MoreHorizontalIcon, { size: "sm" }),
                  disabled: first4,
                };
                const merged1 = Object.assign(merged);
                obj.accessibilityLabel = accessibilityLabel;
                return gesture(IconButton.IconButton, obj);
              },
            };
            tmp60Result = _undefined2(projectId(onSaved[42]).ContextMenu, obj17);
          }
          items4[1] = tmp60Result;
          obj12.children = items4;
          items3[1] = first2(onBlur, obj12);
          let tmp68 = null;
          if (true === first2[value.name]) {
            const obj18 = { variant: "body-xs/normal", color: "text-feedback-critical", children: null };
            const intl8 = projectId(onSaved[19]).intl;
            obj18.children = intl8.string(notifyAgent(onSaved[20]).XEVR69);
            tmp68 = _undefined2(projectId(onSaved[39]).Text, obj18);
          }
          items3[2] = tmp68;
          let tmp74 = null;
          if (null != tmp5) {
            const obj19 = { text: tmp5, variant: "body-xs/normal", color: "text-muted" };
            tmp74 = _undefined2(notifyAgent(onSaved[28]), obj19);
          }
          items3[3] = tmp74;
          obj6.children = items3;
          return first2(onBlur, obj6, value.name);
        }
      }
      let obj = { style: closure_5.linkedField, children: null };
      const obj20 = {
        label,
        placeholder: null,
        secureTextEntry: true,
        revealable: true,
        autoFocus: null,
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
        str = "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022";
      }
      obj20.placeholder = str;
      obj20.autoFocus = true === _undefined[value.name];
      let str2 = first1[value.name];
      if (str2 == null) {
        str2 = "";
      }
      obj20.value = str2;
      let name = value.name;
      let stringResult;
      if (c24) {
        if (items7.includes(name)) {
          let intl = projectId(onSaved[19]).intl;
          stringResult = intl.string(notifyAgent(onSaved[20])["PW1+MY"]);
        }
      }
      if (stringResult == null) {
        stringResult = message;
      }
      obj20.errorMessage = stringResult;
      obj20.onChange = function onChange(arg0) {
        const name = arg0;
        closure_1_23(null);
        closure_1_12((arg0) => {
          const obj = {};
          const merged = Object.assign(arg0);
          obj[name.name] = name;
          return obj;
        });
      };
      obj20.onFocus = onFocus;
      obj20.onBlur = onBlur;
      obj20.disabled = first4;
      const items5 = [_undefined2(projectId(onSaved[36]).TextInput, obj20)];
      let tmp25 = null;
      if (null != tmp5) {
        const obj21 = { text: tmp5, variant: "body-xs/normal", color: "text-muted" };
        tmp25 = _undefined2(notifyAgent(onSaved[28]), obj21);
      }
      items5[1] = tmp25;
      obj.children = items5;
      return first2(onBlur, obj, value.name);
    }
  }
  let tmp = ref();
  _slicedToArray = tmp;
  items = [onInputFocusChange];
  noop = noop.useCallback(() => {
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
  let items2 = [c13];
  const stateFromStores = projectId(onSaved[14]).useStateFromStores(items2, () =>
    ConjureSettingsStore.getSettings(projectId),
  );
  [values, closure_10] = noop.useState({});
  [first1, closure_12] = noop.useState({});
  let obj2 = projectId(onSaved[14]);
  [c13, c14] = noop.useState({});
  [first2, closure_16] = noop.useState({});
  [first3, closure_18] = noop.useState(null);
  ref = noop.useRef({});
  let items3 = [first3];
  const effect = noop.useEffect(() => {
    if (null != first3) {
      const _HermesInternal = HermesInternal;
      let tmp2 = ref.current["" + first3.name + ":" + first3.action];
      if (tmp2 == null) {
        tmp2 = null;
      }
      if (null != tmp2) {
        const obj2 = { ref: null, delay: 100 };
        const obj3 = { current: tmp2 };
        obj2.ref = obj3;
        const result = setAccessibilityFocus.setAccessibilityFocus(obj2);
      }
      closure_18(null);
    }
  }, items3);
  [first4, closure_21] = noop.useState(false);
  [first5, closure_23] = noop.useState(null);
  const tmp9 = _slicedToArray(noop.useState({}), 2);
  [c24, c25] = noop.useState(false);
  const tmp19 = _slicedToArray(noop.useState(false), 2);
  [c26, c27] = noop.useState(false);
  const tmp20 = _slicedToArray(noop.useState(false), 2);
  [c28, c29] = noop.useState(null);
  let tmp21 = _slicedToArray(noop.useState(null), 2);
  [c30, c31] = noop.useState({});
  closure_32 = noop.useCallback((arg0, arg1) => {
    closure_0 = arg0;
    closure_1 = arg1;
    _undefined5((arg0) => {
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
  let items4 = [stateFromStores];
  const memo = noop.useMemo(() => {
    let schema;
    if (stateFromStores != null) {
      schema = stateFromStores.schema;
    }
    if (schema == null) {
      schema = [];
    }
    return schema;
  }, items4);
  const tmp22 = _slicedToArray(noop.useState({}), 2);
  const guildId = projectId(onSaved[16]).useConjureSettingsGuildId(projectId, flag);
  let items5 = [memo, stateFromStores];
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
  }, items5);
  let found = memo.filter((type) => "secret" !== type.type);
  const items6 = [memo1];
  const memo2 = noop.useMemo(
    () =>
      new Map(
        memo1.map((name) => {
          items = [name.name, name];
          return items;
        }),
      ),
    items6,
  );
  let obj3 = projectId(onSaved[16]);
  let result = projectId(onSaved[17]).conjureSettingsRequestNamedKeys(projectId.scopeKeys);
  const found1 = result.filter((item) => {
    closure_0 = item;
    let someResult = found.some((key) => key.key === closure_0);
    if (!someResult) {
      someResult = memo2.has(item);
    }
    return someResult;
  });
  const shortLinks = tmp24;
  let result1 = null;
  if (null != stateFromStores) {
    result1 = tmp2(tmp3[17]).conjureSettingsRequestSections(found1, stateFromStores);
    const tmp2Result = tmp2(tmp3[17]);
  }
  let found2 = found;
  if (found1.length > 0) {
    found2 = found.filter((key) => found1.includes(key.key));
  }
  let entries = Object.entries(first2);
  let someResult = entries.some((item) => {
    [tmp, tmp2] = item;
    if (tmp2) {
      value = memo2.get(tmp);
      set = undefined;
      if (value != null) {
        set = value.set;
      }
    }
    return tmp2;
  });
  values = Object.values(first1);
  const someResult1 = values.some((item) => "" !== item.trim());
  if (someResult) {
    const _Object = Object;
    if (0 === Object.keys(values).length) {
      if (!someResult1) {
        items7 = [];
      }
      if (!someResult) {
        if (!someResult1) {
          let found3 = memo1;
          if (tmp24) {
            found3 = memo1.filter((name) => found1.includes(name.name));
          }
          result2 = tmp2(tmp3[18]).conjureMissingRequiredSettings(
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
          const tmp2Result7 = tmp2(tmp3[18]);
        }
        const items8 = [first2, memo, memo2, first1, stateFromStores, values];
        memo3 = obj.useMemo(() => {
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
          const keys = Object.keys(first2);
          const iter = keys[Symbol.iterator]();
          const nextResult = iter.next();
          while (iter !== undefined) {
            let tmp11 = nextResult;
            let tmp13 = first2[nextResult];
            if (tmp13) {
              value = memo2.get(tmp11);
              set = undefined;
              if (value != null) {
                set = value.set;
              }
              tmp13 = true === set;
            }
            if (tmp13) {
              obj[tmp11] = null;
            }
            continue;
          }
          const obj2 = {};
          tmp2 = entries[Symbol.iterator]();
          const merged = Object.assign(conjureSettingValues.conjureSettingValuesSubmission(stateFromStores, first));
          const merged1 = Object.assign(conjureSettingValues.conjureSecretsSubmission(memo, obj));
          return obj2;
        }, items8);
        let conjureSetupItemsResult = null;
        if (tmp24) {
          conjureSetupItemsResult = null;
          if (null != stateFromStores) {
            let obj5 = { values, secrets: first1 };
            conjureSetupItemsResult = tmp2(tmp3[22]).conjureSetupItems(found1, stateFromStores, obj5);
            const tmp2Result8 = tmp2(tmp3[22]);
          }
        }
        let items9 = conjureSetupItemsResult;
        if (conjureSetupItemsResult == null) {
          items9 = [];
        }
        const found4 = items9.filter((needed) => needed.needed);
        result3 = tmp2(tmp3[22]).conjureSetupNeededText(found4.map((label) => label.label));
        let items16;
        if (result1 != null) {
          items16 = result1.valueKeys;
        }
        if (items16 == null) {
          items16 = [];
        }
        const mapped = items16.map((item) => {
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
        const found6 = found.find((key) => key.key === c28);
        if (null != found6) {
          const draftErrorOfResult = draftErrorOf(found6);
        }
        someResult2 = memo.some((type) => {
          let tmp = "game" === type.type;
          if (tmp) {
            tmp = true === _undefined4[type.key];
          }
          return tmp;
        });
        let tmp36 = (null != memo3.values || null != memo3.secrets || null != key) && !someResult2;
        closure_47 = tmp36;
        const items10 = [tmp36, key, someResult2, notifyAgent, onSaved, projectId, first4, memo, result3, memo3];
        let message;
        const callback = obj.useCallback(
          onInputFocusChange(function* () {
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
                return { value: "JSON", done: null };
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
                    if (someResult2) {
                      c5 = 3;
                      return { value: false, done: true };
                    } else if (null != key) {
                      _undefined(true);
                      _undefined2(tmp41);
                      c5 = 3;
                      return { value: false, done: true };
                    } else {
                      if (closure_47) {
                        if (!first4) {
                          closure_21(true);
                          closure_23(null);
                          c3 = 2;
                          c4 = 3;
                          c5 = 1;
                          const obj4 = {
                            value: projectId(tmp55[23]).submitProjectSettings(projectId, memo3),
                            done: false,
                          };
                          return obj4;
                        }
                      }
                      c5 = 3;
                      return { value: true, done: true };
                    }
                  }
                } else if (1 === tmp8) {
                  c3 = 0;
                  closure_129_21(false);
                  throw tmp55;
                } else if (2 === tmp8) {
                  c3 = 1;
                  closure_128_2 = tmp55;
                  closure_129_23(projectId(tmp55[26]).parseConjureSettingsSaveError(closure_128_2, closure_129_33));
                  c3 = 0;
                  closure_129_21(false);
                  c5 = 3;
                  return { value: false, done: true };
                } else if (arg0 === 1) {
                  c5 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c3 = 0;
                  closure_129_21(false);
                  c5 = 3;
                  const obj7 = { value, done: true };
                  return obj7;
                } else {
                  rebuildRequired = value.rebuildRequired;
                  closure_128_1 = "" !== closure_129_43;
                  const obj8 = { rebuildRequired, notifyAgent: closure_129_1, incomplete: closure_128_1 };
                  const result = projectId(tmp55[24]).settleProjectSettingsSave(closure_129_0, obj8);
                  closure_129_10({});
                  closure_129_12({});
                  closure_129_14({});
                  closure_129_16({});
                  closure_129_25(false);
                  closure_129_27(false);
                  if (closure_128_1) {
                    const obj9 = { text: null, variant: "success" };
                    const intl = projectId(tmp55[19]).intl;
                    const obj11 = { items: closure_129_43 };
                    obj9.text = intl.formatToPlainString(tmp4(tmp55[20])["xfz7+k"], obj11);
                    projectId(tmp55[25]).showToast(obj9);
                    const obj = projectId(tmp55[25]);
                  } else if (closure_129_2 != null) {
                    closure_129_2();
                  }
                  c3 = 0;
                  closure_129_21(false);
                  c5 = 3;
                  const obj10 = projectId(tmp55[24]);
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
          items10,
        );
        if (first5 != null) {
          message = first5.message;
        }
        if (message == null) {
          message = null;
        }
        let tmp40 = null;
        if (null != message) {
          if (!tmp24) {
            let obj6 = { variant: "body-xs/normal", color: "text-feedback-critical", children: message };
            tmp40 = c14(tmp2(tmp3[39]).Text, obj6);
          } else {
            tmp40 = null;
          }
        }
        let obj7 = { style: tmp24 ? tmp.setupForm : tmp.section, children: null };
        let tmp44 = null;
        if (null != note) {
          tmp44 = null;
          if ("" !== note) {
            let obj8 = { text: note, variant: "body-sm/normal", color: "text-default", shortLinks: tmp24 };
            tmp44 = c14(notifyAgent(tmp3[28]), obj8);
          }
        }
        const items11 = [tmp44, , ,];
        let tmp47 = null;
        if (null != stateFromStores) {
          tmp47 = null;
          if (0 === found.length) {
            tmp47 = null;
            if (0 === memo1.length) {
              let obj9 = { variant: "body-sm/normal", color: "text-muted", children: null };
              let intl = tmp2(tmp3[19]).intl;
              obj9.children = intl.string(notifyAgent(tmp3[20]).lJJayk);
              tmp47 = c14(tmp2(tmp3[39]).Text, obj9);
            }
          }
        }
        items11[1] = tmp47;
        if (tmp24) {
          if (null != result1) {
            function renderScoped(item) {
              closure_0 = item;
              value = memo2.get(item);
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
            let tmp52 = null;
            if (result1.secretKeys.length > 0) {
              let obj10 = { title: null, children: null };
              let intl2 = tmp2(tmp3[19]).intl;
              obj10.title = intl2.string(notifyAgent(tmp3[20])["xEfQj/"]);
              const secretKeys = result1.secretKeys;
              obj10.children = secretKeys.map(renderScoped);
              tmp52 = c14(notifyAgent(tmp3[46]), obj10);
              const tmp55 = notifyAgent(tmp3[46]);
            }
            const items12 = [tmp52];
            let tmp42Result3 = null;
            if (result1.valueKeys.length > 0) {
              let obj11 = { style: tmp.section, children: null };
              let tmp42Result = null;
              if (result1.sectioned) {
                let obj12 = { style: tmp.sectionHeader, children: null };
                let obj13 = { variant: "heading-sm/semibold", children: null };
                let intl3 = tmp2(tmp3[19]).intl;
                obj13.children = intl3.string(notifyAgent(tmp3[20])["I+6HlE"]);
                const items13 = [c14(tmp2(tmp3[39]).Heading, obj13)];
                let obj14 = { variant: "body-xs/normal", color: "text-muted", children: null };
                let intl4 = tmp2(tmp3[19]).intl;
                obj14.children = intl4.string(notifyAgent(tmp3[20]).ZyFI3A);
                items13[1] = c14(tmp2(tmp3[39]).Text, obj14);
                obj12.children = items13;
                tmp42Result = tmp42(tmp43, obj12);
              }
              const items14 = [tmp42Result];
              const valueKeys2 = result1.valueKeys;
              items14[1] = valueKeys2.map(renderScoped);
              obj11.children = items14;
              tmp42Result3 = tmp42(tmp43, obj11);
            }
            let obj15 = { children: null };
            items12[1] = tmp42Result3;
            obj15.children = items12;
            let tmp42Result4 = tmp42(closure_16, obj15);
          }
          let obj16 = {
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
          items11[2] = tmp42Result4;
          items11[3] = tmp40;
          obj7.children = items11;
          obj16.fields = tmp42(tmp43, obj7);
          let obj17 = { style: tmp.section, children: null };
          let obj18 = { variant: "body-xs/normal", color: "text-muted", children: null };
          let intl5 = tmp2(tmp3[19]).intl;
          obj18.children = intl5.string(notifyAgent(tmp3[20]).jgDBJZ);
          const items15 = [c14(tmp2(tmp3[39]).Text, obj18), memo1.map(renderSecret), tmp40];
          obj17.children = items15;
          obj16.secretFields = tmp42(tmp43, obj17);
          obj16.loaded = null != stateFromStores;
          obj16.valueCount = found.length;
          obj16.secretCount = memo1.length;
          obj16.isScoped = tmp24;
          let tmp62 = null;
          if (null != conjureSetupItemsResult) {
            let obj19 = {
              filled: conjureSetupItemsResult.filter((filled) => filled.filled).length,
              total: conjureSetupItemsResult.length,
            };
            tmp62 = obj19;
          }
          obj16.progress = tmp62;
          if (null != found6) {
            if (null != draftErrorOfResult) {
              let result4 = tmp2(tmp3[22]).conjureSetupFieldErrorText(found6.label, draftErrorOfResult);
              const tmp2Result10 = tmp2(tmp3[22]);
            }
            obj16.status = result4;
            obj16.statusIsError = null != draftErrorOfResult;
            obj16.canSave = tmp36;
            obj16.saving = first4;
            obj16.saveError = message;
            obj16.submit = callback;
            obj16.validate = function validate() {
              if (0 !== items7.length) {
                _undefined3(true);
                if (closure_39) {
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
          result4 = null;
          if (null != conjureSetupItemsResult) {
            result4 = tmp2(tmp3[22]).conjureSetupStatusText(conjureSetupItemsResult);
            const tmp2Result11 = tmp2(tmp3[22]);
          }
        }
        tmp42Result4 = found.map(renderValueSetting);
        const tmp2Result9 = tmp2(tmp3[22]);
      }
      result2 = [];
    }
  }
  let obj4 = projectId(onSaved[17]);
  items7 = projectId(onSaved[18]).conjureMissingRequiredSettings(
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
}
