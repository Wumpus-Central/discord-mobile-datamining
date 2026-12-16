// === Module 20957: getGameOrganizationNotLinkableReason ===

// Module 20957 (getGameOrganizationNotLinkableReason)
import _modDef2695 from "module_2695" /* 2695 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/game_organizations/getGameOrganizationNotLinkableReason.tsx");

export default function getGameOrganizationNotLinkableReason(guildId) {
  if (null != guildId.guildId) {
    return _modDef2695.fxZSL6;
  } else if (guildId.userIsBlockedFromLink) {
    return _modDef2695["0kSKEH"];
  } else {
    const _Set = Set;
    const roles = guildId.roles;
    let kIqT8Y = null;
    if (!roles.some((canLink) => {
      canLink = canLink.canLink;
      if (canLink) {
        canLink = set.has(canLink.id);
      }
      return canLink;
    })) {
      kIqT8Y = _modDef2695.kIqT8Y;
    }
    return kIqT8Y;
  }
};