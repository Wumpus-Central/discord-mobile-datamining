// === Module 21034: getGameOrganizationNotLinkableReason ===

// Module 21034 (getGameOrganizationNotLinkableReason)
import _modDef2706 from "module_2706" /* 2706 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/game_organizations/getGameOrganizationNotLinkableReason.tsx");

export default function getGameOrganizationNotLinkableReason(guildId) {
  if (null != guildId.guildId) {
    return _modDef2706.fxZSL6;
  } else if (guildId.userIsBlockedFromLink) {
    return _modDef2706["0kSKEH"];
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
      kIqT8Y = _modDef2706.kIqT8Y;
    }
    return kIqT8Y;
  }
};