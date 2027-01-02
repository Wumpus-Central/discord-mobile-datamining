// discord_app/modules/conjure/app_channel/native/ConjureChannelRow.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import router_utils from "../../../routing/router_utils.tsx";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import BaseChannelItemDefault from "../../../guild_sidebar/native/BaseChannelItem.tsx";
import useConjureGuildUnreadSummaryDefault from "../../chat/useConjureGuildUnreadSummary.tsx";
import ConjureNumberBadgeDefault from "../../shared/native/ConjureNumberBadge.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const Routes = fn(1071).Routes;
const StaticChannelRoute = fn(5256).StaticChannelRoute;
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8 } = jsxProd);
const createStyles = fn(5398);
let obj2 = {
  container: {
    marginVertical: fn(5963).CHANNEL_MARGIN_VERTICAL,
    marginHorizontal: nativeDefault.space.PX_8,
    borderRadius: nativeDefault.radii.md,
  },
  trailing: null,
};
const obj3 = {
  marginVertical: fn(5963).CHANNEL_MARGIN_VERTICAL,
  marginHorizontal: nativeDefault.space.PX_8,
  borderRadius: nativeDefault.radii.md,
};
obj2.trailing = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_6,
  paddingStart: nativeDefault.space.PX_4,
};
let closure_9 = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/app_channel/native/ConjureChannelRow.tsx");

export default function ConjureChannelRow(arg0) {
  ({ guild, selected } = arg0);
  const tmp = closure_9();
  const id = guild.id;
  items = [id];
  const callback = noop.useCallback(() => {
    router_utils.transitionTo(Routes.CHANNEL(id, StaticChannelRoute.CONJURE_PROJECT));
  }, items);
  ({ hasUnread, badgeCount } = useConjureGuildUnreadSummaryDefault(id));
  const tmp5 = useConjureGuildUnreadSummaryDefault(id);
  const conjureServerOtherActiveUsers = id(19075).useConjureServerOtherActiveUsers(id);
  if (true === selected) {
    let SELECTED = tmp6(13995).ChannelModes.SELECTED;
  } else {
    const ChannelModes = tmp6(13995).ChannelModes;
    SELECTED = hasUnread ? ChannelModes.UNREAD_IMPORTANT : ChannelModes.DEFAULT;
  }
  const intl = tmp6(1114).intl;
  const obj = id(19075);
  const result = id(19076).isConjureStaffOnlyServer(guild);
  const tmp3Result = _modDef4499;
  const stringResult = intl.string(result ? tmp3Result["4orqSc"] : tmp3Result.uk6jhJ);
  const tmp6Result = id(19076);
  const result1 = id(11533).formatConjureActiveUsersAriaLabel(conjureServerOtherActiveUsers);
  let combined = stringResult;
  if (null != result1) {
    const _HermesInternal = HermesInternal;
    combined = "" + stringResult + ", " + result1;
  }
  const obj2 = {
    onPress: callback,
    style: tmp.container,
    accessible: true,
    accessibilityRole: "button",
    accessibilityLabel: combined,
    accessibilityState: { selected },
    mode: SELECTED,
    unread: hasUnread,
    name: null,
    icon: null,
    channelInfo: null,
  };
  const tmp6Result2 = id(11533);
  obj2.name = closure_7(id(13995).BaseChannelName, { name: stringResult, mode: SELECTED });
  const tmp3Result2 = BaseChannelItemDefault;
  obj2.icon = closure_7(id(13995).BaseChannelIcon, { mode: SELECTED, IconComponent: id(11172).MagicWandIcon });
  if (conjureServerOtherActiveUsers.length > 0) {
    const obj4 = { style: tmp.trailing, children: null };
    const obj5 = { users: conjureServerOtherActiveUsers, guildId: id, size: "sm", maxAvatars: 3, accessible: false };
    const items1 = [closure_7(tmp6(19078).ConjureBouncingAvatarPile, obj5)];
    let tmp13Result = null;
    if (badgeCount > 0) {
      const obj6 = { value: badgeCount };
      tmp13Result = closure_7(ConjureNumberBadgeDefault, obj6);
    }
    items1[1] = tmp13Result;
    obj4.children = items1;
    let tmp16Result = closure_8(View, obj4);
  } else {
    tmp16Result = null;
  }
  obj2.channelInfo = tmp16Result;
  return closure_7(tmp3Result2, obj2);
}
