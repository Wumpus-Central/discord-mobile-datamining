// === Module 21133: NoLinkableGameOrganizationsScreen ===

// Module 21133 (NoLinkableGameOrganizationsScreen)
import util from "util" /* 1114 */;
import _modDef2771 from "module_2771" /* 2771 */;
import components_Button_Button from "components/Button/Button" /* 5939 */;
import ModalScreen from "ModalScreen" /* 8217 */;
import ModalContent from "ModalContent" /* 8219 */;
import useGameOrganizationApplicationConfigDefault from "useGameOrganizationApplicationConfig" /* 12783 */;
import ModalFooter from "ModalFooter" /* 12793 */;
import LinkGameOrganizationStepHeaderDefault from "LinkGameOrganizationStepHeader" /* 21134 */;
import noop from "module_19" /* 19 */;

require = fn;
const onPress = fn(21132).closeLinkGameOrganizationModal;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
const size = fn(2);
const result = size.fileFinishedImporting("modules/game_organizations/native/LinkGameOrganizationModal/NoLinkableGameOrganizationsScreen.tsx");

export default function NoLinkableGameOrganizationsScreen(game) {
  game = game.game;
  const displayNoun = useGameOrganizationApplicationConfigDefault(game.getOfficialApplicationId()).displayNoun;
  const obj = { children: null };
  const obj2 = { children: null };
  const obj3 = { title: null, subtitle: null };
  const intl = util.intl;
  obj3.title = intl.formatToPlainString(_modDef2771.Jua0d6, { displayNoun });
  const intl2 = util.intl;
  obj3.subtitle = intl2.formatToPlainString(_modDef2771["uJQ/fg"], { displayNoun, gameName: game.name });
  obj2.children = React4(LinkGameOrganizationStepHeaderDefault, obj3);
  items = [React4(ModalContent.ModalContent, obj2), ];
  const obj5 = { children: null };
  const obj6 = { text: null, size: "lg", onPress: null };
  const intl3 = util.intl;
  obj6.text = intl3.string(util.t["NX+WJN"]);
  obj6.onPress = onPress;
  obj5.children = React4(components_Button_Button.Button, obj6);
  items[1] = React4(ModalFooter.ModalFooter, obj5);
  obj.children = items;
  return hasOwnProperty(ModalScreen.ModalScreen, obj);
};