// discord_app/modules/user_settings/premium/native/utils/usePremiumFeatures.tsx
import util from "../../../../../intl/index.native.tsx";
import user from "../../../../../../discord_common/js/packages/protos/discord_protos/users/v1/user.tsx";
import PremiumUtils from "../../../../../utils/PremiumUtils.tsx";
import _modDef3759 from "../../../../premium/premium_group/PremiumGroup.messages.js";
import FriendsIcon from "../../../../../design/components/Icon/native/redesign/generated/FriendsIcon.tsx";
import ScreenStreamIcon from "../../../../../design/components/Icon/native/redesign/generated/ScreenStreamIcon.tsx";
import NitroWheelIcon from "../../../../../design/components/Icon/native/redesign/generated/NitroWheelIcon.tsx";
import ReactionIcon from "../../../../../design/components/Icon/native/redesign/generated/ReactionIcon.tsx";
import UploadIcon from "../../../../../design/components/Icon/native/redesign/generated/UploadIcon.tsx";
import SuperReactionIcon from "../../../../../design/components/Icon/native/redesign/generated/SuperReactionIcon.tsx";
import BoostGemIcon from "../../../../../design/components/Icon/native/redesign/generated/BoostGemIcon.tsx";
import UserSquareIcon from "../../../../../design/components/Icon/native/redesign/generated/UserSquareIcon.tsx";
import noop from "../../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
const PremiumConstants = fn(1391);
({ NUM_FREE_GUILD_BOOSTS_WITH_PREMIUM: closure_4, PremiumTypes: hasOwnProperty } = PremiumConstants);
const TOTAL_PREMIUM_GROUP_USERS = fn(2194).TOTAL_PREMIUM_GROUP_USERS;
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/premium/native/utils/usePremiumFeatures.tsx");

export default function usePremiumFeatures(arg0) {
  _require = arg0;
  let flag = arg1;
  if (arg1 === undefined) {
    flag = false;
  }
  let UNSPECIFIED = arg2;
  if (arg2 === undefined) {
    UNSPECIFIED = require("user").PremiumSubscriptionGroupRole.UNSPECIFIED;
  }
  let obj = arg3;
  if (arg3 === undefined) {
    obj = {};
  }
  let flag2 = obj.showEclairUploadLimit;
  if (flag2 === undefined) {
    flag2 = false;
  }
  let isEclairRaisedForViewer;
  if (flag2) {
    flag2 = arg0 === TIER_0.TIER_0;
  }
  isEclairRaisedForViewer = require("useIsEclairRaisedForViewer").useIsEclairRaisedForViewer("usePremiumFeatures", {
    showEclairUploadLimit: flag2,
  });
  items = [arg0, flag, UNSPECIFIED, isEclairRaisedForViewer];
  return isEclairRaisedForViewer.useMemo(() => {
    let obj = {
      IconComponent: FriendsIcon.FriendsIcon,
      label: null,
      premiumTypes: null,
      premiumGroupRoles: null,
      availableOnFractional: false,
    };
    const intl = util.intl;
    obj.label = intl.formatToPlainString(_modDef3759.gsE005, { totalSeats: TOTAL_PREMIUM_GROUP_USERS });
    items = [hasOwnProperty.TIER_2];
    obj.premiumTypes = new Set(items);
    const items1 = [user.PremiumSubscriptionGroupRole.PRIMARY];
    obj.premiumGroupRoles = items1;
    const items2 = [obj, , , , , , , , ,];
    const obj3 = {
      IconComponent: FriendsIcon.FriendsIcon,
      label: null,
      premiumTypes: null,
      premiumGroupRoles: null,
      availableOnFractional: false,
    };
    const intl2 = util.intl;
    obj3.label = intl2.string(_modDef3759["G6K/+s"]);
    const items3 = [hasOwnProperty.TIER_2];
    const obj2 = { totalSeats: TOTAL_PREMIUM_GROUP_USERS };
    set = new Set(items);
    obj3.premiumTypes = new Set(items3);
    const items4 = [user.PremiumSubscriptionGroupRole.MEMBER];
    obj3.premiumGroupRoles = items4;
    items2[1] = obj3;
    const obj4 = {
      IconComponent: UploadIcon.UploadIcon,
      label: null,
      premiumTypes: null,
      premiumGroupRoles: null,
      availableOnFractional: true,
      showBetaBadge: null,
    };
    const intl3 = util.intl;
    const obj5 = { uploadSize: null };
    const set1 = new Set(items3);
    obj5.uploadSize = PremiumUtils.getMaxFileSizeForPremiumType(closure_0, {
      useSpace: false,
      isEclairUploadLimitRaised: isEclairRaisedForViewer,
    });
    obj4.label = intl3.formatToPlainString(util.t.oEudy7, obj5);
    const items5 = [,];
    ({ TIER_0: arr6[0], TIER_2: arr6[1] } = hasOwnProperty);
    const obj7 = { useSpace: false, isEclairUploadLimitRaised: isEclairRaisedForViewer };
    obj4.premiumTypes = new Set(items5);
    const items6 = [user.PremiumSubscriptionGroupRole.UNSPECIFIED, user.PremiumSubscriptionGroupRole.PRIMARY];
    obj4.premiumGroupRoles = items6;
    obj4.showBetaBadge = isEclairRaisedForViewer;
    items2[2] = obj4;
    const obj8 = {
      IconComponent: ReactionIcon.ReactionIcon,
      label: null,
      premiumTypes: null,
      premiumGroupRoles: null,
      availableOnFractional: true,
    };
    const intl4 = util.intl;
    obj8.label = intl4.string(util.t.E1NP2x);
    const items7 = [,];
    ({ TIER_0: arr8[0], TIER_2: arr8[1] } = hasOwnProperty);
    const set2 = new Set(items5);
    obj8.premiumTypes = new Set(items7);
    const items8 = [
      user.PremiumSubscriptionGroupRole.UNSPECIFIED,
      user.PremiumSubscriptionGroupRole.PRIMARY,
      user.PremiumSubscriptionGroupRole.MEMBER,
    ];
    obj8.premiumGroupRoles = items8;
    items2[3] = obj8;
    const obj9 = {
      IconComponent: SuperReactionIcon.SuperReactionIcon,
      label: null,
      premiumTypes: null,
      premiumGroupRoles: null,
      availableOnFractional: true,
    };
    const intl5 = util.intl;
    obj9.label = intl5.string(util.t["taMwg/"]);
    const items9 = [hasOwnProperty.TIER_2];
    const set3 = new Set(items7);
    obj9.premiumTypes = new Set(items9);
    const items10 = [
      user.PremiumSubscriptionGroupRole.UNSPECIFIED,
      user.PremiumSubscriptionGroupRole.PRIMARY,
      user.PremiumSubscriptionGroupRole.MEMBER,
    ];
    obj9.premiumGroupRoles = items10;
    items2[4] = obj9;
    const obj10 = {
      IconComponent: NitroWheelIcon.NitroWheelIcon,
      label: null,
      premiumTypes: null,
      premiumGroupRoles: null,
      availableOnFractional: true,
    };
    const intl6 = util.intl;
    obj10.label = intl6.string(util.t.oyfAMZ);
    const items11 = [hasOwnProperty.TIER_0];
    const set4 = new Set(items9);
    obj10.premiumTypes = new Set(items11);
    const items12 = [user.PremiumSubscriptionGroupRole.UNSPECIFIED];
    obj10.premiumGroupRoles = items12;
    items2[5] = obj10;
    const obj11 = {
      IconComponent: ScreenStreamIcon.ScreenStreamIcon,
      label: null,
      premiumTypes: null,
      premiumGroupRoles: null,
      availableOnFractional: true,
    };
    const intl7 = util.intl;
    obj11.label = intl7.string(util.t.myyAEr);
    const items13 = [hasOwnProperty.TIER_2];
    const set5 = new Set(items11);
    obj11.premiumTypes = new Set(items13);
    const items14 = [
      user.PremiumSubscriptionGroupRole.UNSPECIFIED,
      user.PremiumSubscriptionGroupRole.PRIMARY,
      user.PremiumSubscriptionGroupRole.MEMBER,
    ];
    obj11.premiumGroupRoles = items14;
    items2[6] = obj11;
    const obj12 = {
      IconComponent: BoostGemIcon.BoostGemIcon,
      label: null,
      premiumTypes: null,
      premiumGroupRoles: null,
      availableOnFractional: false,
    };
    const intl8 = util.intl;
    obj12.label = intl8.formatToPlainString(_modDef3759.HVCRVf, { numBoosts });
    const items15 = [hasOwnProperty.TIER_2];
    const obj13 = { numBoosts };
    const set6 = new Set(items13);
    obj12.premiumTypes = new Set(items15);
    const items16 = [user.PremiumSubscriptionGroupRole.PRIMARY];
    obj12.premiumGroupRoles = items16;
    items2[7] = obj12;
    const obj14 = {
      IconComponent: BoostGemIcon.BoostGemIcon,
      label: null,
      premiumTypes: null,
      premiumGroupRoles: null,
      availableOnFractional: false,
    };
    const intl9 = util.intl;
    obj14.label = intl9.formatToPlainString(util.t.DbkNFj, { numBoosts });
    const items17 = [hasOwnProperty.TIER_2];
    const obj15 = { numBoosts };
    const set7 = new Set(items15);
    obj14.premiumTypes = new Set(items17);
    const items18 = [user.PremiumSubscriptionGroupRole.UNSPECIFIED];
    obj14.premiumGroupRoles = items18;
    items2[8] = obj14;
    const obj16 = {
      IconComponent: UserSquareIcon.UserSquareIcon,
      label: null,
      premiumTypes: null,
      premiumGroupRoles: null,
      availableOnFractional: true,
    };
    const intl10 = util.intl;
    obj16.label = intl10.string(util.t.vlHicE);
    const items19 = [hasOwnProperty.TIER_2];
    const set8 = new Set(items17);
    obj16.premiumTypes = new Set(items19);
    const items20 = [
      user.PremiumSubscriptionGroupRole.UNSPECIFIED,
      user.PremiumSubscriptionGroupRole.PRIMARY,
      user.PremiumSubscriptionGroupRole.MEMBER,
    ];
    obj16.premiumGroupRoles = items20;
    items2[9] = obj16;
    const found = items2.filter((premiumTypes) => {
      premiumTypes = premiumTypes.premiumTypes;
      let hasItem = premiumTypes.has(closure_1_0);
      if (hasItem) {
        let availableOnFractional = !flag;
        if (flag) {
          availableOnFractional = premiumTypes.availableOnFractional;
        }
        hasItem = availableOnFractional;
      }
      return hasItem;
    });
    const found1 = found.filter((premiumGroupRoles) => {
      premiumGroupRoles = premiumGroupRoles.premiumGroupRoles;
      return premiumGroupRoles.includes(UNSPECIFIED);
    });
    return found1.map((item) => {
      const obj = {};
      const merged = Object.assign(item);
      obj.color = flag(UNSPECIFIED[16]).unsafe_rawColors.WHITE;
      return obj;
    });
  }, items);
}
