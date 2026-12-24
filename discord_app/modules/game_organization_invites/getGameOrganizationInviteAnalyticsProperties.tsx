// discord_app/modules/game_organization_invites/getGameOrganizationInviteAnalyticsProperties.tsx
import size from "../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting(
  "modules/game_organization_invites/getGameOrganizationInviteAnalyticsProperties.tsx",
);

export default function getGameOrganizationInviteAnalyticsProperties(code, character_mode) {
  return {
    invite_code: code.code,
    application_id: code.application.id,
    game_organization_id: code.organization.id,
    linked_guild_id: code.guildId,
    character_mode,
  };
}
