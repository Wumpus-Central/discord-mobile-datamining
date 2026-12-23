// discord_app/modules/user_settings/premium/native/PremiumFeaturesTable.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import native from "../../../../design/void/native.tsx";
import shared from "../../../../design/shared.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import LinearGradientDefault from "../../../../../_runtime/05950_LinearGradient.js";
import useThemeDefault from "../../../../hooks/useTheme.tsx";
import _modDef14531 from "../../../../../_runtime/metro/14531__.js";
import _modDef14532 from "../../../../../_runtime/metro/14532__.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
function CheckIcon() {
  const tmp3 = useThemeDefault();
  const unsafe_rawColors = nativeDefault.unsafe_rawColors;
  const isThemeDarkResult = shared.isThemeDark(tmp3);
  const tmp6 = shared.isThemeDark(tmp3) ? unsafe_rawColors.WHITE : unsafe_rawColors.PRIMARY_860;
  return closure_1_11(native.Icon, {
    source: _modDef14531,
    color: shared.isThemeDark(tmp3) ? unsafe_rawColors.WHITE : unsafe_rawColors.PRIMARY_860,
    size: native.IconSizes.SMALL,
  });
}
function CloseIcon() {
  const tmp = closure_16();
  return closure_1_11(native.Icon, { source: _modDef14532, style: closure_16().icon, size: native.IconSizes.SMALL });
}
function CellText(arg0) {
  ({ text, style } = arg0);
  return closure_1_11(Text_Text.Text, {
    style,
    variant: "body-md/medium",
    color: "mobile-text-heading-primary",
    children,
  });
}
function Row(withTopBorderRadius) {
  ({ column2, withBottomBorder } = withTopBorderRadius);
  ({ label, column1 } = withTopBorderRadius);
  if (withBottomBorder === undefined) {
    withBottomBorder = true;
  }
  let flag = withTopBorderRadius.withTopBorderRadius;
  if (flag === undefined) {
    flag = false;
  }
  let flag2 = withTopBorderRadius.withBottomBorderRadius;
  if (flag2 === undefined) {
    flag2 = false;
  }
  ({ highlightColumn1, disableHighlightColumn2 } = withTopBorderRadius);
  if (disableHighlightColumn2 === undefined) {
    disableHighlightColumn2 = false;
  }
  let str = withTopBorderRadius.variant;
  if (str === undefined) {
    str = "default";
  }
  let flag3 = withTopBorderRadius.disableAccessibility;
  if (flag3 === undefined) {
    flag3 = false;
  }
  ({ rowName, column1AccessibilityLabel, column2AccessibilityLabel, rowNumber } = withTopBorderRadius);
  const tmp = closure_14();
  const tmp2 = _slicedToArray(noop.useState(0), 2);
  closure_0 = tmp2[1];
  let num = 0;
  if (withBottomBorder) {
    num = 1;
  }
  let num2 = 0;
  if (flag) {
    num2 = 2;
  }
  let num3 = 0;
  if (flag2) {
    num3 = 2;
  }
  items = [tmp.row];
  if (withBottomBorder) {
    withBottomBorder = tmp.bottomBorder;
  }
  const obj = {
    style: items,
    onLayout(nativeEvent) {
      return closure_0(nativeEvent.nativeEvent.layout.height);
    },
    children: null,
  };
  items[1] = withBottomBorder;
  const obj2 = { style: null, accessible: !flag3, accessibilityLabel: rowName, children: label };
  const items1 = [,];
  ({ labelCell: arr2[0], cell: arr2[1] } = tmp);
  obj2.style = items1;
  const items2 = [closure_1_11(View, obj2), ,];
  const items3 = [, , , ,];
  ({ cell: arr4[0], dataCell: arr4[1] } = tmp);
  let themedHighlightedCell = highlightColumn1;
  if (highlightColumn1) {
    themedHighlightedCell = tmp.themedHighlightedCell;
  }
  items3[2] = themedHighlightedCell;
  let topBorderRadius = flag;
  if (flag) {
    topBorderRadius = tmp.topBorderRadius;
  }
  items3[3] = topBorderRadius;
  let bottomBorderRadius = flag2;
  if (flag2) {
    bottomBorderRadius = tmp.bottomBorderRadius;
  }
  const obj3 = { style: items3, accessibilityLabel: null, accessible: null, children: null };
  items3[4] = bottomBorderRadius;
  let formatToPlainStringResult;
  if (null != column1AccessibilityLabel) {
    const intl = util.intl;
    const intl2 = util.intl;
    const obj4 = {
      accessibilityLabel: column1AccessibilityLabel,
      rowNumber,
      rowName,
      columnNumber: 1,
      columnName: intl.string(util.t["t9uG/o"]),
    };
    formatToPlainStringResult = intl2.formatToPlainString(util.t.EZjXN3, obj4);
    const stringResult = intl.string(util.t["t9uG/o"]);
  }
  obj3.accessibilityLabel = formatToPlainStringResult;
  obj3.accessible = !flag3;
  obj3.children = column1;
  items2[1] = closure_1_11(View, obj3);
  if ("nitro_home" === str) {
    if (!highlightColumn1) {
      if (!disableHighlightColumn2) {
        let topBorderRadius2 = flag;
        if (flag) {
          topBorderRadius2 = tmp.topBorderRadius;
        }
        const items4 = [topBorderRadius2, , , , ,];
        let tmp10 = flag;
        if (flag) {
          const obj5 = { borderTopColor: rgba1846919305, borderTopWidth: 2 };
          tmp10 = obj5;
        }
        items4[1] = tmp10;
        let bottomBorderRadius2 = flag2;
        if (flag2) {
          bottomBorderRadius2 = tmp.bottomBorderRadius;
        }
        items4[2] = bottomBorderRadius2;
        let tmp12 = flag2;
        if (flag2) {
          const obj6 = { borderBottomColor: rgba1846919305, borderBottomWidth: 2 };
          tmp12 = obj6;
        }
        let obj7 = { style: null, accessibilityLabel: null, accessible: null, children: null };
        items4[3] = tmp12;
        items4[4] = tmp.nitroHomeHightlightedBorderLeftRight;
        items4[5] = { overflow: "hidden" };
        obj7.style = items4;
        let formatToPlainStringResult1;
        if (null != column2AccessibilityLabel) {
          const intl3 = util.intl;
          const intl4 = util.intl;
          const obj8 = {
            accessibilityLabel: column2AccessibilityLabel,
            rowNumber,
            rowName,
            columnNumber: 2,
            columnName: intl3.string(util.t.lG6a5x),
          };
          formatToPlainStringResult1 = intl4.formatToPlainString(util.t.EZjXN3, obj8);
          const stringResult1 = intl3.string(util.t.lG6a5x);
        }
        obj7.accessibilityLabel = formatToPlainStringResult1;
        obj7.accessible = !flag3;
        const sum = num + num2 + num3;
        const obj10 = { style: null, start: null, end: null, colors: null, children: null };
        const obj11 = { height: tmp2[0] - sum };
        const items5 = [obj11, tmp.dataCell];
        obj10.style = items5;
        ({ START: obj9.start, END: obj9.end } = HorizontalGradient);
        obj10.colors = ["rgba(133, 71, 198, 0.10)", "rgba(184, 69, 193, 0.10)", "rgba(171, 93, 138, 0.10)"];
        obj10.children = column2;
        obj7.children = closure_1_11(LinearGradientDefault, obj10);
      }
      items2[2] = closure_1_11(View, obj7);
      obj.children = items2;
      return application_id(View, obj);
    }
  }
  const items6 = [, , , ,];
  ({ cell: arr7[0], dataCell: arr7[1] } = tmp);
  let themedHighlightedCell2 = !highlightColumn1;
  if (!highlightColumn1) {
    themedHighlightedCell2 = !disableHighlightColumn2;
  }
  if (themedHighlightedCell2) {
    themedHighlightedCell2 = tmp.themedHighlightedCell;
  }
  items6[2] = themedHighlightedCell2;
  if (flag) {
    flag = tmp.topBorderRadius;
  }
  items6[3] = flag;
  if (flag2) {
    flag2 = tmp.bottomBorderRadius;
  }
  const obj12 = { style: items6, accessibilityLabel: null, accessible: null, children: null };
  items6[4] = flag2;
  let formatToPlainStringResult2;
  if (null != column2AccessibilityLabel) {
    const intl5 = util.intl;
    const intl6 = util.intl;
    const obj23 = {
      accessibilityLabel: column2AccessibilityLabel,
      rowNumber,
      rowName,
      columnNumber: 2,
      columnName: intl5.string(util.t.lG6a5x),
    };
    formatToPlainStringResult2 = intl6.formatToPlainString(util.t.EZjXN3, obj23);
    const stringResult2 = intl5.string(util.t.lG6a5x);
  }
  obj12.accessibilityLabel = formatToPlainStringResult2;
  obj12.accessible = !flag3;
  obj12.children = column2;
  obj7 = obj12;
}
const View = fn(17).View;
const HorizontalGradient = fn(1071).HorizontalGradient;
const PremiumConstants = fn(1394);
({
  NUM_FREE_GUILD_BOOSTS_WITH_PREMIUM: metroImportDefault,
  PRICE_PLACEHOLDER: closure_8,
  PremiumTypes: closure_9,
  SubscriptionPlans: closure_10,
} = PremiumConstants);
const jsxProd = fn(21);
({ jsx: closure_11, jsxs: closure_12 } = jsxProd);
let c13 = "rgba(184, 69, 193, 0.5)";
let createStyles = fn(5396);
let obj2 = {
  container: { display: "flex", flex: 1, width: "100%" },
  headerText: { textAlign: "center" },
  logo: { marginTop: 8, marginBottom: -6 },
  table: { marginTop: 16 },
  row: { display: "flex", flexDirection: "row" },
  bottomBorder: { borderBottomColor: "rgba(106, 116, 128, 0.24)", borderBottomWidth: 1 },
  topBorderRadius: { borderTopLeftRadius: nativeDefault.radii.sm, borderTopRightRadius: nativeDefault.radii.sm },
  bottomBorderRadius: null,
  cell: null,
  labelCell: null,
  dataCell: null,
  themedHighlightedCell: null,
  nitroHomeHightlightedBorderLeftRight: null,
  premiumGroupCard: null,
  priceContainer: null,
  priceText: null,
};
let obj3 = { borderTopLeftRadius: nativeDefault.radii.sm, borderTopRightRadius: nativeDefault.radii.sm };
obj2.bottomBorderRadius = {
  borderBottomLeftRadius: nativeDefault.radii.sm,
  borderBottomRightRadius: nativeDefault.radii.sm,
};
obj2.cell = { paddingVertical: 12 };
obj2.labelCell = { flex: 1, justifyContent: "flex-start" };
obj2.dataCell = { flexDirection: "row", justifyContent: "center", alignItems: "center", width: 82 };
let obj4 = { borderBottomLeftRadius: nativeDefault.radii.sm, borderBottomRightRadius: nativeDefault.radii.sm };
obj2.themedHighlightedCell = { backgroundColor: fn(6266).PREMIUM_FEATURES_TABLE_HIGHLIGHTED_CELL_BG };
obj2.nitroHomeHightlightedBorderLeftRight = {
  borderLeftColor: "rgba(184, 69, 193, 0.5)",
  borderLeftWidth: 2,
  borderRightColor: "rgba(184, 69, 193, 0.5)",
  borderRightWidth: 2,
};
obj2.premiumGroupCard = { marginTop: 16 };
obj2.priceContainer = { alignItems: "center" };
obj2.priceText = { textAlign: "center" };
let closure_14 = createStyles.createStyles(obj2);
createStyles = fn(5396);
let obj7 = { icon: null };
let obj5 = { backgroundColor: fn(6266).PREMIUM_FEATURES_TABLE_HIGHLIGHTED_CELL_BG };
obj7.icon = { tintColor: nativeDefault.colors.TEXT_MUTED };
let closure_16 = createStyles.createStyles(obj7);
let size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/premium/native/PremiumFeaturesTable.tsx");

export default function PremiumFeaturesTable(highlightNitroBasic) {
  let flag = highlightNitroBasic.highlightNitroBasic;
  if (flag === undefined) {
    flag = false;
  }
  let str = highlightNitroBasic.variant;
  if (str === undefined) {
    str = "default";
  }
  ({ titleOverride, isFractionalOnly, isPremiumGroup } = highlightNitroBasic);
  if (isPremiumGroup === undefined) {
    isPremiumGroup = false;
  }
  const premiumGroupRole = highlightNitroBasic.premiumGroupRole;
  const tmp = closure_14();
  closure_3 = tmp;
  const tmp3 = isPremiumGroup;
  const tmp4 = str(isPremiumGroup[9])();
  const tmp5 = str(isPremiumGroup[17])(closure_10.PREMIUM_MONTH_TIER_0);
  const tmp6 = str(isPremiumGroup[17])(closure_10.PREMIUM_MONTH_TIER_2);
  let priceString;
  if (tmp5 != null) {
    priceString = tmp5.priceString;
  }
  if (priceString == null) {
    priceString = closure_8;
  }
  let priceString1;
  if (tmp6 != null) {
    priceString1 = tmp6.priceString;
  }
  if (priceString1 == null) {
    priceString1 = closure_8;
  }
  const tmp9 = flag;
  const isEclairRaisedForViewer = flag(tmp3[18]).useIsEclairRaisedForViewer("PremiumFeaturesTable", {
    showEclairUploadLimit: true,
  });
  let obj = flag(tmp3[18]);
  const maxFileSizeForPremiumType = flag(tmp3[19]).getMaxFileSizeForPremiumType(closure_9.TIER_0, {
    isEclairUploadLimitRaised: isEclairRaisedForViewer,
  });
  const obj2 = flag(tmp3[19]);
  const maxFileSizeForPremiumType1 = flag(tmp3[19]).getMaxFileSizeForPremiumType(closure_9.TIER_2);
  const obj4 = {
    column1: null,
    column2: null,
    withBottomBorder: false,
    disableAccessibility: true,
    hidden: !isPremiumGroup,
  };
  const size = { style: tmp.logo, width: 48, height: 9 };
  obj4.column1 = closure_11(str(tmp3[20]), size);
  const size1 = { style: tmp.logo, width: 50, height: 9 };
  obj4.column2 = closure_11(str(tmp3[21]), size1);
  items = [obj4, , , , , , , , , ,];
  const obj5 = { accessible: true, accessibilityLabel: null, style: null, source: null };
  const obj3 = flag(tmp3[19]);
  const intl = flag(tmp3[15]).intl;
  obj5.accessibilityLabel = intl.string(flag(tmp3[15]).t["t9uG/o"]);
  obj5.style = tmp.logo;
  const tmp2Result = str(tmp3[22]);
  if (obj8.isThemeDark(tmp4)) {
    let tmp2Result4 = tmp2(tmp3[23]);
  } else {
    tmp2Result4 = tmp2(tmp3[24]);
  }
  const obj6 = {
    column1: closure_11(tmp2Result, obj5),
    column2: null,
    withBottomBorder: false,
    withTopBorderRadius: true,
    disableAccessibility: true,
    hidden: null,
  };
  obj5.source = tmp2Result4;
  const obj7 = { accessible: true, accessibilityLabel: null, style: null, source: null };
  obj8 = flag(tmp3[10]);
  const intl2 = tmp9(tmp3[15]).intl;
  obj7.accessibilityLabel = intl2.string(tmp9(tmp3[15]).t.lG6a5x);
  obj7.style = tmp.logo;
  const tmp2Result5 = str(tmp3[22]);
  if (tmp9Result.isThemeDark(tmp4)) {
    let tmp2Result6 = tmp2(tmp3[25]);
  } else {
    tmp2Result6 = tmp2(tmp3[26]);
  }
  obj7.source = tmp2Result6;
  obj6.column2 = closure_11(tmp2Result5, obj7);
  obj6.hidden = isPremiumGroup;
  items[1] = obj6;
  const obj9 = {
    label: null,
    rowName: null,
    column1: null,
    column1AccessibilityLabel: null,
    column2: null,
    column2AccessibilityLabel: null,
  };
  const obj10 = { text: null };
  const intl3 = tmp9(tmp3[15]).intl;
  obj10.text = intl3.string(tmp9(tmp3[15]).t.LkKGZ2);
  obj9.label = closure_11(CellText, obj10);
  const intl4 = tmp9(tmp3[15]).intl;
  obj9.rowName = intl4.string(tmp9(tmp3[15]).t.LkKGZ2);
  const obj11 = { style: tmp.priceContainer, children: null };
  const parts = priceString.split(/ (?=\()/g);
  obj11.children = parts.map((text) => closure_2_11(CellText, { text, style: closure_3.priceText }, text));
  obj9.column1 = closure_11(View, obj11);
  obj9.column1AccessibilityLabel = priceString;
  const obj12 = { style: tmp.priceContainer, children: null };
  const parts1 = priceString1.split(/ (?=\()/g);
  obj12.children = parts1.map((text) => closure_2_11(CellText, { text, style: closure_3.priceText }, text));
  obj9.column2 = closure_11(View, obj12);
  obj9.column2AccessibilityLabel = priceString1;
  items[2] = obj9;
  const obj13 = {
    label: null,
    rowName: null,
    column1: null,
    column1AccessibilityLabel: null,
    column2: null,
    column2AccessibilityLabel: null,
  };
  const obj14 = { text: null };
  const intl5 = tmp9(tmp3[15]).intl;
  obj14.text = intl5.string(tmp9(tmp3[15]).t.ORlUdL);
  obj13.label = closure_11(CellText, obj14);
  const intl6 = tmp9(tmp3[15]).intl;
  obj13.rowName = intl6.string(tmp9(tmp3[15]).t.ORlUdL);
  obj13.column1 = closure_11(CheckIcon, {});
  const intl7 = tmp9(tmp3[15]).intl;
  obj13.column1AccessibilityLabel = intl7.string(tmp9(tmp3[15]).t["tq+6t/"]);
  obj13.column2 = closure_11(CheckIcon, {});
  const intl8 = tmp9(tmp3[15]).intl;
  obj13.column2AccessibilityLabel = intl8.string(tmp9(tmp3[15]).t["tq+6t/"]);
  items[3] = obj13;
  const obj15 = {
    label: null,
    rowName: null,
    column1: null,
    column1AccessibilityLabel: null,
    column2: null,
    column2AccessibilityLabel: null,
  };
  const obj16 = { text: null };
  const intl9 = tmp9(tmp3[15]).intl;
  obj16.text = intl9.string(tmp9(tmp3[15]).t["ufhQC+"]);
  obj15.label = closure_11(CellText, obj16);
  const intl10 = tmp9(tmp3[15]).intl;
  obj15.rowName = intl10.string(tmp9(tmp3[15]).t["ufhQC+"]);
  if (isEclairRaisedForViewer) {
    const obj17 = { align: "center", spacing: tmp2(tmp3[7]).space.PX_4, children: null };
    const obj18 = {
      variant: "body-md/medium",
      color: "mobile-text-heading-primary",
      children: maxFileSizeForPremiumType,
    };
    const items1 = [closure_11(tmp9(tmp3[14]).Text, obj18), closure_11(tmp9(tmp3[28]).UploadLimitBetaBadge, {})];
    obj17.children = items1;
    let tmp13Result = closure_12(tmp9(tmp3[27]).Stack, obj17);
  } else {
    const obj19 = {
      variant: "body-md/medium",
      color: "mobile-text-heading-primary",
      children: maxFileSizeForPremiumType,
    };
    tmp13Result = closure_11(tmp9(tmp3[14]).Text, obj19);
  }
  obj15.column1 = tmp13Result;
  let combined = maxFileSizeForPremiumType;
  if (isEclairRaisedForViewer) {
    const intl11 = tmp9(tmp3[15]).intl;
    const _HermesInternal = HermesInternal;
    combined = "" + maxFileSizeForPremiumType + ", " + intl11.string(tmp9(tmp3[15]).t.oW0eUd);
  }
  obj15.column1AccessibilityLabel = combined;
  obj15.column2 = closure_11(tmp9(tmp3[14]).Text, {
    variant: "body-md/medium",
    color: "mobile-text-heading-primary",
    children: maxFileSizeForPremiumType1,
  });
  obj15.column2AccessibilityLabel = maxFileSizeForPremiumType1;
  items[4] = obj15;
  const obj20 = {
    label: null,
    rowName: null,
    column1: null,
    column1AccessibilityLabel: null,
    column2: null,
    column2AccessibilityLabel: null,
    hidden: null,
  };
  const obj21 = { text: null };
  const intl12 = tmp9(tmp3[15]).intl;
  obj21.text = intl12.string(tmp9(tmp3[15]).t["svn/YX"]);
  obj20.label = closure_11(CellText, obj21);
  const intl13 = tmp9(tmp3[15]).intl;
  obj20.rowName = intl13.string(tmp9(tmp3[15]).t["svn/YX"]);
  obj20.column1 = closure_11(CheckIcon, {});
  const intl14 = tmp9(tmp3[15]).intl;
  obj20.column1AccessibilityLabel = intl14.string(tmp9(tmp3[15]).t["tq+6t/"]);
  obj20.column2 = closure_11(CheckIcon, {});
  const intl15 = tmp9(tmp3[15]).intl;
  obj20.column2AccessibilityLabel = intl15.string(tmp9(tmp3[15]).t["tq+6t/"]);
  obj20.hidden = isFractionalOnly;
  items[5] = obj20;
  const obj22 = {
    label: null,
    rowName: null,
    column1: null,
    column1AccessibilityLabel: null,
    column2: null,
    column2AccessibilityLabel: null,
    hidden: null,
  };
  const obj23 = { text: null };
  const intl16 = tmp9(tmp3[15]).intl;
  obj23.text = intl16.formatToPlainString(tmp9(tmp3[15]).t.DbkNFj, { numBoosts });
  obj22.label = closure_11(CellText, obj23);
  const intl17 = tmp9(tmp3[15]).intl;
  obj22.rowName = intl17.formatToPlainString(tmp9(tmp3[15]).t.DbkNFj, { numBoosts });
  obj22.column1 = closure_11(CloseIcon, {});
  const intl18 = tmp9(tmp3[15]).intl;
  obj22.column1AccessibilityLabel = intl18.string(tmp9(tmp3[15]).t.l4qZrp);
  obj22.column2 = closure_11(CheckIcon, {});
  const intl19 = tmp9(tmp3[15]).intl;
  obj22.column2AccessibilityLabel = intl19.string(tmp9(tmp3[15]).t["tq+6t/"]);
  obj22.hidden = isFractionalOnly;
  items[6] = obj22;
  const obj26 = {
    label: null,
    rowName: null,
    column1: null,
    column1AccessibilityLabel: null,
    column2: null,
    column2AccessibilityLabel: null,
  };
  const obj27 = { text: null };
  const intl20 = tmp9(tmp3[15]).intl;
  obj27.text = intl20.string(tmp9(tmp3[15]).t["Gv/rQ6"]);
  obj26.label = closure_11(CellText, obj27);
  const intl21 = tmp9(tmp3[15]).intl;
  obj26.rowName = intl21.string(tmp9(tmp3[15]).t["Gv/rQ6"]);
  obj26.column1 = closure_11(CloseIcon, {});
  const intl22 = tmp9(tmp3[15]).intl;
  obj26.column1AccessibilityLabel = intl22.string(tmp9(tmp3[15]).t.l4qZrp);
  obj26.column2 = closure_11(CheckIcon, {});
  const intl23 = tmp9(tmp3[15]).intl;
  obj26.column2AccessibilityLabel = intl23.string(tmp9(tmp3[15]).t["tq+6t/"]);
  items[7] = obj26;
  const obj28 = {
    label: null,
    rowName: null,
    column1: null,
    column1AccessibilityLabel: null,
    column2: null,
    column2AccessibilityLabel: null,
  };
  const obj29 = { text: null };
  const intl24 = tmp9(tmp3[15]).intl;
  obj29.text = intl24.string(tmp9(tmp3[15]).t.myyAEr);
  obj28.label = closure_11(CellText, obj29);
  const intl25 = tmp9(tmp3[15]).intl;
  obj28.rowName = intl25.string(tmp9(tmp3[15]).t.myyAEr);
  obj28.column1 = closure_11(CloseIcon, {});
  const intl26 = tmp9(tmp3[15]).intl;
  obj28.column1AccessibilityLabel = intl26.string(tmp9(tmp3[15]).t.l4qZrp);
  obj28.column2 = closure_11(CheckIcon, {});
  const intl27 = tmp9(tmp3[15]).intl;
  obj28.column2AccessibilityLabel = intl27.string(tmp9(tmp3[15]).t["tq+6t/"]);
  items[8] = obj28;
  const obj30 = {
    label: null,
    rowName: null,
    column1: null,
    column1AccessibilityLabel: null,
    column2: null,
    column2AccessibilityLabel: null,
  };
  const obj31 = { text: null };
  const intl28 = tmp9(tmp3[15]).intl;
  obj31.text = intl28.string(tmp9(tmp3[15]).t.S6yQr8);
  obj30.label = closure_11(CellText, obj31);
  const intl29 = tmp9(tmp3[15]).intl;
  obj30.rowName = intl29.string(tmp9(tmp3[15]).t.S6yQr8);
  obj30.column1 = closure_11(CloseIcon, {});
  const intl30 = tmp9(tmp3[15]).intl;
  obj30.column1AccessibilityLabel = intl30.string(tmp9(tmp3[15]).t.l4qZrp);
  obj30.column2 = closure_11(CheckIcon, {});
  const intl31 = tmp9(tmp3[15]).intl;
  obj30.column2AccessibilityLabel = intl31.string(tmp9(tmp3[15]).t["tq+6t/"]);
  items[9] = obj30;
  items[10] = { withBottomBorder: false, withBottomBorderRadius: true, disableAccessibility: true };
  const found = items.filter((hidden) => null != hidden && !hidden.hidden);
  const obj32 = { style: null, onLayout: highlightNitroBasic.onLayout, children: null };
  const items2 = [tmp.container, highlightNitroBasic.style];
  obj32.style = items2;
  const obj33 = {
    style: tmp.headerText,
    variant: "heading-xl/semibold",
    color: "mobile-text-heading-primary",
    accessibilityRole: "header",
    children: null,
  };
  if (titleOverride == null) {
    const intl32 = tmp9(tmp3[15]).intl;
    titleOverride = intl32.string(tmp9(tmp3[15]).t.vLz3Zs);
  }
  obj33.children = titleOverride;
  const items3 = [closure_11(tmp9(tmp3[14]).Text, obj33), ,];
  if (isPremiumGroup) {
    isPremiumGroup = null != premiumGroupRole;
  }
  if (isPremiumGroup) {
    const obj34 = { style: tmp.premiumGroupCard, premiumGroupRole };
    isPremiumGroup = closure_11(tmp2(tmp3[29]), obj34);
  }
  items3[1] = isPremiumGroup;
  const obj24 = { numBoosts };
  const obj25 = { numBoosts };
  tmp9Result = tmp9(tmp3[10]);
  items3[2] = closure_11(View, {
    style: tmp.table,
    children: found.map((item, rowNumber) => {
      const obj = {};
      const merged = Object.assign(item);
      obj.highlightColumn1 = flag;
      obj.disableHighlightColumn2 = isPremiumGroup;
      obj.variant = str;
      obj.rowNumber = rowNumber;
      return closure_2_11(Row, obj, rowNumber);
    }),
  });
  obj32.children = items3;
  return closure_12(View, obj32);
}
