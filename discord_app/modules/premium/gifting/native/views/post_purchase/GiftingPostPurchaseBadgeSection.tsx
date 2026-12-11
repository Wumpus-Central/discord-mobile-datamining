// discord_app/modules/premium/gifting/native/views/post_purchase/GiftingPostPurchaseBadgeSection.tsx
import nativeDefault from "../../../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../../../intl/index.native.tsx";
import _modDef2977 from "../../../GiftingBadge.messages.js";
import _modDef2983 from "../../../GiftingPostPurchase.messages.js";
import Text_Text from "../../../../../../design/components/Text/native/Text.tsx";
import components_Button_Button from "../../../../../../design/components/Button/native/Button.native.tsx";
import _modDef8649 from "../../../../../../../_runtime/metro/08649__.js";
import GiftingBadgeIconDefault from "../GiftingBadgeIcon.tsx";
import GiftingPostPurchaseSection from "GiftingPostPurchaseSection.tsx";
import useGiftingPostPurchaseBadge from "../../../hooks/useGiftingPostPurchaseBadge.tsx";
import _slicedToArray from "../../../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../../../_runtime/metro/00019__.js";

const GiftingPostPurchaseSectionDefault = GiftingPostPurchaseSection;

require = fn;
function TierConnector(arg0) {
  ({ fill, isHidden, isIncoming } = arg0);
  const tmp = closure_10();
  if (isHidden) {
    const obj2 = { style: tmp.connectorSpacer };
    let obj = obj2;
  } else {
    items = [tmp.connector];
    obj = { style: null, children: null };
    items[1] = isIncoming ? tmp.connectorIncoming : tmp.connectorOutgoing;
    obj.style = items;
    const obj3 = { style: null };
    const items1 = [tmp.connectorFill];
    const obj4 = { width: `${100 * fill}%` };
    items1[1] = obj4;
    obj3.style = items1;
    obj.children = React5(timestampProducer, obj3);
  }
  return React5(timestampProducer, obj);
}
function GiftingBadgeTier(tier) {
  tier = tier.tier;
  ({ tier: tier2, state, iconUrl } = tier);
  ({ a11yLabel, incomingFill, outgoingFill, isFirst, isLast } = tier);
  const tmp = closure_10();
  const intl = util.intl;
  const formatToPlainStringResult = intl.formatToPlainString(_modDef2977.QsbVMM, { count: closure_7(tier2) });
  const obj2 = {
    style: null,
    accessible: true,
    accessibilityLabel: "" + a11yLabel + ", " + formatToPlainStringResult,
    children: null,
  };
  items = [tmp.tier, { width: tier.width }];
  obj2.style = items;
  const obj3 = { style: tmp.tierTrack, children: null };
  const items1 = [React5(TierConnector, { fill: incomingFill, isHidden: isFirst, isIncoming: true }), ,];
  const items2 = [tmp.tierFrame, ,];
  const obj = { count: closure_7(tier2) };
  const tmp11 = state === useGiftingPostPurchaseBadge.TierState.LOCKED;
  items2[1] = state === useGiftingPostPurchaseBadge.TierState.CURRENT && tmp.tierFrameCurrent;
  let tierFrameLocked = tmp11;
  if (tmp11) {
    tierFrameLocked = tmp.tierFrameLocked;
  }
  const obj4 = { style: items2, children: null };
  items2[2] = tierFrameLocked;
  let tmp8Result = null != iconUrl;
  if (tmp8Result) {
    const obj5 = { icon: iconUrl, size: 42, style: null };
    let tierIconLocked;
    if (tmp11) {
      tierIconLocked = tmp.tierIconLocked;
    }
    obj5.style = tierIconLocked;
    tmp8Result = React5(GiftingBadgeIconDefault, obj5);
    const tmp4Result = GiftingBadgeIconDefault;
  }
  obj4.children = tmp8Result;
  items1[1] = React5(timestampProducer, obj4);
  items1[2] = React5(TierConnector, { fill: outgoingFill, isHidden: isLast, isIncoming: false });
  obj3.children = items1;
  const items3 = [React6(timestampProducer, obj3), ,];
  let str = "text-default";
  if (tmp11) {
    str = "text-muted";
  }
  items3[1] = React5(Text_Text.Text, {
    variant: "body-xs/semibold",
    color: str,
    style: tmp.tierLabel,
    lineClamp: 1,
    children: tier2.name,
  });
  let str2 = "text-subtle";
  if (tmp11) {
    str2 = "text-muted";
  }
  items3[2] = React5(Text_Text.Text, {
    variant: "body-xs/normal",
    color: str2,
    style: tmp.tierLabel,
    children: formatToPlainStringResult,
  });
  obj2.children = items3;
  return React6(timestampProducer, obj2);
}
function GiftingBadgeTierTrack(tiers) {
  tiers = tiers.tiers;
  first = undefined;
  dependencyMap = undefined;
  noop = undefined;
  c6 = undefined;
  const ref = noop.useRef(null);
  [first, dependencyMap] = noop.useState(0);
  const result = 90 * tiers.length;
  _slicedToArray = result;
  noop = tmp6;
  let num = 90;
  if (!(first > 0 && result > first)) {
    num = 90;
    if (0 !== first) {
      num = first / tiers.length;
    }
  }
  const findIndexResult = tiers.findIndex((state) => state.state === ref(13980).TierState.CURRENT);
  c6 = findIndexResult;
  items = [first > 0 && result > first, findIndexResult, first, result];
  const callback = obj.useCallback((nativeEvent) => {
    dependencyMap(nativeEvent.nativeEvent.layout.width);
  }, []);
  const effect = obj.useEffect(() => {
    let tmp = !closure_4;
    if (closure_4) {
      tmp = c6 < 0;
    }
    if (!tmp) {
      const current = ref.current;
      if (current != null) {
        const obj = { x: null, animated: false };
        const _Math = Math;
        const _Math2 = Math;
        obj.x = Math.min(Math.max(90 * (c6 + 0.5) - first / 2, 0), c3 - first);
        current.scrollTo(obj);
      }
    }
  }, items);
  const obj2 = {
    ref,
    horizontal: true,
    scrollEnabled: first > 0 && result > first,
    showsHorizontalScrollIndicator: false,
    contentContainerStyle: closure_10().tiers,
    accessibilityLabel: null,
    onLayout: null,
    children: null,
  };
  const intl = ref(1113).intl;
  obj2.accessibilityLabel = intl.string(first(2983)["6iMo+4"]);
  obj2.onLayout = callback;
  obj2.children = tiers.map((tier) => React5(GiftingBadgeTier, { tier, width: num }, tier.tier.key));
  return closure_8(num, obj2);
}
get_ActivityIndicator = fn(17);
({ ScrollView: hasOwnProperty, View: closure_6 } = get_ActivityIndicator);
let closure_7 = fn(8901).getSingleRequirementThreshold;
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9 } = jsxProd);
const createStyles = fn(5242);
let obj2 = {
  tiers: { flexGrow: 1, paddingVertical: nativeDefault.space.PX_12 },
  tier: { alignItems: "center" },
  tierTrack: null,
  connector: null,
  connectorIncoming: null,
  connectorOutgoing: null,
  connectorSpacer: null,
  connectorFill: null,
  tierFrame: null,
  tierFrameCurrent: null,
  tierFrameLocked: null,
  tierIconLocked: null,
  tierLabel: null,
  footer: null,
};
let obj3 = { flexGrow: 1, paddingVertical: nativeDefault.space.PX_12 };
obj2.tierTrack = {
  flexDirection: "row",
  alignItems: "center",
  alignSelf: "stretch",
  gap: nativeDefault.space.PX_4,
  marginBottom: nativeDefault.space.PX_4,
};
let obj4 = {
  flexDirection: "row",
  alignItems: "center",
  alignSelf: "stretch",
  gap: nativeDefault.space.PX_4,
  marginBottom: nativeDefault.space.PX_4,
};
obj2.connector = {
  flex: 1,
  height: 4,
  overflow: "hidden",
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_STRONG,
};
let obj5 = { flex: 1, height: 4, overflow: "hidden", backgroundColor: nativeDefault.colors.BACKGROUND_MOD_STRONG };
obj2.connectorIncoming = {
  borderTopRightRadius: nativeDefault.radii.round,
  borderBottomRightRadius: nativeDefault.radii.round,
};
const obj6 = { borderTopRightRadius: nativeDefault.radii.round, borderBottomRightRadius: nativeDefault.radii.round };
obj2.connectorOutgoing = {
  borderTopLeftRadius: nativeDefault.radii.round,
  borderBottomLeftRadius: nativeDefault.radii.round,
};
obj2.connectorSpacer = { flex: 1 };
const obj7 = { borderTopLeftRadius: nativeDefault.radii.round, borderBottomLeftRadius: nativeDefault.radii.round };
obj2.connectorFill = { height: "100%", backgroundColor: nativeDefault.colors.BACKGROUND_BRAND };
let size = {
  width: 60,
  height: 60,
  alignItems: "center",
  justifyContent: "center",
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_NORMAL,
};
obj2.tierFrame = size;
const obj8 = { height: "100%", backgroundColor: nativeDefault.colors.BACKGROUND_BRAND };
obj2.tierFrameCurrent = { borderWidth: 2, borderColor: nativeDefault.colors.BACKGROUND_BRAND };
let obj9 = { borderWidth: 2, borderColor: nativeDefault.colors.BACKGROUND_BRAND };
obj2.tierFrameLocked = {
  backgroundColor: "transparent",
  borderWidth: 1.5,
  borderStyle: "dashed",
  borderColor: nativeDefault.colors.BORDER_STRONG,
};
obj2.tierIconLocked = { opacity: 0.3 };
obj2.tierLabel = { textAlign: "center" };
const obj10 = {
  backgroundColor: "transparent",
  borderWidth: 1.5,
  borderStyle: "dashed",
  borderColor: nativeDefault.colors.BORDER_STRONG,
};
obj2.footer = { padding: nativeDefault.space.PX_12 };
let closure_10 = createStyles.createStyles(obj2);
size = fn(2);
let result = size.fileFinishedImporting(
  "modules/premium/gifting/native/views/post_purchase/GiftingPostPurchaseBadgeSection.tsx",
);

export default function GiftingPostPurchaseBadgeSection(isExpanded) {
  isExpanded = isExpanded.isExpanded;
  ({ badgeProgress, onToggle, onSendGift } = isExpanded);
  const tmp = closure_10();
  const giftingPostPurchaseBadge = useGiftingPostPurchaseBadge.useGiftingPostPurchaseBadge(badgeProgress);
  let tmp6Result = null;
  if (null != giftingPostPurchaseBadge) {
    const obj3 = {
      id: GiftingPostPurchaseSection.GiftingPostPurchaseSectionKey.BADGE,
      isExpanded,
      onToggle,
      title: null,
      subtitle: null,
      progress: null,
      children: null,
    };
    ({ title: obj2.title, subtitle: obj2.subtitle, progressRing: obj2.progress } = giftingPostPurchaseBadge);
    const obj4 = { tiers: giftingPostPurchaseBadge.tiers };
    items = [React5(GiftingBadgeTierTrack, obj4)];
    let tmp9Result = null != isExpanded;
    if (tmp9Result) {
      const obj5 = { style: tmp.footer, children: null };
      const obj9 = { variant: "primary", size: "sm", grow: true, icon: _modDef8649, text: null, onPress: null };
      const intl = util.intl;
      obj9.text = intl.string(_modDef2983.pDCIPB);
      obj9.onPress = onSendGift;
      obj5.children = React5(components_Button_Button.Button, obj9);
      tmp9Result = React5(timestampProducer, obj5);
    }
    items[1] = tmp9Result;
    obj3.children = items;
    tmp6Result = React6(GiftingPostPurchaseSectionDefault, obj3);
  }
  return tmp6Result;
}
