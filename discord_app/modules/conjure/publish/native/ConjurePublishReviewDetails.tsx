// discord_app/modules/conjure/publish/native/ConjurePublishReviewDetails.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import AppsLockIcon2 from "../../../../design/components/Icon/native/redesign/generated/AppsLockIcon.tsx";
import Badge from "../../../../design/components/Badge/native/Badge.native.tsx";
import conjurePublishIncludeIcons from "conjurePublishIncludeIcons.tsx";
import ConjurePrivateAppChannelCheckboxDefault from "ConjurePrivateAppChannelCheckbox.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
function RowSection(rows) {
  rows = rows.rows;
  let tmp2 = null;
  if (0 !== rows.length) {
    obj = { style: tmp.section, children: null };
    const obj2 = { variant: "body-sm/medium", color: "text-subtle", accessibilityRole: "header", children: rows.title };
    items = [React4(Text_Text.Text, obj2), rows];
    obj.children = items;
    tmp2 = timestampProducer(View, obj);
  }
  return tmp2;
}
function ContentRow(isNew) {
  let flag = isNew.isNew;
  ({ icon, label } = isNew);
  if (flag === undefined) {
    flag = false;
  }
  let trailing = isNew.trailing;
  if (trailing === undefined) {
    trailing = null;
  }
  const tmp2 = closure_8();
  obj = { style: tmp2.row, children: null };
  items = [
    React4(icon, { size: "xs", color: nativeDefault.colors.ICON_MUTED }),
    React4(Text_Text.Text, {
      variant: "body-sm/medium",
      color: "text-strong",
      lineClamp: 1,
      style: tmp2.rowLabel,
      children: label,
    }),
    ,
  ];
  let tmp5Result = null;
  if (flag) {
    tmp5Result = React4(Badge.Badge, { type: "new" });
  }
  items[2] = tmp5Result;
  let tmp5Result2 = null;
  if (null != trailing) {
    const obj4 = { style: tmp2.rowTrailing, children: trailing };
    tmp5Result2 = React4(View, obj4);
  }
  items[3] = tmp5Result2;
  obj.children = items;
  return timestampProducer(View, obj);
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_4, Fragment: hasOwnProperty, jsxs: closure_6 } = jsxProd);
let obj = { screen_capture: fn(9679).ScreenIcon, connect_user_to_voice: fn(6911).VoiceNormalIcon };
const createStyles = fn(5315);
let obj3 = {
  section: { gap: nativeDefault.space.PX_4 },
  row: null,
  rowLabel: null,
  rowTrailing: null,
  readOnlyIcon: null,
  readOnlyText: null,
};
let obj4 = { gap: nativeDefault.space.PX_4 };
obj3.row = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_8,
  minHeight: nativeDefault.space.PX_32,
};
obj3.rowLabel = { flexShrink: 1 };
obj3.rowTrailing = { marginStart: "auto" };
let size = { width: 48, height: 48, borderRadius: nativeDefault.radii.md };
obj3.readOnlyIcon = size;
let obj5 = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_8,
  minHeight: nativeDefault.space.PX_32,
};
obj3.readOnlyText = { gap: nativeDefault.space.PX_8 };
let closure_8 = createStyles.createStyles(obj3);
size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/publish/native/ConjurePublishReviewDetails.tsx");

export default function ConjurePublishReviewDetails(review) {
  review = review.review;
  appChannelsPrivate = undefined;
  const tmp = closure_8();
  ({ identity, appChannelsPrivate } = review);
  let tmp2 = null;
  if (null != appChannelsPrivate) {
    tmp2 = null;
    if (!appChannelsPrivate.shared) {
      tmp2 = appChannelsPrivate;
    }
  }
  appChannelsPrivate = tmp2;
  const includes = review.includes;
  let shared;
  const mapped = includes.map((icon) => {
    if ("app_channel" === icon.icon) {
      if (icon.creates) {
        let isPrivate;
        if (appChannelsPrivate != null) {
          isPrivate = appChannelsPrivate.isPrivate;
        }
        if (true === isPrivate) {
          let AppsLockIcon = AppsLockIcon2.AppsLockIcon;
        }
        obj = { icon: AppsLockIcon, label: null, isNew: null, trailing: null };
        ({ label: obj.label, isNew: obj.isNew } = icon);
        let tmpResult = null;
        if (icon.creates) {
          tmpResult = null;
          if (null != appChannelsPrivate) {
            const obj3 = { channelLabel: icon.label, checked: null, onToggle: null, disabled: null };
            ({ isPrivate: obj2.checked, setPrivate: obj2.onToggle } = appChannelsPrivate);
            obj3.disabled = review.saving;
            tmpResult = React4(ConjurePrivateAppChannelCheckboxDefault, obj3);
          }
        }
        obj.trailing = tmpResult;
        return React4(tmp2, obj, icon.key);
      }
    }
    AppsLockIcon = conjurePublishIncludeIcons.INCLUDE_ICONS[icon.icon];
  });
  if (appChannelsPrivate != null) {
    shared = appChannelsPrivate.shared;
  }
  let tmp5 = null;
  if (true === shared) {
    obj = { label: null, checked: null, onToggle: null };
    let intl = review(appChannelsPrivate[12]).intl;
    obj.label = intl.string(appChannelsPrivate(appChannelsPrivate[13]).Td1mlg);
    ({ isPrivate: obj.checked, setPrivate: obj.onToggle } = appChannelsPrivate);
    tmp5 = closure_4(review(appChannelsPrivate[11]).Checkbox, obj);
  }
  let tmp12 = null;
  if (review.managedCopy) {
    let obj2 = { projectId: review.projectId };
    tmp12 = closure_4(appChannelsPrivate(appChannelsPrivate[14]), obj2);
  }
  items = [tmp12, , , , , , ,];
  let obj3 = { children: null };
  if (review.editable) {
    const obj4 = {
      iconURL: identity.iconURL,
      size: 48,
      radius: 12,
      disabled: review.saving,
      onChange: identity.setIcon,
      onError(text) {
        if (null != text) {
          const obj2 = { text, variant: "critical" };
          appChannelsPrivate(appChannelsPrivate[7]).open("CONJURE_PUBLISH_SHEET_ERROR", obj2);
          obj = appChannelsPrivate(appChannelsPrivate[7]);
        }
      },
      onConjure: review.onConjureIcon,
    };
    const items1 = [closure_4(review(appChannelsPrivate[15]).ConjureAppIconTile, obj4), ,];
    const obj5 = { label: null, value: null, onChange: null, maxLength: null, disabled: null, errorMessage: null };
    const intl2 = review(appChannelsPrivate[12]).intl;
    obj5.label = intl2.string(appChannelsPrivate(appChannelsPrivate[13]).knevPu);
    ({ name: obj10.value, setName: obj10.onChange } = review);
    obj5.maxLength = review(appChannelsPrivate[17]).MAX_PROJECT_NAME_LENGTH;
    ({ saving: obj10.disabled, nameError } = review);
    obj5.errorMessage = nameError;
    items1[1] = closure_4(review(appChannelsPrivate[16]).TextInput, obj5);
    const obj6 = { label: null, placeholder: null, value: null, onChange: null, maxLength: null, disabled: null };
    const intl3 = tmp28(tmp29[12]).intl;
    obj6.label = intl3.string(appChannelsPrivate(appChannelsPrivate[13]).ynaGa1);
    const intl4 = tmp28(tmp29[12]).intl;
    obj6.placeholder = intl4.string(appChannelsPrivate(appChannelsPrivate[13])["I+3UTL"]);
    ({ description: obj11.value, setDescription: obj11.onChange } = identity);
    obj6.maxLength = review(appChannelsPrivate[17]).MAX_APP_DESCRIPTION_LENGTH;
    obj6.disabled = review.saving;
    items1[2] = closure_4(review(appChannelsPrivate[18]).TextArea, obj6);
    obj3.children = items1;
    let tmp10Result = closure_6(closure_5, obj3);
    let tmp23 = tmp29;
    let tmp26 = tmp28;
    let tmp21 = closure_4;
  } else {
    let tmp16 = null;
    if (null != identity.iconURL) {
      const obj7 = { source: null, style: null, resizeMode: "cover" };
      const obj8 = { uri: identity.iconURL };
      obj7.source = obj8;
      obj7.style = tmp.readOnlyIcon;
      tmp16 = closure_4(appChannelsPrivate(appChannelsPrivate[19]), obj7);
    }
    const items2 = [tmp16];
    const obj9 = { style: tmp.readOnlyText, children: null };
    tmp21 = closure_4;
    tmp23 = appChannelsPrivate;
    const obj13 = { variant: "body-md/semibold", color: "text-strong", lineClamp: 1, children: review.name };
    const items3 = [closure_4(review(appChannelsPrivate[20]).Text, obj13)];
    let tmp21Result = null;
    if ("" !== identity.description) {
      const obj14 = { variant: "body-sm/normal", color: "text-subtle", lineClamp: 3, children: identity.description };
      tmp21Result = tmp21(tmp22(tmp23[20]).Text, obj14);
    }
    items3[1] = tmp21Result;
    obj9.children = items3;
    items2[1] = closure_6(View, obj9);
    obj3.children = items2;
    tmp10Result = closure_6(closure_5, obj3);
    tmp26 = tmp22;
  }
  items[1] = tmp10Result;
  let tmp21Result2 = null;
  if (null != review.placement) {
    ({
      placement: obj12.placement,
      placedChannelsPrivate: obj12.placedChannelsPrivate,
      saving: obj12.disabled,
    } = review);
    tmp21Result2 = tmp21(appChannelsPrivate(tmp23[21]), {
      placement: null,
      placedChannelsPrivate: null,
      disabled: null,
    });
    const obj15 = { placement: null, placedChannelsPrivate: null, disabled: null };
  }
  const obj16 = { children: null };
  items[2] = tmp21Result2;
  const obj17 = { title: null, rows: null };
  const intl5 = tmp26(tmp23[12]).intl;
  obj17.title = intl5.string(appChannelsPrivate(tmp23[13]).BqNMms);
  obj17.rows = mapped;
  items[3] = tmp21(RowSection, obj17);
  items[4] = tmp5;
  const obj33 = { title: null, rows: null };
  const intl6 = tmp26(tmp23[12]).intl;
  obj33.title = intl6.string(appChannelsPrivate(tmp23[13]).BQlj3j);
  const botPermissions = review.botPermissions;
  obj33.rows = botPermissions.map((label) =>
    closure_1_4(ContentRow, { icon: review(appChannelsPrivate[22]).ShieldIcon, label }, label),
  );
  items[5] = tmp21(RowSection, obj33);
  const obj34 = { title: null, rows: null };
  const intl7 = tmp26(tmp23[12]).intl;
  obj34.title = intl7.string(appChannelsPrivate(tmp23[13]).LnqeFd);
  const devicePermissions = review.devicePermissions;
  obj34.rows = devicePermissions.map((item) => {
    obj = { icon: closure_1_7[item], label: null };
    const intl = review(appChannelsPrivate[12]).intl;
    obj.label = intl.string(review(appChannelsPrivate[23]).CONJURE_REVIEW_PERMISSION_LABELS[item]);
    return closure_1_4(ContentRow, obj, item);
  });
  items[6] = tmp21(RowSection, obj34);
  items[7] = tmp21(appChannelsPrivate(tmp23[24]), { remix: review.remix, disabled: review.saving });
  obj16.children = items;
  return closure_6(closure_5, obj16);
}
