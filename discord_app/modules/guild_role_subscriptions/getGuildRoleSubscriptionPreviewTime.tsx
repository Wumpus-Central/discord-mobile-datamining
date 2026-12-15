// === Module 17493: getGuildRoleSubscriptionPreviewTime ===

// Module 17493 (getGuildRoleSubscriptionPreviewTime)
import DateUtils from "DateUtils" /* 5127 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_role_subscriptions/getGuildRoleSubscriptionPreviewTime.tsx");

export default function getGuildRoleSubscriptionPreviewTime() {
  const date = new Date();
  date.setHours(16, 20, 0, 0);
  return DateUtils.dateFormat(date, "LT");
};