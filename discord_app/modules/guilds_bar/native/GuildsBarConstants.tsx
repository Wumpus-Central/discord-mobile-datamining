// discord_app/modules/guilds_bar/native/GuildsBarConstants.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import useToken from "../../../design/tokens/native/useToken.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/guilds_bar/native/GuildsBarConstants.tsx");

export const GUILD_ITEM_SIZE = 48;
export const GUILD_LIST_WIDTH = 72;
export const GUILD_ITEM_EMPTY_SRC = { uri: "invalid" };
export const GUILD_ITEM_HIT_SLOP = { top: 4, left: 12, bottom: 4, right: 12 };
export const GUILD_ITEM_BADGE_SIZE = 16;
export const GUILD_ITEM_INSET_LEFT = 12;
export function useGuildWrapperSize() {
  const token = useToken.useToken(nativeDefault.modules.mobile.GUILD_BAR_ITEM_SIZE);
  return token + 2 * useToken.useToken(nativeDefault.modules.mobile.GUILD_BAR_ITEM_MARGIN);
}
export const FastListRenderSections = {
  MESSAGES: 0,
  [0]: "MESSAGES",
  FAVORITES: 1,
  [1]: "FAVORITES",
  CONJURE_PINNED_APPS: 2,
  [2]: "CONJURE_PINNED_APPS",
  PENDING_JOIN_REQUESTS: 3,
  [3]: "PENDING_JOIN_REQUESTS",
  LURKING_GUILDS: 4,
  [4]: "LURKING_GUILDS",
  GUEST_GUILDS: 5,
  [5]: "GUEST_GUILDS",
  UNREAD_PRIVATE_CHANNELS: 6,
  [6]: "UNREAD_PRIVATE_CHANNELS",
  CHECKPOINT_INTRO: 7,
  [7]: "CHECKPOINT_INTRO",
  SEPARATOR: 8,
  [8]: "SEPARATOR",
  GUILDS: 9,
  [9]: "GUILDS",
};
export const FOLDER_SPRING_PHYSICS = { mass: 0.5, damping: 30, stiffness: 300 };
export const TRANSITION_PHYSICS = { mass: 0.5, damping: 15, stiffness: 120 };
