// discord_app/modules/game_organizations/native/LinkGameOrganizationModal/steps/SelectChannelsStep.tsx
import _modDef2695 from "../../../GameOrganizations.messages.js";
import useGameOrganizationApplicationConfigDefault from "../../../useGameOrganizationApplicationConfig.tsx";
import LinkGameOrganizationStepHeaderDefault from "../LinkGameOrganizationStepHeader.tsx";
import noop from "../../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

const require = fn;
const LinkGameOrganizationModalConstants = fn(20952);
({ LinkGameOrganizationScenes: c3, closeLinkGameOrganizationModal: closure_4 } = LinkGameOrganizationModalConstants);
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/game_organizations/native/LinkGameOrganizationModal/steps/SelectChannelsStep.tsx",
);

export function SelectChannelsStep(game) {
  game = game.game;
  _require = undefined;
  _require = require("useNavigation").useNavigation();
  const obj = require("useNavigation");
  const obj2 = { children: null };
  const obj3 = { children: null };
  const obj4 = { title: null, subtitle: null };
  const tmp = useGameOrganizationApplicationConfigDefault;
  const intl = require("util").intl;
  obj4.title = intl.formatToPlainString(_modDef2695["z/blIz"], {
    displayNoun: tmp(game.getOfficialApplicationId()).displayNoun,
  });
  const intl2 = require("util").intl;
  obj4.subtitle = intl2.string(_modDef2695.KHLp70);
  obj3.children = closure_5(LinkGameOrganizationStepHeaderDefault, obj4);
  items = [closure_5(require("ModalContent").ModalContent, obj3)];
  const obj5 = { children: null };
  const obj6 = { children: null };
  const obj7 = { text: null, size: "lg", onPress: null };
  const intl3 = require("util").intl;
  obj7.text = intl3.string(require("util").t["3PatSz"]);
  obj7.onPress = function onPress() {
    return navigation.navigate(constants.REVIEW);
  };
  const items1 = [closure_5(require("components/Button/Button").Button, obj7)];
  const obj8 = { text: null, size: "lg", variant: "secondary", onPress: null };
  const intl4 = require("util").intl;
  obj8.text = intl4.string(require("util").t["ETE/oC"]);
  obj8.onPress = onPress;
  items1[1] = closure_5(require("components/Button/Button").Button, obj8);
  obj6.children = items1;
  obj5.children = closure_6(require("ButtonGroup").ButtonGroup, obj6);
  items[1] = closure_5(require("ModalFooter").ModalFooter, obj5);
  obj2.children = items;
  return closure_6(require("ModalScreen").ModalScreen, obj2);
}
