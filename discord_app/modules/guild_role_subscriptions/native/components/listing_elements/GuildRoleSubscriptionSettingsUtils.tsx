// === Module 18849: GuildRoleSubscriptionSettingsUtils ===

// Module 18849 (GuildRoleSubscriptionSettingsUtils)
import StoreUtils from "StoreUtils" /* 5938 */;
import GuildRoleSubscriptionsStore from "GuildRoleSubscriptionsStore" /* 5111 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/guild_role_subscriptions/native/components/listing_elements/GuildRoleSubscriptionSettingsUtils.tsx");

export function getCoverImageURI(subscriptionsSettings) {
  const applicationIdForGuild = GuildRoleSubscriptionsStore.getApplicationIdForGuild(subscriptionsSettings.guild_id);
  let uri = "";
  if (tmp2) {
    uri = StoreUtils.getAssetURL(applicationIdForGuild, subscriptionsSettings.cover_image_asset, 1024);
  }
  return { uri };
}