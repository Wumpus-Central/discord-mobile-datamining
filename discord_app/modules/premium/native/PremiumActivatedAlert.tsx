// discord_app/modules/premium/native/PremiumActivatedAlert.tsx
import util from "../../../intl/index.native.tsx";
import native from "../../../design/void/native.tsx";
import PremiumUtils from "../../../utils/PremiumUtils.tsx";
import shared from "../../../design/shared.tsx";
import common_AlertDefault from "../../../components_native/common/Alert.tsx";
import FastImageDefault from "../../../components_native/common/FastImage.tsx";
import useThemeDefault from "../../../hooks/useTheme.tsx";
import _modDef8628 from "../../../../_runtime/metro/08628__.js";
import PremiumImages4 from "PremiumImages.tsx";
import PremiumImage from "PremiumImage.tsx";
import _modDef10287 from "../../../../_runtime/metro/10287__.js";
import _modDef10288 from "../../../../_runtime/metro/10288__.js";
import _modDef10289 from "../../../../_runtime/metro/10289__.js";
import _modDef10290 from "../../../../_runtime/metro/10290__.js";
import _modDef10291 from "../../../../_runtime/metro/10291__.js";
import ShineAnimationDefault from "ShineAnimation.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
get_ActivityIndicator = fn(17);
({ View: c3, StyleSheet } = get_ActivityIndicator);
const SubscriptionStatusTypes = fn(1071).SubscriptionStatusTypes;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
let createStyles = fn(5242);
let obj2 = {
  alert: { overflow: "hidden", paddingBottom: 24 },
  header: { alignSelf: "stretch", margin: -16, padding: 16, height: 100, position: "relative" },
  headerBackground: null,
  headerImage: null,
  body: null,
  logoPlusPremiumGuild: null,
  description: null,
};
let obj3 = {};
const merged = Object.assign(StyleSheet.absoluteFillObject);
obj3.width = undefined;
obj3.height = 100;
obj2.headerBackground = obj3;
obj2.headerImage = { position: "absolute", left: "50%" };
obj2.body = { paddingHorizontal: 16, marginTop: 40, maxWidth: 300, alignSelf: "center", alignItems: "center" };
obj2.logoPlusPremiumGuild = { marginTop: 3, width: 101, height: 19 };
obj2.description = {
  fontSize: 14,
  lineHeight: 16,
  textAlign: "center",
  marginTop: 20,
  color: fn(6103).DARK_PRIMARY_300_LIGHT_PRIMARY_400,
};
let closure_7 = createStyles.createStyles(obj2);
createStyles = fn(5242);
let closure_8 = createStyles.createStyles((arg0) => {
  if (PremiumUtils.Branding.TIER_0 === arg0) {
    const obj2 = { headerImage: { marginLeft: -27, width: 88, top: 18 } };
    return obj2;
  } else if (PremiumUtils.Branding.TIER_1 === arg0) {
    const obj3 = { headerImage: { marginLeft: -27, width: 87, top: 18 } };
    return obj3;
  } else if (PremiumUtils.Branding.BUNDLE === arg0) {
    const obj4 = { headerImage: { marginLeft: -29.5, width: 91, top: 18 } };
    return obj4;
  } else if (PremiumUtils.Branding.TIER_2 === arg0) {
    const obj5 = { headerImage: { marginLeft: -58, width: 122, height: 90, top: 18 } };
    return obj5;
  } else if (PremiumUtils.Branding.PREMIUM_GUILD === arg0) {
    const obj = { headerImage: { marginLeft: -54, width: 140, top: 18 } };
    return obj;
  }
});
createStyles = fn(5242);
let closure_9 = createStyles.createStyles((arg0) => {
  if (PremiumUtils.Branding.BUNDLE === arg0) {
    const obj2 = { animation: { borderRadius: 6 } };
    return obj2;
  } else {
    if (PremiumUtils.Branding.TIER_0 !== arg0) {
      if (PremiumUtils.Branding.TIER_1 !== arg0) {
        if (PremiumUtils.Branding.TIER_2 !== arg0) {
          if (PremiumUtils.Branding.PREMIUM_GUILD === arg0) {
            const obj = { animation: { borderRadius: 9 } };
            return obj;
          }
        }
      }
    }
    const obj3 = { animation: { borderRadius: 5 } };
    return obj3;
  }
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/premium/native/PremiumActivatedAlert.tsx");

export default function PremiumActivatedAlert(onClose) {
  const subscription = onClose.subscription;
  const tmp = closure_7();
  let renewalMutations = subscription;
  if (null != subscription.renewalMutations) {
    const _Object = Object;
    renewalMutations = subscription;
    if (0 !== Object.keys(subscription.renewalMutations).length) {
      renewalMutations = subscription;
      if (subscription.renewalMutations.paymentGatewayPlanId !== subscription.paymentGatewayPlanId) {
        renewalMutations = subscription;
        if (subscription.status !== SubscriptionStatusTypes.CANCELED) {
          renewalMutations = subscription.renewalMutations;
        }
      }
    }
  }
  const tmp6 = useThemeDefault();
  const premiumBranding = PremiumUtils.getPremiumBranding(renewalMutations);
  if (PremiumUtils.Branding.TIER_0 === premiumBranding) {
    const obj2 = { logo: { width: 82, height: 44 } };
    let tmp9 = obj2;
  } else if (PremiumUtils.Branding.TIER_1 === premiumBranding) {
    const obj3 = { logo: { width: 82, height: 32 } };
    tmp9 = obj3;
  } else {
    if (PremiumUtils.Branding.BUNDLE !== premiumBranding) {
      if (PremiumUtils.Branding.TIER_2 !== premiumBranding) {
        if (PremiumUtils.Branding.PREMIUM_GUILD === premiumBranding) {
          const obj4 = { logo: { width: 82, height: 18 } };
          tmp9 = obj4;
        }
      }
    }
    const obj5 = { logo: { width: 79, height: 32 } };
    tmp9 = obj5;
  }
  const tmp10 = closure_8(premiumBranding);
  const obj6 = { onClose: onClose.onClose, confirmText: null, style: null, children: null };
  const tmp11 = closure_9(premiumBranding);
  const intl = util.intl;
  obj6.confirmText = intl.string(util.t.TkTvBz);
  obj6.style = tmp.alert;
  const obj7 = { style: tmp.header, children: null };
  if (PremiumUtils.Branding.TIER_0 === premiumBranding) {
    let boostHeaderBackground = PremiumImages4.PremiumImages.tier0HeaderBackground;
  } else if (PremiumUtils.Branding.TIER_1 === premiumBranding) {
    boostHeaderBackground = PremiumImages4.PremiumImages.tier1HeaderBackground;
  } else if (PremiumUtils.Branding.TIER_2 === premiumBranding) {
    boostHeaderBackground = PremiumImages4.PremiumImages.tier2HeaderBackground;
  } else if (PremiumUtils.Branding.BUNDLE === premiumBranding) {
    boostHeaderBackground = _modDef10287;
  } else if (PremiumUtils.Branding.PREMIUM_GUILD === premiumBranding) {
    boostHeaderBackground = PremiumImages4.PremiumImages.boostHeaderBackground;
  }
  items = [
    hasOwnProperty(PremiumImage.PremiumImage, { image: boostHeaderBackground, style: tmp.headerBackground }),
    ,
    ,
  ];
  if (PremiumUtils.Branding.TIER_0 === premiumBranding) {
    let tier1Logo = PremiumImages4.PremiumImages.tier0Logo;
  } else if (PremiumUtils.Branding.TIER_1 === premiumBranding) {
    tier1Logo = PremiumImages4.PremiumImages.tier1Logo;
  } else {
    if (PremiumUtils.Branding.BUNDLE !== premiumBranding) {
      if (PremiumUtils.Branding.TIER_2 !== premiumBranding) {
        if (PremiumUtils.Branding.PREMIUM_GUILD === premiumBranding) {
          tier1Logo = _modDef10288;
        }
      }
    }
    tier1Logo = _modDef8628;
  }
  items[1] = hasOwnProperty(PremiumImage.PremiumImage, { image: tier1Logo, style: tmp9.logo });
  let tmp15Result = null;
  if (premiumBranding === PremiumUtils.Branding.BUNDLE) {
    const obj10 = { source: _modDef10291, style: tmp.logoPlusPremiumGuild };
    tmp15Result = hasOwnProperty(FastImageDefault, obj10);
    const tmp4Result4 = FastImageDefault;
  }
  items[2] = tmp15Result;
  if (PremiumUtils.Branding.TIER_0 === premiumBranding) {
    let boostHands = PremiumImages4.PremiumImages.tier0Wumpus;
  } else if (PremiumUtils.Branding.TIER_1 === premiumBranding) {
    boostHands = PremiumImages4.PremiumImages.tier1Wumpus;
  } else if (PremiumUtils.Branding.TIER_2 === premiumBranding) {
    boostHands = PremiumImages4.PremiumImages.tier2Wumpus;
  } else if (PremiumUtils.Branding.BUNDLE === premiumBranding) {
    boostHands = PremiumImages4.PremiumImages.bundleBanner;
  } else if (PremiumUtils.Branding.PREMIUM_GUILD === premiumBranding) {
    boostHands = PremiumImages4.PremiumImages.boostHands;
  }
  const obj11 = { image: boostHands, style: null };
  const items1 = [tmp10.headerImage, tmp.headerImage];
  obj11.style = items1;
  items[3] = hasOwnProperty(PremiumImage.PremiumImage, obj11);
  obj7.children = items;
  const items2 = [timestampProducer(React3, obj7)];
  const obj12 = { style: tmp.body, children: null };
  const obj8 = { image: boostHeaderBackground, style: tmp.headerBackground };
  const obj9 = { image: tier1Logo, style: tmp9.logo };
  const tmp4Result = common_AlertDefault;
  if (PremiumUtils.Branding.TIER_0 === premiumBranding) {
    const tmp7Result = shared;
    const PremiumImages3 = PremiumImages4.PremiumImages;
    const isThemeDarkResult = shared.isThemeDark(tmp6);
  } else {
    if (PremiumUtils.Branding.TIER_1 === premiumBranding) {
      if (tmp7Result5.isThemeDark(tmp6)) {
        let tmp4Result6 = _modDef10289;
      } else {
        tmp4Result6 = _modDef10290;
      }
      let boostActivated = tmp4Result6;
      tmp7Result5 = shared;
    } else if (PremiumUtils.Branding.TIER_2 === premiumBranding) {
      const tmp7Result6 = shared;
      const PremiumImages2 = PremiumImages4.PremiumImages;
      boostActivated = shared.isThemeDark(tmp6)
        ? PremiumImages2.tier2ActivatedDark
        : PremiumImages2.tier2ActivatedLight;
      const isThemeDarkResult1 = shared.isThemeDark(tmp6);
    } else if (PremiumUtils.Branding.BUNDLE === premiumBranding) {
      const tmp7Result7 = shared;
      const PremiumImages = PremiumImages4.PremiumImages;
      boostActivated = shared.isThemeDark(tmp6)
        ? PremiumImages.bundleActivatedDark
        : PremiumImages.bundleActivatedLight;
      const isThemeDarkResult2 = shared.isThemeDark(tmp6);
    } else if (PremiumUtils.Branding.PREMIUM_GUILD === premiumBranding) {
      boostActivated = PremiumImages4.PremiumImages.boostActivated;
    }
    const obj13 = { image: boostActivated, style: tmp11.animation };
    const items3 = [hasOwnProperty(tmp4Result5, obj13)];
    const obj14 = { style: tmp.description, children: null };
    if (PremiumUtils.Branding.TIER_0 !== premiumBranding) {
      if (PremiumUtils.Branding.TIER_1 !== premiumBranding) {
        if (PremiumUtils.Branding.TIER_2 === premiumBranding) {
          const intl3 = util.intl;
          let stringResult = intl3.string(util.t.aTUr3Z);
        } else if (PremiumUtils.Branding.BUNDLE === premiumBranding) {
          const intl2 = util.intl;
          const obj15 = { planName: null };
          ({ planId: obj21.planId, additionalPlans: obj21.additionalPlans } = renewalMutations);
          obj15.planName = PremiumUtils.getExternalPlanDisplayName({ planId: null, additionalPlans: null });
          stringResult = intl2.format(util.t.YJUUH3, obj15);
          const obj16 = { planId: null, additionalPlans: null };
          const tmp7Result8 = PremiumUtils;
        }
      }
      obj14.children = stringResult;
      items3[1] = hasOwnProperty(native.LegacyText, obj14);
      obj12.children = items3;
      items2[1] = timestampProducer(React3, obj12);
      obj6.children = items2;
      return timestampProducer(tmp4Result, obj6);
    }
    const intl4 = util.intl;
    stringResult = intl4.string(util.t.knvOVz);
  }
  tmp4Result5 = ShineAnimationDefault;
}
