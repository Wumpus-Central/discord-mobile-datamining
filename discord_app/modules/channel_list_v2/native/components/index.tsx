// === Module 12994: renderChannelBadge ===

// Module 12994 (renderChannelBadge)
import components_ChannelBadge from "components/ChannelBadge" /* 12995 */;
import VocalChannelJoinButtonDefault from "VocalChannelJoinButton" /* 12996 */;
import Divider from "Divider" /* 12998 */;
import NewBadgeDefault from "NewBadge" /* 12999 */;
import GuildSearchAndInviteDefault from "GuildSearchAndInvite" /* 13000 */;
import size from "module_2" /* 2 */;

const DividerDefault = Divider;

const result = size.fileFinishedImporting("modules/channel_list_v2/native/components/index.tsx");

export const renderChannelBadge = components_ChannelBadge.renderChannelBadge;
export const VocalChannelJoinButton = VocalChannelJoinButtonDefault;
export const Divider = DividerDefault;
export const DIVIDER_MARGIN_BOTTOM = Divider.DIVIDER_MARGIN_BOTTOM;
export const DIVIDER_MARGIN_TOP = Divider.DIVIDER_MARGIN_TOP;
export const NewBadge = NewBadgeDefault;
export const GuildSearchAndInvite = GuildSearchAndInviteDefault;