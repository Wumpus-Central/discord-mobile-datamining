// discord_app/utils/native/PremiumUpsellUtils.tsx
import util from "../../intl/index.native.tsx";
import AnalyticsUtilsDefault from "../AnalyticsUtils.tsx";
import PremiumTypeUtils from "../PremiumTypeUtils.tsx";
import asyncRequireImpl from "../../../_runtime/02128_asyncRequireImpl.js";
import PremiumUtils from "../PremiumUtils.tsx";
import _modDef3071 from "../../modules/premium/file_upload/Heron.messages.js";
import ActionSheetActionCreatorsDefault from "../../modules/action_sheet/native/ActionSheetActionCreators.tsx";
import ChatInputUtils from "ChatInputUtils.tsx";
import FileSizeUtils from "../FileSizeUtils.tsx";
import UploadLimits from "../../modules/media_uploads/UploadLimits.tsx";
import PremiumFeatureUtils from "../PremiumFeatureUtils.tsx";
import _modDef10196 from "../../../_runtime/metro/10196__.js";
import PremiumUpsellAlertImages from "../../modules/premium/roadblocks/native/views/PremiumUpsellAlertImages.tsx";
import _modDef10225 from "../../../_runtime/metro/10225__.js";
import _modDef10226 from "../../../_runtime/metro/10226__.js";
import _modDef10227 from "../../../_runtime/metro/10227__.js";
import PremiumFeaturesCards from "../../modules/user_settings/premium/native/PremiumFeaturesCards.tsx";
import openPremiumModalDefault from "../../modules/premium/native/openPremiumModal.tsx";
import noop from "../../../_runtime/metro/00019__.js";
import UserStore from "../../stores/UserStore.tsx";

require = fn;
function getUploadUpsellDescription(stateFromStores) {
  const obj = UploadLimits;
  const obj3 = { maxUploadStandard: null, maxUploadPremium: null };
  const effectiveUploadLimit = obj.getEffectiveUploadLimit(PremiumFeatureUtils.getUserMaxFileSize(stateFromStores));
  obj3.maxUploadStandard = FileSizeUtils.formatSize(effectiveUploadLimit / FileSizeUtils.BYTE_IN_KB, {
    useKibibytes: true,
    useSpace: true,
  });
  obj3.maxUploadPremium = PremiumUtils.getMaxFileSizeForPremiumType(React6.TIER_2);
  if (obj6.isPremiumExactly(stateFromStores, React6.TIER_0)) {
    if (tmpResult.getIsEclairEnabled("PremiumUpsellUploadDescription")) {
      const intl2 = util.intl;
      let formatResult = intl2.format(_modDef3071.zrDnxE, obj3);
    }
    return formatResult;
  }
  const intl = util.intl;
  formatResult = intl.format(util.t.DUT5IC, obj3);
  obj6 = PremiumTypeUtils;
}
function usePremiumUpsellConfig(upsellType, analyticsLocations, analyticsLocation) {
  _require = upsellType;
  closure_1 = analyticsLocations;
  dependencyMap = analyticsLocation;
  const premiumTrialOffer = require("usePremiumTrialOffer").usePremiumTrialOffer();
  items = [,];
  ({ GLOBAL_EMOJI: arr[0], UPLOAD: arr[1] } = closure_7);
  set = new Set(items);
  let hasItem = null != premiumTrialOffer && null != upsellType;
  if (hasItem) {
    hasItem = set.has(upsellType);
  }
  let tmp4 = hasItem;
  if (hasItem) {
    let skuId;
    if (premiumTrialOffer != null) {
      let subscriptionTrial = premiumTrialOffer.subscriptionTrial;
      if (subscriptionTrial != null) {
        skuId = subscriptionTrial.skuId;
      }
    }
    tmp4 = skuId === TIER_0.TIER_0;
  }
  closure_5 = tmp4;
  const items1 = [upsellType, tmp4];
  const memo = premiumTrialOffer.useMemo(() => {
    if (closure_5) {
      return PremiumFeaturesCards.PremiumFeatureCardOrder.TIER_0_LEADING;
    } else {
      if (constants3.UPLOAD !== closure_0) {
        if (constants3.ANIMATED_EMOJI !== closure_0) {
          if (constants3.GLOBAL_EMOJI !== closure_0) {
            if (constants3.GLOBAL_STICKER !== closure_0) {
              if (constants3.CUSTOM_PROFILES !== closure_0) {
                if (constants3.PREMIUM_GUILD_PROFILE !== closure_0) {
                  if (constants3.APP_ICONS !== closure_0) {
                    if (constants3.STREAM_HIGH_QUALITY !== closure_0) {
                      if (constants3.SHOP_MEMBER_PRICING !== closure_0) {
                        if (constants3.LONGER_MESSAGE !== closure_0) {
                          if (constants3.GUILD_CAP !== closure_0) {
                            const ANIMATED_AVATAR = constants3.ANIMATED_AVATAR;
                          }
                        }
                        return PremiumFeaturesCards.PremiumFeatureCardOrder.TIER_0_LEADING;
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
      return PremiumFeaturesCards.PremiumFeatureCardOrder.TIER_2_LEADING;
    }
  }, items1);
  const items2 = [memo, analyticsLocations, analyticsLocation];
  const items3 = [tmp4, premiumTrialOffer, hasItem];
  const callback = premiumTrialOffer.useCallback(() => {
    const bestActiveInput = ChatInputUtils.getBestActiveInput();
    if (bestActiveInput != null) {
      bestActiveInput.closeCustomKeyboard();
    }
    AnalyticsUtilsDefault.track(constants.PREMIUM_PROMOTION_OPENED, { location: _location });
    const obj2 = { location: _location };
    ActionSheetActionCreatorsDefault.hideAllActionSheets();
    const obj4 = { analyticsLocation: null, analyticsLocations: null, premiumFeatureCardOrder: null };
    const obj6 = {};
    const merged = Object.assign(_location);
    obj6.object = constants2.BUTTON_CTA;
    obj4.analyticsLocation = obj6;
    items = closure_1;
    if (closure_1 == null) {
      items = [];
    }
    obj4.analyticsLocations = items;
    obj4.premiumFeatureCardOrder = memo;
    openPremiumModalDefault(obj4);
  }, items2);
  let obj = require("usePremiumTrialOffer");
  return {
    useTier0UpsellContent: tmp4,
    onViewAllPerks: callback,
    getNitroText: premiumTrialOffer.useMemo(() => {
      if (hasItem) {
        let skuId;
        if (premiumTrialOffer != null) {
          const subscriptionTrial = premiumTrialOffer.subscriptionTrial;
          if (subscriptionTrial != null) {
            skuId = subscriptionTrial.skuId;
          }
        }
        if (React5.TIER_0 === skuId) {
          const intl4 = util.intl;
          return intl4.string(util.t.hz78hE);
        } else if (tmp8.TIER_2 === skuId) {
          const intl3 = util.intl;
          return intl3.string(util.t["Gd/XHF"]);
        }
      } else if (closure_5) {
        const intl = util.intl;
        return intl.string(util.t["9CM5v9"]);
      }
      const intl2 = util.intl;
      return intl2.string(util.t.pj0XBN);
    }, items3),
  };
}
const Constants = fn(1071);
({ AnalyticEvents: hasOwnProperty, AnalyticsObjects: closure_6, UpsellTypes: metroImportDefault } = Constants);
const PremiumConstants = fn(1394);
({ PremiumSubscriptionSKUs: closure_8, PremiumTypes: closure_9 } = PremiumConstants);
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("utils/native/PremiumUpsellUtils.tsx");

export default {
  handleShowUpsellAlert(initialUpsellKey) {
    initialUpsellKey = initialUpsellKey.initialUpsellKey;
    let analyticsLocation = initialUpsellKey.analyticsLocation;
    if (undefined === analyticsLocation) {
      analyticsLocation = {};
    }
    let analyticsLocations = initialUpsellKey.analyticsLocations;
    if (undefined === analyticsLocations) {
      analyticsLocations = [];
    }
    let analyticsProperties = initialUpsellKey.analyticsProperties;
    if (undefined === analyticsProperties) {
      analyticsProperties = {};
    }
    ({ largestFileSize: UserStore, imageSource: closure_5, isDismissable } = initialUpsellKey);
    const currentUser = UserStore.getCurrentUser();
    let flag = false;
    if (null != currentUser) {
      if (constants3.UPLOAD === initialUpsellKey) {
        flag = !analyticsLocation(analyticsLocations[8]).isPremiumExactly(currentUser, TIER_2.TIER_2);
        const obj15 = analyticsLocation(analyticsLocations[8]);
      } else if (constants3.GLOBAL_EMOJI === initialUpsellKey) {
        flag = !analyticsLocation(analyticsLocations[8]).canUseEmojisEverywhere(currentUser);
        const obj14 = analyticsLocation(analyticsLocations[8]);
      } else if (constants3.ANIMATED_AVATAR === initialUpsellKey) {
        flag = !analyticsLocation(analyticsLocations[8]).canUseAnimatedAvatar(currentUser);
        const obj13 = analyticsLocation(analyticsLocations[8]);
      } else if (constants3.BADGE === initialUpsellKey) {
        flag = !analyticsLocation(analyticsLocations[8]).canUseBadges(currentUser);
        const obj12 = analyticsLocation(analyticsLocations[8]);
      } else if (constants3.ANIMATED_EMOJI === initialUpsellKey) {
        flag = !analyticsLocation(analyticsLocations[8]).canUseAnimatedEmojis(currentUser);
        const obj11 = analyticsLocation(analyticsLocations[8]);
      } else if (constants3.EMOJI_AUTOCOMPLETE === initialUpsellKey) {
        const canUseAnimatedEmojisResult = analyticsLocation(analyticsLocations[8]).canUseAnimatedEmojis(currentUser);
        let tmp19 = !canUseAnimatedEmojisResult;
        if (canUseAnimatedEmojisResult) {
          tmp19 = !tmp16(tmp17[8]).canUseEmojisEverywhere(currentUser);
          const tmp16Result = tmp16(tmp17[8]);
        }
        flag = tmp19;
        const obj9 = analyticsLocation(analyticsLocations[8]);
        tmp16 = analyticsLocation;
        tmp17 = analyticsLocations;
      } else if (constants3.CUSTOM_PROFILES === initialUpsellKey) {
        flag = !analyticsLocation(analyticsLocations[8]).canUsePremiumProfileCustomization(currentUser);
        const obj8 = analyticsLocation(analyticsLocations[8]);
      } else if (constants3.APP_ICONS === initialUpsellKey) {
        flag = !analyticsLocation(analyticsLocations[8]).canUsePremiumAppIcons(currentUser);
        const obj7 = analyticsLocation(analyticsLocations[8]);
      } else if (constants3.GLOBAL_STICKER === initialUpsellKey) {
        flag = !analyticsLocation(analyticsLocations[8]).canUseCustomStickersEverywhere(currentUser);
        const obj6 = analyticsLocation(analyticsLocations[8]);
      } else if (constants3.PREMIUM_GUILD_PROFILE === initialUpsellKey) {
        flag = !analyticsLocation(analyticsLocations[8]).canUsePremiumGuildMemberProfile(currentUser);
        const obj5 = analyticsLocation(analyticsLocations[8]);
      } else if (constants3.LONGER_MESSAGE === initialUpsellKey) {
        flag = !analyticsLocation(analyticsLocations[8]).canUseIncreasedMessageLength(currentUser);
        const obj4 = analyticsLocation(analyticsLocations[8]);
      } else if (constants3.GUILD_CAP === initialUpsellKey) {
        flag = !analyticsLocation(analyticsLocations[8]).canUseIncreasedGuildCap(currentUser);
        const obj3 = analyticsLocation(analyticsLocations[8]);
      } else {
        flag = false;
        if (constants3.STREAM_HIGH_QUALITY === initialUpsellKey) {
          flag = true;
        }
      }
    }
    if (flag) {
      if (!analyticsLocation(analyticsLocations[18])(initialUpsellKey)) {
        let obj = {
          importer() {
            return asyncRequireImpl(10297, dependencyMap.paths).then((result) => {
              closure_0 = result.default;
              return (arg0) => {
                const obj = {};
                const merged = Object.assign(arg0);
                obj.initialUpsellKey = initialUpsellKey;
                obj.analyticsLocation = analyticsLocation;
                obj.analyticsProperties = analyticsProperties;
                obj.analyticsLocations = analyticsLocations;
                obj.largestFileSize = largestFileSize;
                obj.imageSource = imageSource;
                return <closure_0 />;
              };
            });
          },
          isDismissable: tmp,
        };
        tmp31(tmp32[19]).openLazy(obj);
        const tmp31Result = tmp31(tmp32[19]);
      }
      tmp31 = analyticsLocation;
      tmp32 = analyticsLocations;
    }
    tmp = undefined !== isDismissable && isDismissable;
  },
  usePremiumUpsellConfig,
};
export { getUploadUpsellDescription };
export function getUpsellItems(stateFromStores) {
  const obj = {
    key: constants3.GLOBAL_EMOJI,
    image: _modDef10196,
    activeTitle: null,
    passiveTitle: null,
    description: null,
  };
  const intl = util.intl;
  obj.activeTitle = intl.string(util.t.gKtr8N);
  const intl2 = util.intl;
  obj.passiveTitle = intl2.string(util.t.N8ZRNb);
  const intl3 = util.intl;
  obj.description = intl3.format(util.t.rf7Ixp, {});
  items = [obj, , , , ,];
  const obj2 = {
    key: constants3.ANIMATED_EMOJI,
    image: PremiumUpsellAlertImages.ANIMATED_EMOJI_UPSELL_IMAGE,
    activeTitle: null,
    passiveTitle: null,
    description: null,
  };
  const intl4 = util.intl;
  obj2.activeTitle = intl4.string(util.t.F6rmyq);
  const intl5 = util.intl;
  obj2.passiveTitle = intl5.string(util.t.e4cKNt);
  const intl6 = util.intl;
  obj2.description = intl6.format(util.t.JxTzzb, {});
  items[1] = obj2;
  const obj3 = {
    key: constants3.ANIMATED_AVATAR,
    image: _modDef10225,
    activeTitle: null,
    passiveTitle: null,
    description: null,
  };
  const intl7 = util.intl;
  obj3.activeTitle = intl7.string(util.t["tQh+gF"]);
  const intl8 = util.intl;
  obj3.passiveTitle = intl8.string(util.t.HGSXTM);
  const intl9 = util.intl;
  obj3.description = intl9.format(util.t["Tso/Fn"], {});
  items[2] = obj3;
  const obj4 = {
    key: constants3.UPLOAD,
    image: PremiumUpsellAlertImages.FILE_UPLOAD_UPSELL_IMAGE,
    activeTitle: null,
    passiveTitle: null,
    description: null,
  };
  const intl10 = util.intl;
  obj4.activeTitle = intl10.string(util.t["1EOZqw"]);
  const intl11 = util.intl;
  obj4.passiveTitle = intl11.string(util.t.tB51W4);
  obj4.description = getUploadUpsellDescription(stateFromStores);
  items[3] = obj4;
  const obj5 = { key: constants3.BADGE, image: _modDef10226, activeTitle: null, passiveTitle: null, description: null };
  const intl12 = util.intl;
  obj5.activeTitle = intl12.string(util.t["602BK4"]);
  const intl13 = util.intl;
  obj5.passiveTitle = intl13.string(util.t.j0TXTX);
  const intl14 = util.intl;
  obj5.description = intl14.format(util.t["p7i+li"], {});
  items[4] = obj5;
  const obj6 = {
    key: constants3.APP_ICONS,
    image: _modDef10227,
    activeTitle: null,
    passiveTitle: null,
    description: null,
  };
  const intl15 = util.intl;
  obj6.activeTitle = intl15.string(util.t["1B1Cyn"]);
  const intl16 = util.intl;
  obj6.passiveTitle = intl16.string(util.t["1B1Cyn"]);
  const intl17 = util.intl;
  obj6.description = intl17.string(util.t.VL5TYT);
  items[5] = obj6;
  return items;
}
export { usePremiumUpsellConfig };
