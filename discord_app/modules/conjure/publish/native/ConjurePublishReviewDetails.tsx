// discord_app/modules/conjure/publish/native/ConjurePublishReviewDetails.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import AppsLockIcon2 from "../../../../design/components/Icon/native/redesign/generated/AppsLockIcon.tsx";
import Badge from "../../../../design/components/Badge/native/Badge.native.tsx";
import ConjurePrivateAppChannelCheckboxDefault from "ConjurePrivateAppChannelCheckbox.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
function RowSection(rows) {
  rows = rows.rows;
  let tmp2 = null;
  if (0 !== rows.length) {
    obj = { style: tmp.section, children: null };
    obj2 = { variant: "body-sm/medium", color: "text-subtle", accessibilityRole: "header", children: rows.title };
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
  const tmp2 = closure_9();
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
let obj = { screen_capture: fn(9585).ScreenIcon, connect_user_to_voice: fn(6825).VoiceNormalIcon };
let obj2 = { app_channel: fn(6830).AppsIcon };
obj2[fn(5426).ConjureSupportedSurface.BOT] = fn(12125).RobotIcon;
obj2[fn(5426).ConjureSupportedSurface.ACTIVITY] = fn(18760).ActivitiesIcon;
obj2[fn(5426).ConjureSupportedSurface.VOICE_CHANNEL] = fn(6825).VoiceNormalIcon;
obj2[fn(5426).ConjureSupportedSurface.PROFILE_WIDGET] = fn(19067).BadgeIcon;
obj2[fn(5426).ConjureSupportedSurface.AUTOMOD] = fn(10873).ShieldIcon;
obj2[fn(5426).ConjureSupportedSurface.OVERLAY] = fn(13894).WindowTopIcon;
const createStyles = fn(5242);
let obj4 = {
  section: { gap: nativeDefault.space.PX_4 },
  row: null,
  rowLabel: null,
  rowTrailing: null,
  readOnlyIcon: null,
  readOnlyText: null,
};
let obj5 = { gap: nativeDefault.space.PX_4 };
obj4.row = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_8,
  minHeight: nativeDefault.space.PX_32,
};
obj4.rowLabel = { flexShrink: 1 };
obj4.rowTrailing = { marginStart: "auto" };
let size = { width: 48, height: 48, borderRadius: nativeDefault.radii.md };
obj4.readOnlyIcon = size;
let obj6 = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_8,
  minHeight: nativeDefault.space.PX_32,
};
obj4.readOnlyText = { gap: nativeDefault.space.PX_8 };
let closure_9 = createStyles.createStyles(obj4);
size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/publish/native/ConjurePublishReviewDetails.tsx");

export default function ConjurePublishReviewDetails(review) {
  review = review.review;
  appChannelsPrivate = undefined;
  const tmp = closure_9();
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
    AppsLockIcon = obj2[icon.icon];
  });
  if (appChannelsPrivate != null) {
    shared = appChannelsPrivate.shared;
  }
  let tmp5 = null;
  if (true === shared) {
    obj = { label: null, checked: null, onToggle: null };
    let intl = review(appChannelsPrivate[18]).intl;
    obj.label = intl.string(appChannelsPrivate(appChannelsPrivate[19]).Td1mlg);
    ({ isPrivate: obj.checked, setPrivate: obj.onToggle } = appChannelsPrivate);
    tmp5 = closure_4(review(appChannelsPrivate[17]).Checkbox, obj);
  }
  let tmp12 = null;
  if (review.managedCopy) {
    obj2 = { projectId: review.projectId };
    tmp12 = closure_4(appChannelsPrivate(appChannelsPrivate[20]), obj2);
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
          obj2 = { text, variant: "critical" };
          appChannelsPrivate(appChannelsPrivate[14]).open("CONJURE_PUBLISH_SHEET_ERROR", obj2);
          obj = appChannelsPrivate(appChannelsPrivate[14]);
        }
      },
      onConjure: review.onConjureIcon,
    };
    const items1 = [closure_4(review(appChannelsPrivate[21]).ConjureAppIconTile, obj4), ,];
    const obj5 = { label: null, value: null, onChange: null, maxLength: null, disabled: null, errorMessage: null };
    const intl2 = review(appChannelsPrivate[18]).intl;
    obj5.label = intl2.string(appChannelsPrivate(appChannelsPrivate[19]).knevPu);
    ({ name: obj10.value, setName: obj10.onChange } = review);
    obj5.maxLength = review(appChannelsPrivate[6]).MAX_PROJECT_NAME_LENGTH;
    ({ saving: obj10.disabled, nameError } = review);
    obj5.errorMessage = nameError;
    items1[1] = closure_4(review(appChannelsPrivate[22]).TextInput, obj5);
    const obj6 = { label: null, placeholder: null, value: null, onChange: null, maxLength: null, disabled: null };
    const intl3 = tmp28(tmp29[18]).intl;
    obj6.label = intl3.string(appChannelsPrivate(appChannelsPrivate[19]).ynaGa1);
    const intl4 = tmp28(tmp29[18]).intl;
    obj6.placeholder = intl4.string(appChannelsPrivate(appChannelsPrivate[19])["I+3UTL"]);
    ({ description: obj11.value, setDescription: obj11.onChange } = identity);
    obj6.maxLength = review(appChannelsPrivate[6]).MAX_APP_DESCRIPTION_LENGTH;
    obj6.disabled = review.saving;
    items1[2] = closure_4(review(appChannelsPrivate[23]).TextArea, obj6);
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
      tmp16 = closure_4(appChannelsPrivate(appChannelsPrivate[24]), obj7);
    }
    const items2 = [tmp16];
    const obj9 = { style: tmp.readOnlyText, children: null };
    tmp21 = closure_4;
    tmp23 = appChannelsPrivate;
    const obj13 = { variant: "body-md/semibold", color: "text-strong", lineClamp: 1, children: review.name };
    const items3 = [closure_4(review(appChannelsPrivate[25]).Text, obj13)];
    let tmp21Result = null;
    if ("" !== identity.description) {
      const obj14 = { variant: "body-sm/normal", color: "text-subtle", lineClamp: 3, children: identity.description };
      tmp21Result = tmp21(tmp22(tmp23[25]).Text, obj14);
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
    tmp21Result2 = tmp21(appChannelsPrivate(tmp23[26]), {
      placement: null,
      placedChannelsPrivate: null,
      disabled: null,
    });
    const obj15 = { placement: null, placedChannelsPrivate: null, disabled: null };
  }
  const obj16 = { children: null };
  items[2] = tmp21Result2;
  const obj17 = { title: null, rows: null };
  const intl5 = tmp26(tmp23[18]).intl;
  obj17.title = intl5.string(appChannelsPrivate(tmp23[19]).BqNMms);
  obj17.rows = mapped;
  items[3] = tmp21(RowSection, obj17);
  items[4] = tmp5;
  const obj33 = { title: null, rows: null };
  const intl6 = tmp26(tmp23[18]).intl;
  obj33.title = intl6.string(appChannelsPrivate(tmp23[19]).BQlj3j);
  const botPermissions = review.botPermissions;
  obj33.rows = botPermissions.map((label) =>
    closure_1_4(ContentRow, { icon: review(appChannelsPrivate[10]).ShieldIcon, label }, label),
  );
  items[5] = tmp21(RowSection, obj33);
  const obj34 = { title: null, rows: null };
  const intl7 = tmp26(tmp23[18]).intl;
  obj34.title = intl7.string(appChannelsPrivate(tmp23[19]).LnqeFd);
  const devicePermissions = review.devicePermissions;
  obj34.rows = devicePermissions.map((item) => {
    obj = { icon: closure_1_7[item], label: null };
    const intl = review(appChannelsPrivate[18]).intl;
    obj.label = intl.string(review(appChannelsPrivate[27]).CONJURE_REVIEW_PERMISSION_LABELS[item]);
    return closure_1_4(ContentRow, obj, item);
  });
  items[6] = tmp21(RowSection, obj34);
  items[7] = tmp21(appChannelsPrivate(tmp23[28]), { remix: review.remix, disabled: review.saving });
  obj16.children = items;
  return closure_6(closure_5, obj16);
}
