// === Module 13617: renderChannelBadge ===

// Module 13617 (renderChannelBadge)
import components_ChannelBadge from "components/ChannelBadge" /* 13618 */;
import VocalChannelJoinButtonDefault from "VocalChannelJoinButton" /* 13619 */;
import Divider from "Divider" /* 13621 */;
import NewBadgeDefault from "NewBadge" /* 13622 */;
import GuildSearchAndInviteDefault from "GuildSearchAndInvite" /* 13623 */;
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