// discord_app/modules/game_profile/GameProfileAnalyticUtils.tsx
import AnalyticsUtilsDefault from "../../utils/AnalyticsUtils.tsx";
import v1 from "../../../_runtime/01271_v1.js";
import ContentInventoryStore from "../content_inventory/ContentInventoryStore.tsx";

require = fn;
const Constants = fn(1071);
({ AnalyticEvents: closure_4, GuildFeatures: hasOwnProperty } = Constants);
const ContentInventoryFeedKey = fn(8917).ContentInventoryFeedKey;
const size = fn(2);
const result = size.fileFinishedImporting("modules/game_profile/GameProfileAnalyticUtils.tsx");

export const GameProfileEmbedAction = { CopyLink: 0, [0]: "CopyLink" };
export const GameProfileTrackActionActions = {
  FollowGame: 0,
  [0]: "FollowGame",
  UnfollowGame: 1,
  [1]: "UnfollowGame",
  ClickMessageUser: 2,
  [2]: "ClickMessageUser",
  SendMessageUser: 3,
  [3]: "SendMessageUser",
  JoinVC: 4,
  [4]: "JoinVC",
  WatchStream: 5,
  [5]: "WatchStream",
  ClickSimilarGame: 6,
  [6]: "ClickSimilarGame",
  WebsiteLink: 7,
  [7]: "WebsiteLink",
  XLink: 8,
  [8]: "XLink",
  YouTubeLink: 9,
  [9]: "YouTubeLink",
  ShowMore: 10,
  [10]: "ShowMore",
  ShowLess: 11,
  [11]: "ShowLess",
  JoinServer: 12,
  [12]: "JoinServer",
  ClickImage: 13,
  [13]: "ClickImage",
  GameShop: 14,
  [14]: "GameShop",
  LinkAccount: 15,
  [15]: "LinkAccount",
  ClaimGame: 16,
  [16]: "ClaimGame",
  FacebookLink: 17,
  [17]: "FacebookLink",
  InstagramLink: 18,
  [18]: "InstagramLink",
  BlueskyLink: 19,
  [19]: "BlueskyLink",
  RedditLink: 20,
  [20]: "RedditLink",
  TwitchLink: 21,
  [21]: "TwitchLink",
  SteamStoreLink: 22,
  [22]: "SteamStoreLink",
  EpicStoreLink: 23,
  [23]: "EpicStoreLink",
  RobloxStoreLink: 24,
  [24]: "RobloxStoreLink",
  BattlenetStoreLink: 25,
  [25]: "BattlenetStoreLink",
  RiotStoreLink: 26,
  [26]: "RiotStoreLink",
  MinecraftStoreLink: 27,
  [27]: "MinecraftStoreLink",
  DiscordCollectiblesShop: 28,
  [28]: "DiscordCollectiblesShop",
  DiscordCollectiblesShopItem: 29,
  [29]: "DiscordCollectiblesShopItem",
  GameShopItem: 30,
  [30]: "GameShopItem",
  SteamReviews: 31,
  [31]: "SteamReviews",
  OpenCriticReviews: 32,
  [32]: "OpenCriticReviews",
  Announcements: 33,
  [33]: "Announcements",
  AnnouncementsItem: 34,
  [34]: "AnnouncementsItem",
  CloudPlay: 35,
  [35]: "CloudPlay",
  ClickTrailer: 36,
  [36]: "ClickTrailer",
  Feedback: 37,
  [37]: "Feedback",
  XboxGamePassStoreLink: 38,
  [38]: "XboxGamePassStoreLink",
  CopyLink: 39,
  [39]: "CopyLink",
  Overview: 40,
  [40]: "Overview",
  Communities: 41,
  [41]: "Communities",
  CommunityClicked: 42,
  [42]: "CommunityClicked",
  AppStoreReviews: 43,
  [43]: "AppStoreReviews",
  GooglePlayReviews: 44,
  [44]: "GooglePlayReviews",
  AppStoreLink: 45,
  [45]: "AppStoreLink",
  GooglePlayStoreLink: 46,
  [46]: "GooglePlayStoreLink",
  ItchLink: 47,
  [47]: "ItchLink",
  FandomLink: 48,
  [48]: "FandomLink",
  ClickDescriptionLink: 49,
  [49]: "ClickDescriptionLink",
};
export const GameProfileSources = {
  ActivityCard: "activity_card",
  ActivityCardContextMenu: "activity_card_context_menu",
  UserProfile: "user_profile",
  UserProfileApplicationWidget: "user_profile_application_widget",
  UserProfileCardContextMenu: "user_profile_card_context_menu",
  SimilarGames: "similar_games",
  DevTools: "dev_tools",
  Embed: "embed",
  GameProfileEmbed: "game_profile_embed",
  RtcPanel: "rtc_panel",
  FriendsActivityFeed: "friends_activity_feed",
  FriendsList: "friends_list",
  MiniGameProfile: "mini_game_profile",
  GameMention: "game_mention",
  GameSheet: "game_sheet",
  QuestBar: "quest_bar",
  QuestHome: "quest_home_desktop",
  QuestInGameModal: "quest_in_game_modal",
  QuestActivityPanel: "quest_activity_panel",
  QuestEmbed: "quest_embed",
  QuestLiveStream: "quest_live_stream",
  ClipEmbed: "clip_embed",
  ClipsReminder: "clips_reminder",
  AnnouncementChannelReturn: "announcement_channel_return",
  CallTile: "call_tile",
  InAppBrowserReturn: "in_app_browser_return",
  CommunityPreviewReturn: "community_preview_return",
  Deeplink: "deeplink",
  DmHeaderActivity: "dm_header_activity",
  VcHeaderActivity: "vc_header_activity",
  QuickSwitcher: "quick_switcher",
  GuildProfileGames: "guild_profile_games",
  GameInvitesChannel: "game_invites_channel",
  VoiceChannelGames: "voice_channel_games",
  Frame: "frame",
  GuildSpacePopularGames: "guild_space_popular_games",
  GuildSpaceLeaderboard: "guild_space_leaderboard",
  GlobalDiscoveryGamesJumpBackIn: "global_discovery_games_jump_back_in",
  GlobalDiscoveryGamesBecauseYouPlayed: "global_discovery_games_because_you_played",
  GlobalDiscoveryGamesTrendingShelf: "global_discovery_games_trending_shelf",
  GlobalDiscoveryGamesTrendingTab: "global_discovery_games_trending_tab",
  GlobalDiscoveryGamesSearch: "global_discovery_games_search",
  GuildActionSheet: "guild_action_sheet",
};
export const GameProfileTypes = { FullProfile: "full_profile", MiniProfile: "mini_profile" };
export function getGuildIdAndVerifiedFromInvite(current) {
  let id;
  if (current != null) {
    const guild = current.guild;
    if (guild != null) {
      id = guild.id;
    }
  }
  if (id == null) {
    id = null;
  }
  const obj = { guildId: id, isVerified: null };
  let flag;
  if (current != null) {
    const guild2 = current.guild;
    if (guild2 != null) {
      const features = guild2.features;
      flag = features.includes(constants2.VERIFIED);
    }
  }
  if (flag == null) {
    flag = false;
  }
  obj.isVerified = flag;
  return obj;
}
export function generateViewId() {
  return v1.v4();
}
export function trackGameProfileOpen(viewId) {
  viewId = viewId.viewId;
  ({ source, gameName, gameId, authorId, profileType } = viewId);
  const obj = AnalyticsUtilsDefault;
  obj.track(constants.GAME_PROFILE_OPEN, {
    view_id: viewId,
    source,
    game_name: gameName,
    application_id: gameId,
    author_id: authorId,
    request_id: ContentInventoryStore.getFeedRequestId(ContentInventoryFeedKey.GLOBAL_FEED),
    profile_type: profileType,
  });
  return viewId;
}
export function trackGameProfileClose(guildId) {
  guildId = guildId.guildId;
  ({ viewId, gameName, gameId, playedFriendIds, playedFriendsData, similarGames, isVerified } = guildId);
  const obj2 = {
    view_id: viewId,
    game_name: gameName,
    application_id: gameId,
    played_friend_ids: playedFriendIds,
    played_friends_data: playedFriendsData,
    similar_games: similarGames,
    request_id: ContentInventoryStore.getFeedRequestId(ContentInventoryFeedKey.GLOBAL_FEED),
    official_guild_id: null,
    guild_id: null,
  };
  let tmp;
  if (isVerified) {
    tmp = guildId;
  }
  obj2.official_guild_id = tmp;
  obj2.guild_id = guildId;
  AnalyticsUtilsDefault.track(constants.GAME_PROFILE_CLOSE, obj2);
}
export function trackGameProfileAction(guildId) {
  guildId = guildId.guildId;
  ({ gameName, gameId, action, recipientUserId, similarGameId, viewId, isVerified, source } = guildId);
  const obj2 = {
    game_name: gameName,
    application_id: gameId,
    action,
    recipient_user_id: recipientUserId,
    similar_game_id: similarGameId,
    view_id: viewId,
    official_guild_id: null,
    guild_id: null,
    source: null,
  };
  let tmp;
  if (isVerified) {
    tmp = guildId;
  }
  obj2.official_guild_id = tmp;
  obj2.guild_id = guildId;
  obj2.source = source;
  AnalyticsUtilsDefault.track(constants.GAME_PROFILE_ACTION, obj2);
}
export function trackGameProfileEmbedAction(arg0) {
  ({ gameName, gameId, action } = arg0);
  AnalyticsUtilsDefault.track(constants.GAME_PROFILE_EMBED_ACTION, {
    game_name: gameName,
    application_id: gameId,
    action,
  });
}
export function trackGameProfileFeedback(arg0) {
  ({ viewId, applicationId, suggestedGameName, suggestedGameApplicationId, feedback, submitted } = arg0);
  return AnalyticsUtilsDefault.track(constants.GAME_PROFILE_FEEDBACK, {
    view_id,
    application_id,
    suggested_game_name,
    suggested_game_application_id,
    feedback,
    submitted,
  });
}
