// === Module 13003: trackGameOrganizationInviteJoinClicked ===

// Module 13003 (trackGameOrganizationInviteJoinClicked)
import AppAnalyticsUtilsDefault from "AppAnalyticsUtils" /* 5786 */;
import getGameOrganizationCharacterModeNameDefault from "getGameOrganizationCharacterModeName" /* 12180 */;
import getGameOrganizationInviteAnalyticsPropertiesDefault from "getGameOrganizationInviteAnalyticsProperties" /* 13004 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;

const AnalyticEvents = fn(1071).AnalyticEvents;
const size = fn(2);
const result = size.fileFinishedImporting("modules/game_organization_invites/trackGameOrganizationInviteJoinClicked.tsx");

export default function trackGameOrganizationInviteJoinClicked(application, location_stack) {
  const obj2 = {};
  const obj = AppAnalyticsUtilsDefault;
  const merged = Object.assign(getGameOrganizationInviteAnalyticsPropertiesDefault(application, getGameOrganizationCharacterModeNameDefault(application.application.id)));
  obj2.is_inviter = application.inviterId === AuthenticationStore.getId();
  obj2.location_stack = location_stack;
  obj.trackWithMetadata(AnalyticEvents.GAME_ORGANIZATION_INVITE_JOIN_CLICKED, obj2);
};