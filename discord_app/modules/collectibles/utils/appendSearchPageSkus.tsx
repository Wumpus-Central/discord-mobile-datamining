// discord_app/modules/collectibles/utils/appendSearchPageSkus.tsx
import size from "../../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/collectibles/utils/appendSearchPageSkus.tsx");

export function appendSearchPageSkus(pageSkus, pageSkus2) {
  set = new Set(pageSkus);
  items = [];
  const iter = pageSkus2[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp2 = nextResult;
    if (!set.has(nextResult)) {
      let addResult = set.add(tmp2);
      let arr = items.push(tmp2);
    }
    continue;
  }
  let tmp6 = pageSkus;
  if (items.length > 0) {
    const items1 = [];
    HermesBuiltin.arraySpread(items, HermesBuiltin.arraySpread(pageSkus, 0));
    tmp6 = items1;
  }
  return tmp6;
}
