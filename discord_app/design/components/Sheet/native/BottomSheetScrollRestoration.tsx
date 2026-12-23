// discord_app/design/components/Sheet/native/BottomSheetScrollRestoration.tsx
import size from "../../../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("design/components/Sheet/native/BottomSheetScrollRestoration.tsx");

export function getScrollOffsetAfterShrinking(arg0) {
  ({ offsetBeforeGrowing, viewportHeight, nextViewportHeight, contentHeight } = arg0);
  if (nextViewportHeight >= viewportHeight) {
    return null;
  } else {
    const _Math = Math;
    const bound = Math.max(contentHeight - nextViewportHeight, 0);
    if (null != offsetBeforeGrowing) {
      const _Math2 = Math;
      const _Math3 = Math;
      let bound1 = Math.min(Math.max(offsetBeforeGrowing, 0), bound);
    } else {
      bound1 = null;
      if (tmp + viewportHeight >= contentHeight - 1) {
        bound1 = bound;
      }
    }
    return bound1;
  }
}
export function createBottomSheetScrollRestoration() {
  function restoreAfterShrinking(height) {
    let tmp2 = null != c1;
    if (tmp2) {
      tmp2 = null == c8;
    }
    if (tmp2) {
      let tmp5 = closure_6 < c1;
      if (tmp5) {
        const _Math = Math;
        tmp5 = Math.abs(closure_0 - closure_6) < 1;
      }
      let tmp8 = !tmp5;
      if (!tmp5) {
        const _Math2 = Math;
        tmp8 = Math.abs(closure_0 - c1) >= 1;
      }
      if (tmp8) {
        c1 = null;
      }
    }
    if (closure_2 >= height) {
      closure_5 = null;
      closure_7 = null;
      if (null != null) {
        if (null != c1) {
          if (c8 == null) {
            c8 = closure_6;
          }
        }
        let tmp23 = null == c8;
        if (!tmp23) {
          tmp23 = null <= c8;
        }
        if (tmp23) {
          c1 = null;
          c8 = null;
        }
        closure_0 = null;
      }
      return null;
    } else {
      let maxResult = globalThis;
      const _Math3 = Math;
      const bound = Math.max(closure_3 - tmp14, 0);
      if (null != tmp13) {
        ({ Math: _Math4, Math: _Math5 } = maxResult);
        maxResult = _Math5.max(tmp13, 0);
        let minResult = _Math4.min(maxResult, bound);
      } else {
        minResult = null;
        if (tmp12 + height >= closure_3 - 1) {
          minResult = bound;
        }
      }
    }
  }
  closure_0 = 0;
  c1 = null;
  closure_2 = 0;
  closure_3 = 0;
  closure_4 = true;
  closure_5 = null;
  closure_6 = Infinity;
  closure_7 = null;
  c8 = null;
  return {
    handleSheetRise() {
      if (null == c1) {
        c1 = closure_0;
        closure_6 = Infinity;
        let tmp2 = null != closure_0;
        if (tmp2) {
          tmp2 = closure_3 > 0;
        }
        if (tmp2) {
          tmp2 = closure_2 > 0;
        }
        if (tmp2) {
          const _Math = Math;
          const _Math2 = Math;
          closure_6 = Math.min(closure_6, Math.max(closure_3 - closure_2, 0));
        }
      }
      c8 = null;
      closure_5 = closure_2;
      closure_7 = null;
    },
    handleSheetAtStartHeightChange(arg0) {
      closure_4 = arg0;
      let tmp = null;
      if (arg0) {
        tmp = null;
        if (null != closure_7) {
          tmp = restoreAfterShrinking(closure_7);
        }
      }
      return tmp;
    },
    handleScroll(arg0) {
      closure_0 = arg0;
      let tmp = null != c8;
      if (tmp) {
        const _Math = Math;
        tmp = Math.abs(arg0 - c8) >= 1;
      }
      if (tmp) {
        c1 = null;
        c8 = null;
      }
    },
    handleUserScrollStart() {
      c1 = null;
      c8 = null;
    },
    handleContentHeightChange(arg0) {
      closure_3 = arg0;
      let tmp = null != c1;
      if (tmp) {
        tmp = closure_3 > 0;
      }
      if (tmp) {
        tmp = closure_2 > 0;
      }
      if (tmp) {
        const _Math = Math;
        const _Math2 = Math;
        closure_6 = Math.min(closure_6, Math.max(closure_3 - closure_2, 0));
      }
    },
    handleViewportHeightChange(height) {
      let tmp2 = globalThis;
      let tmp3 = null;
      if (Math.abs(height - closure_2) >= 1) {
        closure_2 = height;
        if (0 === tmp) {
          tmp3 = null;
        } else if (height > tmp) {
          let tmp13 = null != c1;
          if (tmp13) {
            tmp13 = closure_3 > 0;
          }
          if (tmp13) {
            tmp13 = closure_2 > 0;
          }
          if (tmp13) {
            const _Math = tmp2.Math;
            const _Math2 = tmp2.Math;
            closure_6 = _Math.min(closure_6, _Math2.max(closure_3 - closure_2, 0));
          }
          tmp2 = closure_7;
          let tmp19 = null != closure_7;
          if (tmp19) {
            tmp2 = closure_7;
            tmp19 = height >= closure_7;
          }
          if (tmp19) {
            closure_7 = null;
          }
        } else if (closure_4) {
          const tmp9 = restoreAfterShrinking(tmp);
        } else {
          let tmp7 = null != closure_5;
          if (tmp7) {
            tmp7 = height < closure_5 + 1;
          }
          if (tmp7) {
            if (closure_7 == null) {
              closure_7 = tmp;
            }
          }
        }
      }
      return tmp3;
    },
  };
}
