// discord_app/modules/conjure/views/native/ConjureViewPlacementSection.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef4381 from "../../intl/ConjureUntranslated.messages.js";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import components_Button_Button from "../../../../design/components/Button/native/Button.native.tsx";
import TrashIcon from "../../../../design/components/Icon/native/redesign/generated/TrashIcon.tsx";
import TextInput from "../../../../design/components/TextInput/native/TextInput.native.tsx";
import ConjureViewsTypes from "../ConjureViewsTypes.tsx";
import IconButton from "../../../../design/components/Button/native/IconButton.native.tsx";
import ChevronLargeDownIcon from "../../../../design/components/Icon/native/redesign/generated/ChevronLargeDownIcon.tsx";
import ConjurePrivateAppChannelCheckboxDefault from "../../publish/native/ConjurePrivateAppChannelCheckbox.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
function StatusRow(row) {
  row = row.row;
  const tmp = closure_8();
  items = [tmp.statusRow];
  const obj = { style: items, accessible: true, children: null };
  items[1] = "cant_add" === row.status ? tmp.cantAddRow : tmp.unplacedRow;
  let str = "text-subtle";
  if ("cant_add" === row.status) {
    str = "text-default";
  }
  const items1 = [
    hasOwnProperty(Text_Text.Text, {
      variant: "body-sm/medium",
      color: str,
      style: tmp.statusName,
      children: row.name,
    }),
  ];
  let str2 = "text-muted";
  if ("cant_add" === row.status) {
    str2 = "text-feedback-warning";
  }
  const obj3 = { variant: "body-xs/medium", color: str2, children: null };
  const intl = util.intl;
  const tmp8 = _modDef4381;
  obj3.children = intl.string("cant_add" === row.status ? tmp8.TK2mQq : tmp8.IvElKv);
  items1[1] = hasOwnProperty(Text_Text.Text, obj3);
  obj.children = items1;
  return timestampProducer(View, obj);
}
function ViewPicker(label) {
  label = label.label;
  const choices = label.choices;
  value = label.value;
  dependencyMap = value;
  const onChange = label.onChange;
  const disabled = label.disabled;
  const tmp = closure_8();
  items = [choices, value, onChange];
  const memo = onChange.useMemo(() => {
    const found = choices.filter((missing) => !missing.missing);
    return found.map((label) => {
      const obj = { label: label.label, trailingIndicator: null, action: null };
      let CheckmarkLargeIcon;
      if (label.value === closure_2) {
        CheckmarkLargeIcon = label(closure_1_2[11]).CheckmarkLargeIcon;
      }
      obj.trailingIndicator = CheckmarkLargeIcon;
      obj.action = function action() {
        return onChange(label.value);
      };
      return obj;
    });
  }, items);
  label = choices.find((value) => value.value === value);
  let obj = { style: tmp.pickerRow, children: null };
  let str = "text-strong";
  if (label.missing) {
    str = "text-feedback-critical";
  }
  const items1 = [
    label(label(5762).Text, { variant: "body-sm/medium", color: str, style: tmp.pickerLabel, children: label }),
    label(label(10045).ContextMenu, {
      items: memo,
      title: label,
      enabled: !disabled,
      children(arg0) {
        ({ ref, onPress, accessibilityActions, onAccessibilityAction } = arg0);
        const obj = {
          ref,
          variant: "tertiary",
          size: "sm",
          shrink: true,
          text: null,
          icon: null,
          iconPosition: "end",
          disabled: null,
          accessibilityHint: null,
          onPress: null,
          accessibilityActions: null,
          onAccessibilityAction: null,
        };
        let str;
        if (label != null) {
          str = label.label;
        }
        if (str == null) {
          str = "";
        }
        obj.text = str;
        obj.icon = hasOwnProperty(ChevronLargeDownIcon.ChevronLargeDownIcon, { size: "xs" });
        obj.disabled = disabled;
        obj.accessibilityHint = label;
        obj.onPress = onPress;
        obj.accessibilityActions = accessibilityActions;
        obj.onAccessibilityAction = onAccessibilityAction;
        return hasOwnProperty(components_Button_Button.Button, obj);
      },
    }),
  ];
  obj.children = items1;
  return closure_6(disabled, obj);
}
function AppChannel(row) {
  row = row.row;
  const placement = row.placement;
  const placedChannelsPrivate = row.placedChannelsPrivate;
  const disabled = row.disabled;
  const tmp = closure_8();
  const trimmed = row.name.trim();
  if ("" === trimmed) {
    const intl = util.intl;
    let stringResult = intl.string(_modDef4381.xI4N6Q);
  } else {
    const _HermesInternal = HermesInternal;
    stringResult = "#" + trimmed;
  }
  items = [placement, row.key];
  let found;
  const callback = noop.useCallback((arg0) => placement.setAppChannelView(row.key, arg0), items);
  if (placedChannelsPrivate != null) {
    const channels = placedChannelsPrivate.channels;
    found = channels.find((key) => key.key === row.key);
  }
  const obj = { style: tmp.channel, children: null };
  const obj2 = { label: null, value: null, onChange: null, maxLength: null, disabled: null, errorMessage: null };
  const intl2 = util.intl;
  obj2.label = intl2.string(_modDef4381.RXXA5n);
  obj2.value = row.name;
  obj2.onChange = function onChange(arg0) {
    return placement.renameAppChannel(row.key, arg0);
  };
  obj2.maxLength = ConjureViewsTypes.CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH;
  let tmp16 = disabled;
  if (!disabled) {
    tmp16 = null != row.existing;
  }
  obj2.disabled = tmp16;
  obj2.errorMessage = placement.channelError(row.key);
  const items1 = [hasOwnProperty(TextInput.TextInput, obj2)];
  const obj3 = { style: tmp.channelFooter, children: null };
  const obj4 = { style: tmp.channelPicker, children: null };
  const obj5 = { label: null, choices: null, value: null, missing: null, onChange: null, disabled: null };
  const intl3 = util.intl;
  obj5.label = intl3.formatToPlainString(_modDef4381.oAyECS, { channel: stringResult });
  obj5.choices = placement.channelChoices(row.view);
  obj5.value = row.view;
  obj5.missing = placement.isMissing(row.view);
  obj5.onChange = callback;
  obj5.disabled = disabled;
  obj4.children = hasOwnProperty(ViewPicker, obj5);
  const items2 = [hasOwnProperty(View, obj4), ,];
  let tmp12Result = null;
  if (null != found) {
    tmp12Result = null;
    if (null != placedChannelsPrivate) {
      const obj7 = { channelLabel: null, checked: null, onToggle: null, disabled: null };
      ({ label: obj6.channelLabel, isPrivate: obj6.checked } = found);
      obj7.onToggle = function onToggle(arg0) {
        return placedChannelsPrivate.setPrivate(row.key, arg0);
      };
      obj7.disabled = disabled;
      tmp12Result = hasOwnProperty(ConjurePrivateAppChannelCheckboxDefault, obj7);
    }
  }
  items2[1] = tmp12Result;
  const obj13 = {
    variant: "tertiary",
    size: "sm",
    icon: hasOwnProperty(TrashIcon.TrashIcon, { size: "sm" }),
    disabled,
    accessibilityLabel: null,
    onPress: null,
  };
  const intl4 = util.intl;
  obj13.accessibilityLabel = intl4.formatToPlainString(_modDef4381.B3mNv4, { channel: stringResult });
  obj13.onPress = function onPress() {
    return placement.removeAppChannel(row.key);
  };
  items2[2] = hasOwnProperty(IconButton.IconButton, obj13);
  obj3.children = items2;
  items1[1] = timestampProducer(View, obj3);
  obj.children = items1;
  return timestampProducer(View, obj);
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6, Fragment: metroImportDefault } = jsxProd);
const createStyles = fn(5242);
let obj2 = {
  section: { gap: nativeDefault.space.PX_12 },
  heading: null,
  pickerRow: null,
  pickerLabel: null,
  appChannels: null,
  channel: null,
  channelFooter: null,
  channelPicker: null,
  addRow: null,
  addHint: null,
  statusRow: null,
  cantAddRow: null,
  unplacedRow: null,
  statusName: null,
};
let obj3 = { gap: nativeDefault.space.PX_12 };
obj2.heading = { gap: nativeDefault.space.PX_4 };
let obj4 = { gap: nativeDefault.space.PX_4 };
obj2.pickerRow = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  gap: nativeDefault.space.PX_16,
  minHeight: nativeDefault.space.PX_32,
};
obj2.pickerLabel = { flexShrink: 1, minWidth: "40%" };
let obj5 = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  gap: nativeDefault.space.PX_16,
  minHeight: nativeDefault.space.PX_32,
};
obj2.appChannels = { gap: nativeDefault.space.PX_8 };
let obj6 = { gap: nativeDefault.space.PX_8 };
obj2.channel = {
  gap: nativeDefault.space.PX_4,
  paddingVertical: nativeDefault.space.PX_8,
  borderTopWidth: 1,
  borderTopColor: nativeDefault.colors.BORDER_SUBTLE,
};
let obj7 = {
  gap: nativeDefault.space.PX_4,
  paddingVertical: nativeDefault.space.PX_8,
  borderTopWidth: 1,
  borderTopColor: nativeDefault.colors.BORDER_SUBTLE,
};
obj2.channelFooter = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  gap: nativeDefault.space.PX_8,
};
obj2.channelPicker = { flex: 1 };
let obj8 = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  gap: nativeDefault.space.PX_8,
};
obj2.addRow = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
obj2.addHint = { flexShrink: 1 };
let obj9 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
obj2.statusRow = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  gap: nativeDefault.space.PX_8,
  paddingVertical: nativeDefault.space.PX_8,
  paddingHorizontal: nativeDefault.space.PX_12,
  borderRadius: nativeDefault.radii.sm,
};
let obj10 = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  gap: nativeDefault.space.PX_8,
  paddingVertical: nativeDefault.space.PX_8,
  paddingHorizontal: nativeDefault.space.PX_12,
  borderRadius: nativeDefault.radii.sm,
};
obj2.cantAddRow = { backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_WARNING };
let obj11 = { backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_WARNING };
obj2.unplacedRow = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
obj2.statusName = { flexShrink: 1 };
let closure_8 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/views/native/ConjureViewPlacementSection.tsx");

export default function ConjureViewPlacementSection(placement) {
  placement = placement.placement;
  ({ placedChannelsPrivate: importDefault, disabled } = placement);
  const tmp = closure_8();
  ({ draft, rows } = placement);
  const found = rows.filter((status) => "cant_add" === status.status);
  const rows1 = placement.rows;
  const found1 = rows1.filter((status) => "unplaced" === status.status);
  let tmp4 = draft.appChannels.length >= placement(disabled[5]).CONJURE_MAX_VIEW_APP_CHANNELS;
  if (!tmp4) {
    tmp4 = null != placement.appChannelsLimitCaption;
  }
  const obj = { style: tmp.section, children: null };
  const obj2 = { style: tmp.heading, children: null };
  const obj3 = { variant: "body-sm/medium", color: "text-subtle", accessibilityRole: "header", children: null };
  const intl = tmp2(tmp3[7]).intl;
  obj3.children = intl.string(require("../../intl/ConjureUntranslated.messages.js")["zI+Y/G"]);
  items = [closure_5(placement(disabled[6]).Text, obj3)];
  const obj4 = { variant: "body-xs/normal", color: "text-muted", children: null };
  const intl2 = tmp2(tmp3[7]).intl;
  obj4.children = intl2.string(require("../../intl/ConjureUntranslated.messages.js").yUT1lm);
  items[1] = closure_5(placement(disabled[6]).Text, obj4);
  obj2.children = items;
  const items1 = [closure_6(View, obj2), , , ,];
  let tmp8Result = null;
  if (null != placement.missingNotice) {
    const obj5 = { variant: "body-sm/medium", color: "text-feedback-critical", children: placement.missingNotice };
    tmp8Result = closure_5(tmp2(tmp3[6]).Text, obj5);
  }
  items1[1] = tmp8Result;
  const obj6 = { label: null, choices: null, value: null, missing: null, onChange: null, disabled: null };
  const intl3 = tmp2(tmp3[7]).intl;
  obj6.label = intl3.string(require("../../intl/ConjureUntranslated.messages.js").ZWevfx);
  obj6.choices = placement.surfaceChoices(draft.activity);
  obj6.value = draft.activity;
  obj6.missing = placement.isMissing(draft.activity);
  obj6.onChange = placement.setActivity;
  obj6.disabled = disabled;
  items1[2] = closure_5(ViewPicker, obj6);
  if (placement.personal) {
    const obj7 = { variant: "body-xs/normal", color: "text-muted", children: null };
    const intl10 = tmp2(tmp3[7]).intl;
    obj7.children = intl10.string(require("../../intl/ConjureUntranslated.messages.js").Tg4m1p);
    let tmp8Result4 = closure_5(tmp2(tmp3[6]).Text, obj7);
  } else {
    const obj8 = { label: null, choices: null, value: null, missing: null, onChange: null, disabled: null };
    const intl4 = tmp2(tmp3[7]).intl;
    obj8.label = intl4.string(require("../../intl/ConjureUntranslated.messages.js").gRNv14);
    obj8.choices = placement.surfaceChoices(draft.voiceChannel);
    obj8.value = draft.voiceChannel;
    obj8.missing = placement.isMissing(draft.voiceChannel);
    obj8.onChange = placement.setVoiceChannel;
    obj8.disabled = disabled;
    const items2 = [closure_5(ViewPicker, obj8)];
    const obj9 = { style: tmp.appChannels, children: null };
    const obj10 = { variant: "body-sm/medium", color: "text-default", accessibilityRole: "header", children: null };
    const intl5 = tmp2(tmp3[7]).intl;
    obj10.children = intl5.string(require("../../intl/ConjureUntranslated.messages.js")["8NKFKk"]);
    const items3 = [closure_5(tmp2(tmp3[6]).Text, obj10), , , , ,];
    let tmp8Result5 = null;
    if (0 === draft.appChannels.length) {
      const obj11 = { variant: "body-xs/normal", color: "text-muted", children: null };
      const intl6 = tmp2(tmp3[7]).intl;
      obj11.children = intl6.string(require("../../intl/ConjureUntranslated.messages.js")["62VVHK"]);
      tmp8Result5 = closure_5(tmp2(tmp3[6]).Text, obj11);
    }
    items3[1] = tmp8Result5;
    const appChannels = draft.appChannels;
    items3[2] = appChannels.map((row) =>
      hasOwnProperty(AppChannel, { row, placement, placedChannelsPrivate, disabled }, row.key),
    );
    items3[3] = found.map((row) => closure_1_5(StatusRow, { row }, row.view));
    let tmp8Result6 = null;
    if (placement.hasExistingAppChannel) {
      const obj12 = { variant: "body-xs/normal", color: "text-muted", children: null };
      const intl7 = tmp2(tmp3[7]).intl;
      obj12.children = intl7.string(require("../../intl/ConjureUntranslated.messages.js").AMgl7V);
      tmp8Result6 = closure_5(tmp2(tmp3[6]).Text, obj12);
    }
    items3[4] = tmp8Result6;
    const obj13 = { style: tmp.addRow, children: null };
    const obj14 = { variant: "secondary", size: "sm", text: null, icon: null, disabled: null, onPress: null };
    const intl8 = tmp2(tmp3[7]).intl;
    obj14.text = intl8.string(require("../../intl/ConjureUntranslated.messages.js")["3g7BVY"]);
    obj14.icon = closure_5(tmp2(tmp3[10]).PlusSmallIcon, { size: "xs" });
    if (!disabled) {
      disabled = !placement.canAddAppChannel;
    }
    obj14.disabled = disabled;
    obj14.onPress = placement.addAppChannel;
    const items4 = [closure_5(tmp2(tmp3[9]).Button, obj14)];
    let str = "text-muted";
    if (tmp4) {
      str = "text-feedback-warning";
    }
    const obj15 = { variant: "body-xs/normal", color: str, style: tmp.addHint, children: null };
    if (tmp4) {
      let appChannelsLimitCaption = placement.appChannelsLimitCaption;
      if (appChannelsLimitCaption == null) {
        const intl9 = tmp2(tmp3[7]).intl;
        const obj16 = { used: draft.appChannels.length, limit: tmp2(tmp3[5]).CONJURE_MAX_VIEW_APP_CHANNELS };
        appChannelsLimitCaption = intl9.formatToPlainString(
          require("../../intl/ConjureUntranslated.messages.js").ksmlIO,
          obj16,
        );
      }
      let appChannelLimitHint = appChannelsLimitCaption;
    } else {
      appChannelLimitHint = placement.appChannelLimitHint;
    }
    const obj17 = { children: null };
    obj15.children = appChannelLimitHint;
    items4[1] = closure_5(tmp2(tmp3[6]).Text, obj15);
    obj13.children = items4;
    items3[5] = closure_6(View, obj13);
    obj9.children = items3;
    items2[1] = closure_6(View, obj9);
    obj17.children = items2;
    tmp8Result4 = closure_6(closure_7, obj17);
  }
  items1[3] = tmp8Result4;
  items1[4] = found1.map((row) => closure_1_5(StatusRow, { row }, row.view));
  obj.children = items1;
  return closure_6(View, obj);
}
