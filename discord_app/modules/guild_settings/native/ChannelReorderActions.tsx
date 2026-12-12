// discord_app/modules/guild_settings/native/ChannelReorderActions.tsx
import util from "../../../intl/index.native.tsx";
import asyncRequireImpl from "../../../../_runtime/02125_asyncRequireImpl.js";
import _modDef4991 from "ChannelReorder.messages.js";
import ActionSheetActionCreatorsDefault from "../../action_sheet/native/ActionSheetActionCreators.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/guild_settings/native/ChannelReorderActions.tsx");

export function getReorderOptions(reorderActions) {
  const obj = { name: "moveup", label: null, action: null };
  const intl = util.intl;
  obj.label = intl.string(util.t.Yl8E4h);
  obj.action = reorderActions.moveUp;
  items = [obj, ,];
  const obj2 = { name: "movedown", label: null, action: null };
  const intl2 = util.intl;
  obj2.label = intl2.string(util.t["5PbXSy"]);
  obj2.action = reorderActions.moveDown;
  items[1] = obj2;
  const obj3 = { name: "movetocategory", label: null, action: null };
  const intl3 = util.intl;
  obj3.label = intl3.string(_modDef4991.FINzph);
  obj3.action = reorderActions.moveToCategory;
  items[2] = obj3;
  return items.filter((action) => null != action.action);
}
export function getReorderAccessibilityProps(reorderActions) {
  const obj = { name: "moveup", label: null, action: null };
  const intl = util.intl;
  obj.label = intl.string(util.t.Yl8E4h);
  obj.action = reorderActions.moveUp;
  items = [obj, ,];
  const obj2 = { name: "movedown", label: null, action: null };
  const intl2 = util.intl;
  obj2.label = intl2.string(util.t["5PbXSy"]);
  obj2.action = reorderActions.moveDown;
  items[1] = obj2;
  const obj3 = { name: "movetocategory", label: null, action: null };
  const intl3 = util.intl;
  obj3.label = intl3.string(_modDef4991.FINzph);
  obj3.action = reorderActions.moveToCategory;
  items[2] = obj3;
  let found = items.filter((action) => null != action.action);
  const obj4 = {
    accessibilityActions: found.map((name) => ({ name: name.name, label: name.label })),
    accessibilityHint: null,
    onAccessibilityAction: null,
  };
  let joined;
  if (found.length > 0) {
    const intl4 = util.intl;
    const items1 = [intl4.string(util.t["4lAcxv"])];
    const intl5 = util.intl;
    items1[1] = intl5.string(util.t.X2x0MF);
    joined = items1.join(". ");
  }
  obj4.accessibilityHint = joined;
  obj4.onAccessibilityAction = function onAccessibilityAction(nativeEvent) {
    const actionName = nativeEvent.nativeEvent.actionName;
    found = found.find((name) => name.name === actionName);
    let actionResult;
    if (found != null) {
      const action = found.action;
      if (action != null) {
        actionResult = action();
      }
    }
    return actionResult;
  };
  return obj4;
}
export function openChannelReorderActionSheet(arg0) {
  ({ options, key } = arg0);
  ({ name, title, returnRef, onClose } = arg0);
  if (0 !== options.length) {
    const obj2 = { sheetKey: key, name, title, options, returnRef, onClose };
    ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(18441, dependencyMap.paths), key, obj2);
  }
}
