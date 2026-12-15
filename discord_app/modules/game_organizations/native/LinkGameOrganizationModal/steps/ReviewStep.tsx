// discord_app/modules/game_organizations/native/LinkGameOrganizationModal/steps/ReviewStep.tsx
import util from "../../../../../intl/index.native.tsx";
import _modDef2687 from "../../../GameOrganizations.messages.js";
import components_Button_Button from "../../../../../design/components/Button/native/Button.native.tsx";
import ModalScreen from "../../../../../design/components/Modal/native/ModalScreen.native.tsx";
import ModalContent from "../../../../../design/components/Modal/native/ModalContent.native.tsx";
import useGameOrganizationApplicationConfigDefault from "../../../useGameOrganizationApplicationConfig.tsx";
import ModalFooter from "../../../../../design/components/Modal/native/ModalFooter.native.tsx";
import LinkGameOrganizationStepHeaderDefault from "../LinkGameOrganizationStepHeader.tsx";
import noop from "../../../../../../_runtime/metro/00019__.js";

require = fn;
const onPress = fn(20927).closeLinkGameOrganizationModal;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/game_organizations/native/LinkGameOrganizationModal/steps/ReviewStep.tsx",
);

export function ReviewStep(game) {
  game = game.game;
  const obj = { children: null };
  const obj2 = { children: null };
  const obj3 = { title: null };
  const tmp = useGameOrganizationApplicationConfigDefault;
  const intl = util.intl;
  obj3.title = intl.string(_modDef2687["5Y95WX"]);
  obj2.children = React4(LinkGameOrganizationStepHeaderDefault, obj3);
  items = [React4(ModalContent.ModalContent, obj2)];
  const obj4 = { children: null };
  const obj5 = { text: null, size: "lg", onPress: null };
  const intl2 = util.intl;
  obj5.text = intl2.formatToPlainString(_modDef2687.PzMRNg, {
    displayNoun: tmp(game.getOfficialApplicationId()).displayNoun,
  });
  obj5.onPress = onPress;
  obj4.children = React4(components_Button_Button.Button, obj5);
  items[1] = React4(ModalFooter.ModalFooter, obj4);
  obj.children = items;
  return hasOwnProperty(ModalScreen.ModalScreen, obj);
}
