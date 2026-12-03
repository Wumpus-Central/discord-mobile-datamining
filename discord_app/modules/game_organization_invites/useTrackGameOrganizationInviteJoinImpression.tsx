// discord_app/modules/game_organization_invites/useTrackGameOrganizationInviteJoinImpression.tsx
import discord_common_AnalyticsUtils from "../../../discord_common/js/packages/analytics-utils/AnalyticsUtils.tsx";
import useTrackImpressionDefault from "../app_analytics/useTrackImpression.tsx";
import getGameOrganizationInviteAnalyticsPropertiesDefault from "getGameOrganizationInviteAnalyticsProperties.tsx";
import size from "../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting(
  "modules/game_organization_invites/useTrackGameOrganizationInviteJoinImpression.tsx",
);

export default function useTrackGameOrganizationInviteJoinImpression(arg0) {
  ({ invite, step } = arg0);
  ({ type, accountLinkRequired } = arg0);
  const obj = {
    type,
    name: discord_common_AnalyticsUtils.ImpressionNames.GAME_ORGANIZATION_INVITE_JOIN,
    properties: null,
  };
  let tmp4;
  if (null != invite) {
    if (null != step) {
      const obj2 = {};
      const merged = Object.assign(getGameOrganizationInviteAnalyticsPropertiesDefault(invite));
      obj2.step = step;
      obj2.account_link_required = accountLinkRequired;
      tmp4 = obj2;
    }
  }
  obj.properties = tmp4;
  useTrackImpressionDefault(obj, { disableTrack: null == invite || null == step });
  const tmp7 = null == invite || null == step;
}
