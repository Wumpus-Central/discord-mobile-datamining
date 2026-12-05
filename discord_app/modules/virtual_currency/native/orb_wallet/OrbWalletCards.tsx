// discord_app/modules/virtual_currency/native/orb_wallet/OrbWalletCards.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef2414 from "../../messages/OrbWallet.messages.js";
import dismissible_content from "../../../../../discord_common/js/packages/protos/discord_protos/discord_users/v1/dismissible_content.tsx";
import useToken from "../../../../design/tokens/native/useToken.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import components_Button_Button from "../../../../design/components/Button/native/Button.native.tsx";
import LinearGradientDefault from "../../../../../_runtime/05734_LinearGradient.js";
import Card from "../../../../design/components/Card/native/Card.native.tsx";
import _modDef6867 from "../../../../../_runtime/metro/06867__.js";
import XSmallIcon from "../../../../design/components/Icon/native/redesign/generated/XSmallIcon.tsx";
import useAnalyticsLocationsDefault from "../../../app_analytics/useAnalyticsLocations.tsx";
import AnalyticsLocationDefault from "../../../app_analytics/AnalyticsLocation.tsx";
import IconButton from "../../../../design/components/Button/native/IconButton.native.tsx";
import _modDef8541 from "../../../../../_runtime/metro/08541__.js";
import _modDef12984 from "../../../../../_runtime/metro/12984__.js";
import VirtualCurrencyAnalyticsUtil from "../../VirtualCurrencyAnalyticsUtil.tsx";
import ControllerSpotIllustration from "../../../../design/components/mana-assets/native/generated/ControllerSpotIllustration.native.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import OrbChallengesStore from "../../stores/OrbChallengesStore.tsx";
import "LocalSvg";
import LocalSvg from "../../../svg/native/LocalSvg.tsx";

require = fn;
function getPrimaryCardCandidates(orbBalance) {
  orbBalance = orbBalance.orbBalance;
  items = [];
  ({ userHasPremium, hasNitroGatedOrbMultiplier } = orbBalance);
  if (orbBalance.isOrbsArcadeEnabled) {
    const obj = { cardType: null, dismissibleContent: null, ctaObject: null };
    obj.cardType = obj.ORBS_ARCADE;
    obj.dismissibleContent = dismissible_content.DismissibleContent.ORB_WALLET_ORBS_ARCADE_CTA_CARD_MOBILE;
    obj.ctaObject = AnalyticsLocationDefault.ORB_WALLET_ORBS_ARCADE_CTA;
    items.push(obj);
  }
  if (userHasPremium) {
    let tmp12 = null != orbBalance;
    if (tmp12) {
      tmp12 = orbBalance >= 2800;
    }
    if (tmp12) {
      obj2 = {
        cardType: obj.SHOP_ORBS,
        dismissibleContent: dismissible_content.DismissibleContent.ORB_WALLET_SHOP_CTA_CARD_MOBILE,
        ctaObject: AnalyticsLocationDefault.ORB_WALLET_SHOP_CTA,
      };
      items.push(obj2);
    }
  } else if (hasNitroGatedOrbMultiplier) {
    const obj3 = {
      cardType: obj.NITRO_UPSELL,
      dismissibleContent: dismissible_content.DismissibleContent.ORB_WALLET_NITRO_UPSELL_CTA_CARD_MOBILE,
      ctaObject: AnalyticsLocationDefault.ORB_WALLET_PRIMARY_CARD_NITRO_UPSELL_CTA,
    };
    items.push(obj3);
  }
  return items;
}
function BaseOrbWalletPrimaryCard(buttonVariant) {
  let str = buttonVariant.buttonVariant;
  ({ title, graphic, graphicAccessibilityLabel, backdrop, subTextDescription, buttonText, buttonIcon } = buttonVariant);
  if (str === undefined) {
    str = "secondary";
  }
  let str2 = buttonVariant.buttonSize;
  if (str2 === undefined) {
    str2 = "md";
  }
  let flag = buttonVariant.buttonLoading;
  if (flag === undefined) {
    flag = false;
  }
  ({ onCtaPress, onClose } = buttonVariant);
  const tmp = closure_16();
  const obj = { variant: "secondary", border: "faint", radius: 16, style: tmp.primaryCard, children: null };
  items = [backdrop, , ,];
  obj2 = { style: tmp.primaryCardContent, children: null };
  const items1 = [
    <timestampProducer
      style={tmp.primaryCardGraphic}
      accessible
      accessibilityRole="image"
      accessibilityLabel={graphicAccessibilityLabel}
    >
      {graphic}
    </timestampProducer>,
  ];
  const obj4 = { style: tmp.primaryCardText, children: null };
  const items2 = [
    jsx(Text_Text.Text, {
      variant: "body-md/semibold",
      color: "text-strong",
      accessibilityRole: "header",
      children: title,
    }),
    jsx(Text_Text.Text, { variant: "body-sm/normal", color: "text-default", children: subTextDescription }),
  ];
  obj4.children = items2;
  items1[1] = <timestampProducer style={tmp.primaryCardText}>{null}</timestampProducer>;
  obj2.children = items1;
  items[1] = <timestampProducer style={tmp.primaryCardContent}>{null}</timestampProducer>;
  items[2] = jsx(components_Button_Button.Button, {
    text: buttonText,
    size: str2,
    icon: buttonIcon,
    variant: str,
    loading: flag,
    onPress: onCtaPress,
  });
  const obj5 = { style: tmp.primaryCardCloseButton, children: null };
  const obj6 = {
    variant: "icon-only",
    size: "sm",
    icon: jsx(XSmallIcon.XSmallIcon, { size: "xxs", color: nativeDefault.colors.CONTROL_ICON_ONLY_ICON_DEFAULT }),
    accessibilityLabel: null,
    onPress: null,
  };
  const intl = util.intl;
  obj6.accessibilityLabel = intl.string(util.t.cpT0Cq);
  obj6.onPress = onClose;
  obj5.children = jsx(IconButton.IconButton, {
    variant: "icon-only",
    size: "sm",
    icon: jsx(XSmallIcon.XSmallIcon, { size: "xxs", color: nativeDefault.colors.CONTROL_ICON_ONLY_ICON_DEFAULT }),
    accessibilityLabel: null,
    onPress: null,
  });
  items[3] = <timestampProducer style={tmp.primaryCardCloseButton}>{null}</timestampProducer>;
  obj.children = items;
  return jsxs(Card.Card, { variant: "secondary", border: "faint", radius: 16, style: tmp.primaryCard, children: null });
}
function OrbWalletNitroGlow() {
  const tmp = closure_16();
  const token = useToken.useToken(nativeDefault.colors.EXPRESSIVE_GRADIENT_NITRO_PINK_START);
  obj2 = useToken;
  const token1 = obj2.useToken(nativeDefault.colors.EXPRESSIVE_GRADIENT_NITRO_PINK_END);
  items = [token, token1];
  const memo = noop.useMemo(() => {
    items = [token, token1];
    return items;
  }, items);
  const obj3 = { style: tmp.nitroGlow, pointerEvents: "none", maskElement: null, children: null };
  obj3.maskElement = jsx(LinearGradientDefault, {
    style: hasOwnProperty.absoluteFill,
    colors: ["black", "transparent"],
    start: obj2.VERTICAL_START,
    end: obj2.VERTICAL_END,
  });
  obj3.children = jsx(LinearGradientDefault, {
    style: hasOwnProperty.absoluteFill,
    colors: memo,
    start: obj2.HORIZONTAL_START,
    end: obj2.HORIZONTAL_END,
  });
  return jsx(_modDef6867, { style: tmp.nitroGlow, pointerEvents: "none", maskElement: null, children: null });
}
function OrbWalletOrbsArcadePrimaryCard(arg0) {
  const obj = {
    title: null,
    graphic: null,
    graphicAccessibilityLabel: null,
    subTextDescription: null,
    buttonText: null,
    onCtaPress: null,
    onClose: null,
  };
  ({ onCtaPress, onClose } = arg0);
  const intl = util.intl;
  obj.title = intl.string(_modDef2414["C0Od/f"]);
  obj.graphic = jsx(ControllerSpotIllustration.ControllerSpotIllustration, { width: 56 });
  const intl2 = util.intl;
  obj.graphicAccessibilityLabel = intl2.string(_modDef2414.iKGy5C);
  const intl3 = util.intl;
  obj.subTextDescription = intl3.string(_modDef2414.KhwPWn);
  const intl4 = util.intl;
  obj.buttonText = intl4.string(_modDef2414.DpJ1Ap);
  obj.onCtaPress = onCtaPress;
  obj.onClose = onClose;
  return (
    <BaseOrbWalletPrimaryCard
      title={null}
      graphic={null}
      graphicAccessibilityLabel={null}
      subTextDescription={null}
      buttonText={null}
      onCtaPress={null}
      onClose={null}
    />
  );
}
function OrbWalletShopPrimaryCard(arg0) {
  const obj = {
    title: null,
    graphic: null,
    graphicAccessibilityLabel: null,
    subTextDescription: null,
    buttonText: null,
    buttonIcon: null,
    buttonVariant: "primary",
    buttonSize: "sm",
    onCtaPress: null,
    onClose: null,
  };
  ({ onCtaPress, onClose } = arg0);
  const intl = util.intl;
  obj.title = intl.string(_modDef2414.v8QrJf);
  obj.graphic = graphic2;
  const intl2 = util.intl;
  obj.graphicAccessibilityLabel = intl2.string(_modDef2414.qa1xyr);
  const intl3 = util.intl;
  obj.subTextDescription = intl3.string(_modDef2414.HACucK);
  const intl4 = util.intl;
  obj.buttonText = intl4.string(_modDef2414["7raRgL"]);
  obj.buttonIcon = _modDef12984;
  obj.onCtaPress = onCtaPress;
  obj.onClose = onClose;
  return (
    <BaseOrbWalletPrimaryCard
      title={null}
      graphic={null}
      graphicAccessibilityLabel={null}
      subTextDescription={null}
      buttonText={null}
      buttonIcon={null}
      buttonVariant="primary"
      buttonSize="sm"
      onCtaPress={null}
      onClose={null}
    />
  );
}
function OrbWalletNitroUpsellPrimaryCard(arg0) {
  const obj = {
    title: null,
    graphic: null,
    backdrop: null,
    graphicAccessibilityLabel: null,
    subTextDescription: null,
    buttonText: null,
    buttonIcon: null,
    buttonVariant: "expressive",
    onCtaPress: null,
    onClose: null,
  };
  ({ onCtaPress, onClose, multiplier } = arg0);
  const intl = util.intl;
  obj.title = intl.string(_modDef2414.ZqCAos);
  obj.graphic = graphic;
  obj.backdrop = <OrbWalletNitroGlow />;
  const intl2 = util.intl;
  obj.graphicAccessibilityLabel = intl2.string(_modDef2414.FkfrRH);
  const intl3 = util.intl;
  obj.subTextDescription = intl3.format(_modDef2414.BzzCNE, { multiplier });
  const intl4 = util.intl;
  obj.buttonText = intl4.string(_modDef2414.U9UQJE);
  obj.buttonIcon = _modDef8541;
  obj.onCtaPress = onCtaPress;
  obj.onClose = onClose;
  return (
    <BaseOrbWalletPrimaryCard
      title={null}
      graphic={null}
      backdrop={null}
      graphicAccessibilityLabel={null}
      subTextDescription={null}
      buttonText={null}
      buttonIcon={null}
      buttonVariant="expressive"
      onCtaPress={null}
      onClose={null}
    />
  );
}
get_ActivityIndicator = fn(17);
({ StyleSheet: hasOwnProperty, View: closure_6 } = get_ActivityIndicator);
const DismissibleContentConstants = fn(5032);
({ ContentDismissActionType: closure_8, DismissibleContentGroupName: closure_9 } = DismissibleContentConstants);
const PremiumTypes = fn(1391).PremiumTypes;
const jsxProd = fn(21);
const jsx = jsxProd.jsx;
const jsxs = jsxProd.jsxs;
const OrbWalletPrimaryCardType = { NITRO_UPSELL: "nitro_upsell", SHOP_ORBS: "shop_orbs", ORBS_ARCADE: "orbs_arcade" };
let obj2 = {
  NITRO_GLOW_HEIGHT: 72,
  HORIZONTAL_START: { x: 0, y: 0.5 },
  HORIZONTAL_END: { x: 1, y: 0.5 },
  VERTICAL_START: { x: 0.5, y: 0 },
  VERTICAL_END: { x: 0.5, y: 1 },
};
const createStyles = fn(5186);
let obj4 = {
  primaryCard: { gap: nativeDefault.space.PX_16, overflow: "hidden" },
  nitroGlow: { position: "absolute", top: 0, left: 0, right: 0, height: obj2.NITRO_GLOW_HEIGHT },
  primaryCardContent: null,
  primaryCardGraphic: null,
  primaryCardText: null,
  primaryCardCloseButton: null,
};
let obj5 = { gap: nativeDefault.space.PX_16, overflow: "hidden" };
obj4.primaryCardContent = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_12,
  paddingEnd: nativeDefault.space.PX_24,
};
obj4.primaryCardGraphic = { width: 56, height: 56, alignItems: "center", justifyContent: "center" };
let obj6 = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_12,
  paddingEnd: nativeDefault.space.PX_24,
};
obj4.primaryCardText = { flex: 1, gap: nativeDefault.space.PX_4 };
let obj7 = { flex: 1, gap: nativeDefault.space.PX_4 };
obj4.primaryCardCloseButton = { position: "absolute", top: nativeDefault.space.PX_4, end: nativeDefault.space.PX_4 };
let closure_16 = createStyles.createStyles(obj4);
let size = { asset: null, width: 56, height: 37 };
size.asset = fn(16886);
const graphic = <LocalSvg asset={null} width={56} height={37} />;
const size1 = { asset: null, width: 50, height: 37 };
size1.asset = fn(16887);
const graphic2 = <LocalSvg asset={null} width={50} height={37} />;
size = fn(2);
let result = size.fileFinishedImporting("modules/virtual_currency/native/orb_wallet/OrbWalletCards.tsx");

export { OrbWalletPrimaryCardType };
export { getPrimaryCardCandidates };
export function useOrbWalletPrimaryCard(balance) {
  orbWalletAnalyticsPage = orbWalletAnalyticsPage(16879).useOrbWalletAnalyticsPage();
  let obj = orbWalletAnalyticsPage(16879);
  const isPremiumSubscriber = orbWalletAnalyticsPage(14677).useIsPremiumSubscriber(PremiumTypes.TIER_2);
  obj2 = orbWalletAnalyticsPage(14677);
  items = [OrbChallengesStore];
  const stateFromStores = orbWalletAnalyticsPage(504).useStateFromStores(
    items,
    () => OrbChallengesStore.nitroGatedOrbMultiplier,
  );
  let obj4 = {
    userHasPremium: isPremiumSubscriber,
    orbBalance: balance,
    isOrbsArcadeEnabled: null,
    hasNitroGatedOrbMultiplier: null,
  };
  let obj3 = orbWalletAnalyticsPage(504);
  obj4.isOrbsArcadeEnabled = orbWalletAnalyticsPage(16888).useCanShowOrbsArcadeCard();
  obj4.hasNitroGatedOrbMultiplier = null != stateFromStores;
  const arr2 = getPrimaryCardCandidates(obj4);
  const first = arr2[0];
  let cardType;
  if (first != null) {
    cardType = first.cardType;
  }
  if (cardType == null) {
    cardType = null;
  }
  let obj5 = orbWalletAnalyticsPage(16888);
  const obj6 = { groupName: constants2.ORB_WALLET, bypassAutoDismiss: true };
  const tmpResult = orbWalletAnalyticsPage(9643);
  [importDefault, tmp9] = cardType1(
    orbWalletAnalyticsPage(9643).useSelectedDismissibleContent(
      arr2.map((dismissibleContent) => dismissibleContent.dismissibleContent),
      { groupName: constants2.ORB_WALLET, bypassAutoDismiss: true },
    ),
    2,
  );
  dependencyMap = tmp9;
  const found = arr2.find((dismissibleContent) => dismissibleContent.dismissibleContent === importDefault);
  cardType1 = undefined;
  if (found != null) {
    cardType1 = found.cardType;
  }
  if (cardType1 == null) {
    cardType1 = null;
  }
  const tmp8 = cardType1(
    orbWalletAnalyticsPage(9643).useSelectedDismissibleContent(
      arr2.map((dismissibleContent) => dismissibleContent.dismissibleContent),
      { groupName: constants2.ORB_WALLET, bypassAutoDismiss: true },
    ),
    2,
  );
  const analyticsLocations = useAnalyticsLocationsDefault(
    AnalyticsLocationDefault.ORB_WALLET_PRIMARY_CARD,
  ).analyticsLocations;
  const openNitroCheckoutFromOrbWallet = orbWalletAnalyticsPage(16879).useOpenNitroCheckoutFromOrbWallet(
    AnalyticsLocationDefault.ORB_WALLET_PRIMARY_CARD_NITRO_UPSELL_CTA,
  );
  let ctaObject;
  if (found != null) {
    ctaObject = found.ctaObject;
  }
  const obj7 = {
    onCtaPress: null,
    onClose: null,
    visibleCardType: cardType1,
    nitroGatedOrbMultiplier: stateFromStores,
    selectedCardType: cardType,
  };
  const items1 = [
    orbWalletAnalyticsPage,
    ctaObject,
    cardType1,
    analyticsLocations,
    openNitroCheckoutFromOrbWallet,
    tmp9,
  ];
  obj7.onCtaPress = analyticsLocations.useCallback(() => {
    if (null != ctaObject) {
      let obj3 = require;
      let result = dependencyMap;
      obj2 = {
        pageType: orbWalletAnalyticsPage,
        sectionType: AnalyticsLocationDefault.ORB_WALLET_PRIMARY_CARD,
        ctaObject: tmp,
      };
      VirtualCurrencyAnalyticsUtil.trackOrbsClick(obj2);
      if (cardType1 === obj.ORBS_ARCADE) {
        obj3 = obj3(16879);
        result = obj3.navigateToOrbsArcadeFromOrbWallet();
        tmp9 = tmp9(constants.TAKE_ACTION);
      } else if (tmp13 !== tmp14.SHOP_ORBS) {
        openNitroCheckoutFromOrbWallet();
      }
      obj = obj3(16879);
      const obj5 = { analyticsLocations };
      const result1 = obj.navigateToShopFromOrbWallet(obj5);
    }
  }, items1);
  const items2 = [tmp9];
  obj7.onClose = analyticsLocations.useCallback(() => tmp9(constants.DISMISS), items2);
  return obj7;
}
export function OrbWalletPrimaryCard(arg0) {
  ({ visibleCardType, nitroGatedOrbMultiplier, selectedCardType } = arg0);
  const merged = Object.assign(
    arg0,
    Object.assign({ visibleCardType: 0, nitroGatedOrbMultiplier: 0, selectedCardType: 0 }),
  );
  if (obj.ORBS_ARCADE === visibleCardType) {
    obj2 = {};
    const merged1 = Object.assign(merged);
    return <OrbWalletOrbsArcadePrimaryCard />;
  } else if (tmp2.SHOP_ORBS === visibleCardType) {
    const obj3 = {};
    const merged2 = Object.assign(merged);
    return <OrbWalletShopPrimaryCard />;
  } else if (tmp2.NITRO_UPSELL === visibleCardType) {
    let tmp3 = null;
    if (null != nitroGatedOrbMultiplier) {
      obj = {};
      const merged3 = Object.assign(merged);
      obj.multiplier = nitroGatedOrbMultiplier;
      tmp3 = <OrbWalletNitroUpsellPrimaryCard />;
    }
    return tmp3;
  } else {
    return null;
  }
}
