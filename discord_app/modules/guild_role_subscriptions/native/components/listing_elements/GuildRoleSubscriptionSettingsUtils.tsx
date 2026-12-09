// === Module 18910: GuildRoleSubscriptionSettingsUtils ===

// Module 18910 (GuildRoleSubscriptionSettingsUtils)
import StoreUtils from "StoreUtils" /* 5955 */;
import GuildRoleSubscriptionsStore from "GuildRoleSubscriptionsStore" /* 5129 */;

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