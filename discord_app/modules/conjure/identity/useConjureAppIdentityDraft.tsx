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
  let trimmed1;
  closure_10 = undefined;
  closure_11 = undefined;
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
  const callback2 = iconURL.useCallback((image) => closure_6({ image, screenshot: false }), []);
  const coverURL = tmp.coverURL;
  const items2 = [coverURL];
  const callback3 = iconURL.useCallback((image) => closure_6({ image, screenshot: true }), []);
  const callback4 = iconURL.useCallback(() => {
    let obj = null;
    if (null != coverURL) {
      obj = { image: null, screenshot: false };
    }
    return closure_6(obj);
  }, items2);
  [str, tmp13] = iconURL.useState(null);
  c8 = tmp13;
  const tmp12 = _slicedToArray(iconURL.useState(null), 2);
  const str2 = _slicedToArray(iconURL.useState(tmp.description), 2)[0];
  if (str2 !== tmp.description) {
    tmp15(tmp.description);
    let trimmed;
    if (str != null) {
      trimmed = str.trim();
    }
    if (trimmed === str2.trim()) {
      tmp13(null);
    }
  }
  trimmed1 = str.trim();
  let tmp20 = null;
  if (trimmed1 !== str3.trim()) {
    tmp20 = trimmed1;
  }
  trimmed1 = tmp20;
  let tmp21 = null != first;
  if (tmp21) {
    tmp21 = null != first.image || null != tmp.iconURL;
    const tmp22 = null != first.image || null != tmp.iconURL;
  }
  closure_10 = tmp21;
  let tmp23 = null != first1;
  if (tmp23) {
    tmp23 = null != first1.image || null != tmp.coverURL;
    const tmp24 = null != first1.image || null != tmp.coverURL;
  }
  closure_11 = tmp23;
  const items3 = [tmp21, first, tmp20, tmp23, first1];
  description = tmp.description;
  const items4 = [description];
  const memo = obj.useMemo(() => {
    if (closure_10) {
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
    if (closure_11) {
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
    return _undefined(tmp2);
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
  if (first1 != null) {
    screenshot = first1.screenshot;
  }
  obj2.coverFromScreenshot = true === screenshot;
  obj2.changes = memo;
  if (!tmp21) {
    tmp21 = null != tmp20;
  }
  if (!tmp21) {
    tmp21 = tmp23;
  }
  obj2.changed = tmp21;
  obj2.commit = callback6;
  return obj2;
}
