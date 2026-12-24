// discord_app/modules/game_organization_invites/GameOrganizationInviteConstants.tsx
import size from "../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/game_organization_invites/GameOrganizationInviteConstants.tsx");

export const GAME_ORGANIZATION_JOIN_ACTION_SHEET_KEY = "GameOrganizationJoinActionSheet";
export const GAME_ORGANIZATION_INVITE_PICKER_ACTION_SHEET_KEY = "GameOrganizationInvitePickerActionSheet";
export const GAME_ORGANIZATION_CANT_JOIN_ACTION_SHEET_KEY = "GameOrganizationCantJoinActionSheet";
export const GAME_ORGANIZATION_JOIN_MODAL_KEY = "GameOrganizationJoinModal";
export const GAME_ORGANIZATION_ACCOUNT_LINK_MODAL_KEY = "GameOrganizationAccountLinkModal";
export const GAME_ORGANIZATION_ERROR_MODAL_KEY = "GameOrganizationErrorModal";
export const GAME_ORGANIZATION_JOIN_OUTCOME_MODAL_KEY = "GameOrganizationJoinOutcomeModal";
export const GAME_ORGANIZATION_JOIN_OUTCOME_ACTION_SHEET_KEY = "GameOrganizationJoinOutcomeActionSheet";
export const GameOrganizationCantJoinReasons = { NO_CHARACTERS: "NO_CHARACTERS", ERROR: "ERROR" };
export const GAME_ORGANIZATION_INVITE_EXPIRY_DAYS = 7;
export const GameOrganizationInviteSources = {
  GUILD_ACTION_SHEET: "guild_action_sheet",
  GUILD_HEADER_POPOUT: "guild_header_popout",
  DM_MEMBER_LIST: "dm_member_list",
  DM_CONTEXT_MENU: "dm_context_menu",
  USER_PROFILE: "user_profile",
};
export const GameOrganizationInviteSendFailureSteps = { DM_CHANNEL: "dm_channel", MESSAGE: "message" };
export const GameOrganizationInviteJoinImpressionSteps = {
  LINK_ACCOUNT: "link_account",
  LINK_UNAVAILABLE: "link_unavailable",
  NO_CHARACTERS_AVAILABLE: "no_characters_available",
  NO_ELIGIBLE_CHARACTERS: "no_eligible_characters",
  ERROR: "error",
  VIEW: "view",
  ACCEPT: "accept",
  OUTCOME: "outcome",
};
export const GameOrganizationInviteStates = { RESOLVING: "RESOLVING", RESOLVED: "RESOLVED", ERROR: "ERROR" };
export const GameOrganizationDisplayNouns = { GUILD: "GUILD", ALLIANCE: "ALLIANCE", CLAN: "CLAN" };
export const GameOrganizationCharacterMode = {
  UNSPECIFIED: 0,
  [0]: "UNSPECIFIED",
  SINGLE: 1,
  [1]: "SINGLE",
  MULTI: 2,
  [2]: "MULTI",
};
export const GameOrganizationInviteAcceptStatus = { JOINED: 1, [1]: "JOINED", FAILED: 2, [2]: "FAILED" };
export const GameOrganizationInviteAcceptFailureReason = {
  ALREADY_JOINED: 1,
  [1]: "ALREADY_JOINED",
  IN_ANOTHER_ORGANIZATION: 2,
  [2]: "IN_ANOTHER_ORGANIZATION",
  GUILD_FULL: 3,
  [3]: "GUILD_FULL",
  OTHER: 4,
  [4]: "OTHER",
};
export const GameOrganizationLinkedGuildJoinStatus = {
  NEW_MEMBER: 1,
  [1]: "NEW_MEMBER",
  ALREADY_MEMBER: 2,
  [2]: "ALREADY_MEMBER",
  PENDING_VERIFICATION: 3,
  [3]: "PENDING_VERIFICATION",
  APPLICATION: 4,
  [4]: "APPLICATION",
  FAILED: 5,
  [5]: "FAILED",
};
