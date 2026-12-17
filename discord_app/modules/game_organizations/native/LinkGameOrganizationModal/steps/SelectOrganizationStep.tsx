// === Module 20986: SelectOrganizationStep ===

// Module 20986 (SelectOrganizationStep)
import nativeDefault from "native" /* 575 */;
import _modDef2698 from "module_2698" /* 2698 */;
import useGameOrganizationApplicationConfigDefault from "useGameOrganizationApplicationConfig" /* 12500 */;
import LinkGameOrganizationStepHeaderDefault from "LinkGameOrganizationStepHeader" /* 20983 */;
import getLinkGameOrganizationSteps from "getLinkGameOrganizationSteps" /* 20990 */;
import noop from "module_19" /* 19 */;

require = fn;
const LinkGameOrganizationStep = fn(20978).LinkGameOrganizationStep;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
const size = fn(2);
const result = size.fileFinishedImporting("modules/game_organizations/native/LinkGameOrganizationModal/steps/SelectOrganizationStep.tsx");

export function SelectOrganizationStep(arg0) {
  ({ game, error, selectedGameOrganization } = arg0);
  ({ gameOrganizations, onSelectGameOrganization } = arg0);
  importDefault = selectedGameOrganization(1508).useNavigation();
  let obj = selectedGameOrganization(1508);
  const displayNoun = useGameOrganizationApplicationConfigDefault(game.getOfficialApplicationId()).displayNoun;
  const obj2 = { spacing: nativeDefault.space.PX_32, children: null };
  const obj3 = { title: null, subtitle: null };
  const intl = selectedGameOrganization(1114).intl;
  obj3.title = intl.formatToPlainString(_modDef2698.GdDUCS, { displayNoun });
  let formatToPlainStringResult;
  if (null == error) {
    const intl2 = selectedGameOrganization(1114).intl;
    const obj4 = { displayNoun, gameName: game.name };
    formatToPlainStringResult = intl2.formatToPlainString(tmp3(2698).mI9ID5, obj4);
  }
  obj3.subtitle = formatToPlainStringResult;
  items = [closure_4(LinkGameOrganizationStepHeaderDefault, obj3), ];
  if (null != error) {
    if (error instanceof selectedGameOrganization(5999).APIError) {
      let anyErrorMessage = error.getAnyErrorMessage();
    } else {
      const intl3 = selectedGameOrganization(1114).intl;
      anyErrorMessage = intl3.string(selectedGameOrganization(1114).t["rTU7/z"]);
    }
    const obj5 = { type: "critical", role: "alert", message: anyErrorMessage };
    closure_4(selectedGameOrganization(8183).InlineNotice, obj5);
  } else {
    const obj6 = { gameOrganizations, selectedGameOrganizationId: null, onSelect: null, displayNoun: null };
    let id;
    if (selectedGameOrganization != null) {
      id = selectedGameOrganization.id;
    }
    if (id == null) {
      id = null;
    }
    obj6.selectedGameOrganizationId = id;
    obj6.onSelect = onSelectGameOrganization;
    obj6.displayNoun = displayNoun;
    const obj7 = { children: null };
    const obj8 = { children: null };
    items[1] = closure_4(tmp3(20987), obj6);
    obj2.children = items;
    obj8.children = closure_5(selectedGameOrganization(5845).Stack, obj2);
    const items1 = [closure_4(selectedGameOrganization(8130).ModalContent, obj8), ];
    const obj9 = { children: null };
    const obj10 = { text: null, size: "lg", disabled: null, onPress: null };
    const intl4 = selectedGameOrganization(1114).intl;
    obj10.text = intl4.string(selectedGameOrganization(1114).t["3PatSz"]);
    obj10.disabled = null == selectedGameOrganization;
    obj10.onPress = function onPress() {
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
    obj9.children = closure_4(selectedGameOrganization(5860).Button, obj10);
    items1[1] = closure_4(selectedGameOrganization(12508).ModalFooter, obj9);
    obj7.children = items1;
    return closure_5(selectedGameOrganization(8128).ModalScreen, obj7);
  }
}