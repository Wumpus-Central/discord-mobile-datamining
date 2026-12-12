// discord_app/modules/orbs_arcade/native/OrbsArcadeSheetActions.tsx
import ActionSheetActionCreatorsDefault from "../../action_sheet/native/ActionSheetActionCreators.tsx";
import openOrbsArcadeSheets from "openOrbsArcadeSheets.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
const jsxProd = fn(21);
({ jsx: c3, jsxs: closure_4 } = jsxProd);
const createStyles = fn(5244);
let closure_5 = createStyles.createStyles({ buttonGroup: { paddingVertical: 0 } });
let obj2 = { PLAY: "PLAY", CLAIM: "CLAIM" };
let obj3 = { CLOSE: "CLOSE", HOW_TO_PLAY: "HOW_TO_PLAY" };
const size = fn(2);
const result = size.fileFinishedImporting("modules/orbs_arcade/native/OrbsArcadeSheetActions.tsx");

export default function OrbsArcadeSheetActions(sheetKey) {
  ({ game, primaryAction } = sheetKey);
  if (primaryAction === undefined) {
    primaryAction = obj2.PLAY;
  }
  ({ secondaryAction, surface } = sheetKey);
  ({ location: _location, direction, style } = sheetKey);
  sheetKey = sheetKey.sheetKey;
  if (obj3.CLOSE === secondaryAction) {
    obj2 = { text: null, onPress: null };
    const intl2 = game(surface[3]).intl;
    obj2.text = intl2.string(game(surface[3]).t.cpT0Cq);
    obj2.onPress = function onPress() {
      return ActionSheetActionCreatorsDefault.hideActionSheet(sheetKey);
    };
    let tmp7 = obj2;
  } else if (tmp3.HOW_TO_PLAY === secondaryAction) {
    let tmp4 = null;
    if (null != game.instructions) {
      tmp4 = null;
      if ("" !== game.instructions) {
        const obj = { text: null, onPress: null };
        const intl = game(surface[3]).intl;
        obj.text = intl.string(game(surface[3]).t["uz4M/z"]);
        obj.onPress = function onPress() {
          return openOrbsArcadeSheets.openOrbsArcadeInfoSheet(game.id, surface);
        };
        tmp4 = obj;
      }
    }
    tmp7 = tmp4;
  }
  obj3 = { direction, size: "lg", style: null, children: null };
  items = [closure_5().buttonGroup, style];
  obj3.style = items;
  if (primaryAction === obj2.CLAIM) {
    const obj4 = { game, size: "lg" };
    let tmp14 = closure_3(sheetKey(surface[7]), obj4);
  } else {
    tmp14 = null;
    if (primaryAction === tmp13.PLAY) {
      const obj5 = { game, size: "lg", location: _location, surface };
      tmp14 = closure_3(sheetKey(surface[8]), obj5);
    }
  }
  const items1 = [tmp14];
  let tmp19 = null;
  if (null != tmp7) {
    ({ text: obj6.text, onPress: obj6.onPress } = tmp7);
    tmp19 = closure_3(game(surface[9]).Button, {
      grow: true,
      size: "lg",
      variant: "secondary",
      text: null,
      onPress: null,
    });
    const obj11 = { grow: true, size: "lg", variant: "secondary", text: null, onPress: null };
  }
  items1[1] = tmp19;
  obj3.children = items1;
  return closure_4(game(surface[6]).ButtonGroup, obj3);
}
export const OrbsArcadeSheetPrimaryAction = obj2;
export const OrbsArcadeSheetSecondaryAction = obj3;
