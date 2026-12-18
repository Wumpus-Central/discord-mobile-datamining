// discord_app/modules/share/useAutocompleter.tsx
import _slicedToArray from "../../../_runtime/metro/00032__.js";
import noop from "../../../_runtime/metro/00019__.js";

const size = fn(2);
const result = size.fileFinishedImporting("modules/share/useAutocompleter.tsx");

export default function useAutocompleter(searchOptions) {
  searchOptions = searchOptions.searchOptions;
  dependencyMap = undefined;
  [tmp2, c1] = noop.useState({ results: [], query: "", isSearching: false });
  const tmp3 = searchOptions(6814)(() => {
    let obj = new searchOptions(_undefined[3])((results, query) => {
      obj = { results, query, isSearching: obj.isSearching };
      c1(obj);
    });
    obj.setLimit(20);
    obj.search("");
    return obj;
  });
  _slicedToArray = tmp3;
  items = [tmp3];
  const effect = noop.useEffect(() => () => options.destroy(), items);
  const items1 = [tmp3, searchOptions];
  const effect1 = noop.useEffect(() => {
    let tmp2 = null != searchOptions;
    if (tmp2) {
      tmp2 = searchOptions !== options.options;
    }
    if (tmp2) {
      options.setOptions(searchOptions);
    }
  }, items1);
  let obj = { search: null };
  const items2 = [tmp3];
  obj.search = noop.useCallback((arg0) => {
    ({ query, resultTypes } = arg0);
    let tmp = null != options.resultTypes;
    if (tmp) {
      const resultTypes2 = options.resultTypes;
      tmp = resultTypes.length === resultTypes2.size && resultTypes.every((item) => resultTypes2.has(item));
      let tmp2 = resultTypes.length === resultTypes2.size && resultTypes.every((item) => resultTypes2.has(item));
    }
    if (!tmp) {
      options.setResultTypes(resultTypes);
      let num = 20;
      if (1 === resultTypes.length) {
        num = 50;
      }
      options.setLimit(num);
    }
    let str = "";
    if ("" !== query.trim()) {
      str = query;
    }
    options.search(str);
    _undefined((isSearching) => {
      let tmp2 = isSearching;
      if (isSearching.isSearching !== isSearching.isSearching) {
        const obj = {};
        const merged = Object.assign(isSearching);
        obj.isSearching = tmp.isSearching;
        tmp2 = obj;
      }
      return tmp2;
    });
  }, items2);
  let merged = Object.assign(tmp2);
  return obj;
}
