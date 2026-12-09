// discord_app/modules/user_profile/native/UserProfileEmbedCard.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import UserSettings from "../../user_settings/UserSettings.tsx";
import UserUtilsDefault from "../../../utils/UserUtils.tsx";
import NicknameUtilsDefault from "../../../utils/NicknameUtils.tsx";
import renderer_EmbedUtils from "../../messages/native/renderer/EmbedUtils.tsx";
import createDisplayNameStylesMobile from "../../display_name_styles/native/createDisplayNameStylesMobile.tsx";
import NativeChatCapabilities from "../../chat/native/NativeChatCapabilities.tsx";
import useDisplayProfile from "../hooks/useDisplayProfile.tsx";
import GuildMemberStore from "../../../stores/GuildMemberStore.tsx";
import RelationshipStore from "../../../stores/RelationshipStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";
import UserProfileStore from "../UserProfileStore.tsx";

require = fn;
function readUserProfileEmbedCard(code, guild_id, id) {
  const user = UserStore.getUser(code);
  if (null == user) {
    const isFetchingProfileResult = UserProfileStore.isFetchingProfile(code, guild_id);
    let tmp16 = !isFetchingProfileResult;
    if (!isFetchingProfileResult) {
      tmp16 = null != UserProfileStore.getUserProfile(code);
    }
    return tmp16 ? closure_8 : closure_7;
  } else {
    const displayProfile = useDisplayProfile.getDisplayProfile(code, guild_id);
    let guildId = guild_id;
    if (null != displayProfile) {
      guildId = displayProfile.guildId;
    }
    const name = NicknameUtilsDefault.getName(guild_id, id, user);
    const assetUriForEmbed = renderer_EmbedUtils.getAssetUriForEmbed(user.getAvatarSource(guildId));
    const isBlockedResult = RelationshipStore.isBlocked(code);
    const tmp17Result = renderer_EmbedUtils;
    if (isBlockedResult) {
      if (!isIgnoredResult) {
        let str = "ignore";
        if (isBlockedResult) {
          str = "block";
        }
        let tmp8 = str;
      } else {
        const IgnoreProfileSpeedbumpDisabled = UserSettings.IgnoreProfileSpeedbumpDisabled;
        tmp8 = null;
      }
    } else {
      tmp8 = null;
    }
    if (null != tmp8) {
      const obj = { type: "restricted", speedBumpType: tmp8, displayName: name, avatarUri: assetUriForEmbed };
      let obj4 = obj;
    } else {
      if (tmp17Result4.nativeChatSupportsUserProfileEmbed()) {
        let member = null;
        if (null != guild_id) {
          member = GuildMemberStore.getMember(guild_id, user.id);
        }
        const obj3 = {
          type: "native_card",
          title: name,
          displayNameStyles: createDisplayNameStylesMobile.createDisplayNameStylesMobile(user, member),
          username: null,
          pronouns: null,
          avatarUri: null,
          bannerUri: null,
          bannerColor: null,
        };
        let userTag = null;
        if (!user.isProvisional) {
          userTag = UserUtilsDefault.getUserTag(user);
          const tmp2Result = UserUtilsDefault;
        }
        obj3.username = userTag;
        let str3;
        if (displayProfile != null) {
          str3 = displayProfile.pronouns;
        }
        if (str3 == null) {
          str3 = "";
        }
        obj3.pronouns = str3;
        const tmp17Result5 = createDisplayNameStylesMobile;
        obj3.avatarUri = renderer_EmbedUtils.getAssetUriForEmbed(user.getAvatarSource(guild_id, false, 80));
        let bannerURL;
        if (displayProfile != null) {
          bannerURL = displayProfile.getBannerURL({ canAnimate: false, size: 600 });
        }
        if (bannerURL == null) {
          bannerURL = null;
        }
        obj3.bannerUri = bannerURL;
        let primaryColor;
        if (displayProfile != null) {
          primaryColor = displayProfile.primaryColor;
        }
        if (primaryColor == null) {
          primaryColor = closure_9;
        }
        obj3.bannerColor = primaryColor;
        obj4 = obj3;
        const tmp17Result6 = renderer_EmbedUtils;
      } else {
        obj4 = { type: "card", title: name, username: user.username, pronouns: null, avatarUri: null, isPrivate: null };
        let str2;
        if (displayProfile != null) {
          str2 = displayProfile.pronouns;
        }
        if (str2 == null) {
          str2 = "";
        }
        obj4.pronouns = str2;
        obj4.avatarUri = assetUriForEmbed;
        let _private;
        if (displayProfile != null) {
          _private = displayProfile.private;
        }
        obj4.isPrivate = true === _private;
      }
      tmp17Result4 = NativeChatCapabilities;
    }
    return obj4;
  }
}
let closure_7 = { type: "loading" };
let closure_8 = { type: "hidden" };
const ColorUtils = fn(1089);
let closure_9 = ColorUtils.hex2int(nativeDefault.unsafe_rawColors.PRIMARY_800);
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_profile/native/UserProfileEmbedCard.tsx");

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
    const items1 = [, , , , , , ,];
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
    const _String2 = String;
    items1[7] = String(tmp.bannerColor);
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
