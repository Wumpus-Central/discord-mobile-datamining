// === Module 18581: GuildRoleSubscriptionSettingsUtils ===

// Module 18581 (GuildRoleSubscriptionSettingsUtils)
import StoreUtils from "StoreUtils" /* 5898 */;
import GuildRoleSubscriptionsStore from "GuildRoleSubscriptionsStore" /* 5076 */;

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