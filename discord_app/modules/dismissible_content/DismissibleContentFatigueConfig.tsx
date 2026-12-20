// discord_app/modules/dismissible_content/DismissibleContentFatigueConfig.tsx
import dismissible_content from "../../../discord_common/js/packages/protos/discord_protos/discord_users/v1/dismissible_content.tsx";
import ShopMarketingFatigueExperiment from "ShopMarketingFatigueExperiment.tsx";
import DismissibleContentSettings from "../../../discord_common/js/shared/shared-constants/DismissibleContentSettings.tsx";
import size from "../../../_runtime/metro/00002__.js";

const items = [
  dismissible_content.DismissibleContent.NOW_PLAYING_CONSENT_CARD,
  dismissible_content.DismissibleContent.FORUM_CHANNEL_UPSELL_MODAL,
  dismissible_content.DismissibleContent.CHANNEL_BROWSER_NUX,
  dismissible_content.DismissibleContent.CLIENT_THEMES_APPEARANCE_SETTINGS_NEW_BADGE,
  dismissible_content.DismissibleContent.CUSTOM_CALL_SOUNDS_PICKER_UPSELL,
  dismissible_content.DismissibleContent.CUSTOM_APP_ICONS_NEW_BADGE,
  dismissible_content.DismissibleContent.SUPER_REACTION_TOGGLE_EDUCATION_MOBILE,
  dismissible_content.DismissibleContent.SUPER_REACTION_TOGGLE_EDUCATION_DESKTOP,
  dismissible_content.DismissibleContent.WHATS_NEW_TENURE_BADGE_REWARD,
  dismissible_content.DismissibleContent.APP_LAUNCHER_ONBOARDING_ACTIVITIES_BANNER,
  dismissible_content.DismissibleContent.APP_LAUNCHER_ONBOARDING_APPS_BANNER,
  dismissible_content.DismissibleContent.APP_LAUNCHER_ONBOARDING_BOTS_BANNER,
  dismissible_content.DismissibleContent.WHATS_NEW_APP_STYLES_JUNE_2024_FLIP,
  dismissible_content.DismissibleContent.WHATS_NEW_REFERRAL_PROGRAM_FLIP,
  dismissible_content.DismissibleContent.WHATS_NEW_APP_STYLES_JUNE_2024_NITRO_BADGE,
  dismissible_content.DismissibleContent.WHATS_NEW_REFERRAL_PROGRAM_NITRO_BADGE,
  dismissible_content.DismissibleContent.WHATS_NEW_SERVER_PROFILE_FLIP,
  dismissible_content.DismissibleContent.WHATS_NEW_SERVER_PROFILE_BADGE,
  dismissible_content.DismissibleContent.ICYMI_ALPHA_UPSELL,
  dismissible_content.DismissibleContent.PASSWORDLESS_UPSELL,
  dismissible_content.DismissibleContent.CHANNEL_LINKED_LOBBY_EDUCATION_TOOLTIP,
  dismissible_content.DismissibleContent.USER_PROFILE_PREMIUM_AND_SHOP_ENTRY_POINTS,
  dismissible_content.DismissibleContent.FRACTIONAL_NITRO_DURATION_LEFT_PILL,
  dismissible_content.DismissibleContent.RESTRICTED_ACCOUNTS_SETTING_NOTICE,
  dismissible_content.DismissibleContent.SOUNDMOJI_BADGE,
  dismissible_content.DismissibleContent.TRIAL_NUX_EMOJI_BUTTON,
  dismissible_content.DismissibleContent.DEFAULT_EMOJIS_PACKS_DISCOVERY_DOT,
  dismissible_content.DismissibleContent.TRIAL_NUX_EMOJI_PICKER,
  dismissible_content.DismissibleContent.VIRTUAL_CURRENCY_ONBOARDING_ANNOUNCEMENT_MODAL,
  dismissible_content.DismissibleContent.VIRTUAL_CURRENCY_DISCOVERY_ONBOARDING_COACHMARK,
  dismissible_content.DismissibleContent.VIRTUAL_CURRENCY_SHOP_ONBOARDING_COACHMARK,
  dismissible_content.DismissibleContent.GUILD_POWERUPS_OVERVIEW_SIDEBAR_VIDEO_CARD,
  dismissible_content.DismissibleContent.GUILD_POWERUP_NEW_PERK_AVAILABLE_BADGE,
  dismissible_content.DismissibleContent.GUILD_BOOST_TAB_BANNER,
  dismissible_content.DismissibleContent.GUILD_BOOST_TAB_HIGHLIGHT,
  dismissible_content.DismissibleContent.REPORT_TO_MOD_NEW_TAG,
  dismissible_content.DismissibleContent.VIRTUAL_CURRENCY_MOBILE_ONBOARDING_PILL,
  dismissible_content.DismissibleContent.OVERLAY_OOP_SETTINGS_NUX,
  dismissible_content.DismissibleContent.OVERLAY_OOP_WELCOME_BACKGROUND_NUX,
  dismissible_content.DismissibleContent.OVERLAY_OOP_WELCOME_BACKGROUND_SWITCH_FROM_IP_NUX,
  dismissible_content.DismissibleContent.OVERLAY_OOP_WELCOME_NUX,
  dismissible_content.DismissibleContent.OVERLAY_OOP_WELCOME_SWITCH_FROM_IP_NUX,
  dismissible_content.DismissibleContent.REVERSE_TRIAL_NITRO_TAB_BADGE_V2,
  dismissible_content.DismissibleContent.ML_REVERSE_TRIAL_UPSELL_MODAL,
  dismissible_content.DismissibleContent.ML_REVERSE_TRIAL_FOLLOWUP_UPSELL_MODAL,
  dismissible_content.DismissibleContent.CUSTOM_THEME_ENTRYPOINT_NEW_BADGE,
  dismissible_content.DismissibleContent.GUILD_SETTINGS_GUILD_THEME_NEW_BADGE,
  dismissible_content.DismissibleContent.CUSTOM_THEME_ENTRYPOINT_GRADIENT,
  dismissible_content.DismissibleContent.GOOGLE_PLAY_PRICE_CHANGE_ACTION_SHEET,
  dismissible_content.DismissibleContent.DISPLAY_NAME_STYLES_FLYWHEEL_MOBILE_NEW_BADGE_PROFILE_PAGE,
  dismissible_content.DismissibleContent.DISPLAY_NAME_STYLES_FLYWHEEL_NEW_BADGE_PROFILE_PAGE,
  dismissible_content.DismissibleContent.COLLECTIBLES_SHOP_ENTRY_MARKETING,
  dismissible_content.DismissibleContent.NAGBAR_NOTICE_OFFER_EXPIRING,
  dismissible_content.DismissibleContent.GIFTED_NITRO_EXPIRATION_WINBACK_NAGBAR,
  dismissible_content.DismissibleContent.CLOUD_PLAY_NEW_BADGE,
  dismissible_content.DismissibleContent.CHURN_DISCOUNT_PREMIUM_TAB_BADGE,
  dismissible_content.DismissibleContent.WISHLIST_NUX_TOOLTIP_AND_MODAL,
  dismissible_content.DismissibleContent.WISHLIST_MOBILE_NUX_ACTION_SHEET,
  dismissible_content.DismissibleContent.ACCOUNT_LINK_INVITE_FRIENDS,
  dismissible_content.DismissibleContent.GAME_SERVER_HOSTING_PORTKEY_TOS,
  dismissible_content.DismissibleContent.GAME_SERVER_HOSTING_NEW_BADGE,
  dismissible_content.DismissibleContent.GAME_SERVER_HOSTING_IN_SHOP_DETECTION_NEW_BADGE,
  dismissible_content.DismissibleContent.DISPLAY_NAME_STYLES_FLYWHEEL_EDIT_PROFILE_NEW_BADGE,
  dismissible_content.DismissibleContent.PREMIUM_TAB_MARKETING_MOMENT_OFFER_BADGE,
  dismissible_content.DismissibleContent.PREMIUM_MARKETING_MOMENT_ANNOUNCEMENT_UPSELL,
  dismissible_content.DismissibleContent.PREMIUM_MARKETING_MOMENT_DESKTOP_ANNOUNCEMENT_MODAL,
  dismissible_content.DismissibleContent.PREMIUM_MARKETING_MOMENT_USER_SETTINGS_OFFER_BADGE,
  dismissible_content.DismissibleContent.PREMIUM_MARKETING_MOMENT_REMINDER_UPSELL,
  dismissible_content.DismissibleContent.PREMIUM_MARKETING_MOMENT_NAGBAR_UPSELL,
  dismissible_content.DismissibleContent.PREMIUM_SHOP_NAGBAR_NOTICE,
  dismissible_content.DismissibleContent.SHOP_TAB_TOOLTIP,
  dismissible_content.DismissibleContent.DISCOUNT_OFFER_ACTION_SHEET,
  dismissible_content.DismissibleContent.MOBILE_PREMIUM_TRIAL_OFFER_ACTION_SHEET,
  dismissible_content.DismissibleContent.COLLECTIBLES_SHOP_WIDE_BANNER,
  dismissible_content.DismissibleContent.GAME_SHOP_NEW_BADGE,
  dismissible_content.DismissibleContent.TRIAL_FOR_ALL_2026_SETTINGS_BADGE,
  dismissible_content.DismissibleContent.SHOP_TWELVE_DAYS_MOBILE_HOME_NAGBAR,
  dismissible_content.DismissibleContent.SLAYER_STOREFRONT_VC_GIFTING_STREAM_HEADER_NEW_BADGE,
  dismissible_content.DismissibleContent.SLAYER_STOREFRONT_VC_GIFTING_PANEL_APP_WIDGET_CTA,
  dismissible_content.DismissibleContent.FAVORITES_SERVER_ONBOARDING_INTRO,
  dismissible_content.DismissibleContent.FAVORITES_GUILD_NEW_BADGE,
  dismissible_content.DismissibleContent.FAVORITES_GUILD_SUGGESTIONS,
  dismissible_content.DismissibleContent.EMPTY_GAME_SERVER_TAB,
  dismissible_content.DismissibleContent.USER_PROFILE_WISHLIST_RECOMMENDATIONS,
  dismissible_content.DismissibleContent.USER_PROFILE_WIDGET_SUGGESTIONS,
  dismissible_content.DismissibleContent.PRIVATE_PROFILE_INLINE_NOTICE,
  dismissible_content.DismissibleContent.QUEST_HOME_NEW_QUEST_BADGE,
  dismissible_content.DismissibleContent.PROFILE_FRAME_USER_PROFILE_NEW_BADGE,
  dismissible_content.DismissibleContent.GUILD_THEME_NUX,
  dismissible_content.DismissibleContent.BOUNTIES_RECURRING_SWIPE_UP_NUX,
  dismissible_content.DismissibleContent.GUILD_SPACE_NUX_MODAL,
  dismissible_content.DismissibleContent.GUILD_SPACE_CHANNEL_ROW_HIGHLIGHT,
  dismissible_content.DismissibleContent.IN_APP_NOTIFICATION_EXPAND_NUX,
  dismissible_content.DismissibleContent.GUILD_THEME_POWERUP_ROLLBACK_NOTIFICATION,
  dismissible_content.DismissibleContent.USER_PROFILE_WIDGETS_BOARD_MOBILE_EDIT_NOTICE,
  dismissible_content.DismissibleContent.CUSTOM_TYPING_INDICATOR_MOBILE_NEW_BADGE_PROFILE_PAGE,
  dismissible_content.DismissibleContent.CUSTOM_TYPING_INDICATOR_MOBILE_NEW_PRESETS_SETTINGS_BADGE,
  dismissible_content.DismissibleContent.BADGES_USER_PROFILE_NEW_BADGE,
  dismissible_content.DismissibleContent.SOUNDBOARD_DESKTOP_NUX,
  dismissible_content.DismissibleContent.STREAM_DRAWING_STREAMER_EDUCATION_POPOVER,
  dismissible_content.DismissibleContent.TINY_BRONCO,
  dismissible_content.DismissibleContent.TINY_BRONCO_SETTINGS,
  dismissible_content.DismissibleContent.TINY_BRONCO_NOTICE,
  dismissible_content.DismissibleContent.GIFT_INVENTORY_SETTINGS_NEW_BADGE,
  dismissible_content.DismissibleContent.PINOT_MEMBER_SETTING_NEW_BADGE,
  dismissible_content.DismissibleContent.PINOT_MEMBER_COACHMARK,
  dismissible_content.DismissibleContent.CUSTOM_TYPING_INDICATOR_MOBILE_NEW_PRESETS_STYLING_BADGE,
  dismissible_content.DismissibleContent.HEXAGON_CAMPAIGN_PERKS_EXPIRED_PROMO_SHEET,
  dismissible_content.DismissibleContent.VOICE_PANEL_STREAM_VOLUME_MOVED_NOTICE,
  dismissible_content.DismissibleContent.AUTOCLIPPING_EARLY_ACCESS_RTC_NUDGE_ACKNOWLEDGMENT,
  dismissible_content.DismissibleContent.AUTOCLIPPING_EARLY_ACCESS_FIRST_AUTO_CLIPS_RECAP,
  dismissible_content.DismissibleContent.AUTOCLIPPING_EARLY_ACCESS_NITRO_TAB_CUE,
  dismissible_content.DismissibleContent.AUTOCLIPPING_EARLY_ACCESS_FREE_USER_CHAT_UPSELL,
  dismissible_content.DismissibleContent.AUTOCLIPPING_EARLY_ACCESS_RECEIVED_CLIP_NOTICE,
  dismissible_content.DismissibleContent.AUTOCLIPPING_EARLY_ACCESS_SENT_MANUAL_CLIP_NOTICE,
  dismissible_content.DismissibleContent.AUTOCLIPPING_EARLY_ACCESS_LAUNCH_ANNOUNCEMENT,
  dismissible_content.DismissibleContent.ORB_WALLET_SHOP_CTA_CARD_MOBILE,
  dismissible_content.DismissibleContent.ORB_WALLET_NITRO_UPSELL_CTA_CARD_MOBILE,
  dismissible_content.DismissibleContent.ORB_WALLET_ORBS_ARCADE_CTA_CARD_MOBILE,
  dismissible_content.DismissibleContent.BUILD_A_BEAR_RELAUNCH_COACHMARK,
  dismissible_content.DismissibleContent.DEFAULT_NITRO_SOUNDS_CAROUSEL_PREVIEW,
  dismissible_content.DismissibleContent.CLIPS_PROFILE_WIDGET_NUX_BADGE,
];
const set = new Set(items);
const items1 = [
  dismissible_content.DismissibleContent.PREMIUM_MARKETING_MOMENT_REMINDER_UPSELL,
  dismissible_content.DismissibleContent.PREMIUM_MARKETING_MOMENT_ANNOUNCEMENT_UPSELL,
  dismissible_content.DismissibleContent.DISCOUNT_OFFER_ACTION_SHEET,
  dismissible_content.DismissibleContent.MOBILE_PREMIUM_TRIAL_OFFER_ACTION_SHEET,
  dismissible_content.DismissibleContent.AUTOCLIPPING_EARLY_ACCESS_LAUNCH_ANNOUNCEMENT,
];
const set1 = new Set(items1);
const result = size.fileFinishedImporting("modules/dismissible_content/DismissibleContentFatigueConfig.tsx");

export const CONTENT_TYPES_WITH_BYPASS_FATIGUE = set;
export function bypassesFatigue(content) {
  let hasItem = set.has(content);
  if (hasItem) {
    let tmp4 = content !== dismissible_content.DismissibleContent.COLLECTIBLES_SHOP_ENTRY_MARKETING;
    if (!tmp4) {
      tmp4 = !ShopMarketingFatigueExperiment.getShopMarketingEnforcesFatigue();
      const tmp2Result = ShopMarketingFatigueExperiment;
    }
    hasItem = tmp4;
  }
  return hasItem;
}
export function isExclusiveBypassFatigue(content) {
  let hasItem = set1.has(content);
  if (hasItem) {
    let hasItem1 = set.has(content);
    if (hasItem1) {
      let tmp6 = content !== dismissible_content.DismissibleContent.COLLECTIBLES_SHOP_ENTRY_MARKETING;
      if (!tmp6) {
        tmp6 = !ShopMarketingFatigueExperiment.getShopMarketingEnforcesFatigue();
        const tmp4Result = ShopMarketingFatigueExperiment;
      }
      hasItem1 = tmp6;
    }
    hasItem = hasItem1;
  }
  return hasItem;
}
export function isServerArbitrated(item) {
  const tmp = DismissibleContentSettings.DISMISSIBLE_CONTENT_SETTINGS[item];
  let is_server_arbitrated;
  if (tmp != null) {
    is_server_arbitrated = tmp.is_server_arbitrated;
  }
  return true === is_server_arbitrated;
}
