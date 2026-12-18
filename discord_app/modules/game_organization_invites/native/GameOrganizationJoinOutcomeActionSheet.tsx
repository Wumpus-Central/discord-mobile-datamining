// === Module 12549: GameOrganizationJoinOutcomeActionSheet ===

// Module 12549 (GameOrganizationJoinOutcomeActionSheet)
import discord_common_AnalyticsUtils from "discord_common/AnalyticsUtils" /* 1267 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5764 */;
import components_Button_Button from "components/Button/Button" /* 5869 */;
import BottomSheetTitleHeader from "BottomSheetTitleHeader" /* 7747 */;
import PromoSheet from "PromoSheet" /* 10916 */;
import useResolvedGameOrganizationInviteDefault from "useResolvedGameOrganizationInvite" /* 12529 */;
import useTrackGameOrganizationInviteJoinImpressionDefault from "useTrackGameOrganizationInviteJoinImpression" /* 12531 */;
import useGameOrganizationJoinOutcomeDefault from "useGameOrganizationJoinOutcome" /* 12542 */;
import noop from "module_19" /* 19 */;

require = fn;
function hideSheet() {
  ActionSheetActionCreatorsDefault.hideActionSheet(React4);
}
const GameOrganizationInviteConstants = fn(11698);
({ GameOrganizationInviteJoinImpressionSteps: c3, GAME_ORGANIZATION_JOIN_OUTCOME_ACTION_SHEET_KEY: closure_4 } = GameOrganizationInviteConstants);
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/game_organization_invites/native/GameOrganizationJoinOutcomeActionSheet.tsx");

export default function GameOrganizationJoinOutcomeActionSheet(code) {
  code = code.code;
  ({ cta, title, subtitle } = useGameOrganizationJoinOutcomeDefault(code, code.result, hideSheet));
  const tmp = useGameOrganizationJoinOutcomeDefault(code, code.result, hideSheet);
  const obj = { invite: useResolvedGameOrganizationInviteDefault(code), step: constants.OUTCOME, type: null };
  const tmp2 = useResolvedGameOrganizationInviteDefault(code);
  obj.type = discord_common_AnalyticsUtils.ImpressionTypes.HALFSHEET;
  useTrackGameOrganizationInviteJoinImpressionDefault(obj);
  const obj2 = { header: jsx(BottomSheetTitleHeader.BottomSheetTitleHeader, { title: null }), title, description: subtitle, actions: jsx(components_Button_Button.Button, { text: cta.text, size: "lg", onPress: cta.action }) };
  return jsx(PromoSheet.PromoSheet, { header: jsx(BottomSheetTitleHeader.BottomSheetTitleHeader, { title: null }), title, description: subtitle, actions: jsx(components_Button_Button.Button, { text: cta.text, size: "lg", onPress: cta.action }) });
};