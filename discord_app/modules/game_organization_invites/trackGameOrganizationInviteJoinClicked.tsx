// discord_app/modules/game_organization_invites/trackGameOrganizationInviteJoinClicked.tsx
import AppAnalyticsUtilsDefault from "../app_analytics/AppAnalyticsUtils.tsx";
import getGameOrganizationCharacterModeNameDefault from "../game_organizations/getGameOrganizationCharacterModeName.tsx";
import getGameOrganizationInviteAnalyticsPropertiesDefault from "getGameOrganizationInviteAnalyticsProperties.tsx";
import AuthenticationStore from "../../stores/AuthenticationStore.tsx";

const AnalyticEvents = fn(1071).AnalyticEvents;
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/game_organization_invites/trackGameOrganizationInviteJoinClicked.tsx",
);

export default function trackGameOrganizationInviteJoinClicked(application, location_stack) {
  const obj2 = {};
  const obj = AppAnalyticsUtilsDefault;
  const merged = Object.assign(
    getGameOrganizationInviteAnalyticsPropertiesDefault(
      application,
      getGameOrganizationCharacterModeNameDefault(application.application.id),
    ),
  );
  obj2.is_inviter = application.inviterId === AuthenticationStore.getId();
  obj2.location_stack = location_stack;
  obj.trackWithMetadata(AnalyticEvents.GAME_ORGANIZATION_INVITE_JOIN_CLICKED, obj2);
}
