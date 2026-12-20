// === Module 16271: CheckpointTestingActionSheet ===

// Module 16271 (CheckpointTestingActionSheet)
import util from "util" /* 1114 */;
import _modDef3652 from "module_3652" /* 3652 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import TableRowGroup from "TableRowGroup" /* 7015 */;
import BottomSheetTitleHeader from "BottomSheetTitleHeader" /* 7719 */;
import ActionSheet from "ActionSheet" /* 7776 */;
import TableSwitchRow from "TableSwitchRow" /* 7779 */;
import CheckpointMitigationOverrideStore from "CheckpointMitigationOverrideStore" /* 16272 */;
import CheckpointTestingOptions from "CheckpointTestingOptions" /* 16274 */;
import jsxProd from "jsxProd" /* 21 */;
import size from "module_2" /* 2 */;

function handleNoCharacterChange(isNoCharacter) {
  closure_3.setState({ isNoCharacter });
}
function handleCompactAssetsChange(isCompactAssets) {
  closure_3.setState({ isCompactAssets });
}
function CheckpointMitigationOverrides() {
  const tmp = closure_3((isNoCharacter) => isNoCharacter.isNoCharacter);
  const intl = util.intl;
  const tmp2 = closure_3((isCompactAssets) => isCompactAssets.isCompactAssets);
  const intl2 = util.intl;
  const stringResult = intl.string(_modDef3652.kXGgZf);
  const intl3 = util.intl;
  const stringResult1 = intl2.string(_modDef3652.FbmMyu);
  const obj = { title: stringResult, hasIcons: false, children: null };
  items = [React4(TableSwitchRow.TableSwitchRow, { label: stringResult1, value: tmp, onValueChange: handleNoCharacterChange }), ];
  const obj2 = { label: stringResult1, value: tmp, onValueChange: handleNoCharacterChange };
  const stringResult2 = intl3.string(_modDef3652.j5X4PU);
  items[1] = React4(TableSwitchRow.TableSwitchRow, { label: intl3.string(_modDef3652.j5X4PU), value: tmp2, onValueChange: handleCompactAssetsChange });
  obj.children = items;
  return hasOwnProperty(TableRowGroup.TableRowGroup, obj);
}
let closure_3 = CheckpointMitigationOverrideStore.useCheckpointMitigationOverrideStore;
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
const result = size.fileFinishedImporting("modules/checkpoint/testing/native/CheckpointTestingActionSheet.tsx");

export default function CheckpointTestingActionSheet(mode) {
  mode = mode.mode;
  const checkpointTestingOptions = CheckpointTestingOptions.getCheckpointTestingOptions(mode);
  let intl = util.intl;
  const obj2 = { header: null, children: null };
  const obj3 = { title: null };
  let intl2 = util.intl;
  obj3.title = intl2.string(_modDef3652["9dS734"]);
  obj2.header = React4(BottomSheetTitleHeader.BottomSheetTitleHeader, obj3);
  let tmp5Result = "all" === mode;
  if (tmp5Result) {
    tmp5Result = React4(CheckpointMitigationOverrides, {});
  }
  items = [tmp5Result, ];
  let stringResult = intl.string(_modDef3652.r0B3ck);
  items[1] = React4(TableRowGroup.TableRowGroup, {
    title: intl.string(_modDef3652.r0B3ck),
    hasIcons: false,
    children: checkpointTestingOptions.map((label) => {
      const obj = { label: null, subLabel: null, onPress: null };
      const intl = label(1114).intl;
      obj.label = intl.string(label.label);
      let stringResult;
      if (null != label.description) {
        const intl2 = label(1114).intl;
        stringResult = intl2.string(label.description);
      }
      obj.subLabel = stringResult;
      obj.onPress = function onPress() {
        ActionSheetActionCreatorsDefault.hideActionSheet();
        label.action();
      };
      return closure_4(label(6924).TableRow, obj, label.id);
    })
  });
  obj2.children = items;
  return hasOwnProperty(ActionSheet.ActionSheet, obj2);
};