// discord_common/js/packages/code-splitting/CodeSplittingUtils.tsx
import importWithRetry from "importWithRetry.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
const jsx = fn(21).jsx;
let size = fn(2);
const result = size.fileFinishedImporting("../discord_common/js/packages/code-splitting/CodeSplittingUtils.tsx");
for (const key10027 in require("importWithRetry")) {
  arg5[key10027] = require("importWithRetry")[key10027];
  continue;
}

export function loaderMaker() {
  if (arg0 === undefined) {
    const str = "transparent";
  }
  return () => {
    const obj = { style: null };
    const size = { position: "absolute", width: "100%", height: "100%", backgroundColor: str };
    obj.style = size;
    return <div style={null} />;
  };
}
export function makeLazy(memo) {
  ({ createPromise: require, webpackId: dependencyMap, renderLoader: _slicedToArray, name } = memo);
  let flag = memo.memo;
  if (flag === undefined) {
    flag = false;
  }
  closure_4 = name.lazy(() => importWithRetry.importWithRetry({ createPromise, webpackId, name }));
  class Wrapper {
    constructor(arg0) {
      tmp = jsx;
      if (null != renderLoader) {
        tmp2Result = tmp2();
      } else {
        str = "transparent";
        transparent = "transparent";
        obj = { style: null };
        size = { position: "absolute", width: "100%", height: "100%", backgroundColor: null };
        size.backgroundColor = "transparent";
        obj.style = size;
        str2 = "div";
        tmp2Result = tmp("div", obj);
      }
      obj1 = { fallback: tmp2Result, children: null };
      obj5 = {};
      merged = Object.assign(memo);
      obj1.children = tmp(closure_4, obj5);
      return tmp(closure_3.Suspense, obj1);
    }
  }
  let memoResult = Wrapper;
  if (flag) {
    memoResult = name.memo(Wrapper);
  }
  if (!name) {
    name = "Unknown";
  }
  memoResult.displayName = "Suspense(" + name + ")";
  return memoResult;
}
export function makeLazyWithPreload(arg0) {
  ({ createPromise: require, webpackId: dependencyMap, renderLoader: _slicedToArray, name, memo } = arg0);
  if (memo === undefined) {
    memo = false;
  }
  noop = null;
  c4 = null;
  closure_5 = noop.lazy(function importPromise() {
    if (null == closure_3) {
      const obj2 = { createPromise, webpackId };
      closure_3 = importWithRetry.importWithRetry(obj2).then((result) => {
        closure_4 = result.default;
        return result;
      });
      const importWithRetryResult = importWithRetry.importWithRetry(obj2);
    }
    return closure_3;
  });
  class Wrapper {
    constructor(arg0) {
      tmp = closure_3;
      first = closure_2(
        closure_3.useState(() => closure_1_4),
        1,
      )[0];
      if (null != first) {
        tmp9 = jsx;
        obj1 = {};
        tmp10 = obj1;
        tmp11 = arg0;
        merged = Object.assign(arg0);
        tmp13Result1 = jsx(first, obj1);
      } else {
        tmp13 = jsx;
        if (null != renderLoader) {
          tmp13Result = renderLoader();
        } else {
          str = "transparent";
          transparent = "transparent";
          obj = { style: null };
          size = { position: "absolute", width: "100%", height: "100%", backgroundColor: null };
          size.backgroundColor = "transparent";
          obj.style = size;
          str2 = "div";
          tmp13Result = tmp13("div", obj);
        }
        obj6 = { fallback: null, children: null };
        obj6.fallback = tmp13Result;
        tmp4 = closure_5;
        obj7 = {};
        tmp5 = obj7;
        tmp6 = arg0;
        merged1 = Object.assign(arg0);
        obj6.children = tmp13(closure_5, obj7);
        tmp13Result1 = tmp13(tmp.Suspense, obj6);
      }
      return tmp13Result1;
    }
  }
  let memoResult = Wrapper;
  if (memo) {
    memoResult = noop.memo(Wrapper);
  }
  if (!name) {
    name = "Unknown";
  }
  memoResult.displayName = "Suspense(" + name + ")";
  memoResult.preload = () => {
    if (null == closure_3) {
      const obj2 = { createPromise, webpackId };
      closure_3 = importWithRetry.importWithRetry(obj2).then((result) => {
        closure_4 = result.default;
        return result;
      });
      const importWithRetryResult = importWithRetry.importWithRetry(obj2);
    }
  };
  return memoResult;
}
export function LazyLibrary(arg0) {
  ({ createPromise: require, webpackId: dependencyMap } = arg0);
  _slicedToArray = undefined;
  ({ render, renderFallback } = arg0);
  [tmp2, c2] = noop.useState(null);
  const effect = noop.useEffect(() => {
    const obj2 = { createPromise, webpackId };
    importWithRetry.importWithRetry({ createPromise, webpackId }).then((result) => closure_1_2(result.default));
  }, []);
  return null == tmp2 ? renderFallback() : render(tmp2);
}
