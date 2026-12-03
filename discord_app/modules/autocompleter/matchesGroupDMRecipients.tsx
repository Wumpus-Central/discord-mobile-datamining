// discord_app/modules/autocompleter/matchesGroupDMRecipients.tsx
import size from "../../../_runtime/metro/00002__.js";

let result = size.fileFinishedImporting("modules/autocompleter/matchesGroupDMRecipients.tsx");

export default function matchesGroupDMRecipients(arr, arg1) {
  closure_0 = arg1;
  function assign(arg0, has) {
    const iter = closure_1[arg0][Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp2 = nextResult;
      if (!has.has(nextResult)) {
        let addResult = has.add(tmp2);
        value = map.get(tmp2);
        let result = map.set(tmp2, arg0);
        iter.return();
        let flag = true;
        return true;
      }
      continue;
    }
    return false;
  }
  if (arr.length > arg1.length) {
    return false;
  } else {
    closure_1 = arr.map((item) => {
      closure_0 = item;
      return closure_0.flatMap((arr, index) => {
        if (
          arr.some((item) => {
            ({ text: closure_0, prefix: closure_1, wholeWord: closure_2 } = item);
            const parts = item.split(/\s+/);
            return parts.some((item) => {
              if (closure_1_2) {
                let startsWithResult = item === length;
              } else {
                startsWithResult = item.length >= length.length;
                if (startsWithResult) {
                  startsWithResult = item.startsWith(closure_1_1);
                }
              }
              return startsWithResult;
            });
          })
        ) {
          items = [index];
          let items1 = items;
        } else {
          items1 = [];
        }
        return items1;
      });
    });
    const _Map = Map;
    const map = new Map();
    return arr.every((item, index) => assign(index, new Set()));
  }
}
export function getGroupDMQueryTokens(query) {
  if (flag === undefined) {
    flag = true;
  }
  let fn = normalizeName;
  if (normalizeName === undefined) {
    fn = function s(arg0) {
      return arg0;
    };
  }
  const parts = query.split(/[\s,]+/);
  const found = parts.filter((item) => "" !== item);
  return found.map((arr) => {
    const tmp2 = fn(arr);
    const obj = { text: tmp2, prefix: null, wholeWord: null };
    let tmpResult = tmp2;
    if (flag) {
      tmpResult = tmp2;
      if (arr.length >= 6) {
        tmpResult = fn(arr.slice(0, -1));
      }
    }
    obj.prefix = tmpResult;
    obj.wholeWord = arr.length < 3;
    return obj;
  });
}
