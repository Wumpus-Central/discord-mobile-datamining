// discord_app/modules/conjure/project_groups/conjureProjectGroups.tsx
import conjureServerProject from "../server_workspace/conjureServerProject.tsx";
import conjureHomeProjectOrder from "../home/conjureHomeProjectOrder.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";

require = fn;
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/project_groups/conjureProjectGroups.tsx");

export function groupConjureProjects(arg0, stateFromStoresArray1, stateFromStores, arg3) {
  let conjureProjectRecordActivityAt = arg3;
  if (arg3 === undefined) {
    conjureProjectRecordActivityAt = conjureHomeProjectOrder.conjureProjectRecordActivityAt;
  }
  let map2;
  const personal = [];
  const collaborating = [];
  const map = new Map();
  new Map(
    stateFromStoresArray1.map((item, index) => {
      items = [item, index];
      return items;
    }),
  );
  const iter = arg0[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp6 = nextResult;
    let obj2 = conjureServerProject;
    let result = obj2.conjureServerProjectGuildId(nextResult);
    let tmp10 = result;
    if (null != result) {
      value = map.get(tmp10);
      let arr4 = value;
      if (null != value) {
        let arr = arr4.push(tmp6);
      } else {
        let items2 = [tmp6];
        let result1 = map.set(tmp10, items2);
      }
    } else {
      let arr3 = collaborating;
      if (tmp6.owner_user_id === stateFromStores) {
        arr3 = personal;
      }
      let arr2 = arr3.push(tmp6);
    }
    continue;
  }
  map2 = new Map();
  while (tmp22 !== undefined) {
    let tmp25 = _slicedToArray(tmp23, 2);
    [tmp26, tmp27] = tmp25;
    let num;
    if (map2 != null) {
      num = map2.get(tmp26);
    }
    if (num == null) {
      num = 0;
    }
    let tmp29 = num;
    for (const item10091 of tmp27) {
      let result2 = conjureProjectRecordActivityAt(item10091);
      if (result2 > tmp29) {
        tmp29 = result2;
      }
      continue;
    }
    let result3 = map2.set(tmp26, tmp29);
    continue;
  }
  const arr5 = Array.from(map, (arg0) => {
    [tmp, tmp2] = arg0;
    return { guildId, projects };
  });
  const sorted = arr5.sort((guildId, guildId2) => {
    let num = map2.get(guildId2.guildId);
    if (num == null) {
      num = 0;
    }
    let num2 = map2.get(guildId.guildId);
    if (num2 == null) {
      num2 = 0;
    }
    let diff = num - num2;
    if (0 === diff) {
      let length = map1.get(guildId.guildId);
      if (length == null) {
        length = stateFromStoresArray1.length;
      }
      let length2 = map1.get(guildId2.guildId);
      if (length2 == null) {
        length2 = stateFromStoresArray1.length;
      }
      diff = length - length2;
    }
    return diff;
  });
  return { personal, collaborating, servers: arr5 };
}
