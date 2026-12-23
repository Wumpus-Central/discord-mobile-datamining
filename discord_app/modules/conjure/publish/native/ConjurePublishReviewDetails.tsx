// discord_app/modules/conjure/publish/native/ConjurePublishReviewDetails.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import AppsLockIcon2 from "../../../../design/components/Icon/native/redesign/generated/AppsLockIcon.tsx";
import Badge from "../../../../design/components/Badge/native/Badge.native.tsx";
import ConjureManagedCopyStatusDefault from "../../managed_copy/native/ConjureManagedCopyStatus.tsx";
import ShieldIcon from "../../../../design/components/Icon/native/redesign/generated/ShieldIcon.tsx";
import conjurePublishReview from "../conjurePublishReview.tsx";
import conjurePublishIncludeIcons from "conjurePublishIncludeIcons.tsx";
import ConjureAddToServerProfileDefault from "ConjureAddToServerProfile.tsx";
import ConjureAddToServerIncludesDefault from "ConjureAddToServerIncludes.tsx";
import ConjurePublishRemixRowDefault from "ConjurePublishRemixRow.tsx";
import ConjurePrivateAppChannelCheckboxDefault from "ConjurePrivateAppChannelCheckbox.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
function PublishFields(review) {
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
    const intl = review(appChannelsPrivate[11]).intl;
    obj.label = intl.string(appChannelsPrivate(appChannelsPrivate[12]).Td1mlg);
    ({ isPrivate: obj.checked, setPrivate: obj.onToggle } = appChannelsPrivate);
    tmp5 = closure_4(review(appChannelsPrivate[19]).Checkbox, obj);
  }
  let obj2 = { children: null };
  if (review.editable) {
    let obj3 = {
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
    items = [closure_4(review(appChannelsPrivate[20]).ConjureAppIconTile, obj3), ,];
    const obj4 = { label: null, value: null, onChange: null, maxLength: null, disabled: null, errorMessage: null };
    const intl2 = review(appChannelsPrivate[11]).intl;
    obj4.label = intl2.string(appChannelsPrivate(appChannelsPrivate[12]).knevPu);
    ({ name: obj9.value, setName: obj9.onChange } = review);
    obj4.maxLength = review(appChannelsPrivate[22]).MAX_PROJECT_NAME_LENGTH;
    ({ saving: obj9.disabled, nameError } = review);
    obj4.errorMessage = nameError;
    items[1] = closure_4(review(appChannelsPrivate[21]).TextInput, obj4);
    const obj5 = { label: null, placeholder: null, value: null, onChange: null, maxLength: null, disabled: null };
    const intl3 = tmp25(tmp26[11]).intl;
    obj5.label = intl3.string(appChannelsPrivate(appChannelsPrivate[12]).ynaGa1);
    const intl4 = tmp25(tmp26[11]).intl;
    obj5.placeholder = intl4.string(appChannelsPrivate(appChannelsPrivate[12])["I+3UTL"]);
    ({ description: obj10.value, setDescription: obj10.onChange } = identity);
    obj5.maxLength = review(appChannelsPrivate[22]).MAX_APP_DESCRIPTION_LENGTH;
    obj5.disabled = review.saving;
    items[2] = closure_4(review(appChannelsPrivate[23]).TextArea, obj5);
    obj2.children = items;
    let tmp10Result = closure_6(closure_5, obj2);
    let tmp19 = tmp26;
    let tmp22 = tmp25;
    let tmp23 = closure_4;
  } else {
    let tmp12 = null;
    if (null != identity.iconURL) {
      const obj6 = { source: null, style: null, resizeMode: "cover" };
      const obj7 = { uri: identity.iconURL };
      obj6.source = obj7;
      obj6.style = tmp.readOnlyIcon;
      tmp12 = closure_4(appChannelsPrivate(appChannelsPrivate[24]), obj6);
    }
    const items1 = [tmp12];
    const obj8 = { style: tmp.readOnlyText, children: null };
    tmp19 = appChannelsPrivate;
    const obj12 = { variant: "body-md/semibold", color: "text-strong", lineClamp: 1, children: review.name };
    const items2 = [closure_4(review(appChannelsPrivate[25]).Text, obj12)];
    let tmp17Result = null;
    if ("" !== identity.description) {
      const obj13 = { variant: "body-sm/normal", color: "text-subtle", lineClamp: 3, children: identity.description };
      tmp17Result = closure_4(tmp18(tmp19[25]).Text, obj13);
    }
    items2[1] = tmp17Result;
    obj8.children = items2;
    items1[1] = closure_6(View, obj8);
    obj2.children = items1;
    tmp10Result = closure_6(closure_5, obj2);
    tmp22 = tmp18;
    tmp23 = closure_4;
  }
  const items3 = [tmp10Result, , ,];
  let tmp23Result = null;
  if (null != review.placement) {
    ({
      placement: obj11.placement,
      placedChannelsPrivate: obj11.placedChannelsPrivate,
      saving: obj11.disabled,
    } = review);
    tmp23Result = tmp23(appChannelsPrivate(tmp19[26]), {
      placement: null,
      placedChannelsPrivate: null,
      disabled: null,
    });
    const obj25 = { placement: null, placedChannelsPrivate: null, disabled: null };
  }
  const obj26 = { children: null };
  items3[1] = tmp23Result;
  const obj27 = { title: null, rows: null };
  const intl5 = tmp22(tmp19[11]).intl;
  obj27.title = intl5.string(appChannelsPrivate(tmp19[12]).BqNMms);
  obj27.rows = mapped;
  items3[2] = tmp23(RowSection, obj27);
  items3[3] = tmp5;
  obj26.children = items3;
  return closure_6(closure_5, obj26);
}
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
let obj = { screen_capture: fn(9783).ScreenIcon, connect_user_to_voice: fn(6991).VoiceNormalIcon };
const createStyles = fn(5398);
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

export default function ConjurePublishReviewDetails(onDescriptionSelectionChange) {
  ({ review, onConjureIcon, onConjureCover } = onDescriptionSelectionChange);
  let tmp = null;
  if (review.managedCopy) {
    obj = { projectId: review.projectId };
    tmp = React4(ConjureManagedCopyStatusDefault, obj);
  }
  items = [tmp, , , ,];
  if (null != onConjureCover) {
    const obj2 = { children: null };
    const obj3 = {
      review,
      onConjureIcon,
      onConjureCover,
      onDescriptionSelectionChange: onDescriptionSelectionChange.onDescriptionSelectionChange,
    };
    const items1 = [React4(ConjureAddToServerProfileDefault, obj3)];
    const obj4 = { review };
    items1[1] = React4(ConjureAddToServerIncludesDefault, obj4);
    obj2.children = items1;
    let tmp8Result = timestampProducer(hasOwnProperty, obj2);
    let tmp11 = React4;
  } else {
    const obj5 = { review, onConjureIcon };
    tmp8Result = React4(PublishFields, obj5);
    tmp11 = React4;
  }
  const obj6 = { children: null };
  items[1] = tmp8Result;
  const obj7 = { title: null, rows: null };
  let intl = util.intl;
  obj7.title = intl.string(_modDef4499.BQlj3j);
  const botPermissions = review.botPermissions;
  obj7.rows = botPermissions.map((label) => closure_1_4(ContentRow, { icon: ShieldIcon.ShieldIcon, label }, label));
  items[2] = tmp11(RowSection, obj7);
  const obj8 = { title: null, rows: null };
  const intl2 = util.intl;
  obj8.title = intl2.string(_modDef4499.LnqeFd);
  const devicePermissions = review.devicePermissions;
  obj8.rows = devicePermissions.map((item) => {
    obj = { icon: closure_1_7[item], label: null };
    const intl = util.intl;
    obj.label = intl.string(conjurePublishReview.CONJURE_REVIEW_PERMISSION_LABELS[item]);
    return closure_1_4(ContentRow, obj, item);
  });
  items[3] = tmp11(RowSection, obj8);
  items[4] = tmp11(ConjurePublishRemixRowDefault, {
    remix: review.remix,
    disabled: review.saving,
    addingToServer: null != onConjureCover,
  });
  obj6.children = items;
  return timestampProducer(hasOwnProperty, obj6);
}
