// discord_app/modules/user_profile/UserProfileEditingAccessibilityUtils.tsx
import util from "../../intl/index.native.tsx";
import _modDef3375 from "../display_name_styles/intl/DisplayNameStyles.messages.js";
import ProfilePendingImageTypes from "../profile_customization/ProfilePendingImageTypes.tsx";
import useDisplayNameStylesEffectConfigs from "../display_name_styles/hooks/useDisplayNameStylesEffectConfigs.tsx";
import getDisplayNameStylesFontNameDefault from "../display_name_styles/getDisplayNameStylesFontName.tsx";
import size from "../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/user_profile/UserProfileEditingAccessibilityUtils.tsx");

export function getDisplayNameStyleAccessibleValue(displayNameStyles) {
  if (null == displayNameStyles) {
    const intl2 = util.intl;
    return intl2.string(util.t["3Xph0/"]);
  } else {
    const intl3 = util.intl;
    const intl4 = util.intl;
    let OpWJ3f = useDisplayNameStylesEffectConfigs.DISPLAY_NAME_STYLES_EFFECT_NAMES[displayNameStyles.effectId];
    if (OpWJ3f == null) {
      OpWJ3f = _modDef3375.OpWJ3f;
    }
    colors = displayNameStyles.colors;
    const stringResult = intl3.string(getDisplayNameStylesFontNameDefault(displayNameStyles.fontId));
    const mapped = colors.map((item) => "#" + item.toString(16).padStart(6, "0"));
    const joined = mapped.join(", ");
    const intl = util.intl;
    const obj = { fontName: stringResult, effectName: intl4.string(OpWJ3f), colors: joined };
    return intl.formatToPlainString(util.t.Igwax6, obj);
  }
}
export function getBannerAccessibleValue(pendingBanner, currentProfileBanner) {
  if (null !== pendingBanner) {
    if (undefined === pendingBanner) {
      return description;
    }
    if (undefined === pendingBanner) {
      const intl = util.intl;
      description = intl.string(util.t.keN7ib);
    } else {
      description = pendingBanner.description;
    }
  }
  const intl2 = util.intl;
  description = intl2.string(util.t["3Xph0/"]);
}
export function getAvatarAccessibleValue(avatarChange, avatar) {
  if (null !== avatarChange) {
    if (undefined === avatarChange) {
      return description;
    }
    if (undefined === avatarChange) {
      const intl2 = util.intl;
      description = intl2.string(util.t["16GpW/"]);
    } else {
      if (avatarChange.assetOrigin === ProfilePendingImageTypes.AssetOriginTypes.ARCHIVED_ASSET) {
        description = avatarChange.originalAsset.description;
      } else {
        description = avatarChange.description;
      }
      if (description == null) {
        const intl = util.intl;
        description = intl.string(util.t.cqdtrR);
      }
    }
  }
  const intl3 = util.intl;
  description = intl3.string(util.t["3Xph0/"]);
}
export function getAvatarDecorationAccessibleValue(arg0) {
  ({ productName, isPreviewingMainProfileFallback } = arg0);
  ({ avatarDecorationPreview, hasPendingSelection } = arg0);
  if (isPreviewingMainProfileFallback === undefined) {
    isPreviewingMainProfileFallback = false;
  }
  if (null != avatarDecorationPreview) {
    if (!isPreviewingMainProfileFallback) {
      const intl = util.intl;
      const t = util.t;
      intl.string(hasPendingSelection ? t.SZPJG4 : t.K77yQe);
    }
    return productName;
  }
  const intl2 = util.intl;
  productName = intl2.string(util.t["3Xph0/"]);
}
export function getNameplateAccessibleValue(arg0) {
  ({ productName, isPreviewingMainProfileFallback } = arg0);
  ({ nameplatePreview, hasPendingSelection } = arg0);
  if (isPreviewingMainProfileFallback === undefined) {
    isPreviewingMainProfileFallback = false;
  }
  if (null != nameplatePreview) {
    if (!isPreviewingMainProfileFallback) {
      const intl = util.intl;
      const t = util.t;
      intl.string(hasPendingSelection ? t.mo1Huz : t.s9kNKK);
    }
    return productName;
  }
  const intl2 = util.intl;
  productName = intl2.string(util.t["3Xph0/"]);
}
export function getProfileEffectAccessibleValue(arg0) {
  ({ productName, isPreviewingMainProfileFallback } = arg0);
  ({ profileEffectPreview, hasPendingSelection } = arg0);
  if (isPreviewingMainProfileFallback === undefined) {
    isPreviewingMainProfileFallback = false;
  }
  if (null != profileEffectPreview) {
    if (!isPreviewingMainProfileFallback) {
      const intl = util.intl;
      const t = util.t;
      intl.string(hasPendingSelection ? t["1M4m8w"] : t["+Du7ua"]);
    }
    return productName;
  }
  const intl2 = util.intl;
  productName = intl2.string(util.t["3Xph0/"]);
}
export function getPerServerFallbackA11yHint(value) {
  const intl = util.intl;
  return intl.formatToPlainString(util.t["7Q/ajl"], { value });
}
