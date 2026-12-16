// === Module 12527: GameOrganizationLinkUnavailableActionSheet ===

// Module 12527 (GameOrganizationLinkUnavailableActionSheet)
import jsxProd from "jsxProd" /* 21 */;
import util from "util" /* 1114 */;
import _modDef2693 from "module_2693" /* 2693 */;
import BottomSheetTitleHeader from "BottomSheetTitleHeader" /* 7722 */;
import PromoSheet from "PromoSheet" /* 10885 */;
import size from "module_2" /* 2 */;

const jsx = jsxProd.jsx;
const result = size.fileFinishedImporting("modules/game_organizations/native/GameOrganizationLinkUnavailableActionSheet.tsx");

export default function GameOrganizationLinkUnavailableActionSheet(arg0) {
  ({ gameName, status } = arg0);
  const obj = { header: jsx(BottomSheetTitleHeader.BottomSheetTitleHeader, { title: null }), title: null, description: null };
  const intl = util.intl;
  obj.title = intl.string(util.t.R0RpRX);
  let formatToPlainStringResult;
  if ("link_unavailable" === status) {
    const intl2 = util.intl;
    const obj2 = { gameName };
    formatToPlainStringResult = intl2.formatToPlainString(_modDef2693.yoPvEj, obj2);
  }
  obj.description = formatToPlainStringResult;
  return jsx(PromoSheet.PromoSheet, { header: jsx(BottomSheetTitleHeader.BottomSheetTitleHeader, { title: null }), title: null, description: null });
};