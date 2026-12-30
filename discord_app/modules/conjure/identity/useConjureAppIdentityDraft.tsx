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
  first = undefined;
  _slicedToArray = undefined;
  let iconURL;
  first1 = undefined;
  closure_6 = undefined;
  c7 = undefined;
  c8 = undefined;
  let trimmed1;
  closure_12 = undefined;
  closure_13 = undefined;
  let description;
  const tmp = flag(first[2])(arg0);
  items = [arg0, flag];
  const effect = iconURL.useEffect(() => {
    if (flag) {
      const result = ConjureActionCreators.refreshPreviewApplication(closure_0);
      result.catch(() => {});
    }
  }, items);
  [first, _slicedToArray] = iconURL.useState(null);
  iconURL = tmp.iconURL;
  const items1 = [iconURL];
  const callback = iconURL.useCallback((image) => closure_3({ image }), []);
  const callback1 = iconURL.useCallback(() => {
    let obj = null;
    if (null != iconURL) {
      obj = { image: null };
    }
    return closure_3(obj);
  }, items1);
  [first1, closure_6] = iconURL.useState(null);
  [tmp10, c7] = iconURL.useState(false);
  const tmp9 = _slicedToArray(iconURL.useState(false), 2);
  [tmp12, c8] = iconURL.useState(false);
  const callback2 = iconURL.useCallback((image) => {
    _undefined(true);
    _undefined2(false);
    closure_6({ image, screenshot: false });
  }, []);
  const coverURL = tmp.coverURL;
  const items2 = [coverURL];
  const callback3 = iconURL.useCallback((image) => {
    _undefined(true);
    _undefined2(false);
    closure_6({ image, screenshot: true });
  }, []);
  const callback4 = iconURL.useCallback(() => {
    _undefined(true);
    _undefined2(true);
    let obj = null;
    if (null != coverURL) {
      obj = { image: null, screenshot: false };
    }
    closure_6(obj);
  }, items2);
  const tmp11 = _slicedToArray(iconURL.useState(false), 2);
  [str, tmp17] = iconURL.useState(null);
  c10 = tmp17;
  const tmp16 = _slicedToArray(iconURL.useState(null), 2);
  const str2 = _slicedToArray(iconURL.useState(tmp.description), 2)[0];
  if (str2 !== tmp.description) {
    tmp19(tmp.description);
    let trimmed;
    if (str != null) {
      trimmed = str.trim();
    }
    if (trimmed === str2.trim()) {
      tmp17(null);
    }
  }
  trimmed1 = str.trim();
  let tmp24 = null;
  if (trimmed1 !== str3.trim()) {
    tmp24 = trimmed1;
  }
  trimmed1 = tmp24;
  let tmp25 = null != first;
  if (tmp25) {
    tmp25 = null != first.image || null != tmp.iconURL;
    const tmp26 = null != first.image || null != tmp.iconURL;
  }
  closure_12 = tmp25;
  let tmp27 = null != first1;
  if (tmp27) {
    tmp27 = null != first1.image || null != tmp.coverURL;
    const tmp28 = null != first1.image || null != tmp.coverURL;
  }
  closure_13 = tmp27;
  const items3 = [tmp25, first, tmp24, tmp27, first1];
  description = tmp.description;
  const items4 = [description];
  const memo = obj.useMemo(() => {
    if (closure_12) {
      const obj2 = { icon: first.image };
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
    if (closure_13) {
      const obj6 = { cover_image: first1.image };
      let obj7 = obj6;
    } else {
      obj7 = {};
    }
    const merged2 = Object.assign(obj7);
    return {};
  }, items3);
  const callback5 = obj.useCallback((arg0) => {
    let tmp2 = null;
    if (arg0 !== description) {
      tmp2 = arg0;
    }
    return _undefined3(tmp2);
  }, items4);
  let obj2 = {
    iconURL: null != first ? first.image : tmp.iconURL,
    setIcon: callback,
    clearIcon: callback1,
    description: str,
    setDescription: callback5,
    coverURL: null != first1 ? first1.image : tmp.coverURL,
    setCover: callback2,
    setScreenshotCover: callback3,
    clearCover: callback4,
    coverFromScreenshot: null,
    loaded: null,
    coverTouched: null,
    coverClearedByUser: null,
    changes: null,
    changed: null,
    commit: null,
  };
  let screenshot;
  const callback6 = obj.useCallback((arg0) => {
    closure_0 = arg0;
    closure_3((image) => {
      let tmp2 = null;
      if (null != closure_0) {
        if (!("icon" in closure_0)) {
          tmp2 = image;
        } else {
          image = undefined;
          if (image != null) {
            image = image.image;
          }
          tmp2 = null;
        }
      }
      return tmp2;
    });
    closure_6((image) => {
      let tmp2 = null;
      if (null != closure_0) {
        if (!("cover_image" in closure_0)) {
          tmp2 = image;
        } else {
          image = undefined;
          if (image != null) {
            image = image.image;
          }
          tmp2 = null;
        }
      }
      return tmp2;
    });
    let tmp3 = null == arg0;
    if (!tmp3) {
      tmp3 = "cover_image" in arg0;
    }
    if (tmp3) {
      _undefined2(false);
    }
    _undefined3((str) => {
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
  if (first1 != null) {
    screenshot = first1.screenshot;
  }
  obj2.coverFromScreenshot = true === screenshot;
  obj2.loaded = tmp.loaded;
  obj2.coverTouched = tmp10;
  obj2.coverClearedByUser = tmp12;
  obj2.changes = memo;
  if (!tmp25) {
    tmp25 = null != tmp24;
  }
  if (!tmp25) {
    tmp25 = tmp27;
  }
  obj2.changed = tmp25;
  obj2.commit = callback6;
  return obj2;
}
