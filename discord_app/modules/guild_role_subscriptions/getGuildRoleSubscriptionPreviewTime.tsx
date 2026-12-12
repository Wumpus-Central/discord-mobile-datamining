// discord_app/modules/guild_role_subscriptions/getGuildRoleSubscriptionPreviewTime.tsx
import DateUtils from "../../utils/DateUtils.tsx";
import size from "../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/guild_role_subscriptions/getGuildRoleSubscriptionPreviewTime.tsx");

export default function getGuildRoleSubscriptionPreviewTime() {
  const date = new Date();
  date.setHours(16, 20, 0, 0);
  return DateUtils.dateFormat(date, "LT");
}
