// discord_app/modules/game_organization_invites/useTrackGameOrganizationInviteJoinImpression.tsx
import discord_common_AnalyticsUtils from "../../../discord_common/js/packages/analytics-utils/AnalyticsUtils.tsx";
import useTrackImpressionDefault from "../app_analytics/useTrackImpression.tsx";
import getGameOrganizationInviteAnalyticsPropertiesDefault from "getGameOrganizationInviteAnalyticsProperties.tsx";
import useGameOrganizationCharacterModeNameDefault from "../game_organizations/useGameOrganizationCharacterModeName.tsx";
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants.tsx";
import size from "../../../_runtime/metro/00002__.js";

({
  GameOrganizationInviteAcceptFailureReason: c3,
  GameOrganizationInviteAcceptStatus: closure_4,
  GameOrganizationLinkedGuildJoinStatus: hasOwnProperty,
} = GameOrganizationInviteConstants);
const result = size.fileFinishedImporting(
  "modules/game_organization_invites/useTrackGameOrganizationInviteJoinImpression.tsx",
);

export default function useTrackGameOrganizationInviteJoinImpression(arg0) {
  ({ invite, step, result } = arg0);
  ({ type, accountLinkRequired } = arg0);
  let id;
  if (invite != null) {
    id = invite.application.id;
  }
  const obj = { type, name: null, properties: null };
  const tmp3Result = useGameOrganizationCharacterModeNameDefault(id);
  obj.name = discord_common_AnalyticsUtils.ImpressionNames.GAME_ORGANIZATION_INVITE_JOIN;
  let tmp7;
  if (null != invite) {
    if (null != step) {
      const obj2 = {};
      const merged = Object.assign(getGameOrganizationInviteAnalyticsPropertiesDefault(invite, tmp3Result));
      obj2.step = step;
      obj2.account_link_required = accountLinkRequired;
      let tmp10;
      if (null != result) {
        tmp10 = React4[result.joinStatus];
      }
      obj2.join_status = tmp10;
      let failureReason;
      if (result != null) {
        failureReason = result.failureReason;
      }
      let tmp13;
      if (null != failureReason) {
        tmp13 = React3[result.failureReason];
      }
      obj2.join_failure_reason = tmp13;
      let guildJoinStatus;
      if (result != null) {
        guildJoinStatus = result.guildJoinStatus;
      }
      let tmp16;
      if (null != guildJoinStatus) {
        tmp16 = hasOwnProperty[result.guildJoinStatus];
      }
      obj2.guild_join_status = tmp16;
      tmp7 = obj2;
    }
  }
  obj.properties = tmp7;
  useTrackImpressionDefault(obj, { disableTrack: null == invite || null == step });
  const tmp18 = null == invite || null == step;
  const tmpResult = useTrackImpressionDefault;
}
