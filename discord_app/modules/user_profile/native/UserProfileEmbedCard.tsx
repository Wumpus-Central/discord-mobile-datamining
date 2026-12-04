// discord_app/modules/user_profile/native/UserProfileEmbedCard.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import UserSettings from "../../user_settings/UserSettings.tsx";
import NicknameUtilsDefault from "../../../utils/NicknameUtils.tsx";
import renderer_EmbedUtils from "../../messages/native/renderer/EmbedUtils.tsx";
import NativeChatCapabilities from "../../chat/native/NativeChatCapabilities.tsx";
import useDisplayProfile from "../hooks/useDisplayProfile.tsx";
import RelationshipStore from "../../../stores/RelationshipStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";
import UserProfileStore from "../UserProfileStore.tsx";

require = fn;
function readUserProfileEmbedCard(code, guild_id, id) {
  const user = UserStore.getUser(code);
  if (null == user) {
    const isFetchingProfileResult = UserProfileStore.isFetchingProfile(code, guild_id);
    let tmp13 = !isFetchingProfileResult;
    if (!isFetchingProfileResult) {
      tmp13 = null != UserProfileStore.getUserProfile(code);
    }
    return tmp13 ? closure_7 : closure_6;
  } else {
    const displayProfile = useDisplayProfile.getDisplayProfile(code, guild_id);
    let guildId = guild_id;
    if (null != displayProfile) {
      guildId = displayProfile.guildId;
    }
    const name = NicknameUtilsDefault.getName(guildId, id, user);
    const assetUriForEmbed = renderer_EmbedUtils.getAssetUriForEmbed(user.getAvatarSource(guildId));
    const isBlockedResult = RelationshipStore.isBlocked(code);
    const tmp14Result = renderer_EmbedUtils;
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
      if (tmp14Result2.nativeChatSupportsUserProfileEmbed()) {
        const obj3 = { type: "native_card", title: name, bannerUri: null, bannerColor: null };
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
          primaryColor = closure_8;
        }
        obj3.bannerColor = primaryColor;
        obj4 = obj3;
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
      tmp14Result2 = NativeChatCapabilities;
    }
    return obj4;
  }
}
let closure_6 = { type: "loading" };
let closure_7 = { type: "hidden" };
const ColorUtils = fn(1089);
let closure_8 = ColorUtils.hex2int(nativeDefault.unsafe_rawColors.PRIMARY_800);
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_profile/native/UserProfileEmbedCard.tsx");

export { readUserProfileEmbedCard };
export function userProfileEmbedCardKey(nextResult, guild_id, id) {
  const tmp = readUserProfileEmbedCard(nextResult, guild_id, id);
  if ("restricted" === tmp.type) {
    items = [, , ,];
    ({ type: arr3[0], speedBumpType: arr3[1], displayName: arr3[2], avatarUri: arr3[3] } = tmp);
    let type = items.join("\0");
  } else if ("native_card" === tmp.type) {
    const items1 = [, , ,];
    ({ type: arr2[0], title: arr2[1], bannerUri } = tmp);
    if (bannerUri == null) {
      bannerUri = "";
    }
    items1[2] = bannerUri;
    const _String2 = String;
    items1[3] = String(tmp.bannerColor);
    type = items1.join("\0");
  } else if ("card" !== tmp.type) {
    type = tmp.type;
  } else {
    const items2 = [, , , , ,];
    ({ type: arr[0], title: arr[1], username: arr[2], pronouns: arr[3], avatarUri: arr[4] } = tmp);
    const _String = String;
    items2[5] = String(tmp.isPrivate);
    type = items2.join("\0");
  }
  return type;
}
