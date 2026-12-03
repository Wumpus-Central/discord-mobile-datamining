// === Module 12068: trackGameOrganizationInviteJoinClicked ===

// Module 12068 (trackGameOrganizationInviteJoinClicked)
import AppAnalyticsUtilsDefault from "AppAnalyticsUtils" /* 5533 */;
import getGameOrganizationInviteAnalyticsPropertiesDefault from "getGameOrganizationInviteAnalyticsProperties" /* 12069 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;

const AnalyticEvents = fn(1071).AnalyticEvents;
const size = fn(2);
const result = size.fileFinishedImporting("modules/game_organization_invites/trackGameOrganizationInviteJoinClicked.tsx");

export default function trackGameOrganizationInviteJoinClicked(inviterId, location_stack) {
  const obj2 = {};
  const merged = Object.assign(getGameOrganizationInviteAnalyticsPropertiesDefault(inviterId));
  obj2.is_inviter = inviterId.inviterId === AuthenticationStore.getId();
  obj2.location_stack = location_stack;
  AppAnalyticsUtilsDefault.trackWithMetadata(AnalyticEvents.GAME_ORGANIZATION_INVITE_JOIN_CLICKED, obj2);
};