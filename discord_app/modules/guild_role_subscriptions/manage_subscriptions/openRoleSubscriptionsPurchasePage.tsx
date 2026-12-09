// discord_app/modules/guild_role_subscriptions/manage_subscriptions/openRoleSubscriptionsPurchasePage.tsx
import Constants from "../../../Constants.tsx";
import router_utils from "../../routing/router_utils.tsx";
import ChannelConstants from "../../channel/ChannelConstants.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const Routes = Constants.Routes;
const StaticChannelRoute = ChannelConstants.StaticChannelRoute;
const result = size.fileFinishedImporting(
  "modules/guild_role_subscriptions/manage_subscriptions/openRoleSubscriptionsPurchasePage.tsx",
);

export default function openRoleSubscriptionsPurchasePage(arg0) {
  if (null != arg0) {
    router_utils.transitionTo(Routes.CHANNEL(arg0, StaticChannelRoute.ROLE_SUBSCRIPTIONS));
  }
}
