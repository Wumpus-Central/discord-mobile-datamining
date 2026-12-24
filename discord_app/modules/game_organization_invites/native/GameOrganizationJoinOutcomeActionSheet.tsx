// discord_app/modules/game_organization_invites/native/GameOrganizationJoinOutcomeActionSheet.tsx
import discord_common_AnalyticsUtils from "../../../../discord_common/js/packages/analytics-utils/AnalyticsUtils.tsx";
import ActionSheetActionCreatorsDefault from "../../action_sheet/native/ActionSheetActionCreators.tsx";
import components_Button_Button from "../../../design/components/Button/native/Button.native.tsx";
import BottomSheetTitleHeader from "../../../design/components/Sheet/native/BottomSheetTitleHeader.native.tsx";
import PromoSheet from "../../../design/components/Sheet/native/PromoSheet.native.tsx";
import useResolvedGameOrganizationInviteDefault from "../useResolvedGameOrganizationInvite.tsx";
import useTrackGameOrganizationInviteJoinImpressionDefault from "../useTrackGameOrganizationInviteJoinImpression.tsx";
import useGameOrganizationJoinOutcomeDefault from "../useGameOrganizationJoinOutcome.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
function hideSheet() {
  ActionSheetActionCreatorsDefault.hideActionSheet(React4);
}
const GameOrganizationInviteConstants = fn(12014);
({ GameOrganizationInviteJoinImpressionSteps: c3, GAME_ORGANIZATION_JOIN_OUTCOME_ACTION_SHEET_KEY: closure_4 } =
  GameOrganizationInviteConstants);
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/game_organization_invites/native/GameOrganizationJoinOutcomeActionSheet.tsx",
);

export default function GameOrganizationJoinOutcomeActionSheet(arg0) {
  ({ code, result } = arg0);
  ({ cta, title, subtitle } = useGameOrganizationJoinOutcomeDefault(code, result, hideSheet));
  const tmp = useGameOrganizationJoinOutcomeDefault(code, result, hideSheet);
  const obj = {
    invite: useResolvedGameOrganizationInviteDefault(code),
    step: constants.OUTCOME,
    type: null,
    result: null,
  };
  const tmp2 = useResolvedGameOrganizationInviteDefault(code);
  obj.type = discord_common_AnalyticsUtils.ImpressionTypes.HALFSHEET;
  obj.result = result;
  useTrackGameOrganizationInviteJoinImpressionDefault(obj);
  const obj2 = {
    header: jsx(BottomSheetTitleHeader.BottomSheetTitleHeader, { title: null }),
    title,
    description: subtitle,
    actions: jsx(components_Button_Button.Button, { text: cta.text, size: "lg", onPress: cta.action }),
  };
  return jsx(PromoSheet.PromoSheet, {
    header: jsx(BottomSheetTitleHeader.BottomSheetTitleHeader, { title: null }),
    title,
    description: subtitle,
    actions: jsx(components_Button_Button.Button, { text: cta.text, size: "lg", onPress: cta.action }),
  });
}
