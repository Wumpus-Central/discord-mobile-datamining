// discord_app/modules/profile_customization/native/ProfileCustomizationUtils.tsx
import utils_ColorUtils from "../../../../discord_common/js/shared/utils/ColorUtils.tsx";
import AvatarUtils from "../../../utils/AvatarUtils.tsx";
import VideoBackground from "../../calls/native/VideoBackground.tsx";
import size from "../../../../_runtime/metro/00002__.js";

function useUserProfileBannerBackgroundColor(arg0) {
  ({ user, guildId, pendingAvatarSrc, displayProfile } = arg0);
  if (null == user) {
    const memoizedImageSourceResult = VideoBackground.memoizedImageSource(null);
    let primaryColor;
    if (displayProfile != null) {
      primaryColor = displayProfile.primaryColor;
    }
    if (primaryColor == null) {
      primaryColor = rgb2intResult;
    }
    return primaryColor;
  } else if (undefined === pendingAvatarSrc) {
    pendingAvatarSrc = user.getAvatarURL(guildId, 80, false);
  } else if (null == pendingAvatarSrc) {
    if (null != guildId) {
      let avatarURL = user.getAvatarURL(undefined, 80, false);
    } else {
      const obj2 = {};
      const merged = Object.assign(user);
      obj2.avatar = null;
      avatarURL = AvatarUtils.getUserAvatarURL(obj2);
    }
  }
}
const result = size.fileFinishedImporting("modules/profile_customization/native/ProfileCustomizationUtils.tsx");

export { useUserProfileBannerBackgroundColor };
export function useUserProfileBannerColor(user) {
  ({ displayProfile, pendingAccentColor, pendingThemeColors } = user);
  const obj = { user: user.user, guildId: null, pendingAvatarSrc: null };
  let guildId;
  if (displayProfile != null) {
    guildId = displayProfile.guildId;
  }
  obj.guildId = guildId;
  obj.pendingAvatarSrc = user.pendingAvatarSrc;
  if (null === pendingAccentColor) {
    let first;
    if (displayProfile != null) {
      const themeColors = displayProfile.themeColors;
      if (themeColors != null) {
        first = themeColors[0];
      }
    }
    let primaryColor = first;
  } else if (displayProfile != null) {
    primaryColor = displayProfile.primaryColor;
  }
  let first1;
  if (pendingThemeColors != null) {
    first1 = pendingThemeColors[0];
  }
  if (first1 == null) {
    first1 = pendingAccentColor;
  }
  if (first1 == null) {
    first1 = primaryColor;
  }
  if (first1 == null) {
    first1 = tmpResult;
  }
  return first1;
}
export function getUserProfileBannerColor(automaticColor) {
  ({ displayProfile, pendingAccentColor, pendingThemeColors } = automaticColor);
  if (null === pendingAccentColor) {
    let first;
    if (displayProfile != null) {
      const themeColors = displayProfile.themeColors;
      if (themeColors != null) {
        first = themeColors[0];
      }
    }
    let primaryColor = first;
  } else if (displayProfile != null) {
    primaryColor = displayProfile.primaryColor;
  }
  let first1;
  if (pendingThemeColors != null) {
    first1 = pendingThemeColors[0];
  }
  if (first1 == null) {
    first1 = pendingAccentColor;
  }
  if (first1 == null) {
    first1 = primaryColor;
  }
  if (first1 == null) {
    first1 = automaticColor.automaticColor;
  }
  return first1;
}
export function getAvatarSource(getAvatarURL, guildId, avatarSrcOverride, stateFromStores) {
  if (null == getAvatarURL) {
    return obj.memoizedImageSource(null);
  } else {
    let avatarURL = avatarSrcOverride;
    if (undefined === avatarSrcOverride) {
      avatarURL = getAvatarURL.getAvatarURL(guildId, 80, tmp3);
    } else if (null == avatarURL) {
      if (null != guildId) {
        let avatarURL1 = getAvatarURL.getAvatarURL(undefined, 80, tmp3);
      } else {
        const obj2 = {};
        const merged = Object.assign(getAvatarURL);
        obj2.avatar = null;
        avatarURL1 = AvatarUtils.getUserAvatarURL(obj2);
        const tmpResult = AvatarUtils;
      }
    }
  }
  obj = VideoBackground;
}
export function getProfileAvatarURL(user, arg1, pendingAvatarSrc) {
  let flag = arg3;
  if (arg3 === undefined) {
    flag = false;
  }
  if (null == user) {
    return null;
  } else {
    let avatarURL = pendingAvatarSrc;
    if (undefined === pendingAvatarSrc) {
      avatarURL = user.getAvatarURL(arg1, 80, flag);
    } else if (null == avatarURL) {
      if (null != arg1) {
        let avatarURL1 = user.getAvatarURL(undefined, 80, flag);
      } else {
        const obj2 = {};
        const merged = Object.assign(user);
        obj2.avatar = null;
        avatarURL1 = AvatarUtils.getUserAvatarURL(obj2);
      }
    }
  }
}
