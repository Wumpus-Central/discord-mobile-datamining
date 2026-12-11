// === Module 5089: VersionedDismissibleContentUtils ===

// Module 5089 (VersionedDismissibleContentUtils)
import Server from "Server" /* 2123 */;
import dismissible_content from "dismissible_content" /* 5074 */;
import TypeUtils from "TypeUtils" /* 5103 */;
import CollectiblesMarketingSurface from "CollectiblesMarketingSurface" /* 14637 */;
import AppLauncherBadgeUtils from "AppLauncherBadgeUtils" /* 15982 */;
import WideBannerDismissibleContentVersion from "WideBannerDismissibleContentVersion" /* 15983 */;
import EmbeddedActivitiesStore from "EmbeddedActivitiesStore" /* 5090 */;
import CollectiblesMarketingsStore from "CollectiblesMarketingsStore" /* 8361 */;

require = fn;
let closure_4 = fn(1391).HIGH_INTENT_NUDGE_DISMISSIBLE_CONTENT_VERSION;
const size = fn(2);
const result = size.fileFinishedImporting("modules/dismissible_content/VersionedDismissibleContentUtils.tsx");

export function getVersionedDismissibleContentCurrentVersion(id) {
  if (dismissible_content.DismissibleContent.COLLECTIBLES_SHOP_ENTRY_MARKETING !== id) {
    if (dismissible_content.DismissibleContent.COLLECTIBLES_SHOP_ENTRY_MARKETING_COACHMARK !== id) {
      if (dismissible_content.DismissibleContent.ACTIVITIES_VOICE_LAUNCHER_BADGE === id) {
        const obj = { storeState: EmbeddedActivitiesStore.getState(), surface: Server.EmbeddedActivitySurfaces.VOICE_LAUNCHER };
        return AppLauncherBadgeUtils.getNewestBadgeableVersion(obj);
      } else {
        if (dismissible_content.DismissibleContent.GUILD_POWERUP_NEW_PERK_AVAILABLE_COACHMARK !== id) {
          if (dismissible_content.DismissibleContent.GUILD_POWERUP_NEW_PERK_AVAILABLE_BADGE !== id) {
            if (dismissible_content.DismissibleContent.COLLECTIBLES_SHOP_WIDE_BANNER === id) {
              return WideBannerDismissibleContentVersion.getWideBannerDismissibleContentVersion();
            } else {
              if (dismissible_content.DismissibleContent.GAME_SHOP_ANNOUNCEMENT_MODAL !== id) {
                if (dismissible_content.DismissibleContent.SLAYER_STOREFRONT_VC_GIFTING_STREAM_HEADER_NEW_BADGE !== id) {
                  if (dismissible_content.DismissibleContent.SLAYER_STOREFRONT_VC_GIFTING_PANEL_APP_WIDGET_CTA !== id) {
                    if (dismissible_content.DismissibleContent.COLLECTIBLES_SHOP_GAME_SERVER_HOSTING_BANNER !== id) {
                      if (dismissible_content.DismissibleContent.CONTEXTUAL_REFERRAL_USER_DM_SIDEBAR_EMBED !== id) {
                        if (dismissible_content.DismissibleContent.NITRO_HIGH_INTENT_NUDGE_TAB_CUE === id) {
                          return closure_4;
                        } else {
                          TypeUtils.assertUnreachable(id, { andFail: false });
                          return 0;
                        }
                      }
                    }
                    return 0;
                  }
                }
              }
              return 1;
            }
          }
        }
        return 0;
      }
    }
  }
  const marketingBySurface = CollectiblesMarketingsStore.getMarketingBySurface(CollectiblesMarketingSurface.CollectiblesMarketingSurface.MOBILE_SHOP_BUTTON);
  let num5;
  if (marketingBySurface != null) {
    num5 = marketingBySurface.version;
  }
  if (num5 == null) {
    num5 = 0;
  }
  return num5;
}