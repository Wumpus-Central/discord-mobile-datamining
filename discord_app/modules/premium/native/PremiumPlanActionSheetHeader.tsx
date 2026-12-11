// === Module 6039: PremiumPlanActionSheetHeader ===

// Module 6039 (PremiumPlanActionSheetHeader)
import ConstantsIOS from "ConstantsIOS" /* 1091 */;
import PremiumUtils from "PremiumUtils" /* 2180 */;
import LinearGradientDefault from "LinearGradient" /* 5786 */;
import FastImageDefault from "FastImage" /* 5955 */;
import _modDef6041 from "module_6041" /* 6041 */;
import _modDef6042 from "module_6042" /* 6042 */;
import _modDef6043 from "module_6043" /* 6043 */;
import _modDef6044 from "module_6044" /* 6044 */;
import _modDef6045 from "module_6045" /* 6045 */;
import PremiumPill from "PremiumPill" /* 6046 */;
import PremiumImages from "PremiumImages" /* 10140 */;
import PremiumImage from "PremiumImage" /* 10141 */;
import _modDef10233 from "module_10233" /* 10233 */;
import noop from "module_19" /* 19 */;

const PremiumUtilsDefault = PremiumUtils;

require = fn;
const View = fn(17).View;
const PremiumConstants = fn(1391);
({ PremiumTypes: closure_4, SubscriptionIntervalTypes: hasOwnProperty } = PremiumConstants);
const getPremiumGradientColor = fn(6040).getPremiumGradientColor;
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8 } = jsxProd);
const createStyles = fn(5238);
let obj2 = { header: { height: 112, justifyContent: "center", alignItems: "center" }, logoContainer: { position: "absolute", top: 16, left: 16 }, imgWumpus: { position: "absolute", height: 90 }, imgWumpusRight: null, imgWumpusBottom: { bottom: 0 }, discountPill: { marginTop: 10 } };
let obj3 = { transform: null };
let items = [{ scaleX: -1 }];
obj3.transform = items;
obj2.imgWumpusRight = obj3;
let closure_9 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/premium/native/PremiumPlanActionSheetHeader.tsx");

export default function PremiumPlanActionSheetHeader(arg0) {
  ({ premiumType, trialOffer, discountOffer } = arg0);
  const tmp = closure_9();
  let tmp2 = null != trialOffer;
  if (tmp2) {
    const subscriptionTrial = trialOffer.subscriptionTrial;
    let skuId;
    if (subscriptionTrial != null) {
      skuId = subscriptionTrial.skuId;
    }
    tmp2 = skuId === PremiumUtilsDefault.getSkuIdForPremiumType(premiumType);
  }
  PremiumUtils;
  let tmp10 = null != discountOffer;
  if (tmp10) {
    const discount = discountOffer.discount;
    let hasItem;
    if (discount != null) {
      const planIds = discount.planIds;
      hasItem = planIds.includes(tmp9);
    }
    tmp10 = hasItem;
  }
  const obj2 = { style: tmp.header, colors: getPremiumGradientColor(premiumType), start: ConstantsIOS.HorizontalGradient.START, end: ConstantsIOS.HorizontalGradient.END, accessible: true, accessibilityRole: "header", accessibilityLabel: null, children: null };
  const tmp14 = LinearGradientDefault;
  obj2.accessibilityLabel = PremiumUtils.getPremiumTypeDisplayName(premiumType);
  if (TIER_0.TIER_0 === premiumType) {
    let tmp13Result = _modDef6041;
  } else {
    tmp13Result = null;
    if (TIER_0.TIER_1 !== premiumType) {
      if (TIER_0.TIER_2 === premiumType) {
        tmp13Result = _modDef6042;
      }
    }
  }
  if (!tmp13Result) {
    items = [tmp13Result, , ];
    const obj3 = { style: tmp.logoContainer, children: null };
    if (TIER_0.TIER_0 === premiumType) {
      let tmp13Result6 = _modDef6043;
    } else if (TIER_0.TIER_1 === premiumType) {
      tmp13Result6 = _modDef6044;
    } else if (TIER_0.TIER_2 === premiumType) {
      tmp13Result6 = _modDef6045;
    }
    const obj4 = { source: tmp13Result6, resizeMode: "contain" };
    const items1 = [metroImportDefault(FastImageDefault, obj4), , ];
    let tmp22Result = null;
    if (tmp2) {
      const obj5 = { style: tmp.discountPill, trialOffer, premiumType, useWhiteBackground: true, hideTrialCountdown: true };
      tmp22Result = metroImportDefault(PremiumPill.PremiumPill, obj5);
    }
    items1[1] = tmp22Result;
    let tmp22Result2 = null;
    if (tmp10) {
      const obj6 = { style: tmp.discountPill, discountOffer, premiumType, shouldShowDiscountUpsell: true, useWhiteBackground: true };
      tmp22Result2 = metroImportDefault(PremiumPill.PremiumPill, obj6);
    }
    items1[2] = tmp22Result2;
    obj3.children = items1;
    items[1] = React5(View, obj3);
    if (TIER_0.TIER_0 === premiumType) {
      let tier1Wumpus = PremiumImages.PremiumImages.tier0Wumpus;
    } else if (TIER_0.TIER_1 === premiumType) {
      tier1Wumpus = PremiumImages.PremiumImages.tier1Wumpus;
    } else if (TIER_0.TIER_2 === premiumType) {
      tier1Wumpus = _modDef10233;
    }
    const obj7 = { image: tier1Wumpus, style: null, resizeMode: "contain" };
    const items2 = [tmp.imgWumpus, ];
    if (TIER_0.TIER_0 !== premiumType) {
      if (TIER_0.TIER_1 !== premiumType) {
        if (TIER_0.TIER_2 === premiumType) {
          let imgWumpusBottom = tmp.imgWumpusRight;
        }
      }
      items2[1] = imgWumpusBottom;
      obj7.style = items2;
      items[2] = metroImportDefault(PremiumImage.PremiumImage, obj7);
      obj2.children = items;
      return React5(tmp14, obj2);
    }
    imgWumpusBottom = tmp.imgWumpusBottom;
    const tmp13Result5 = FastImageDefault;
  } else {
    if (TIER_0.TIER_0 === premiumType) {
      let tmp13Result8 = _modDef6041;
    } else {
      tmp13Result8 = null;
      if (TIER_0.TIER_1 !== premiumType) {
        if (TIER_0.TIER_2 === premiumType) {
          tmp13Result8 = _modDef6042;
        }
      }
    }
    const obj8 = { source: tmp13Result8 };
    metroImportDefault(FastImageDefault, obj8);
    const tmp13Result7 = FastImageDefault;
  }
  const tmp6Result = PremiumUtils;
};