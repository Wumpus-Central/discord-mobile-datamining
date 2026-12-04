// === Module 12148: useTrackGameOrganizationInviteJoinImpression ===

// Module 12148 (useTrackGameOrganizationInviteJoinImpression)
import discord_common_AnalyticsUtils from "discord_common/AnalyticsUtils" /* 1266 */;
import useTrackImpressionDefault from "useTrackImpression" /* 5743 */;
import getGameOrganizationInviteAnalyticsPropertiesDefault from "getGameOrganizationInviteAnalyticsProperties" /* 12139 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/game_organization_invites/useTrackGameOrganizationInviteJoinImpression.tsx");

export default function useTrackGameOrganizationInviteJoinImpression(arg0) {
  ({ invite, step } = arg0);
  ({ type, accountLinkRequired } = arg0);
  const obj = { type, name: discord_common_AnalyticsUtils.ImpressionNames.GAME_ORGANIZATION_INVITE_JOIN, properties: null };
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
};