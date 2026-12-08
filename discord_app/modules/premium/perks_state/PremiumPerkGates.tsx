// discord_app/modules/premium/perks_state/PremiumPerkGates.tsx
import PerksStateUtils from "PerksStateUtils.tsx";
import user2 from "../../../../discord_common/js/packages/protos/discord_protos/users/v1/user.tsx";
import PremiumTypeUtils from "../../../utils/PremiumTypeUtils.tsx";
import FileSizeUtils from "../../../utils/FileSizeUtils.tsx";
import NitroFileUploadExperiments from "../experiments/NitroFileUploadExperiments.tsx";
import EclairExperiment from "../experiments/EclairExperiment.tsx";
import ProductCatalog from "../ProductCatalog.tsx";
import UserStore from "../../../stores/UserStore.tsx";

require = fn;
const PremiumConstants = fn(1391);
({ MAX_ECLAIR_SIZE: c3, PremiumTypes: closure_4, PremiumUserLimits: hasOwnProperty } = PremiumConstants);
const StreamQuality = { MID: "mid", HIGH: "high" };
const size = fn(2);
const result = size.fileFinishedImporting("modules/premium/perks_state/PremiumPerkGates.tsx");

export { StreamQuality };
export function isEclairRaisedForViewer(PremiumUpsellAlert) {
  const currentUser = UserStore.getCurrentUser();
  let premiumType;
  if (currentUser != null) {
    premiumType = currentUser.premiumType;
  }
  let isEclairEnabled = premiumType !== React4.TIER_2;
  if (isEclairEnabled) {
    isEclairEnabled = EclairExperiment.getIsEclairEnabled(PremiumUpsellAlert);
  }
  return isEclairEnabled;
}
export function getMaxFileSizeForPremiumType(TIER_2, arg1) {
  let obj = arg1;
  if (arg1 === undefined) {
    obj = {};
  }
  let useSpace = obj.useSpace;
  if (useSpace === undefined) {
    useSpace = true;
  }
  let flag2 = obj.isEclairUploadLimitRaised;
  if (flag2 === undefined) {
    flag2 = false;
  }
  if (TIER_2 === React4.TIER_2) {
    let fileSize = NitroFileUploadExperiments.getNitroFileUploadLimitBytes({
      location: "getMaxFileSizeForPremiumType",
    });
  } else {
    if (TIER_2 === tmp.TIER_0) {
      if (flag2) {
        fileSize = React3;
      }
    }
    fileSize = hasOwnProperty[TIER_2].fileSize;
  }
  return FileSizeUtils.formatSize(fileSize / 1024, { useKibibytes: true, useSpace });
}
export function canUseAnimatedEmojis(currentUser) {
  return ProductCatalog.canUserUse(user2.Perk.ANIMATED_EMOJIS, currentUser);
}
export function canUseEmojisEverywhere(currentUser) {
  return ProductCatalog.canUserUse(user2.Perk.EMOJIS_EVERYWHERE, currentUser);
}
export function canUseSoundboardEverywhere(currentUser) {
  return ProductCatalog.canUserUse(user2.Perk.SOUNDBOARD_EVERYWHERE, currentUser);
}
export function canUseCustomCallSounds(currentUser) {
  return ProductCatalog.canUserUse(user2.Perk.CUSTOM_CALL_SOUNDS, currentUser);
}
export function canUploadLargeFiles(currentUser) {
  return ProductCatalog.canUserUse(user2.Perk.INCREASED_FILE_UPLOAD_SIZE, currentUser);
}
export function canUseBadges(currentUser) {
  return ProductCatalog.canUserUse(user2.Perk.PROFILE_BADGES, currentUser);
}
export function canUseHighVideoUploadQuality(currentUser) {
  return ProductCatalog.canUserUse(user2.Perk.INCREASED_VIDEO_UPLOAD_QUALITY, currentUser);
}
export function canEditDiscriminator(stateFromStores) {
  return ProductCatalog.canUserUse(user2.Perk.CUSTOM_DISCRIMINATOR, stateFromStores);
}
export function hasBoostDiscount(stateFromStores) {
  return ProductCatalog.canUserUse(user2.Perk.BOOST_DISCOUNT, stateFromStores);
}
export function canUseAnimatedAvatar(user) {
  return ProductCatalog.canUserUse(user2.Perk.ANIMATED_AVATAR, user);
}
export function canInstallPremiumApplications(currentUser) {
  return ProductCatalog.canUserUse(user2.Perk.INSTALL_PREMIUM_APPLICATIONS, currentUser);
}
export function canUseIncreasedMessageLength(currentUser) {
  return ProductCatalog.canUserUse(user2.Perk.INCREASED_MESSAGE_LENGTH, currentUser);
}
export function canUseIncreasedGuildCap(currentUser) {
  return ProductCatalog.canUserUse(user2.Perk.INCREASED_GUILD_LIMIT, currentUser);
}
export function canRedeemPremiumPerks(currentUser) {
  return PremiumTypeUtils.isPremiumExactly(currentUser, React4.TIER_2);
}
export function canUsePremiumProfileCustomization(currentUser) {
  return ProductCatalog.canUserUse(user2.Perk.PROFILE_PREMIUM_FEATURES, currentUser);
}
export function canUsePremiumAppIcons(currentUser) {
  return ProductCatalog.canUserUse(user2.Perk.APP_ICONS, currentUser);
}
export function canUsePremiumGuildMemberProfile(user) {
  return ProductCatalog.canUserUse(user2.Perk.PREMIUM_GUILD_MEMBER_PROFILE, user);
}
export function canUseClientThemes(currentUser) {
  return ProductCatalog.canUserUse(user2.Perk.CLIENT_THEMES, currentUser);
}
export function canStreamQuality(MID, currentUser) {
  if (MID === obj.HIGH) {
    let premiumType;
    if (currentUser != null) {
      premiumType = currentUser.premiumType;
    }
    let isPremiumAtLeastResult = PremiumTypeUtils.isPremiumAtLeast(premiumType, React4.TIER_2);
    if (!isPremiumAtLeastResult) {
      let hasFreePremiumResult;
      if (currentUser != null) {
        hasFreePremiumResult = currentUser.hasFreePremium();
      }
      isPremiumAtLeastResult = true === hasFreePremiumResult;
    }
    if (isPremiumAtLeastResult) {
      isPremiumAtLeastResult = ProductCatalog.canUserUse(user2.Perk.STREAM_HIGH_QUALITY, currentUser);
      const tmp5Result = ProductCatalog;
    }
    let isPremiumAtLeastResult1 = isPremiumAtLeastResult;
  } else {
    let premiumType1;
    if (currentUser != null) {
      premiumType1 = currentUser.premiumType;
    }
    isPremiumAtLeastResult1 = PremiumTypeUtils.isPremiumAtLeast(premiumType1, React4.TIER_1);
    if (!isPremiumAtLeastResult1) {
      let hasFreePremiumResult1;
      if (currentUser != null) {
        hasFreePremiumResult1 = currentUser.hasFreePremium();
      }
      isPremiumAtLeastResult1 = true === hasFreePremiumResult1;
    }
    if (isPremiumAtLeastResult1) {
      isPremiumAtLeastResult1 = ProductCatalog.canUserUse(user2.Perk.STREAM_MID_QUALITY, currentUser);
      const tmp12Result = ProductCatalog;
    }
  }
  return isPremiumAtLeastResult1;
}
export function canUseQuestOrbMultiplier(isFractionalPremiumWithNoStandardSub) {
  let isPremiumExactlyResult =
    null != isFractionalPremiumWithNoStandardSub &&
    !isFractionalPremiumWithNoStandardSub.isFractionalPremiumWithNoStandardSub();
  if (isPremiumExactlyResult) {
    isPremiumExactlyResult = PremiumTypeUtils.isPremiumExactly(isFractionalPremiumWithNoStandardSub, React4.TIER_2);
  }
  return isPremiumExactlyResult;
}
export function hasFreeBoosts(stateFromStores) {
  return ProductCatalog.canUserUse(user2.Perk.FREE_BOOSTS, stateFromStores);
}
export function canUseCustomStickersEverywhere(currentUser) {
  return ProductCatalog.canUserUse(user2.Perk.STICKERS_EVERYWHERE, currentUser);
}
export function canUseCustomBackgrounds(currentUser) {
  return ProductCatalog.canUserUse(user2.Perk.VIDEO_FILTER_ASSETS, currentUser);
}
export function canUseCollectibles(user) {
  return ProductCatalog.canUserUse(user2.Perk.PREMIUM_COLLECTIBLES, user);
}
export function canUseTenureBadge(currentUser) {
  return ProductCatalog.canUserUse(user2.Perk.PREMIUM_TENURE_BADGE, currentUser);
}
export function canUseIncreasedGroupDMSizeLimit(currentUser) {
  let perks;
  if (currentUser != null) {
    perks = currentUser.perks;
  }
  return PerksStateUtils.hasPerk(perks, user2.Perk.INCREASED_GROUP_DM_SIZE_LIMIT);
}
export function canUseMonthlyOrbs(stateFromStores) {
  let perks;
  if (stateFromStores != null) {
    perks = stateFromStores.perks;
  }
  return PerksStateUtils.hasPerk(perks, user2.Perk.MONTHLY_ORBS);
}
export function canUseShopDiscounts(currentUser) {
  let perks;
  if (currentUser != null) {
    perks = currentUser.perks;
  }
  let hasPerkResult = PerksStateUtils.hasPerk(perks, user2.Perk.SHOP_DISCOUNTS);
  if (!hasPerkResult) {
    hasPerkResult = ProductCatalog.canUserUse(user2.Perk.PREMIUM_COLLECTIBLES, currentUser);
    const tmpResult = ProductCatalog;
  }
  return hasPerkResult;
}
export function canUseMoreQuestOrbs(perks) {
  perks = undefined;
  if (perks != null) {
    perks = perks.perks;
  }
  let hasPerkResult = PerksStateUtils.hasPerk(perks, user2.Perk.MORE_QUEST_ORBS);
  if (!hasPerkResult) {
    let isPremiumExactlyResult = null != perks && !perks.isFractionalPremiumWithNoStandardSub();
    if (isPremiumExactlyResult) {
      isPremiumExactlyResult = PremiumTypeUtils.isPremiumExactly(perks, React4.TIER_2);
      const tmpResult = PremiumTypeUtils;
    }
    hasPerkResult = isPremiumExactlyResult;
  }
  return hasPerkResult;
}
