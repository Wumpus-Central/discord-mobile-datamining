// === Module 20954: isGameOrganizationRole ===

// Module 20954 (isGameOrganizationRole)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/game_organizations/isGameOrganizationRole.tsx");

export function isGameOrganizationRole(role) {
  return null != role.tags.game_organization_id;
}
export function isRoleFromGameOrganization(role, id) {
  return role.tags.game_organization_id === id.id && role.tags.game_organization_application_id === id.applicationId;
}