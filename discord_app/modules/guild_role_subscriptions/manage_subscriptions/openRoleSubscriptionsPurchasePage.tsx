// === Module 17357: openRoleSubscriptionsPurchasePage ===

// Module 17357 (openRoleSubscriptionsPurchasePage)
import Constants from "Constants" /* 1071 */;
import router_utils from "router_utils" /* 1099 */;
import ChannelConstants from "ChannelConstants" /* 5098 */;
import size from "module_2" /* 2 */;

const Routes = Constants.Routes;
const StaticChannelRoute = ChannelConstants.StaticChannelRoute;
const result = size.fileFinishedImporting("modules/guild_role_subscriptions/manage_subscriptions/openRoleSubscriptionsPurchasePage.tsx");

export default function openRoleSubscriptionsPurchasePage(arg0) {
  if (null != arg0) {
    router_utils.transitionTo(Routes.CHANNEL(arg0, StaticChannelRoute.ROLE_SUBSCRIPTIONS));
  }
};