// discord_app/modules/game_organizations/native/LinkGameOrganizationModal/steps/SelectOrganizationStep.tsx
import nativeDefault from "../../../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef2771 from "../../../GameOrganizations.messages.js";
import useGameOrganizationApplicationConfigDefault from "../../../useGameOrganizationApplicationConfig.tsx";
import LinkGameOrganizationStepHeaderDefault from "../LinkGameOrganizationStepHeader.tsx";
import LinkableGameOrganizationListDefault from "../LinkableGameOrganizationList.tsx";
import getLinkGameOrganizationSteps from "../../../getLinkGameOrganizationSteps.tsx";
import noop from "../../../../../../_runtime/metro/00019__.js";

require = fn;
const LinkGameOrganizationStep = fn(21131).LinkGameOrganizationStep;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/game_organizations/native/LinkGameOrganizationModal/steps/SelectOrganizationStep.tsx",
);

export function SelectOrganizationStep(arg0) {
  ({ game, selectedGameOrganization } = arg0);
  ({ gameOrganizations, onSelectGameOrganization } = arg0);
  importDefault = selectedGameOrganization(1509).useNavigation();
  let obj = selectedGameOrganization(1509);
  const displayNoun = useGameOrganizationApplicationConfigDefault(game.getOfficialApplicationId()).displayNoun;
  const obj2 = { spacing: nativeDefault.space.PX_32, children: null };
  const obj3 = { title: null, subtitle: null };
  const intl = selectedGameOrganization(1114).intl;
  obj3.title = intl.formatToPlainString(_modDef2771.GdDUCS, { displayNoun });
  const intl2 = selectedGameOrganization(1114).intl;
  obj3.subtitle = intl2.formatToPlainString(_modDef2771.mI9ID5, { displayNoun, gameName: game.name });
  items = [closure_4(LinkGameOrganizationStepHeaderDefault, obj3)];
  const obj5 = { gameOrganizations, selectedGameOrganizationId: null, onSelect: null, displayNoun: null };
  let id;
  const obj4 = { displayNoun, gameName: game.name };
  if (selectedGameOrganization != null) {
    id = selectedGameOrganization.id;
  }
  if (id == null) {
    id = null;
  }
  const obj6 = { children: null };
  const obj7 = { children: null };
  obj5.selectedGameOrganizationId = id;
  obj5.onSelect = onSelectGameOrganization;
  obj5.displayNoun = displayNoun;
  items[1] = closure_4(LinkableGameOrganizationListDefault, obj5);
  obj2.children = items;
  obj7.children = closure_5(selectedGameOrganization(5924).Stack, obj2);
  const items1 = [closure_4(selectedGameOrganization(8219).ModalContent, obj7)];
  const obj8 = { children: null };
  const obj9 = { text: null, size: "lg", disabled: null, onPress: null };
  const intl3 = selectedGameOrganization(1114).intl;
  obj9.text = intl3.string(selectedGameOrganization(1114).t["3PatSz"]);
  obj9.disabled = null == selectedGameOrganization;
  obj9.onPress = function onPress() {
    if (null != selectedGameOrganization) {
      const navigate = navigation.navigate;
      if (obj.hasSelectChannelsStep(tmp)) {
        navigate(LinkGameOrganizationStep.SELECT_CHANNELS);
      } else {
        navigate(LinkGameOrganizationStep.REVIEW);
      }
      obj = getLinkGameOrganizationSteps;
    }
  };
  obj8.children = closure_4(selectedGameOrganization(5939).Button, obj9);
  items1[1] = closure_4(selectedGameOrganization(12793).ModalFooter, obj8);
  obj6.children = items1;
  return closure_5(selectedGameOrganization(8217).ModalScreen, obj6);
}
