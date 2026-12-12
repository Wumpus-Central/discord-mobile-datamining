// discord_app/modules/guild_role_subscriptions/native/components/listing_elements/GuildRoleSubscriptionMemberPreview.tsx
import initialize from "../../../../../../discord_common/js/packages/flux/index.tsx";
import nativeDefault from "../../../../../../discord_common/js/packages/tokens/native.tsx";
import utils_ColorUtilsAll from "../../../../../../discord_common/js/shared/utils/ColorUtils.tsx";
import util from "../../../../../intl/index.native.tsx";
import native from "../../../../../design/void/native.tsx";
import AvatarUtilsDefault from "../../../../../utils/AvatarUtils.tsx";
import Text_Text from "../../../../../design/components/Text/native/Text.tsx";
import NicknameUtilsDefault from "../../../../../utils/NicknameUtils.tsx";
import FastImageDefault from "../../../../../components_native/common/FastImage.tsx";
import RoleIconUtils from "../../../../guild_boosting/RoleIconUtils.tsx";
import RoleIconDefault from "../../../../roles/native/RoleIcon.tsx";
import getGuildRoleSubscriptionPreviewTimeDefault from "../../../getGuildRoleSubscriptionPreviewTime.tsx";
import noop from "../../../../../../_runtime/metro/00019__.js";
import UserStore from "../../../../../stores/UserStore.tsx";

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_6, Fragment: metroImportDefault, jsxs: closure_8 } = jsxProd);
const createStyles = fn(5244);
let obj2 = {
  container: {
    flexDirection: "row",
    padding: nativeDefault.space.PX_16,
    borderRadius: nativeDefault.radii.xs,
    borderWidth: 1,
    borderColor: nativeDefault.colors.BORDER_SUBTLE,
    backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW,
  },
  avatar: { width: 40, height: 40, borderRadius: 20 },
  content: null,
  contextRow: null,
};
let obj3 = {
  flexDirection: "row",
  padding: nativeDefault.space.PX_16,
  borderRadius: nativeDefault.radii.xs,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW,
};
obj2.content = { marginStart: nativeDefault.space.PX_16 };
obj2.contextRow = { flexDirection: "row", alignItems: "center" };
let closure_9 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/guild_role_subscriptions/native/components/listing_elements/GuildRoleSubscriptionMemberPreview.tsx",
);

export function GuildRoleSubscriptionMemberPreview(content) {
  content = content.content;
  if (content === undefined) {
    const intl = util.intl;
    content = intl.string(util.t["6OSasb"]);
  }
  ({ guildId, role } = content);
  ({ style, textStyle } = content);
  const tmp3 = closure_9();
  items = [UserStore];
  const stateFromStores = initialize.useStateFromStores(items, () => currentUser.getCurrentUser());
  NicknameUtilsDefault;
  if (null == role) {
    return null;
  } else {
    let avatarURL;
    if (stateFromStores != null) {
      avatarURL = stateFromStores.getAvatarURL(guildId, 40);
    }
    if (avatarURL == null) {
      avatarURL = AvatarUtilsDefault.getDefaultAvatarURL(undefined, undefined);
      const tmp6Result2 = AvatarUtilsDefault;
    }
    const source = AvatarUtilsDefault.makeSource(avatarURL);
    const tmp6Result = AvatarUtilsDefault;
    const roleIconData = RoleIconUtils.getRoleIconData(role, 16);
    const obj2 = { style: null, children: null };
    const items1 = [tmp3.container, style];
    obj2.style = items1;
    const obj3 = { style: tmp3.avatar, source };
    const items2 = [timestampProducer(FastImageDefault, obj3)];
    const obj4 = { style: tmp3.content, children: null };
    const obj5 = { style: tmp3.contextRow, children: null };
    const obj6 = { variant: "body-md/semibold", color: "interactive-text-active", style: null, children: null };
    const obj7 = { color: null };
    const tmp4Result = RoleIconUtils;
    obj7.color = utils_ColorUtilsAll.int2hex(role.color);
    obj6.style = obj7;
    obj6.children = tmp8;
    const items3 = [timestampProducer(Text_Text.Text, obj6), , ,];
    let tmp12Result = null;
    if (null != roleIconData) {
      const obj8 = { children: null };
      const items4 = [timestampProducer(native.Spacer, { size: 4 })];
      const obj9 = { name: role.name, src: null, unicodeEmoji: null, size: 16 };
      ({ customIconSrc: obj13.src, unicodeEmoji: obj13.unicodeEmoji } = roleIconData);
      items4[1] = timestampProducer(RoleIconDefault, obj9);
      obj8.children = items4;
      tmp12Result = React5(metroImportDefault, obj8);
    }
    items3[1] = tmp12Result;
    items3[2] = timestampProducer(native.Spacer, { size: 8 });
    const obj10 = {
      variant: "body-xs/medium",
      color: "text-muted",
      children: getGuildRoleSubscriptionPreviewTimeDefault(),
    };
    items3[3] = timestampProducer(Text_Text.Text, obj10);
    obj5.children = items3;
    const items5 = [React5(View, obj5)];
    const obj12 = { variant: "body-md/normal", color: "text-default", style: textStyle, children: content };
    items5[1] = timestampProducer(Text_Text.Text, obj12);
    obj4.children = items5;
    items2[1] = React5(View, obj4);
    obj2.children = items2;
    return React5(View, obj2);
  }
}
