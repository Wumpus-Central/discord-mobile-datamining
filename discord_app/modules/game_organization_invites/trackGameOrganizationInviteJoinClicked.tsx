// discord_app/modules/game_organization_invites/trackGameOrganizationInviteJoinClicked.tsx
import AppAnalyticsUtilsDefault from "../app_analytics/AppAnalyticsUtils.tsx";
import getGameOrganizationInviteAnalyticsPropertiesDefault from "getGameOrganizationInviteAnalyticsProperties.tsx";
import AuthenticationStore from "../../stores/AuthenticationStore.tsx";

const AnalyticEvents = fn(1071).AnalyticEvents;
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/game_organization_invites/trackGameOrganizationInviteJoinClicked.tsx",
);

export default function trackGameOrganizationInviteJoinClicked(inviterId, location_stack) {
  const obj2 = {};
  const merged = Object.assign(getGameOrganizationInviteAnalyticsPropertiesDefault(inviterId));
  obj2.is_inviter = inviterId.inviterId === AuthenticationStore.getId();
  obj2.location_stack = location_stack;
  AppAnalyticsUtilsDefault.trackWithMetadata(AnalyticEvents.GAME_ORGANIZATION_INVITE_JOIN_CLICKED, obj2);
}
