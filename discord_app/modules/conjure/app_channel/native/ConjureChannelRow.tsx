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
const jsx = fn(21).jsx;
const createStyles = fn(5398);
const obj2 = {
  container: {
    marginVertical: fn(5962).CHANNEL_MARGIN_VERTICAL,
    marginHorizontal: nativeDefault.space.PX_8,
    borderRadius: nativeDefault.radii.md,
  },
  badge: null,
};
let obj3 = {
  marginVertical: fn(5962).CHANNEL_MARGIN_VERTICAL,
  marginHorizontal: nativeDefault.space.PX_8,
  borderRadius: nativeDefault.radii.md,
};
obj2.badge = { paddingStart: nativeDefault.space.PX_4 };
let closure_8 = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/app_channel/native/ConjureChannelRow.tsx");

export default function ConjureChannelRow(arg0) {
  ({ guild, selected } = arg0);
  const tmp = closure_8();
  const id = guild.id;
  items = [id];
  const callback = noop.useCallback(() => {
    router_utils.transitionTo(Routes.CHANNEL(id, StaticChannelRoute.CONJURE_PROJECT));
  }, items);
  ({ hasUnread, badgeCount } = useConjureGuildUnreadSummaryDefault(id));
  if (true === selected) {
    let DEFAULT = id(13800).ChannelModes.SELECTED;
    let tmp7 = id;
  } else {
    const ChannelModes = id(13800).ChannelModes;
    if (hasUnread) {
      DEFAULT = ChannelModes.UNREAD_IMPORTANT;
      tmp7 = tmp6;
    } else {
      DEFAULT = ChannelModes.DEFAULT;
      tmp7 = tmp6;
    }
  }
  const intl = tmp7(1114).intl;
  const tmp5 = useConjureGuildUnreadSummaryDefault(id);
  const result = tmp7(18959).isConjureStaffOnlyServer(guild);
  const tmp3Result = _modDef4499;
  const stringResult = intl.string(result ? tmp3Result["4orqSc"] : tmp3Result.uk6jhJ);
  const obj = {
    onPress: callback,
    style: tmp.container,
    accessible: true,
    accessibilityRole: "button",
    accessibilityLabel: stringResult,
    accessibilityState: { selected },
    mode: DEFAULT,
    unread: hasUnread,
    name: null,
    icon: null,
    channelInfo: null,
  };
  const tmp7Result = tmp7(18959);
  obj.name = jsx(tmp7(13800).BaseChannelName, { name: stringResult, mode: DEFAULT });
  const tmp3Result2 = BaseChannelItemDefault;
  obj.icon = jsx(tmp7(13800).BaseChannelIcon, { mode: DEFAULT, IconComponent: tmp7(11146).MagicWandIcon });
  let tmp12Result = null;
  if (badgeCount > 0) {
    const obj3 = { style: tmp.badge, children: null };
    const obj4 = { value: badgeCount };
    obj3.children = jsx(ConjureNumberBadgeDefault, { value: badgeCount });
    tmp12Result = <View style={tmp.badge}>{null}</View>;
  }
  obj.channelInfo = tmp12Result;
  return (
    <tmp3Result2
      onPress={callback}
      style={tmp.container}
      accessible
      accessibilityRole="button"
      accessibilityLabel={stringResult}
      accessibilityState={{ selected }}
      mode={DEFAULT}
      unread={hasUnread}
      name={null}
      icon={null}
      channelInfo={null}
    />
  );
}
