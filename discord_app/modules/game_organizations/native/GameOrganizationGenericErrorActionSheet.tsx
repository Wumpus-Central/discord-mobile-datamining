// === Module 21008: GameOrganizationGenericErrorActionSheet ===

// Module 21008 (GameOrganizationGenericErrorActionSheet)
import jsxProd from "jsxProd" /* 21 */;
import util from "util" /* 1114 */;
import _modDef2708 from "module_2708" /* 2708 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import components_Button_Button from "components/Button/Button" /* 5841 */;
import BottomSheetTitleHeader from "BottomSheetTitleHeader" /* 7719 */;
import PromoSheet from "PromoSheet" /* 10889 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 20983 */;
import getGameOrganizationServerErrorMessageDefault from "getGameOrganizationServerErrorMessage" /* 21009 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationsConstants.GAME_ORGANIZATION_GENERIC_ERROR_ACTION_SHEET_KEY;
const jsx = jsxProd.jsx;
const result = size.fileFinishedImporting("modules/game_organizations/native/GameOrganizationGenericErrorActionSheet.tsx");

export default function GameOrganizationGenericErrorActionSheet(error) {
  const obj = { header: jsx(BottomSheetTitleHeader.BottomSheetTitleHeader, { title: null }), title: null, description: null, actions: null };
  const intl = util.intl;
  obj.title = intl.string(_modDef2708["qt/+EX"]);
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
  return jsx(PromoSheet.PromoSheet, { header: jsx(BottomSheetTitleHeader.BottomSheetTitleHeader, { title: null }), title: null, description: null, actions: null });
};