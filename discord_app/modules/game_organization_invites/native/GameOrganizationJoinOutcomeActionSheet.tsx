// === Module 12098: GameOrganizationJoinOutcomeActionSheet ===

// Module 12098 (GameOrganizationJoinOutcomeActionSheet)
import discord_common_AnalyticsUtils from "discord_common/AnalyticsUtils" /* 1265 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5581 */;
import components_Button_Button from "components/Button/Button" /* 5686 */;
import BottomSheetTitleHeader from "BottomSheetTitleHeader" /* 7554 */;
import PromoSheet from "PromoSheet" /* 10579 */;
import useResolvedGameOrganizationInviteDefault from "useResolvedGameOrganizationInvite" /* 12079 */;
import useTrackGameOrganizationInviteJoinImpressionDefault from "useTrackGameOrganizationInviteJoinImpression" /* 12080 */;
import useGameOrganizationJoinOutcomeDefault from "useGameOrganizationJoinOutcome" /* 12091 */;
import noop from "module_19" /* 19 */;

require = fn;
function hideSheet() {
  ActionSheetActionCreatorsDefault.hideActionSheet(React4);
}
const GameOrganizationInviteConstants = fn(11333);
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