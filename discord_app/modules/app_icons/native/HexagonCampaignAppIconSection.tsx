// discord_app/modules/app_icons/native/HexagonCampaignAppIconSection.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import AppIconTypes from "../AppIconTypes.tsx";
import Text_Text from "../../../design/components/Text/native/Text.tsx";
import openHexagonCampaignLearnMore from "../../hexagon_campaign/native/openHexagonCampaignLearnMore.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
get_ActivityIndicator = fn(17);
({ Pressable: closure_4, View: hasOwnProperty } = get_ActivityIndicator);
const HexagonCampaignConstants = fn(5421);
({
  HEXAGON_CAMPAIGN_NON_PREMIUM_CUTOFF_AT_MS: closure_6,
  HEXAGON_CAMPAIGN_PREMIUM_CUTOFF_AT_MS: metroImportDefault,
  HexagonCampaignPerk: closure_8,
  HexagonCampaignPerkAvailability: closure_9,
} = HexagonCampaignConstants);
const jsxProd = fn(21);
({ jsx: closure_10, jsxs: closure_11 } = jsxProd);
const createStyles = fn(5396);
let obj2 = {
  section: { gap: nativeDefault.space.PX_8, padding: nativeDefault.space.PX_16, paddingBottom: 0 },
  header: null,
  row: null,
  icon: null,
  label: null,
  legal: null,
  learnMoreLinkUnderline: null,
};
let obj3 = { gap: nativeDefault.space.PX_8, padding: nativeDefault.space.PX_16, paddingBottom: 0 };
obj2.header = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
let obj4 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
obj2.row = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_12,
  paddingVertical: nativeDefault.space.PX_12,
  paddingLeft: nativeDefault.space.PX_12,
  paddingRight: nativeDefault.space.PX_16,
  borderWidth: 1,
  borderBottomWidth: 0,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  borderTopLeftRadius: nativeDefault.radii.lg,
  borderTopRightRadius: nativeDefault.radii.lg,
  overflow: "hidden",
};
let obj5 = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_12,
  paddingVertical: nativeDefault.space.PX_12,
  paddingLeft: nativeDefault.space.PX_12,
  paddingRight: nativeDefault.space.PX_16,
  borderWidth: 1,
  borderBottomWidth: 0,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  borderTopLeftRadius: nativeDefault.radii.lg,
  borderTopRightRadius: nativeDefault.radii.lg,
  overflow: "hidden",
};
obj2.icon = { borderRadius: nativeDefault.radii.md };
obj2.label = { flex: 1 };
let obj6 = { borderRadius: nativeDefault.radii.md };
obj2.legal = {
  paddingHorizontal: nativeDefault.space.PX_12,
  paddingVertical: nativeDefault.space.PX_8,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  borderBottomLeftRadius: nativeDefault.radii.lg,
  borderBottomRightRadius: nativeDefault.radii.lg,
};
obj2.learnMoreLinkUnderline = { textDecorationLine: "underline" };
let closure_12 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/app_icons/native/HexagonCampaignAppIconSection.tsx");

export default function HexagonCampaignAppIconSection(isPending) {
  let flag = isPending.isPending;
  if (flag === undefined) {
    flag = false;
  }
  const onSelect = isPending.onSelect;
  let alwaysShowLinkDecorations;
  const tmp = closure_12();
  importDefault = tmp;
  const hexagonCampaignPerkAvailability = onSelect(alwaysShowLinkDecorations[6]).useHexagonCampaignPerkAvailability(
    constants.APP_ICON,
    "HexagonCampaignAppIconSection",
  );
  const obj = onSelect(alwaysShowLinkDecorations[6]);
  const trackHexagonCampaignContentViewed = onSelect(alwaysShowLinkDecorations[7]).useTrackHexagonCampaignContentViewed(
    onSelect(alwaysShowLinkDecorations[8]).QuestContent.APP_ICON_SETTINGS,
    onSelect(alwaysShowLinkDecorations[7]).HexagonCampaignContentSurface.APP_ICON_PICKER,
    true,
  );
  const tmp7 = isPending.currentAppIcon === onSelect(alwaysShowLinkDecorations[9]).LimitedTimeAppIconIds.HEXAGON;
  const obj2 = onSelect(alwaysShowLinkDecorations[7]);
  const radioA11yNative = onSelect(alwaysShowLinkDecorations[10]).useRadioA11yNative({ selected: tmp7, busy: flag });
  const intl = onSelect(alwaysShowLinkDecorations[11]).intl;
  const stringResult = intl.string(require("../../hexagon_campaign/HexagonCampaign.messages.js").JC4Pii);
  const obj3 = onSelect(alwaysShowLinkDecorations[10]);
  const token = onSelect(alwaysShowLinkDecorations[13]).useToken(require("native").colors.WHITE);
  alwaysShowLinkDecorations = noop.useContext(
    onSelect(alwaysShowLinkDecorations[14]).AccessibilityPreferencesContext,
  ).alwaysShowLinkDecorations;
  const obj5 = { style: tmp.section, children: null };
  const obj6 = { style: tmp.header, children: null };
  const obj7 = { variant: "body-sm/semibold", color: "text-subtle", children: null };
  const intl2 = onSelect(alwaysShowLinkDecorations[11]).intl;
  obj7.children = intl2.string(require("../../hexagon_campaign/HexagonCampaign.messages.js")["2UCcmW"]);
  items = [closure_10(onSelect(alwaysShowLinkDecorations[15]).Text, obj7)];
  let tmp14Result = hexagonCampaignPerkAvailability !== constants2.LOCKED;
  if (tmp14Result) {
    const obj8 = { perk: constants.APP_ICON };
    tmp14Result = closure_10(tmp9(tmp3[16]), obj8);
  }
  items[1] = tmp14Result;
  obj6.children = items;
  const items1 = [closure_11(closure_5, obj6)];
  const obj9 = { theme: onSelect(alwaysShowLinkDecorations[18]).ThemeTypes.DARK, children: null };
  const obj10 = {
    onPress() {
      return onSelect(AppIconTypes.LimitedTimeAppIconIds.HEXAGON);
    },
    style: tmp.row,
  };
  const merged = Object.assign(radioA11yNative);
  obj10.accessibilityLabel = stringResult;
  const items2 = [closure_10(require("HexagonCampaignPromoGradient"), { angle: 164 }), , ,];
  const obj11 = { id: null, size: 48, style: null };
  const obj4 = onSelect(alwaysShowLinkDecorations[13]);
  obj11.id = onSelect(alwaysShowLinkDecorations[9]).LimitedTimeAppIconIds.HEXAGON;
  obj11.style = tmp.icon;
  items2[1] = closure_10(require("AppIcon"), obj11);
  items2[2] = closure_10(onSelect(alwaysShowLinkDecorations[15]).Text, {
    variant: "body-md/semibold",
    color: "text-strong",
    style: tmp.label,
    children: stringResult,
  });
  if (flag) {
    const obj13 = { size: "small", color: token };
    let tmp14Result2 = closure_10(tmp2(tmp3[21]).ActivityIndicator, obj13);
  } else {
    const obj14 = { selected: tmp7 };
    tmp14Result2 = closure_10(tmp2(tmp3[22]).FormRadio, obj14);
  }
  const obj15 = { children: null };
  items2[3] = tmp14Result2;
  obj10.children = items2;
  obj9.children = closure_11(closure_4, obj10);
  const items3 = [closure_10(onSelect(alwaysShowLinkDecorations[17]).ThemeContextProvider, obj9)];
  const obj16 = { style: tmp.legal, children: null };
  const obj17 = { variant: "body-xs/medium", color: "text-muted", children: null };
  const intl3 = tmp2(tmp3[11]).intl;
  obj17.children = intl3.format(require("../../hexagon_campaign/HexagonCampaign.messages.js").y2YmJv, {
    nonPremiumEndDate,
    premiumEndDate,
    learnMoreHook(children, arg1) {
      let prop;
      if (alwaysShowLinkDecorations) {
        prop = closure_1.learnMoreLinkUnderline;
      }
      return refs(
        Text_Text.Text,
        {
          variant: "body-xs/medium",
          color: "text-link",
          style: prop,
          accessibilityRole: "link",
          onPress: openHexagonCampaignLearnMore.openHexagonCampaignLearnMore,
          children,
        },
        arg1,
      );
    },
  });
  obj16.children = closure_10(onSelect(alwaysShowLinkDecorations[15]).Text, obj17);
  items3[1] = closure_10(closure_5, obj16);
  obj15.children = items3;
  items1[1] = closure_11(closure_5, obj15);
  obj5.children = items1;
  return closure_11(closure_5, obj5);
}
