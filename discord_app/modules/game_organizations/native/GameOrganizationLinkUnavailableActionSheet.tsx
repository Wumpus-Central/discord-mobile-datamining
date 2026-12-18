// discord_app/modules/game_organizations/native/GameOrganizationLinkUnavailableActionSheet.tsx
import jsxProd from "../../../../_runtime/react/00021_jsxProd.js";
import util from "../../../intl/index.native.tsx";
import _modDef2704 from "../../game_organization_invites/GameOrganizationInvitesUntranslated.messages.js";
import BottomSheetTitleHeader from "../../../design/components/Sheet/native/BottomSheetTitleHeader.native.tsx";
import PromoSheet from "../../../design/components/Sheet/native/PromoSheet.native.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const jsx = jsxProd.jsx;
const result = size.fileFinishedImporting(
  "modules/game_organizations/native/GameOrganizationLinkUnavailableActionSheet.tsx",
);

export default function GameOrganizationLinkUnavailableActionSheet(arg0) {
  ({ gameName, status } = arg0);
  const obj = {
    header: jsx(BottomSheetTitleHeader.BottomSheetTitleHeader, { title: null }),
    title: null,
    description: null,
  };
  const intl = util.intl;
  obj.title = intl.string(util.t.R0RpRX);
  let formatToPlainStringResult;
  if ("link_unavailable" === status) {
    const intl2 = util.intl;
    const obj2 = { gameName };
    formatToPlainStringResult = intl2.formatToPlainString(_modDef2704.yoPvEj, obj2);
  }
  obj.description = formatToPlainStringResult;
  return jsx(PromoSheet.PromoSheet, {
    header: jsx(BottomSheetTitleHeader.BottomSheetTitleHeader, { title: null }),
    title: null,
    description: null,
  });
}
