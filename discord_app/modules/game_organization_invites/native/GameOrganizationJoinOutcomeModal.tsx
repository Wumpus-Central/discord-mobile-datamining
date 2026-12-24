// discord_app/modules/game_organization_invites/native/GameOrganizationJoinOutcomeModal.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import Stack_Stack from "../../../design/components/Stack/native/Stack.native.tsx";
import Text_Text from "../../../design/components/Text/native/Text.tsx";
import components_Button_Button from "../../../design/components/Button/native/Button.native.tsx";
import ModalActionCreatorsDefault from "../../../actions/ModalActionCreators.tsx";
import NavigatorHeader from "../../../design/components/Navigator/native/NavigatorHeader.native.tsx";
import ModalScreen from "../../../design/components/Modal/native/ModalScreen.native.tsx";
import ModalContent from "../../../design/components/Modal/native/ModalContent.native.tsx";
import useResolvedGameOrganizationInviteDefault from "../useResolvedGameOrganizationInvite.tsx";
import useTrackGameOrganizationInviteJoinImpressionDefault from "../useTrackGameOrganizationInviteJoinImpression.tsx";
import ModalFooter from "../../../design/components/Modal/native/ModalFooter.native.tsx";
import useGameOrganizationJoinOutcomeDefault from "../useGameOrganizationJoinOutcome.tsx";
import HighFiveSpotIllustration from "../../../design/components/mana-assets/native/generated/HighFiveSpotIllustration.native.tsx";
import GameOrganizationJoinOutcomeChecklistDefault from "GameOrganizationJoinOutcomeChecklist.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
function closeGameOrganizationJoinOutcomeModal() {
  ModalActionCreatorsDefault.popWithKey(hasOwnProperty);
}
function GameOrganizationJoinOutcomeScreen(arg0) {
  ({ code, result } = arg0);
  const tmp = closure_9();
  const tmp4 = useGameOrganizationJoinOutcomeDefault(code, result, closeGameOrganizationJoinOutcomeModal);
  ({ rows, cta, isWaitingForGuild } = tmp4);
  const obj = { spacing: nativeDefault.space.PX_48, children: null };
  items = [
    timestampProducer(View, {
      style: tmp.graphic,
      accessibilityElementsHidden: true,
      importantForAccessibility: "no-hide-descendants",
      children: timestampProducer(HighFiveSpotIllustration.HighFiveSpotIllustration, { height: 140 }),
    }),
  ];
  const obj3 = { spacing: nativeDefault.space.PX_24, children: null };
  const items1 = [
    timestampProducer(Text_Text.Text, {
      variant: "heading-xl/semibold",
      style: tmp.text,
      accessibilityRole: "header",
      children: tmp4.title,
    }),
  ];
  let tmp7Result = null;
  if (null != rows) {
    const obj5 = { rows };
    tmp7Result = timestampProducer(GameOrganizationJoinOutcomeChecklistDefault, obj5);
  }
  const obj6 = { children: null };
  const obj7 = { children: null };
  items1[1] = tmp7Result;
  obj3.children = items1;
  items[1] = metroImportDefault(Stack_Stack.Stack, obj3);
  obj.children = items;
  obj7.children = metroImportDefault(Stack_Stack.Stack, obj);
  const items2 = [timestampProducer(ModalContent.ModalContent, obj7)];
  const obj8 = {
    children: timestampProducer(components_Button_Button.Button, {
      text: cta.text,
      size: "lg",
      onPress: cta.action,
      disabled: isWaitingForGuild,
      loading: isWaitingForGuild,
    }),
  };
  items2[1] = timestampProducer(ModalFooter.ModalFooter, obj8);
  obj6.children = items2;
  return metroImportDefault(ModalScreen.ModalScreen, obj6);
}
const View = fn(17).View;
const GameOrganizationInviteConstants = fn(12014);
({ GameOrganizationInviteJoinImpressionSteps: closure_4, GAME_ORGANIZATION_JOIN_OUTCOME_MODAL_KEY: hasOwnProperty } =
  GameOrganizationInviteConstants);
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
const constants2 = { OUTCOME: "OUTCOME" };
const createStyles = fn(5398);
let closure_9 = createStyles.createStyles({ graphic: { alignItems: "center" }, text: { textAlign: "center" } });
const size = fn(2);
let result = size.fileFinishedImporting(
  "modules/game_organization_invites/native/GameOrganizationJoinOutcomeModal.tsx",
);

export default function GameOrganizationJoinOutcomeModal(code) {
  code = code.code;
  const result = code.result;
  importDefault = result;
  let obj = {
    invite: useResolvedGameOrganizationInviteDefault(code),
    step: constants.OUTCOME,
    type: null,
    result: null,
  };
  const tmp = useResolvedGameOrganizationInviteDefault(code);
  obj.type = code(1267).ImpressionTypes.MODAL;
  obj.result = result;
  useTrackGameOrganizationInviteJoinImpressionDefault(obj);
  items = [code, result];
  const navigatorScreens = code(7534).useNavigatorScreens(() => {
    const obj = {};
    const obj2 = {
      headerLeft: NavigatorHeader.getHeaderCloseButton(closeGameOrganizationJoinOutcomeModal),
      headerTitle() {
        return null;
      },
      render() {
        return closure_2_6(GameOrganizationJoinOutcomeScreen, { code, result });
      },
    };
    obj[constants.OUTCOME] = obj2;
    return obj;
  }, items);
  return closure_6(code(12629).Modal, {
    screens: navigatorScreens,
    initialRouteName: constants2.OUTCOME,
    gradientColor: "purple",
  });
}
