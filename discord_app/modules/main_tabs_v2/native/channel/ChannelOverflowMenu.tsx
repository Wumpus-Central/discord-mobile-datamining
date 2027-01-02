// discord_app/modules/main_tabs_v2/native/channel/ChannelOverflowMenu.tsx
import util from "../../../../intl/index.native.tsx";
import MoreHorizontalIcon from "../../../../design/components/Icon/native/redesign/generated/MoreHorizontalIcon.tsx";
import IconActionButtonDefault from "../shared_components/IconActionButton.tsx";
import useAppChannelOverflowMenuItemsDefault from "../../../app_channels/native/useAppChannelOverflowMenuItems.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
function ChannelOverflowMenuButton(items) {
  let flag = items.noMargin;
  if (flag === undefined) {
    flag = true;
  }
  return jsx(flag(10252).ContextMenu, {
    items: items.items,
    children(onPress) {
      onPress = onPress.onPress;
      const merged = Object.assign(onPress, Object.assign({ onPress: 0 }));
      const obj = {};
      const merged1 = Object.assign(merged);
      obj.onPress = function onPress(arg0) {
        let tmpResult;
        if (onPress != null) {
          tmpResult = tmp(arg0);
        }
        return tmpResult;
      };
      obj.noMargin = flag;
      obj.IconComponent = MoreHorizontalIcon.MoreHorizontalIcon;
      const intl = util.intl;
      obj.accessibilityLabel = intl.string(util.t.PdRCRg);
      return jsx(IconActionButtonDefault, {});
    },
  });
}
function AppChannelOverflowMenu(arg0) {
  ({ channel, noMargin } = arg0);
  return <ChannelOverflowMenuButton items={useAppChannelOverflowMenuItemsDefault(channel)} noMargin={noMargin} />;
}
const ChannelTypes = fn(1071).ChannelTypes;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/main_tabs_v2/native/channel/ChannelOverflowMenu.tsx");

export default function ChannelOverflowMenu(arg0) {
  ({ channel, noMargin } = arg0);
  if (noMargin === undefined) {
    noMargin = true;
  }
  let tmp = null;
  if (channel.type === ChannelTypes.GUILD_APP) {
    const obj = { channel, noMargin };
    tmp = <AppChannelOverflowMenu channel={channel} noMargin={noMargin} />;
  }
  return tmp;
}
export function useHasChannelOverflowMenu(channel, screenIndex) {
  let tmp = channel.type === ChannelTypes.GUILD_APP;
  if (tmp) {
    tmp = null != channel.application_id;
  }
  if (tmp) {
    tmp = "channel-secondary-view-chat" !== screenIndex;
  }
  let tmp4 = null;
  if (tmp) {
    tmp4 = channel;
  }
  if (tmp) {
    tmp = !obj.useIsConjureChannelCandidate(tmp4, "ChannelOverflowMenu");
  }
  return tmp;
}
