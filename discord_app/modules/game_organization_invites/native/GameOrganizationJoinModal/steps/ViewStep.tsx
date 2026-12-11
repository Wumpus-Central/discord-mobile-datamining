// discord_app/modules/game_organization_invites/native/GameOrganizationJoinModal/steps/ViewStep.tsx
import _slicedToArray from "../../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

const require = fn;
const constants = fn(11555).GameOrganizationInviteJoinImpressionSteps;
let closure_6 = fn(12327).GameOrganizationJoinScenes;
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
  let id;
  const obj = require("useNavigation");
  if (tmp4 != null) {
    id = tmp4.application.id;
  }
  const tmp5 = selectedCharacterId(found[7]);
  const obj2 = { invite: tmp4, step: constants.VIEW, type: null };
  const tmp5Result = selectedCharacterId(found[7])(id);
  obj2.type = require("discord_common/AnalyticsUtils").ImpressionTypes.MODAL;
  selectedCharacterId(found[8])(obj2);
  const tmp3Result = selectedCharacterId(found[8]);
  const data = require("useGameOrganizationCharacterEligibilityFetch").useGameOrganizationCharacterEligibilityFetch(
    code,
  ).data;
  const tmp10 = _slicedToArray(noop.useState(null), 2);
  selectedCharacterId = tmp10[0];
  found = undefined;
  if (data != null) {
    found = data.find((id) => id.id === first);
  }
  let tmp13 = null;
  if (null != tmp4) {
    const obj3 = { children: null };
    const obj4 = { children: null };
    const obj5 = { spacing: tmp3(tmp2[14]).space.PX_48, children: null };
    const obj6 = { invite: tmp4 };
    items = [closure_7(tmp3(tmp2[15]), obj6)];
    const obj7 = { characters: data, selectedCharacterId, onSelect: tmp10[1], displayNoun: tmp5Result.displayNoun };
    items[1] = closure_7(tmp3(tmp2[16]), obj7);
    obj5.children = items;
    obj4.children = closure_8(tmp(tmp2[13]).Stack, obj5);
    const items1 = [closure_7(tmp(tmp2[12]).ModalContent, obj4)];
    const obj8 = { children: null };
    const obj9 = { text: null, size: "lg", disabled: null, onPress: null };
    const intl = tmp(tmp2[19]).intl;
    obj9.text = intl.string(tmp(tmp2[19]).t["3PatSz"]);
    obj9.disabled = null == found;
    obj9.onPress = function onPress() {
      return navigation.navigate(constants.ACCEPT, { character: found });
    };
    obj8.children = closure_7(tmp(tmp2[18]).Button, obj9);
    items1[1] = closure_7(tmp(tmp2[17]).ModalFooter, obj8);
    obj3.children = items1;
    tmp13 = closure_8(tmp(tmp2[11]).ModalScreen, obj3);
  }
  return tmp13;
}
