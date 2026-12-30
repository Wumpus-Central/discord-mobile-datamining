// discord_app/modules/conjure/publish/native/ConjurePublishReviewDetails.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import AppsLockIcon2 from "../../../../design/components/Icon/native/redesign/generated/AppsLockIcon.tsx";
import Badge from "../../../../design/components/Badge/native/Badge.native.tsx";
import captureConjureAppCoverDefault from "../../identity/captureConjureAppCover.tsx";
import ConjureManagedCopyStatusDefault from "../../managed_copy/native/ConjureManagedCopyStatus.tsx";
import ShieldIcon from "../../../../design/components/Icon/native/redesign/generated/ShieldIcon.tsx";
import conjurePublishReview from "../conjurePublishReview.tsx";
import conjurePublishIncludeIcons from "conjurePublishIncludeIcons.tsx";
import ConjureAddToServerProfileDefault from "ConjureAddToServerProfile.tsx";
import ConjureAddToServerIncludesDefault from "ConjureAddToServerIncludes.tsx";
import ConjurePrivateAppChannelCheckboxDefault from "ConjurePrivateAppChannelCheckbox.tsx";
import ConjurePublishRemixRowDefault from "ConjurePublishRemixRow.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
function PublishFields(review) {
  review = review.review;
  appChannelsPrivate = undefined;
  const tmp = closure_9();
  ({ identity, appChannelsPrivate } = review);
  items = [review.projectId];
  let tmp3 = null;
  const callback = noop.useCallback(
    () => captureConjureAppCoverDefault(review.projectId, { refresh: true, skipClientCapture: true }),
    items,
  );
  if (null != appChannelsPrivate) {
    tmp3 = null;
    if (!appChannelsPrivate.shared) {
      tmp3 = appChannelsPrivate;
    }
  }
  appChannelsPrivate = tmp3;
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
            tmpResult = hasOwnProperty(ConjurePrivateAppChannelCheckboxDefault, obj3);
          }
        }
        obj.trailing = tmpResult;
        return hasOwnProperty(tmp2, obj, icon.key);
      }
    }
    AppsLockIcon = conjurePublishIncludeIcons.INCLUDE_ICONS[icon.icon];
  });
  if (appChannelsPrivate != null) {
    shared = appChannelsPrivate.shared;
  }
  let tmp6 = null;
  if (true === shared) {
    obj = { label: null, checked: null, onToggle: null };
    const intl = review(appChannelsPrivate[11]).intl;
    obj.label = intl.string(appChannelsPrivate(appChannelsPrivate[12]).Td1mlg);
    ({ isPrivate: obj.checked, setPrivate: obj.onToggle } = appChannelsPrivate);
    tmp6 = closure_5(review(appChannelsPrivate[20]).Checkbox, obj);
  }
  let obj2 = { children: null };
  if (review.editable) {
    let obj3 = { style: tmp.coverBlock, children: null };
    const obj4 = {
      coverURL: identity.coverURL,
      disabled: null,
      loading: null,
      onChange: null,
      onScreenshotCover: null,
      onCaptureCover: null,
      onRemove: null,
      onError: null,
    };
    ({ saving: obj11.disabled, autoCoverLoading: obj11.loading } = review);
    ({ setCover: obj11.onChange, setScreenshotCover: obj11.onScreenshotCover } = identity);
    obj4.onCaptureCover = callback;
    obj4.onRemove = identity.clearCover;
    obj4.onError = function onError(text) {
      if (null != text) {
        const obj2 = { text, variant: "critical" };
        appChannelsPrivate(appChannelsPrivate[7]).open("CONJURE_PUBLISH_SHEET_ERROR", obj2);
        obj = appChannelsPrivate(appChannelsPrivate[7]);
      }
    };
    const items1 = [closure_5(review(appChannelsPrivate[21]).ConjureAppCoverTile, obj4)];
    let tmp28Result = null;
    if (identity.coverFromScreenshot) {
      const obj5 = { variant: "body-xs/normal", color: "text-subtle", children: null };
      const intl2 = tmp29(tmp30[11]).intl;
      obj5.children = intl2.string(appChannelsPrivate(tmp30[12]).eQFG7M);
      tmp28Result = closure_5(tmp29(tmp30[22]).Text, obj5);
    }
    items1[1] = tmp28Result;
    obj3.children = items1;
    const items2 = [closure_7(View, obj3), , ,];
    const obj6 = {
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
    items2[1] = closure_5(review(appChannelsPrivate[21]).ConjureAppIconTile, obj6);
    const obj7 = { label: null, value: null, onChange: null, maxLength: null, disabled: null, errorMessage: null };
    const intl3 = tmp29(tmp30[11]).intl;
    obj7.label = intl3.string(appChannelsPrivate(appChannelsPrivate[12]).knevPu);
    ({ name: obj14.value, setName: obj14.onChange } = review);
    obj7.maxLength = review(appChannelsPrivate[24]).MAX_PROJECT_NAME_LENGTH;
    ({ saving: obj14.disabled, nameError } = review);
    obj7.errorMessage = nameError;
    items2[2] = closure_5(review(appChannelsPrivate[23]).TextInput, obj7);
    const obj8 = { label: null, placeholder: null, value: null, onChange: null, maxLength: null, disabled: null };
    const intl4 = tmp29(tmp30[11]).intl;
    obj8.label = intl4.string(appChannelsPrivate(appChannelsPrivate[12]).ynaGa1);
    const intl5 = tmp29(tmp30[11]).intl;
    obj8.placeholder = intl5.string(appChannelsPrivate(appChannelsPrivate[12])["I+3UTL"]);
    ({ description: obj15.value, setDescription: obj15.onChange } = identity);
    obj8.maxLength = review(appChannelsPrivate[24]).MAX_APP_DESCRIPTION_LENGTH;
    obj8.disabled = review.saving;
    items2[3] = closure_5(review(appChannelsPrivate[25]).TextArea, obj8);
    obj2.children = items2;
    let tmp11Result = closure_7(closure_6, obj2);
    let tmp24 = tmp30;
    let tmp23 = tmp29;
    let tmp22 = closure_5;
  } else {
    let tmp13 = null;
    if (null != identity.coverURL) {
      const obj9 = { source: null, style: null, resizeMode: "cover" };
      const obj10 = { uri: identity.coverURL };
      obj9.source = obj10;
      obj9.style = tmp.readOnlyCover;
      tmp13 = closure_5(appChannelsPrivate(appChannelsPrivate[26]), obj9);
    }
    const items3 = [tmp13, ,];
    let tmp17 = null;
    if (null != identity.iconURL) {
      const obj12 = { source: null, style: null, resizeMode: "cover" };
      const obj13 = { uri: identity.iconURL };
      obj12.source = obj13;
      obj12.style = tmp.readOnlyIcon;
      tmp17 = closure_5(appChannelsPrivate(appChannelsPrivate[26]), obj12);
    }
    items3[1] = tmp17;
    const obj17 = { style: tmp.readOnlyText, children: null };
    tmp22 = closure_5;
    tmp23 = review;
    tmp24 = appChannelsPrivate;
    const obj18 = { variant: "body-md/semibold", color: "text-strong", lineClamp: 1, children: review.name };
    const items4 = [closure_5(review(appChannelsPrivate[22]).Text, obj18)];
    let tmp22Result = null;
    if ("" !== identity.description) {
      const obj35 = { variant: "body-sm/normal", color: "text-subtle", lineClamp: 3, children: identity.description };
      tmp22Result = tmp22(tmp23(tmp24[22]).Text, obj35);
    }
    items4[1] = tmp22Result;
    obj17.children = items4;
    items3[2] = closure_7(View, obj17);
    obj2.children = items3;
    tmp11Result = closure_7(closure_6, obj2);
  }
  const items5 = [tmp11Result, , ,];
  let tmp22Result2 = null;
  if (null != review.placement) {
    ({
      placement: obj16.placement,
      placedChannelsPrivate: obj16.placedChannelsPrivate,
      saving: obj16.disabled,
    } = review);
    tmp22Result2 = tmp22(appChannelsPrivate(tmp24[27]), {
      placement: null,
      placedChannelsPrivate: null,
      disabled: null,
    });
    const obj36 = { placement: null, placedChannelsPrivate: null, disabled: null };
  }
  const obj37 = { children: null };
  items5[1] = tmp22Result2;
  const obj38 = { title: null, rows: null };
  const intl6 = tmp23(tmp24[11]).intl;
  obj38.title = intl6.string(appChannelsPrivate(tmp24[12]).BqNMms);
  obj38.rows = mapped;
  items5[2] = tmp22(RowSection, obj38);
  items5[3] = tmp6;
  obj37.children = items5;
  return closure_7(closure_6, obj37);
}
function RowSection(rows) {
  rows = rows.rows;
  let tmp2 = null;
  if (0 !== rows.length) {
    obj = { style: tmp.section, children: null };
    const obj2 = { variant: "body-sm/medium", color: "text-subtle", accessibilityRole: "header", children: rows.title };
    items = [hasOwnProperty(Text_Text.Text, obj2), rows];
    obj.children = items;
    tmp2 = metroImportDefault(View, obj);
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
  const tmp2 = closure_9();
  obj = { style: tmp2.row, children: null };
  items = [
    hasOwnProperty(icon, { size: "xs", color: nativeDefault.colors.ICON_MUTED }),
    hasOwnProperty(Text_Text.Text, {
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
    tmp5Result = hasOwnProperty(Badge.Badge, { type: "new" });
  }
  items[2] = tmp5Result;
  let tmp5Result2 = null;
  if (null != trailing) {
    const obj4 = { style: tmp2.rowTrailing, children: trailing };
    tmp5Result2 = hasOwnProperty(View, obj4);
  }
  items[3] = tmp5Result2;
  obj.children = items;
  return metroImportDefault(View, obj);
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, Fragment: closure_6, jsxs: metroImportDefault } = jsxProd);
let obj = { screen_capture: fn(9785).ScreenIcon, connect_user_to_voice: fn(6992).VoiceNormalIcon };
const createStyles = fn(5398);
let obj3 = {
  section: { gap: nativeDefault.space.PX_4 },
  row: null,
  rowLabel: null,
  rowTrailing: null,
  readOnlyIcon: null,
  readOnlyCover: null,
  coverBlock: null,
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
obj3.readOnlyCover = { width: "100%", aspectRatio: 1.7777777777777777, borderRadius: nativeDefault.radii.md };
let obj6 = { width: "100%", aspectRatio: 1.7777777777777777, borderRadius: nativeDefault.radii.md };
obj3.coverBlock = { gap: nativeDefault.space.PX_8 };
let obj7 = { gap: nativeDefault.space.PX_8 };
obj3.readOnlyText = { gap: nativeDefault.space.PX_8 };
let closure_9 = createStyles.createStyles(obj3);
size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/publish/native/ConjurePublishReviewDetails.tsx");

export default function ConjurePublishReviewDetails(onConjureIcon) {
  ({ review, addingToServer } = onConjureIcon);
  if (addingToServer === undefined) {
    addingToServer = false;
  }
  onConjureIcon = onConjureIcon.onConjureIcon;
  let tmp3 = null;
  if (review.managedCopy) {
    obj = { projectId: review.projectId };
    tmp3 = hasOwnProperty(ConjureManagedCopyStatusDefault, obj);
  }
  items = [tmp3, , , ,];
  if (addingToServer) {
    const obj2 = { children: null };
    const obj3 = { review, onConjureIcon, onDescriptionSelectionChange: onConjureIcon.onDescriptionSelectionChange };
    const items1 = [hasOwnProperty(ConjureAddToServerProfileDefault, obj3)];
    const obj4 = { review };
    items1[1] = hasOwnProperty(ConjureAddToServerIncludesDefault, obj4);
    obj2.children = items1;
    let tmp7Result = metroImportDefault(timestampProducer, obj2);
    let tmp10 = hasOwnProperty;
  } else {
    const obj5 = { review, onConjureIcon };
    tmp7Result = hasOwnProperty(PublishFields, obj5);
    tmp10 = hasOwnProperty;
  }
  const obj6 = { children: null };
  items[1] = tmp7Result;
  const obj7 = { title: null, rows: null };
  let intl = util.intl;
  obj7.title = intl.string(_modDef4499.BQlj3j);
  const botPermissions = review.botPermissions;
  obj7.rows = botPermissions.map((label) => closure_1_5(ContentRow, { icon: ShieldIcon.ShieldIcon, label }, label));
  items[2] = tmp10(RowSection, obj7);
  const obj8 = { title: null, rows: null };
  const intl2 = util.intl;
  obj8.title = intl2.string(_modDef4499.LnqeFd);
  const devicePermissions = review.devicePermissions;
  obj8.rows = devicePermissions.map((item) => {
    obj = { icon: closure_1_8[item], label: null };
    const intl = util.intl;
    obj.label = intl.string(conjurePublishReview.CONJURE_REVIEW_PERMISSION_LABELS[item]);
    return closure_1_5(ContentRow, obj, item);
  });
  items[3] = tmp10(RowSection, obj8);
  items[4] = tmp10(ConjurePublishRemixRowDefault, { remix: review.remix, disabled: review.saving, addingToServer });
  obj6.children = items;
  return metroImportDefault(timestampProducer, obj6);
}
