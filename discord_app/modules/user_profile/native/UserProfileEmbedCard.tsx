// discord_app/modules/user_profile/native/UserProfileEmbedCard.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import utils_ColorUtils from "../../../../discord_common/js/shared/utils/ColorUtils.tsx";
import CollectiblesAssetUtils from "../../collectibles/utils/CollectiblesAssetUtils.tsx";
import UserSettings from "../../user_settings/UserSettings.tsx";
import UserUtilsDefault from "../../../utils/UserUtils.tsx";
import NicknameUtilsDefault from "../../../utils/NicknameUtils.tsx";
import renderer_EmbedUtils from "../../messages/native/renderer/EmbedUtils.tsx";
import createDisplayNameStylesMobile from "../../display_name_styles/native/createDisplayNameStylesMobile.tsx";
import NativeChatCapabilities from "../../chat/native/NativeChatCapabilities.tsx";
import UserProfileGradientUtils from "../UserProfileGradientUtils.tsx";
import useDisplayProfile from "../hooks/useDisplayProfile.tsx";
import ProfileFrameLayerType from "../../../../discord_common/js/shared/shared-constants/ProfileFrameLayerType.tsx";
import ProfileFrameLayerAnchor from "../../../../discord_common/js/shared/shared-constants/ProfileFrameLayerAnchor.tsx";
import useIsUserProfileObfuscated from "../hooks/useIsUserProfileObfuscated.tsx";
import useShouldShowMutualInfo from "../hooks/useShouldShowMutualInfo.tsx";
import useUserProfileMutuals from "../hooks/useUserProfileMutuals.tsx";
import getMutualFriendsLabelDefault from "../utils/getMutualFriendsLabel.tsx";
import getMutualGuildsLabelDefault from "../utils/getMutualGuildsLabel.tsx";
import getUserProfileEmbedProfileFrame from "getUserProfileEmbedProfileFrame.tsx";
import AccessibilityStore from "../../a11y/AccessibilityStore.tsx";
import UserAffinitiesV2Store from "../../user_affinities/UserAffinitiesV2Store.tsx";
import GuildMemberStore from "../../../stores/GuildMemberStore.tsx";
import RelationshipStore from "../../../stores/RelationshipStore.tsx";
import SortedGuildStore from "../../../stores/SortedGuildStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";
import UserProfileStore from "../UserProfileStore.tsx";

require = fn;
function getFrame(profileFrame) {
  let skuId;
  if (profileFrame != null) {
    profileFrame = profileFrame.profileFrame;
    if (profileFrame != null) {
      skuId = profileFrame.skuId;
    }
  }
  const userProfileEmbedProfileFrame = getUserProfileEmbedProfileFrame.getUserProfileEmbedProfileFrame(skuId);
  if (null != skuId) {
    if (null != userProfileEmbedProfileFrame) {
      const _Array = Array;
      if (Array.isArray(userProfileEmbedProfileFrame.layers)) {
        items = [];
        const layers = userProfileEmbedProfileFrame.layers;
        for (const item10023 of layers) {
          if (item10023.type === ProfileFrameLayerType.ProfileFrameLayerType.STAPLE) {
            if (item10023.anchor === ProfileFrameLayerAnchor.ProfileFrameLayerAnchor.TOP) {
              let tmp7Result = CollectiblesAssetUtils;
              let obj4 = {
                skuId,
                assetFormat: CollectiblesAssetUtils.CollectiblesItemAssetFormat.STATIC,
                assetId: item10023.id,
              };
              let collectiblesItemAssetUrl = tmp7Result.getCollectiblesItemAssetUrl(obj4);
              if (null != collectiblesItemAssetUrl) {
                let obj5 = { url: null, order: null, anchor: null };
                obj5.url = tmp22;
                ({ order: obj2.order, anchor: obj2.anchor } = item10023);
                let arr = items.push(obj5);
              }
            }
          }
          continue;
        }
        let tmp13 = null;
        if (0 !== items.length) {
          const obj8 = {
            innerWidth: null,
            overflowTop: null,
            overflowBottom: null,
            overflowHorizontal: null,
            staples: null,
          };
          ({
            innerWidth: obj3.innerWidth,
            overflowTop: obj3.overflowTop,
            overflowBottom: obj3.overflowBottom,
            overflowHorizontal: obj3.overflowHorizontal,
          } = userProfileEmbedProfileFrame);
          obj8.staples = items;
          tmp13 = obj8;
        }
        return tmp13;
      }
    }
  }
  return null;
}
function readUserProfileEmbedCard(code, guild_id, id) {
  let user = UserStore.getUser(code);
  if (null == user) {
    const isFetchingProfileResult = UserProfileStore.isFetchingProfile(code, guild_id);
    let tmp29 = !isFetchingProfileResult;
    if (!isFetchingProfileResult) {
      tmp29 = null != UserProfileStore.getUserProfile(code);
    }
    return tmp29 ? closure_13 : closure_12;
  } else {
    const displayProfile = useDisplayProfile.getDisplayProfile(code, guild_id);
    let guildId = guild_id;
    if (null != displayProfile) {
      guildId = displayProfile.guildId;
    }
    const name = NicknameUtilsDefault.getName(guild_id, id, user);
    let assetUriForEmbed = renderer_EmbedUtils.getAssetUriForEmbed(user.getAvatarSource(guildId));
    const isBlockedResult = RelationshipStore.isBlocked(code);
    const tmp30Result = renderer_EmbedUtils;
    if (isBlockedResult) {
      if (!isIgnoredResult) {
        let str = "ignore";
        if (isBlockedResult) {
          str = "block";
        }
        let tmp7 = str;
      } else {
        const IgnoreProfileSpeedbumpDisabled = UserSettings.IgnoreProfileSpeedbumpDisabled;
        tmp7 = null;
      }
    } else {
      tmp7 = null;
    }
    if (null != tmp7) {
      const obj2 = { type: "restricted", speedBumpType: tmp7, displayName: name, avatarUri: assetUriForEmbed };
      let obj7 = obj2;
    } else {
      if (tmp30Result10.nativeChatSupportsUserProfileEmbed()) {
        let member = null;
        if (null != guild_id) {
          member = GuildMemberStore.getMember(guild_id, user.id);
        }
        const obj4 = {
          type: "native_card",
          title: name,
          displayNameStyles: createDisplayNameStylesMobile.createDisplayNameStylesMobile(user, member),
          username: null,
          pronouns: null,
          avatarUri: null,
          bannerUri: null,
          viewProfileButtonColor: null,
          bannerColor: null,
          mutuals: null,
          frame: null,
        };
        let userTag = null;
        if (!user.isProvisional) {
          userTag = UserUtilsDefault.getUserTag(user);
          const tmp2Result = UserUtilsDefault;
        }
        obj4.username = userTag;
        let str3;
        if (displayProfile != null) {
          str3 = displayProfile.pronouns;
        }
        if (str3 == null) {
          str3 = "";
        }
        obj4.pronouns = str3;
        const tmp30Result11 = createDisplayNameStylesMobile;
        obj4.avatarUri = renderer_EmbedUtils.getAssetUriForEmbed(user.getAvatarSource(guild_id, false, 80));
        let bannerURL;
        if (displayProfile != null) {
          bannerURL = displayProfile.getBannerURL({ canAnimate: false, size: 600 });
        }
        if (bannerURL == null) {
          bannerURL = null;
        }
        obj4.bannerUri = bannerURL;
        let canEditThemes;
        if (displayProfile != null) {
          canEditThemes = displayProfile.canEditThemes;
        }
        let int2hslResult = null;
        if (true === canEditThemes) {
          const themeColors = displayProfile.themeColors;
          let first;
          if (themeColors != null) {
            first = themeColors[0];
          }
          if (first == null) {
            first = closure_14;
          }
          const tmp30Result13 = UserProfileGradientUtils;
          const calculateButtonColorResult = UserProfileGradientUtils.calculateButtonColor(first);
          let saturation = null;
          if (AccessibilityStore.desaturateUserColors) {
            saturation = AccessibilityStore.saturation;
          }
          int2hslResult = utils_ColorUtils.int2hsl(calculateButtonColorResult, false, saturation);
          const tmp30Result14 = utils_ColorUtils;
        }
        obj4.viewProfileButtonColor = int2hslResult;
        let primaryColor;
        if (displayProfile != null) {
          primaryColor = displayProfile.primaryColor;
        }
        if (primaryColor == null) {
          primaryColor = closure_15;
        }
        obj4.bannerColor = primaryColor;
        let tmp19 = null;
        if (!user.isNonUserBot()) {
          tmp19 = null;
          if (!RelationshipStore.isBlocked(user.id)) {
            tmp19 = null;
            if (!RelationshipStore.isIgnored(user.id)) {
              const isUserProfileObfuscated = useIsUserProfileObfuscated.getIsUserProfileObfuscated(
                user,
                UserProfileStore.getUserProfile(user.id),
              );
              const tmp30Result15 = useIsUserProfileObfuscated;
              const currentUser = UserStore.getCurrentUser();
              id = undefined;
              if (currentUser != null) {
                id = currentUser.id;
              }
              tmp19 = null;
              if (tmp30Result16.getShouldShowMutualInfo(user, id, isUserProfileObfuscated)) {
                if (user.bot) {
                  items = [];
                } else {
                  items = UserProfileStore.getMutualFriends(user.id);
                }
                const mutualGuilds = UserProfileStore.getMutualGuilds(user.id);
                tmp19 = null;
                if (null != items) {
                  tmp19 = null;
                  if (null != mutualGuilds) {
                    if (0 !== items.length) {
                      if (items.length > 0) {
                        let items1 = [];
                      } else {
                        const tmp30Result17 = useUserProfileMutuals;
                        const substr = useUserProfileMutuals
                          .sortMutualGuilds(mutualGuilds, SortedGuildStore.getFlattenedGuildIds())
                          .slice(0, 3);
                        items1 = substr.map((guild) => {
                          guild = guild.guild;
                          let assetUriForEmbed = null;
                          if (null != guild.icon) {
                            assetUriForEmbed = renderer_EmbedUtils.getAssetUriForEmbed(closure_1_6(guild, 16));
                          }
                          return { iconUrl: assetUriForEmbed, acronym: closure_1_5(guild) };
                        });
                        const sortMutualGuildsResult = useUserProfileMutuals.sortMutualGuilds(
                          mutualGuilds,
                          SortedGuildStore.getFlattenedGuildIds(),
                        );
                      }
                      let tmp24 = null;
                      if (items.length > 0) {
                        tmp24 = getMutualFriendsLabelDefault(items.length);
                      }
                      const obj6 = {
                        mutualFriendsLabel: tmp24,
                        mutualFriendAvatarUrls: null,
                        mutualGuildsLabel: null,
                        mutualGuildIcons: null,
                      };
                      const tmp30Result18 = useUserProfileMutuals;
                      const substr1 = useUserProfileMutuals
                        .sortMutualFriends(items, UserAffinitiesV2Store.getUserAffinitiesMap())
                        .slice(0, 3);
                      obj6.mutualFriendAvatarUrls = substr1.map((user) => {
                        user = user.user;
                        return renderer_EmbedUtils.getAssetUriForEmbed(user.getAvatarSource(undefined, false, 16));
                      });
                      let tmp26 = null;
                      if (mutualGuilds.length > 0) {
                        tmp26 = getMutualGuildsLabelDefault(mutualGuilds.length);
                      }
                      obj6.mutualGuildsLabel = tmp26;
                      obj6.mutualGuildIcons = items1;
                      tmp19 = obj6;
                      const sortMutualFriendsResult = useUserProfileMutuals.sortMutualFriends(
                        items,
                        UserAffinitiesV2Store.getUserAffinitiesMap(),
                      );
                    } else {
                      tmp19 = null;
                    }
                  }
                }
              }
              tmp30Result16 = useShouldShowMutualInfo;
            }
          }
        }
        obj4.mutuals = tmp19;
        obj4.frame = getFrame(displayProfile);
        obj7 = obj4;
        const tmp30Result12 = renderer_EmbedUtils;
      } else {
        obj7 = { type: "card", title: name, username: user.username, pronouns: null, avatarUri: null, isPrivate: null };
        let str2;
        if (displayProfile != null) {
          str2 = displayProfile.pronouns;
        }
        if (str2 == null) {
          str2 = "";
        }
        obj7.pronouns = str2;
        obj7.avatarUri = assetUriForEmbed;
        let _private;
        if (displayProfile != null) {
          _private = displayProfile.private;
        }
        obj7.isPrivate = true === _private;
      }
      tmp30Result10 = NativeChatCapabilities;
    }
    return obj7;
  }
}
const GuildRecord = fn(5266);
({ getGuildAcronym: hasOwnProperty, getGuildIconSource: closure_6 } = GuildRecord);
let closure_12 = { type: "loading" };
let closure_13 = { type: "hidden" };
let ColorUtils = fn(1089);
let closure_14 = ColorUtils.hex2int(nativeDefault.unsafe_rawColors.PRIMARY_530);
ColorUtils = fn(1089);
let closure_15 = ColorUtils.hex2int(nativeDefault.unsafe_rawColors.PRIMARY_800);
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_profile/native/UserProfileEmbedCard.tsx");

export function isUserProfileEmbedRestricted(nextResult) {
  const isBlockedResult = RelationshipStore.isBlocked(nextResult);
  if (isBlockedResult) {
    if (!isIgnoredResult) {
      let str = "ignore";
      if (isBlockedResult) {
        str = "block";
      }
      let tmp3 = str;
    } else {
      const IgnoreProfileSpeedbumpDisabled = UserSettings.IgnoreProfileSpeedbumpDisabled;
      tmp3 = null;
    }
  } else {
    tmp3 = null;
  }
  return null != tmp3;
}
export { readUserProfileEmbedCard };
export function userProfileEmbedCardKey(nextResult, guild_id, id) {
  const tmp = readUserProfileEmbedCard(nextResult, guild_id, id);
  if ("restricted" === tmp.type) {
    items = [, , ,];
    ({ type: arr3[0], speedBumpType: arr3[1], displayName: arr3[2], avatarUri: arr3[3] } = tmp);
    return items.join("\0");
  } else if ("native_card" === tmp.type) {
    const displayNameStyles = tmp.displayNameStyles;
    let str3;
    if (displayNameStyles != null) {
      str3 = displayNameStyles.fontId;
    }
    if (str3 == null) {
      str3 = "";
    }
    const items1 = [, , , , , , , , , ,];
    ({ type: arr2[0], title: arr2[1] } = tmp);
    items1[2] = String(str3);
    let str4 = tmp.username;
    if (str4 == null) {
      str4 = "";
    }
    items1[3] = str4;
    ({ pronouns: arr2[4], avatarUri: arr2[5], bannerUri } = tmp);
    if (bannerUri == null) {
      bannerUri = "";
    }
    items1[6] = bannerUri;
    let str5 = tmp.viewProfileButtonColor;
    if (str5 == null) {
      str5 = "";
    }
    items1[7] = str5;
    const _String2 = String;
    items1[8] = String(tmp.bannerColor);
    const _JSON = JSON;
    items1[9] = JSON.stringify(tmp.mutuals);
    const _JSON2 = JSON;
    items1[10] = JSON.stringify(tmp.frame);
    return items1.join("\0");
  } else {
    if ("card" !== tmp.type) {
      let type = tmp.type;
    } else {
      const items2 = [, , , , ,];
      ({ type: arr[0], title: arr[1], username: arr[2], pronouns: arr[3], avatarUri: arr[4] } = tmp);
      const _String = String;
      items2[5] = String(tmp.isPrivate);
      type = items2.join("\0");
    }
    return type;
  }
}
