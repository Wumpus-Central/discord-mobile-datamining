// discord_app/modules/premium/native/PremiumPlanWhatYouLoseActionSheet.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import ActionSheetActionCreatorsDefault from "../../action_sheet/native/ActionSheetActionCreators.tsx";
import Text_Text from "../../../design/components/Text/native/Text.tsx";
import FastImageDefault from "../../../components_native/common/FastImage.tsx";
import WhatYouLoseHdVideoImage from "WhatYouLoseHdVideoImage.tsx";
import PremiumAnalyticsUtils from "PremiumAnalyticsUtils.tsx";
import WhatYouLoseEmojisImage from "WhatYouLoseEmojisImage.tsx";
import WhatYouLoseUploadsImage from "WhatYouLoseUploadsImage.tsx";
import WhatYouLoseBoostImage from "WhatYouLoseBoostImage.tsx";
import WhatYouLoseProfileImage from "WhatYouLoseProfileImage.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
function RemoteImage(Image) {
  const tmp2 = _slicedToArray(noop.useState(false), 2);
  closure_0 = tmp2[1];
  let imageLoading;
  if (!tmp2[0]) {
    imageLoading = tmp.imageLoading;
  }
  return metroImportDefault(Image.Image, {
    style: imageLoading,
    onLoad() {
      return closure_0(true);
    },
  });
}
function WhatYouLoseItem(arg0) {
  ({ image, text } = arg0);
  const tmp = closure_9();
  const obj = { style: tmp.item, children: null };
  items = [
    image,
    metroImportDefault(Text_Text.Text, { variant: "body-md/medium", style: tmp.itemLabel, children: text }),
  ];
  obj.children = items;
  return React5(View, obj);
}
const View = fn(17).View;
const PremiumTypes = fn(1391).PremiumTypes;
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8 } = jsxProd);
const createStyles = fn(5189);
let obj2 = {
  body: { paddingTop: 24, paddingHorizontal: 24 },
  title: { marginBottom: 8, color: nativeDefault.colors.MOBILE_TEXT_HEADING_PRIMARY },
  subtitle: null,
  item: null,
  imageLoading: null,
  itemLabel: null,
  footer: null,
  button: null,
  keepText: null,
};
let obj3 = { marginBottom: 8, color: nativeDefault.colors.MOBILE_TEXT_HEADING_PRIMARY };
obj2.subtitle = { marginBottom: 16, color: nativeDefault.colors.MOBILE_TEXT_HEADING_PRIMARY };
let obj4 = { marginBottom: 16, color: nativeDefault.colors.MOBILE_TEXT_HEADING_PRIMARY };
obj2.item = {
  marginBottom: 16,
  borderRadius: nativeDefault.radii.sm,
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
  padding: 16,
};
let obj5 = {
  marginBottom: 16,
  borderRadius: nativeDefault.radii.sm,
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
  padding: 16,
};
obj2.imageLoading = {
  borderRadius: nativeDefault.radii.sm,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
};
obj2.itemLabel = { marginTop: 8 };
obj2.footer = { paddingHorizontal: 16 };
obj2.button = { marginBottom: 8 };
let obj6 = { borderRadius: nativeDefault.radii.sm, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
obj2.keepText = { textAlign: "center", paddingVertical: 8, color: nativeDefault.colors.TEXT_SUBTLE };
let closure_9 = createStyles.createStyles(obj2);
let obj8 = { DOWNGRADE: 0, [0]: "DOWNGRADE", CANCEL: 1, [1]: "CANCEL" };
const size = fn(2);
let result = size.fileFinishedImporting("modules/premium/native/PremiumPlanWhatYouLoseActionSheet.tsx");

export default function PremiumPlanWhatYouLoseActionSheet(arg0) {
  ({ mode, onContinue: require, subscription } = arg0);
  let premiumTypeFromSubscription;
  const tmp = closure_9();
  premiumTypeFromSubscription = require("PremiumUtils").getPremiumTypeFromSubscription(subscription);
  const analyticsLocations = subscription(premiumTypeFromSubscription[9])().analyticsLocations;
  let obj = require("PremiumUtils");
  const whatYouLoseProfileTier1Source = require("WhatYouLoseProfileTier1").useWhatYouLoseProfileTier1Source();
  subscription(premiumTypeFromSubscription[11])(null != premiumTypeFromSubscription, "Expected premium type");
  items = [premiumTypeFromSubscription, whatYouLoseProfileTier1Source];
  const memo = whatYouLoseProfileTier1Source.useMemo(() => {
    if (PremiumTypes.TIER_0 === premiumTypeFromSubscription) {
      const obj2 = { image: null, text: null };
      const obj3 = { Image: WhatYouLoseEmojisImage.WhatYouLoseEmojisImage };
      obj2.image = metroImportDefault(RemoteImage, obj3);
      const intl7 = util.intl;
      obj2.text = intl7.format(util.t["0hUHi6"], {});
      items = [obj2];
      const obj4 = { image: null, text: null };
      const obj5 = { Image: WhatYouLoseUploadsImage.WhatYouLoseUploadsImage };
      obj4.image = metroImportDefault(RemoteImage, obj5);
      const intl8 = util.intl;
      obj4.text = intl8.format(util.t.wFWO6D, {});
      items[1] = obj4;
      return items;
    } else if (PremiumTypes.TIER_1 === premiumTypeFromSubscription) {
      const obj6 = { image: null, text: null };
      const obj7 = { source: whatYouLoseProfileTier1Source };
      obj6.image = metroImportDefault(FastImageDefault, obj7);
      const intl4 = util.intl;
      obj6.text = intl4.format(util.t.xCaYwE, {});
      const items1 = [obj6, ,];
      obj8 = { image: null, text: null };
      const obj9 = { Image: WhatYouLoseHdVideoImage.WhatYouLoseHdVideoImage };
      obj8.image = metroImportDefault(RemoteImage, obj9);
      const intl5 = util.intl;
      obj8.text = intl5.format(util.t.wK04T1, {});
      items1[1] = obj8;
      const obj10 = { image: null, text: null };
      const obj11 = { Image: WhatYouLoseBoostImage.WhatYouLoseBoostImage };
      obj10.image = metroImportDefault(RemoteImage, obj11);
      const intl6 = util.intl;
      obj10.text = intl6.format(util.t.K4Hv69, {});
      items1[2] = obj10;
      return items1;
    } else if (PremiumTypes.TIER_2 === premiumTypeFromSubscription) {
      const obj = { image: null, text: null };
      const obj12 = { Image: WhatYouLoseProfileImage.WhatYouLoseProfileImage };
      obj.image = metroImportDefault(RemoteImage, obj12);
      const intl = util.intl;
      obj.text = intl.format(util.t["gpqr+n"], {});
      const items2 = [obj, ,];
      const obj13 = { image: null, text: null };
      const obj14 = { Image: WhatYouLoseBoostImage.WhatYouLoseBoostImage };
      obj13.image = metroImportDefault(RemoteImage, obj14);
      const intl2 = util.intl;
      obj13.text = intl2.format(util.t.wRxEDW, {});
      items2[1] = obj13;
      const obj15 = { image: null, text: null };
      const obj16 = { Image: WhatYouLoseHdVideoImage.WhatYouLoseHdVideoImage };
      obj15.image = metroImportDefault(RemoteImage, obj16);
      const intl3 = util.intl;
      obj15.text = intl3.format(util.t["4WZ7T2"], {});
      items2[2] = obj15;
      return items2;
    } else {
      return [];
    }
  }, items);
  let items1 = [
    closure_7(subscription(premiumTypeFromSubscription[21]), { premiumType: premiumTypeFromSubscription }),
    ,
  ];
  let obj3 = { style: tmp.body, children: null };
  let obj4 = { variant: "heading-xl/semibold", style: tmp.title, children: null };
  if (mode === obj8.CANCEL) {
    let intl2 = require("util").intl;
    let stringResult = intl2.string(require("util").t.PWq8TL);
  } else {
    let intl = require("util").intl;
    stringResult = intl.string(require("util").t["7VcWW0"]);
  }
  obj4.children = stringResult;
  let items2 = [closure_7(require("Text/Text").Text, obj4), ,];
  let obj5 = { variant: "body-md/medium", style: tmp.subtitle, children: null };
  if (mode === obj8.CANCEL) {
    let intl4 = require("util").intl;
    let obj6 = {
      subscriptionName: require("PremiumUtils").getPremiumTypeDisplayName(premiumTypeFromSubscription, true),
    };
    let formatResult = intl4.format(require("util").t.jh5mUz, obj6);
    const tmp2Result = require("PremiumUtils");
  } else {
    let intl3 = require("util").intl;
    let obj7 = {
      subscriptionName: require("PremiumUtils").getPremiumTypeDisplayName(premiumTypeFromSubscription, true),
    };
    formatResult = intl3.format(require("util").t.Qk34Ik, obj7);
    const tmp2Result2 = require("PremiumUtils");
  }
  obj8 = { children: null };
  obj5.children = formatResult;
  items2[1] = closure_7(require("Text/Text").Text, obj5);
  items2[2] = memo.map((item, index) => {
    const merged = Object.assign(item);
    return closure_1_7(WhatYouLoseItem, {}, index);
  });
  obj3.children = items2;
  items1[1] = closure_8(View, obj3);
  let obj9 = { style: tmp.footer, children: null };
  let obj10 = { style: tmp.button, children: null };
  let obj11 = { text: null, grow: true, onPress: null };
  let intl5 = require("util").intl;
  obj11.text = intl5.string(require("util").t["3PatSz"]);
  obj11.onPress = function onPress() {
    closure_1_0(PremiumAnalyticsUtils.STEP_ANALYTICS_NAMES[PremiumAnalyticsUtils.CancellationFlowSteps.WHAT_YOU_LOSE]);
    ActionSheetActionCreatorsDefault.hideActionSheet();
  };
  obj10.children = closure_7(require("components/Button/Button").Button, obj11);
  const items3 = [closure_7(View, obj10)];
  let obj12 = {
    variant: "body-sm/medium",
    style: tmp.keepText,
    onPress: function onCloseWithTracking() {
      const obj = PremiumAnalyticsUtils;
      const result = obj.trackPremiumSubscriptionCancellationFlowStep({
        subscription,
        analyticsLocations,
        fromStep: PremiumAnalyticsUtils.STEP_ANALYTICS_NAMES[PremiumAnalyticsUtils.CancellationFlowSteps.WHAT_YOU_LOSE],
        toStep: null,
      });
      const obj2 = {
        subscription,
        analyticsLocations,
        fromStep: PremiumAnalyticsUtils.STEP_ANALYTICS_NAMES[PremiumAnalyticsUtils.CancellationFlowSteps.WHAT_YOU_LOSE],
        toStep: null,
      };
      ActionSheetActionCreatorsDefault.hideActionSheet();
    },
    children: null,
  };
  let intl6 = require("util").intl;
  obj12.children = intl6.string(require("util").t.rzVN6j);
  items3[1] = closure_7(require("Text/Text").Text, obj12);
  obj9.children = items3;
  items1[2] = closure_8(View, obj9);
  obj8.children = items1;
  return closure_8(require("Sheet/BottomSheet").BottomSheet, obj8);
}
export const WhatYouLoseMode = obj8;
