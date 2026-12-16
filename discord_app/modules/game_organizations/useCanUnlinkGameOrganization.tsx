// discord_app/modules/game_organizations/useCanUnlinkGameOrganization.tsx
import GuildMemberStore from "../../stores/GuildMemberStore.tsx";
import GuildRoleStore from "../../stores/GuildRoleStore.tsx";
import PermissionStore from "../../stores/PermissionStore.tsx";
import UserStore from "../../stores/UserStore.tsx";

const require = globalThis.__r;

const require = fn;
const Permissions = fn(1071).Permissions;
const size = fn(2);
const result = size.fileFinishedImporting("modules/game_organizations/useCanUnlinkGameOrganization.tsx");

export default function useCanUnlinkGameOrganization(arg0, id) {
  _require = arg0;
  id = id.id;
  const applicationId = id.applicationId;
  items = [applicationId, GuildRoleStore, PermissionStore, UserStore];
  const items1 = [arg0, id, applicationId];
  return require("initialize").useStateFromStores(
    items,
    () => {
      id = id.id;
      currentUser = currentUser.getCurrentUser();
      let id1;
      if (currentUser != null) {
        id1 = currentUser.id;
      }
      if (id.ownerId === id1) {
        return true;
      } else if (PermissionStore.can(constants.ADMINISTRATOR, tmp)) {
        const selfMember = applicationId.getSelfMember(id);
        let flag2;
        if (selfMember != null) {
          const roles = selfMember.roles;
          flag2 = roles.some((item) => {
            const role = GuildRoleStore.getRole(id, item);
            let tags;
            if (role != null) {
              tags = role.tags;
            }
            let prop;
            if (tags != null) {
              prop = tags.game_organization_can_link;
            }
            let tmp4 = null === prop;
            if (tmp4) {
              tmp4 = tags.game_organization_id === id;
            }
            if (tmp4) {
              tmp4 = tags.game_organization_application_id === applicationId;
            }
            return tmp4;
          });
        }
        if (flag2 == null) {
          flag2 = false;
        }
        return flag2;
      } else {
        return false;
      }
      tmp = id;
    },
    items1,
  );
}
