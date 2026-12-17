// discord_app/modules/game_organizations/native/GameOrganizationGenericErrorActionSheet.tsx
import jsxProd from "../../../../_runtime/react/00021_jsxProd.js";
import util from "../../../intl/index.native.tsx";
import _modDef2698 from "../GameOrganizations.messages.js";
import ActionSheetActionCreatorsDefault from "../../action_sheet/native/ActionSheetActionCreators.tsx";
import components_Button_Button from "../../../design/components/Button/native/Button.native.tsx";
import BottomSheetTitleHeader from "../../../design/components/Sheet/native/BottomSheetTitleHeader.native.tsx";
import PromoSheet from "../../../design/components/Sheet/native/PromoSheet.native.tsx";
import GameOrganizationsConstants from "../GameOrganizationsConstants.tsx";
import getGameOrganizationServerErrorMessageDefault from "../getGameOrganizationServerErrorMessage.tsx";
import size from "../../../../_runtime/metro/00002__.js";

let closure_3 = GameOrganizationsConstants.GAME_ORGANIZATION_GENERIC_ERROR_ACTION_SHEET_KEY;
const jsx = jsxProd.jsx;
const result = size.fileFinishedImporting(
  "modules/game_organizations/native/GameOrganizationGenericErrorActionSheet.tsx",
);

export default function GameOrganizationGenericErrorActionSheet(error) {
  const obj = {
    header: jsx(BottomSheetTitleHeader.BottomSheetTitleHeader, { title: null }),
    title: null,
    description: null,
    actions: null,
  };
  const intl = util.intl;
  obj.title = intl.string(_modDef2698["qt/+EX"]);
  let stringResult = getGameOrganizationServerErrorMessageDefault(error.error);
  if (stringResult == null) {
    const intl2 = util.intl;
    stringResult = intl2.string(util.t.ZUEGFn);
  }
  obj.description = stringResult;
  const obj2 = { text: null, size: "lg", onPress: null };
  const intl3 = util.intl;
  obj2.text = intl3.string(util.t.cpT0Cq);
  obj2.onPress = function onPress() {
    return ActionSheetActionCreatorsDefault.hideActionSheet(closure_1_3);
  };
  obj.actions = jsx(components_Button_Button.Button, { text: null, size: "lg", onPress: null });
  return jsx(PromoSheet.PromoSheet, {
    header: jsx(BottomSheetTitleHeader.BottomSheetTitleHeader, { title: null }),
    title: null,
    description: null,
    actions: null,
  });
}
