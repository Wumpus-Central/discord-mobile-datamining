// discord_app/modules/game_organization_invites/native/GameOrganizationJoinModal/steps/ViewStep.tsx
import _slicedToArray from "../../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

const require = fn;
const constants = fn(11498).GameOrganizationInviteJoinImpressionSteps;
let closure_6 = fn(12248).GameOrganizationJoinScenes;
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8 } = jsxProd);
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/game_organization_invites/native/GameOrganizationJoinModal/steps/ViewStep.tsx",
);

export function ViewStep(code) {
  code = code.code;
  _require = undefined;
  let selectedCharacterId;
  let found;
  _require = require("useNavigation").useNavigation();
  const tmp4 = selectedCharacterId(found[6])(code);
  const obj2 = { invite: tmp4, step: constants.VIEW, type: null };
  const obj = require("useNavigation");
  obj2.type = require("discord_common/AnalyticsUtils").ImpressionTypes.MODAL;
  selectedCharacterId(found[7])(obj2);
  const tmp5 = selectedCharacterId(found[7]);
  const data = require("useGameOrganizationCharacterEligibilityFetch").useGameOrganizationCharacterEligibilityFetch(
    code,
  ).data;
  const tmp7 = _slicedToArray(noop.useState(null), 2);
  selectedCharacterId = tmp7[0];
  found = undefined;
  if (data != null) {
    found = data.find((id) => id.id === first);
  }
  let tmp10 = null;
  if (null != tmp4) {
    const obj4 = { children: null };
    const obj5 = { children: null };
    const obj6 = { spacing: tmp3(tmp2[13]).space.PX_48, children: null };
    const obj7 = { invite: tmp4 };
    items = [closure_7(tmp3(tmp2[14]), obj7)];
    const obj8 = { characters: data, selectedCharacterId, onSelect: tmp7[1], displayNoun: tmp4.displayNoun };
    items[1] = closure_7(tmp3(tmp2[15]), obj8);
    obj6.children = items;
    obj5.children = closure_8(tmp(tmp2[12]).Stack, obj6);
    const items1 = [closure_7(tmp(tmp2[11]).ModalContent, obj5)];
    const obj9 = { children: null };
    const obj10 = { text: null, size: "lg", disabled: null, onPress: null };
    const intl = tmp(tmp2[18]).intl;
    obj10.text = intl.string(tmp(tmp2[18]).t["3PatSz"]);
    obj10.disabled = null == found;
    obj10.onPress = function onPress() {
      return navigation.navigate(constants.ACCEPT, { character: found });
    };
    obj9.children = closure_7(tmp(tmp2[17]).Button, obj10);
    items1[1] = closure_7(tmp(tmp2[16]).ModalFooter, obj9);
    obj4.children = items1;
    tmp10 = closure_8(tmp(tmp2[10]).ModalScreen, obj4);
  }
  return tmp10;
}
