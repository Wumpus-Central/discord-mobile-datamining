// discord_app/modules/badges/BadgeDetailsUtils.tsx
import util from "../../intl/index.native.tsx";
import PremiumConstants from "../premium/PremiumConstants.tsx";
import BadgeId from "../../../discord_common/js/shared/shared-constants/BadgeId.tsx";
import BadgeDirectoryStore from "BadgeDirectoryStore.tsx";
import BadgeIdResolution from "BadgeIdResolution.tsx";
import BadgeUtils from "BadgeUtils.tsx";
import size from "../../../_runtime/metro/00002__.js";

const getObtainedAtFromBadge = BadgeDirectoryStore.getObtainedAtFromBadge;
const PremiumTypes = PremiumConstants.PremiumTypes;
const result = size.fileFinishedImporting("modules/badges/BadgeDetailsUtils.tsx");

export function getBadgeArtUrls(badge, displayTier, stateFromStores) {
  let prop2;
  if (!stateFromStores) {
    let prop;
    if (displayTier != null) {
      prop = displayTier.complex_icon_animated_url;
    }
    if (prop == null) {
      prop = badge.complex_icon_animated_url;
    }
    prop2 = prop;
  }
  const obj = { animatedUrl: prop2, imageUrl: null };
  if (prop2 == null) {
    let prop1;
    if (displayTier != null) {
      prop1 = displayTier.complex_icon_static_url;
    }
    prop2 = prop1;
  }
  if (prop2 == null) {
    prop2 = badge.complex_icon_static_url;
  }
  if (prop2 == null) {
    let simple_icon_url;
    if (displayTier != null) {
      simple_icon_url = displayTier.simple_icon_url;
    }
    prop2 = simple_icon_url;
  }
  if (prop2 == null) {
    prop2 = badge.simple_icon_url;
  }
  obj.imageUrl = prop2;
  return obj;
}
export function getBadgeTitle(badge, displayTier) {
  const tmp3 = badge.badge_id === BadgeId.BadgeId.PREMIUM_TENURE;
  if (tmp3) {
    let name1;
    if (!tmp4) {
      name1 = displayTier.name;
    }
    if (name1 == null) {
      let key;
      if (displayTier != null) {
        key = displayTier.key;
      }
      name1 = key;
    }
    let name = name1;
  } else if (!tmp4) {
    name = displayTier.name;
  }
  if (tmp3) {
    const intl = util.intl;
    let name2 = intl.string(util.t.Ipxkog);
  } else {
    name2 = badge.name;
  }
  if (tmp3) {
    const obj2 = {
      isNitro: tmp3,
      eyebrow: "t",
      displayName: 0.000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000033961836682006437,
    };
    let combined = name2;
    if (null != name) {
      const _HermesInternal = HermesInternal;
      combined = "" + name2 + " " + name;
    }
    obj2.displayName = combined;
    let obj = obj2;
  } else {
    if (null != name) {
      if (badge.owned) {
        const obj3 = { isNitro: tmp3, eyebrow: name2, displayName: name };
        obj = obj3;
      }
    }
    obj = { isNitro: tmp3, eyebrow: "t", displayName: name2 };
  }
  return obj;
}
export function isLegacyDisplayBadge(badge) {
  let tmp3 = BadgeIdResolution.isLegacyBadgeId(badge.badge_id) && !badge.is_earnable;
  if (tmp3) {
    tmp3 = badge.badge_id !== BadgeId.BadgeId.STAFF;
  }
  return tmp3;
}
export function getBadgeStatusText(badge, arg1) {
  const tmp = getObtainedAtFromBadge(badge);
  if (badge.owned) {
    let v5LcHT0 = dependencyMap;
    if (badge.badge_id === BadgeId.BadgeId.APRIL_FOOLS_2026) {
      const intl4 = util.intl;
      v5LcHT0 = util.t["5LcHT0"];
      let stringResult = intl4.string(v5LcHT0);
    } else {
      let tmp6 = BadgeIdResolution.isLegacyBadgeId(badge.badge_id) && !badge.is_earnable;
      if (tmp6) {
        tmp6 = badge.badge_id !== BadgeId.BadgeId.STAFF;
      }
      if (tmp6) {
        stringResult = arg1;
      }
      if (null == tmp) {
        const intl2 = util.intl;
        let stringResult1 = intl2.string(util.t.sTFApF);
      }
      const intl3 = util.intl;
      const obj = { date: null };
      const _Date = Date;
      const date = new Date(tmp);
      obj.date = date;
      stringResult1 = intl3.formatToPlainString(util.t.XmaiRQ, obj);
      const tmp4Result = BadgeIdResolution;
    }
  } else {
    const intl = util.intl;
    return intl.string(util.t.uHtDcT);
  }
}
export function isUpgradeableNitroViewer(badge, stateFromStores1) {
  let tmp = badge.badge_id === BadgeId.BadgeId.PREMIUM_TENURE;
  if (tmp) {
    tmp = stateFromStores1 === PremiumTypes.TIER_0 || stateFromStores1 === PremiumTypes.TIER_1;
    const tmp3 = stateFromStores1 === PremiumTypes.TIER_0 || stateFromStores1 === PremiumTypes.TIER_1;
  }
  return tmp;
}
export function getBadgeDescriptionText(arg0) {
  ({ viewerBadge, isViewerOnUpgradeableNitro, badge } = arg0);
  if (!isViewerOnUpgradeableNitro) {
    let owned;
    if (viewerBadge != null) {
      owned = viewerBadge.owned;
    }
    if (true === owned) {
      const tiers = viewerBadge.tiers;
      let num;
      if (tiers != null) {
        num = tiers.length;
      }
      if (num == null) {
        num = 0;
      }
      if (num > 0) {
        if (null == viewerBadge.next_tier) {
          const intl = util.intl;
          return intl.string(util.t.jY5xAL);
        }
      }
    }
  }
  if (isViewerOnUpgradeableNitro) {
    const intl2 = util.intl;
    let stringResult = intl2.string(util.t.qkwSSp);
  } else {
    stringResult = undefined;
    if (viewerBadge != null) {
      stringResult = viewerBadge.description;
    }
    if (stringResult == null) {
      stringResult = badge.description;
    }
  }
}
export function getBadgeCtaVariant(isViewerOnUpgradeableNitro) {
  let str = "expressive";
  if (!isViewerOnUpgradeableNitro.isViewerOnUpgradeableNitro) {
    let str2 = "secondary";
    if (!tmp2) {
      let str3 = "primary";
      if (tmp) {
        str3 = "expressive";
      }
      str2 = str3;
    }
    str = str2;
  }
  return str;
}
export function shouldShowLegacyUnavailableNotice(viewerOwnsBadge) {
  ({ badge, isViewingOtherUser } = viewerOwnsBadge);
  let tmp3 = badge.badge_id !== BadgeId.BadgeId.STAFF;
  if (tmp3) {
    tmp3 = badge.badge_id !== BadgeId.BadgeId.ORB_VOID;
  }
  if (tmp3) {
    if (isViewingOtherUser) {
      isViewingOtherUser = !badge.is_earnable;
    }
    if (isViewingOtherUser) {
      isViewingOtherUser = !viewerOwnsBadge.viewerOwnsBadge;
    }
    tmp3 = isViewingOtherUser;
  }
  return tmp3;
}
export function getBadgeProgressDisplay(badge, viewerBadge) {
  let tmp = viewerBadge;
  if (viewerBadge == null) {
    tmp = badge;
  }
  const findTierResult = BadgeUtils.findTier(tmp, tmp.current_tier);
  const findTierResult1 = BadgeUtils.findTier(tmp, tmp.next_tier);
  const progress = tmp.progress;
  let first;
  if (progress != null) {
    first = progress[0];
  }
  const obj3 = { progress: first, threshold: null, currentArtUrl: null, nextArtUrl: null, helperText: null };
  let threshold;
  if (first != null) {
    threshold = first.threshold;
  }
  if (threshold == null) {
    let threshold1;
    if (findTierResult1 != null) {
      const first1 = findTierResult1.requirements[0];
      if (first1 != null) {
        threshold1 = first1.threshold;
      }
    }
    threshold = threshold1;
  }
  if (threshold == null) {
    threshold = null;
  }
  obj3.threshold = threshold;
  let simple_icon_url;
  if (findTierResult != null) {
    simple_icon_url = findTierResult.simple_icon_url;
  }
  if (simple_icon_url == null) {
    let prop;
    if (findTierResult != null) {
      prop = findTierResult.complex_icon_static_url;
    }
    simple_icon_url = prop;
  }
  obj3.currentArtUrl = simple_icon_url;
  let simple_icon_url1;
  if (findTierResult1 != null) {
    simple_icon_url1 = findTierResult1.simple_icon_url;
  }
  if (simple_icon_url1 == null) {
    let prop1;
    if (findTierResult1 != null) {
      prop1 = findTierResult1.complex_icon_static_url;
    }
    simple_icon_url1 = prop1;
  }
  obj3.nextArtUrl = simple_icon_url1;
  let progress_helper_text;
  if (first != null) {
    progress_helper_text = first.progress_helper_text;
  }
  let tmp15;
  if (!tmp2Result.isNullOrEmpty(progress_helper_text)) {
    let progress_helper_text1;
    if (first != null) {
      progress_helper_text1 = first.progress_helper_text;
    }
    tmp15 = progress_helper_text1;
  }
  obj3.helperText = tmp15;
  return obj3;
}
