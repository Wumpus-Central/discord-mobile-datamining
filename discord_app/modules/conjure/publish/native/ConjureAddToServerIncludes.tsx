// discord_app/modules/conjure/publish/native/ConjureAddToServerIncludes.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef4434 from "../../intl/ConjureUntranslated.messages.js";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import useChannelNameDefault from "../../../channel/useChannelName.tsx";
import AppsIcon2 from "../../../../design/components/Icon/native/redesign/generated/AppsIcon.tsx";
import TableRow from "../../../../design/components/TableRow/native/TableRow.native.tsx";
import ConjureViewsTypes from "../../views/ConjureViewsTypes.tsx";
import BottomSheetTextInput from "../../../../design/components/Sheet/native/BottomSheetTextInput.native.tsx";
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
  const stringResult = intl.string(_modDef4434.RXXA5n);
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
function IncludeRow(icon) {
  let AppsIcon = icon.icon;
  if (AppsIcon === undefined) {
    AppsIcon = AppsIcon2.AppsIcon;
  }
  let children = icon.children;
  const tmp3 = closure_10();
  const obj = { style: tmp3.content, children: null };
  const obj2 = {
    style: tmp3.iconSlot,
    "aria-hidden": true,
    children: metroImportDefault(AppsIcon, {
      size: "custom",
      style: tmp3.icon,
      color: nativeDefault.colors.ICON_MUTED,
    }),
  };
  items = [metroImportDefault(View, obj2)];
  const obj4 = { style: tmp3.label, children: null };
  if (children == null) {
    const obj5 = { variant: "body-md/medium", color: "text-strong", children: icon.label };
    children = metroImportDefault(Text_Text.Text, obj5);
  }
  const obj6 = { accessible: false, arrow: false, label: null };
  obj4.children = children;
  items[1] = metroImportDefault(View, obj4);
  obj.children = items;
  obj6.label = React6(View, obj);
  return metroImportDefault(TableRow.TableRow, obj6);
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
const TABLE_DIVIDER_WIDTH = fn(6922).TABLE_DIVIDER_WIDTH;
const jsxProd = fn(21);
({ jsx: metroImportDefault, Fragment: closure_8, jsxs: closure_9 } = jsxProd);
const PX_24 = nativeDefault.space.PX_24;
const PX_8 = nativeDefault.space.PX_8;
const createStyles = fn(5299);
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
  marginStart: fn(6922).TABLE_ROW_PADDING + PX_24 + PX_8,
  marginTop: -TABLE_DIVIDER_WIDTH,
  height: TABLE_DIVIDER_WIDTH,
  backgroundColor: nativeDefault.colors.BORDER_SUBTLE,
};
obj2.iconSlot = { width: PX_24, height: PX_24, alignItems: "center", justifyContent: "center" };
let size = { width: nativeDefault.space.PX_20, height: nativeDefault.space.PX_20 };
obj2.icon = size;
obj2.label = { flex: 1 };
let obj5 = {};
const merged = Object.assign(fn(5827).TextStyleSheet["body-md/medium"]);
obj5.color = nativeDefault.colors.TEXT_STRONG;
obj5.alignSelf = "stretch";
obj5.padding = 0;
obj2.name = obj5;
let closure_10 = createStyles.createStyles(obj2);
size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/publish/native/ConjureAddToServerIncludes.tsx");

export default function ConjureAddToServerIncludes(review) {
  review = review.review;
  dependencyMap = undefined;
  const placement = review.placement;
  ({ includes, saving: c2 } = review);
  let num;
  if (placement != null) {
    num = placement.rows.length;
  }
  if (num == null) {
    num = 0;
  }
  if (0 !== num) {
    let obj = { style: tmp.section, children: null };
    let obj2 = { variant: "body-sm/medium", color: "text-subtle", accessibilityRole: "header", children: null };
    let intl = review(1114).intl;
    obj2.children = intl.string(placement(4434).qXebuS);
    items = [closure_7(review(5827).Text, obj2), , ,];
    let mapped;
    if (placement != null) {
      const rows = placement.rows;
      mapped = rows.map((missing) => {
        if (missing.missing) {
          let obj2 = { label: null };
          const intl2 = review(_undefined[9]).intl;
          let obj3 = { view: missing.name };
          obj2.label = intl2.formatToPlainString(placement(_undefined[10]).qRfT8T, obj3);
          let mapped = closure_1_7(IncludeRow, obj2, missing.view);
        } else if (0 === missing.appChannels.length) {
          let obj = { label: missing.name, children: null };
          if (null == missing.status) {
            obj.children = null;
            mapped = tmp2(tmp3, obj, missing.view);
          } else {
            const obj4 = { variant: "body-md/medium", color: "text-strong", children: missing.name };
            items = [closure_1_7(review(_undefined[8]).Text, obj4)];
            const intl = review(_undefined[9]).intl;
            if ("cant_add" === missing.status) {
              let IvElKv = placement(_undefined[10]).TK2mQq;
            } else {
              IvElKv = placement(_undefined[10]).IvElKv;
            }
            const obj5 = { children: null };
            const obj6 = { variant: "body-sm/normal", color: "text-subtle", children: intl.string(IvElKv) };
            items[1] = closure_1_7(review(_undefined[8]).Text, obj6);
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
              let tmp13Result = metroImportDefault(MountedChannelRow, obj2, key.key);
            } else {
              if ("" === key.name) {
                let name = missing.name;
              } else {
                name = key.name;
              }
              const obj = { label: name, children: null };
              let tmp5 = null;
              if (null != placement) {
                tmp5 = null;
                if (review.canNameAppChannels) {
                  tmp5 = null;
                  if (key.creates) {
                    tmp5 = null;
                    if (null != found) {
                      const obj3 = { placement, channel: key, value: found.name, disabled };
                      tmp5 = metroImportDefault(ChannelName, obj3);
                    }
                  }
                }
              }
              obj.children = tmp5;
              tmp13Result = metroImportDefault(IncludeRow, obj, key.key);
            }
            return tmp13Result;
          });
        }
        return mapped;
      });
    }
    let obj3 = { children: null };
    const items1 = [
      mapped,
      includes.map((label) =>
        closure_1_7(
          IncludeRow,
          { icon: review(_undefined[18]).INCLUDE_ICONS[label.icon], label: label.label },
          label.key,
        ),
      ),
    ];
    obj3.children = items1;
    items[1] = closure_9(IncludeRowGroup, obj3);
    let prop;
    if (placement != null) {
      prop = placement.appChannelsLimitCaption;
    }
    let tmp5Result = null;
    if (null != prop) {
      let obj4 = {
        variant: "body-sm/normal",
        color: "text-feedback-warning",
        children: placement.appChannelsLimitCaption,
      };
      tmp5Result = closure_7(tmp6(5827).Text, obj4);
    }
    items[2] = tmp5Result;
    let missingNotice;
    if (placement != null) {
      missingNotice = placement.missingNotice;
    }
    let tmp5Result2 = null;
    if (null != missingNotice) {
      let obj5 = {
        variant: "body-sm/normal",
        color: "text-feedback-critical",
        accessibilityRole: "alert",
        children: null,
      };
      let intl2 = tmp6(1114).intl;
      let obj6 = { views: null };
      const rows1 = placement.rows;
      let found = rows1.filter((missing) => missing.missing);
      const mapped1 = found.map((name) => name.name);
      obj6.views = mapped1.join(", ");
      obj5.children = intl2.formatToPlainString(tmp8(4434).Z36A4Q, obj6);
      tmp5Result2 = closure_7(tmp6(5827).Text, obj5);
    }
    items[3] = tmp5Result2;
    obj.children = items;
    let tmp3Result = closure_9(View, obj);
    tmp8 = placement;
  } else {
    tmp3Result = null;
  }
  return tmp3Result;
}
