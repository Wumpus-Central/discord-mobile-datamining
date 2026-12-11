// discord_app/modules/conjure/identity/useConjureAppIdentityDraft.tsx
import ConjureActionCreators from "../projects/ConjureActionCreators.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/identity/useConjureAppIdentityDraft.tsx");

export default function useConjureAppIdentityDraft(arg0) {
  closure_0 = arg0;
  let flag = arg1;
  if (arg1 === undefined) {
    flag = true;
  }
  let first;
  _slicedToArray = undefined;
  first1 = undefined;
  closure_5 = undefined;
  let trimmed1;
  let description;
  const tmp = flag(first[2])(arg0);
  items = [arg0, flag];
  const effect = first1.useEffect(() => {
    if (flag) {
      const result = ConjureActionCreators.refreshPreviewApplication(closure_0);
      result.catch(() => {});
    }
  }, items);
  const tmp3 = _slicedToArray(first1.useState(null), 2);
  first = tmp3[0];
  _slicedToArray = tmp5;
  [first1, closure_5] = first1.useState(null);
  const callback = first1.useCallback((image) => closure_5({ image, screenshot: false }), []);
  const callback1 = first1.useCallback((image) => closure_5({ image, screenshot: true }), []);
  [str, tmp11] = first1.useState(null);
  c6 = tmp11;
  const tmp10 = _slicedToArray(first1.useState(null), 2);
  const str2 = _slicedToArray(first1.useState(tmp.description), 2)[0];
  if (str2 !== tmp.description) {
    tmp13(tmp.description);
    let trimmed;
    if (str != null) {
      trimmed = str.trim();
    }
    if (trimmed === str2.trim()) {
      tmp11(null);
    }
  }
  let str3 = str;
  if (str == null) {
    str3 = tmp.description;
  }
  trimmed1 = str3.trim();
  let tmp18 = null;
  if (trimmed1 !== str4.trim()) {
    tmp18 = trimmed1;
  }
  trimmed1 = tmp18;
  const items1 = [first, tmp18, first1];
  description = tmp.description;
  const items2 = [description];
  const memo = obj.useMemo(() => {
    if (null != first) {
      const obj2 = { icon: tmp };
      let obj = obj2;
    } else {
      obj = {};
    }
    const merged = Object.assign(obj);
    if (null != trimmed1) {
      const obj4 = { description: tmp3 };
      let obj5 = obj4;
    } else {
      obj5 = {};
    }
    const merged1 = Object.assign(obj5);
    if (null != first1) {
      const obj6 = { cover_image: tmp5.image };
      let obj7 = obj6;
    } else {
      obj7 = {};
    }
    const merged2 = Object.assign(obj7);
    return {};
  }, items1);
  const callback2 = obj.useCallback((arg0) => {
    let tmp2 = null;
    if (arg0 !== description) {
      tmp2 = arg0;
    }
    return _undefined(tmp2);
  }, items2);
  let iconURL = first;
  const callback3 = obj.useCallback((arg0) => {
    closure_0 = arg0;
    closure_3((arg0) => {
      let tmp2 = null;
      if (null != closure_0) {
        tmp2 = null;
        if (arg0 !== tmp.icon) {
          tmp2 = arg0;
        }
      }
      return tmp2;
    });
    closure_5((image) => {
      let tmp2 = null;
      if (null != closure_0) {
        image = undefined;
        if (image != null) {
          image = image.image;
        }
        tmp2 = null;
        if (image !== tmp.cover_image) {
          tmp2 = image;
        }
      }
      return tmp2;
    });
    _undefined((str) => {
      let tmp2 = null;
      if (null != closure_0) {
        let trimmed;
        if (str != null) {
          trimmed = str.trim();
        }
        tmp2 = null;
        if (trimmed !== tmp.description) {
          tmp2 = str;
        }
      }
      return tmp2;
    });
  }, []);
  if (first == null) {
    iconURL = tmp.iconURL;
  }
  let obj2 = {
    iconURL,
    setIcon: tmp3[1],
    description: str3,
    setDescription: callback2,
    coverURL: null,
    setCover: null,
    setScreenshotCover: null,
    coverFromScreenshot: null,
    changes: null,
    changed: null,
    commit: null,
  };
  let image;
  if (first1 != null) {
    image = first1.image;
  }
  if (image == null) {
    image = tmp.coverURL;
  }
  obj2.coverURL = image;
  obj2.setCover = callback;
  obj2.setScreenshotCover = callback1;
  let screenshot;
  if (first1 != null) {
    screenshot = first1.screenshot;
  }
  obj2.coverFromScreenshot = true === screenshot;
  obj2.changes = memo;
  obj2.changed = null != first || null != tmp18 || null != first1;
  obj2.commit = callback3;
  return obj2;
}
