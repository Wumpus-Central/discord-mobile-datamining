// discord_app/modules/game_organizations/isGameOrganizationRole.tsx
import size from "../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/game_organizations/isGameOrganizationRole.tsx");

export function isGameOrganizationRole(role) {
  return null != role.tags.game_organization_id;
}
export function isRoleFromGameOrganization(role, data) {
  return (
    role.tags.game_organization_id === data.id && role.tags.game_organization_application_id === data.applicationId
  );
}
