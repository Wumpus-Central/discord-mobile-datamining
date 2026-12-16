// discord_app/modules/user_profile/native/ReorderUtils.tsx
import _slicedToArray from "../../../../_runtime/metro/00032__.js";

let items = [
  {
    code: "(function moveItem_ReorderUtilsTsx1(items,fromIndex,toIndex){if(fromIndex===toIndex||fromIndex<0||fromIndex>=items.length){return items;}const next=[...items];const[moved]=next.splice(fromIndex,1);next.splice(Math.min(Math.max(toIndex,0),next.length),0,moved);return next;})",
  },
];
[tmp2] = items;
function moveItem(gameIds, index, clampResult) {
  if (index !== clampResult) {
    if (index >= 0) {
      if (index < gameIds.length) {
        items = [];
        HermesBuiltin.arraySpread(gameIds, 0);
        const _Math = Math;
        const _Math2 = Math;
        items.splice(Math.min(Math.max(clampResult, 0), items.length), 0, _slicedToArray(items.splice(index, 1), 1)[0]);
        return items;
      }
    }
  }
  return gameIds;
}
moveItem.__workletHash = 16247380168414;
moveItem.__initData = tmp2;
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_profile/native/ReorderUtils.tsx");

export { moveItem };
