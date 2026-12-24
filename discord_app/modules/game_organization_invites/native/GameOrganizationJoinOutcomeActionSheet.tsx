// === Module 12804: GameOrganizationJoinOutcomeActionSheet ===

// Module 12804 (GameOrganizationJoinOutcomeActionSheet)
import discord_common_AnalyticsUtils from "discord_common/AnalyticsUtils" /* 1267 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import components_Button_Button from "components/Button/Button" /* 5939 */;
import BottomSheetTitleHeader from "BottomSheetTitleHeader" /* 7817 */;
import PromoSheet from "PromoSheet" /* 11007 */;
import useResolvedGameOrganizationInviteDefault from "useResolvedGameOrganizationInvite" /* 12782 */;
import useTrackGameOrganizationInviteJoinImpressionDefault from "useTrackGameOrganizationInviteJoinImpression" /* 12784 */;
import useGameOrganizationJoinOutcomeDefault from "useGameOrganizationJoinOutcome" /* 12797 */;
import noop from "module_19" /* 19 */;

require = fn;
function hideSheet() {
  ActionSheetActionCreatorsDefault.hideActionSheet(React4);
}
const GameOrganizationInviteConstants = fn(12014);
({ GameOrganizationInviteJoinImpressionSteps: c3, GAME_ORGANIZATION_JOIN_OUTCOME_ACTION_SHEET_KEY: closure_4 } = GameOrganizationInviteConstants);
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/game_organization_invites/native/GameOrganizationJoinOutcomeActionSheet.tsx");

export default function GameOrganizationJoinOutcomeActionSheet(arg0) {
  ({ code, result } = arg0);
  ({ cta, title, subtitle } = useGameOrganizationJoinOutcomeDefault(code, result, hideSheet));
  const tmp = useGameOrganizationJoinOutcomeDefault(code, result, hideSheet);
  const obj = { invite: useResolvedGameOrganizationInviteDefault(code), step: constants.OUTCOME, type: null, result: null };
  const tmp2 = useResolvedGameOrganizationInviteDefault(code);
  obj.type = discord_common_AnalyticsUtils.ImpressionTypes.HALFSHEET;
  obj.result = result;
  useTrackGameOrganizationInviteJoinImpressionDefault(obj);
  const obj2 = { header: jsx(BottomSheetTitleHeader.BottomSheetTitleHeader, { title: null }), title, description: subtitle, actions: jsx(components_Button_Button.Button, { text: cta.text, size: "lg", onPress: cta.action }) };
  return jsx(PromoSheet.PromoSheet, { header: jsx(BottomSheetTitleHeader.BottomSheetTitleHeader, { title: null }), title, description: subtitle, actions: jsx(components_Button_Button.Button, { text: cta.text, size: "lg", onPress: cta.action }) });
};