// discord_app/modules/conjure/publish/native/ConjureAddToServerIncludes.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import useChannelNameDefault from "../../../channel/useChannelName.tsx";
import AppsLockIcon2 from "../../../../design/components/Icon/native/redesign/generated/AppsLockIcon.tsx";
import AppsIcon2 from "../../../../design/components/Icon/native/redesign/generated/AppsIcon.tsx";
import TableRow from "../../../../design/components/TableRow/native/TableRow.native.tsx";
import ConjureViewsTypes from "../../views/ConjureViewsTypes.tsx";
import BottomSheetTextInput from "../../../../design/components/Sheet/native/BottomSheetTextInput.native.tsx";
import conjurePublishIncludeIcons from "conjurePublishIncludeIcons.tsx";
import ConjurePrivateAppChannelCheckboxDefault from "ConjurePrivateAppChannelCheckbox.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import ChannelStore from "../../../../stores/ChannelStore.tsx";

require = fn;
function ChannelName(placement) {
  placement = placement.placement;
  const channel = placement.channel;
  c2 = undefined;
  let name;
  const tmp = closure_10();
  [tmp3, c2] = noop.useState(null);
  const intl = util.intl;
  const stringResult = intl.string(_modDef4499.RXXA5n);
  const channelErrorResult = placement.channelError(channel.key);
  if ("" !== channel.name) {
    name = channel.name;
  }
  const obj = {
    accessibilityLabel: stringResult,
    placeholder: stringResult,
    style: tmp.name,
    value: tmp3,
    autoCapitalize: "none",
    autoCorrect: false,
    maxLength: ConjureViewsTypes.CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH,
    editable: !placement.disabled,
    onFocus() {
      return _undefined(name);
    },
    onChangeText(arg0) {
      _undefined(arg0);
      placement.renameAppChannel(channel.key, arg0, { rememberName: true });
    },
    onBlur() {
      return _undefined(null);
    },
  };
  const children = [metroImportDefault(BottomSheetTextInput.BottomSheetTextInput, obj)];
  let tmp10Result = null;
  if (null != channelErrorResult) {
    const obj2 = {
      variant: "body-sm/normal",
      color: "text-feedback-critical",
      accessibilityRole: "alert",
      children: channelErrorResult,
    };
    tmp10Result = metroImportDefault(Text_Text.Text, obj2);
  }
  children[1] = tmp10Result;
  return React6(React5, { children });
}
function IncludeRowGroup(children) {
  _require = closure_10();
  const Children = noop.Children;
  let obj = { hasIcons: true, children: null };
  let obj2 = { children: null };
  const Children1 = noop.Children;
  obj2.children = Children1.map(Children.toArray(children.children), (arg0, arg1) => {
    let tmp3 = null;
    if (arg1 > 0) {
      const obj = { style: divider.divider };
      tmp3 = metroImportDefault(View, obj);
    }
    const obj2 = { children: null };
    items = [tmp3, arg0];
    obj2.children = items;
    return React6(React5, obj2);
  });
  obj.children = closure_7(View, obj2);
  return closure_7(require("TableRowGroup").TableRowGroup, obj);
}
function NOOP() {}
function IncludeRow(icon) {
  let AppsIcon = icon.icon;
  if (AppsIcon === undefined) {
    AppsIcon = AppsIcon2.AppsIcon;
  }
  let children = icon.children;
  ({ label, trailing } = icon);
  const tmp3 = closure_10();
  const obj = { accessible: false, arrow: false, trailing, label: null };
  const obj2 = { style: tmp3.content, children: null };
  const obj3 = {
    style: tmp3.iconSlot,
    "aria-hidden": true,
    children: metroImportDefault(AppsIcon, {
      size: "custom",
      style: tmp3.icon,
      color: nativeDefault.colors.ICON_MUTED,
    }),
  };
  items = [metroImportDefault(View, obj3)];
  const obj5 = { style: tmp3.label, children: null };
  if (children == null) {
    const obj6 = { variant: "body-md/medium", color: "text-strong", children: label };
    children = metroImportDefault(Text_Text.Text, obj6);
  }
  obj5.children = children;
  items[1] = metroImportDefault(View, obj5);
  obj2.children = items;
  obj.label = React6(View, obj2);
  return metroImportDefault(TableRow.TableRow, obj);
}
function MountedChannelRow(id) {
  id = id.id;
  items = [ChannelStore];
  const items1 = [id];
  const stateFromStores = id(504).useStateFromStores(items, () => ChannelStore.getChannel(id), items1);
  let label = useChannelNameDefault(stateFromStores);
  if (label == null) {
    label = id.recordedName;
  }
  return closure_7(IncludeRow, { label });
}
const View = fn(17).View;
const TABLE_DIVIDER_WIDTH = fn(7021).TABLE_DIVIDER_WIDTH;
const jsxProd = fn(21);
({ jsx: metroImportDefault, Fragment: closure_8, jsxs: closure_9 } = jsxProd);
const PX_24 = nativeDefault.space.PX_24;
const PX_8 = nativeDefault.space.PX_8;
const createStyles = fn(5398);
let obj2 = {
  section: { gap: nativeDefault.space.PX_8 },
  content: { flexDirection: "row", alignItems: "center", gap: PX_8 },
  divider: null,
  iconSlot: null,
  icon: null,
  label: null,
  name: null,
};
let obj3 = { gap: nativeDefault.space.PX_8 };
obj2.divider = {
  marginStart: fn(7021).TABLE_ROW_PADDING + PX_24 + PX_8,
  marginTop: -TABLE_DIVIDER_WIDTH,
  height: TABLE_DIVIDER_WIDTH,
  backgroundColor: nativeDefault.colors.BORDER_SUBTLE,
};
obj2.iconSlot = { width: PX_24, height: PX_24, alignItems: "center", justifyContent: "center" };
let size = { width: nativeDefault.space.PX_20, height: nativeDefault.space.PX_20 };
obj2.icon = size;
obj2.label = { flex: 1 };
let obj5 = {};
const merged = Object.assign(fn(5926).TextStyleSheet["body-md/medium"]);
obj5.color = nativeDefault.colors.TEXT_STRONG;
obj5.alignSelf = "stretch";
obj5.padding = 0;
obj2.name = obj5;
let closure_10 = createStyles.createStyles(obj2);
size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/publish/native/ConjureAddToServerIncludes.tsx");

export default function ConjureAddToServerIncludes(review) {
  review = review.review;
  saving = undefined;
  c4 = undefined;
  appChannelsPrivateDenied = undefined;
  let shared;
  const placement = review.placement;
  ({ includes, saving } = review);
  const appChannelsPrivate = review.appChannelsPrivate;
  ({ placedChannelsPrivate: c4, appChannelsPrivateDenied } = review);
  let num;
  if (placement != null) {
    num = placement.rows.length;
  }
  if (num == null) {
    num = 0;
  }
  if (0 === num) {
    if (0 === includes.length) {
      return null;
    }
  }
  let num2 = 0;
  if (null == placement) {
    num2 = includes.filter((creates) => creates.creates).length;
  }
  shared = undefined;
  if (appChannelsPrivate != null) {
    shared = appChannelsPrivate.shared;
  }
  if (shared == null) {
    if (appChannelsPrivateDenied) {
      appChannelsPrivateDenied = num2 > 1;
    }
    shared = appChannelsPrivateDenied;
  }
  let obj = { style: closure_10().section, children: null };
  let obj2 = { variant: "body-sm/medium", color: "text-subtle", accessibilityRole: "header", children: null };
  let intl = review(saving[9]).intl;
  obj2.children = intl.string(placement(saving[10]).qXebuS);
  items = [closure_7(review(saving[8]).Text, obj2), , , ,];
  let mapped;
  if (placement != null) {
    const rows = placement.rows;
    mapped = rows.map((missing) => {
      if (missing.missing) {
        let obj2 = { label: null };
        const intl2 = review(saving[9]).intl;
        let obj3 = { view: missing.name };
        obj2.label = intl2.formatToPlainString(placement(saving[10]).qRfT8T, obj3);
        let mapped = closure_1_7(IncludeRow, obj2, missing.view);
      } else if (0 === missing.appChannels.length) {
        let obj = { label: missing.name, children: null };
        if (null == missing.status) {
          obj.children = null;
          mapped = tmp2(tmp3, obj, missing.view);
        } else {
          let obj4 = { variant: "body-md/medium", color: "text-strong", children: missing.name };
          items = [closure_1_7(review(saving[8]).Text, obj4)];
          const intl = review(saving[9]).intl;
          if ("cant_add" === missing.status) {
            let IvElKv = placement(saving[10]).TK2mQq;
          } else {
            IvElKv = placement(saving[10]).IvElKv;
          }
          let obj5 = { children: null };
          const obj6 = { variant: "body-sm/normal", color: "text-subtle", children: intl.string(IvElKv) };
          items[1] = closure_1_7(review(saving[8]).Text, obj6);
          obj5.children = items;
          closure_1_9(closure_1_8, obj5);
        }
      } else {
        let appChannels = missing.appChannels;
        mapped = appChannels.map((key) => {
          missing = key;
          let found;
          if (placement != null) {
            const appChannels = placement.draft.appChannels;
            found = appChannels.find((key) => key.key === key.key);
          }
          let existing;
          if (found != null) {
            existing = found.existing;
          }
          if (null != existing) {
            const obj2 = { id: found.existing.id, recordedName: found.existing.recordedName };
            return metroImportDefault(MountedChannelRow, obj2, key.key);
          } else {
            if ("" === key.name) {
              let name = missing.name;
            } else {
              name = key.name;
            }
            missing = key;
            if (key.creates) {
              if (null != _private) {
                const channels = _private.channels;
                const found1 = channels.find((key) => key.key === key.key);
                if (null != found1) {
                  const obj3 = { isPrivate: found1.isPrivate, trailing: null };
                  const obj4 = { channelLabel: null, checked: null, onToggle: null, disabled: null };
                  ({ label: obj6.channelLabel, isPrivate: obj6.checked } = found1);
                  obj4.onToggle = function onToggle(arg0) {
                    return _private.setPrivate(key.key, arg0);
                  };
                  obj4.disabled = saving;
                  obj3.trailing = metroImportDefault(ConjurePrivateAppChannelCheckboxDefault, obj4);
                  let obj = obj3;
                }
              }
              if (appChannelsPrivateDenied) {
                const obj5 = { isPrivate: false, trailing: null };
                const obj7 = { channelLabel: null, checked: false, onToggle: null, disabled: true };
                const _HermesInternal = HermesInternal;
                obj7.channelLabel = "#" + name;
                obj7.onToggle = NOOP;
                obj5.trailing = metroImportDefault(ConjurePrivateAppChannelCheckboxDefault, obj7);
                let obj8 = obj5;
              } else {
                obj8 = { isPrivate: false };
              }
              obj = obj8;
            } else {
              obj = { isPrivate: false };
            }
            if (obj.isPrivate) {
              let AppsIcon = AppsLockIcon2.AppsLockIcon;
            } else {
              AppsIcon = AppsIcon2.AppsIcon;
            }
            const obj9 = { icon: AppsIcon, label: name, trailing: obj.trailing, children: null };
            let tmp21 = null;
            if (null != placement) {
              tmp21 = null;
              if (review.canNameAppChannels) {
                tmp21 = null;
                if (key.creates) {
                  tmp21 = null;
                  if (null != found) {
                    const obj17 = { placement, channel: key, value: found.name, disabled: saving };
                    tmp21 = metroImportDefault(ChannelName, obj17);
                  }
                }
              }
            }
            obj9.children = tmp21;
            return metroImportDefault(IncludeRow, obj9, key.key);
          }
        });
      }
      return mapped;
    });
  }
  let obj3 = { children: null };
  const items1 = [
    mapped,
    includes.map((icon) => {
      if ("app_channel" === icon.icon) {
        if (icon.creates) {
          let isPrivate;
          if (appChannelsPrivate != null) {
            isPrivate = appChannelsPrivate.isPrivate;
          }
          if (true === isPrivate) {
            let AppsLockIcon = AppsLockIcon2.AppsLockIcon;
            let obj = dependencyMap;
          }
          const obj3 = { icon: AppsLockIcon, label: null, trailing: null };
          ({ label: obj2.label, label } = icon);
          if (icon.creates) {
            if (null == placement) {
              if (!shared) {
                let setPrivate = appChannelsPrivate;
                if (null != appChannelsPrivate) {
                  obj = { channelLabel: label, checked: null, onToggle: null, disabled: null };
                  label = setPrivate.isPrivate;
                  obj.checked = label;
                  setPrivate = setPrivate.setPrivate;
                  obj.onToggle = setPrivate;
                  obj.disabled = saving;
                  let tmpResult = metroImportDefault(ConjurePrivateAppChannelCheckboxDefault, obj);
                } else if (appChannelsPrivateDenied) {
                  const obj5 = { channelLabel: label, checked: false, onToggle: NOOP, disabled: true };
                  tmpResult = metroImportDefault(ConjurePrivateAppChannelCheckboxDefault, obj5);
                }
              }
            }
          }
          obj3.trailing = undefined;
          return metroImportDefault(tmp2, obj3, icon.key);
        }
      }
      obj = dependencyMap;
      AppsLockIcon = conjurePublishIncludeIcons.INCLUDE_ICONS[icon.icon];
    }),
  ];
  obj3.children = items1;
  items[1] = closure_9(IncludeRowGroup, obj3);
  let tmp5Result = null;
  if (null == placement) {
    tmp5Result = null;
    if (shared) {
      let obj4 = { label: null, value: null, disabled: null, onValueChange: null };
      let intl2 = tmp6(tmp7[9]).intl;
      obj4.label = intl2.string(tmp8(tmp7[10]).Ibrgwj);
      let isPrivate;
      if (appChannelsPrivate != null) {
        isPrivate = appChannelsPrivate.isPrivate;
      }
      obj4.value = true === isPrivate;
      if (!saving) {
        saving = null == appChannelsPrivate;
      }
      let obj5 = { hasIcons: false, children: null };
      obj4.disabled = saving;
      obj4.onValueChange = function onValueChange(arg0) {
        let setPrivateResult;
        if (appChannelsPrivate != null) {
          setPrivateResult = appChannelsPrivate.setPrivate(arg0);
        }
        return setPrivateResult;
      };
      obj5.children = closure_7(tmp6(tmp7[21]).TableSwitchRow, obj4);
      tmp5Result = closure_7(tmp6(tmp7[13]).TableRowGroup, obj5);
    }
  }
  items[2] = tmp5Result;
  let prop;
  if (placement != null) {
    prop = placement.appChannelsLimitCaption;
  }
  let tmp5Result3 = null;
  if (null != prop) {
    let obj6 = {
      variant: "body-sm/normal",
      color: "text-feedback-warning",
      children: placement.appChannelsLimitCaption,
    };
    tmp5Result3 = closure_7(tmp6(tmp7[8]).Text, obj6);
  }
  items[3] = tmp5Result3;
  let missingNotice;
  if (placement != null) {
    missingNotice = placement.missingNotice;
  }
  let tmp5Result4 = null;
  if (null != missingNotice) {
    let obj7 = {
      variant: "body-sm/normal",
      color: "text-feedback-critical",
      accessibilityRole: "alert",
      children: null,
    };
    const intl3 = tmp6(tmp7[9]).intl;
    let obj8 = { views: null };
    const rows1 = placement.rows;
    let found = rows1.filter((missing) => missing.missing);
    const mapped1 = found.map((name) => name.name);
    obj8.views = mapped1.join(", ");
    obj7.children = intl3.formatToPlainString(tmp8(tmp7[10]).Z36A4Q, obj8);
    tmp5Result4 = closure_7(tmp6(tmp7[8]).Text, obj7);
  }
  items[4] = tmp5Result4;
  obj.children = items;
  return closure_9(appChannelsPrivateDenied, obj);
}
