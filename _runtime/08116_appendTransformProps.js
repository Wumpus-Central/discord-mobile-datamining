// _runtime/08116_appendTransformProps.js
import append from "08117_append.js";
import peg$SyntaxError from "08118_peg_SyntaxError.js";
import _mod8119 from "metro/08119__.js";
import _slicedToArray from "metro/00032__.js";

require = arg1;
function appendTransformProps(arg0) {
  ({ originX, originY } = arg0);
  ({ x, y, scaleX, scaleY, rotation, skewX, skewY } = arg0);
  append.appendTransform(x + originX, y + originY, scaleX, scaleY, rotation, skewX, skewY, originX, originY);
}
function universal2axis(num, originX, originY, arg3) {
  let num2 = num;
  if (typeof num !== "number") {
    if (typeof num === "string") {
      const parts = num.split(/\s*,\s*/);
      if (2 === parts.length) {
        num2 = +parts[0];
        num = +parts[1];
      } else if (1 === parts.length) {
        num = +parts[0];
        num2 = num;
      }
    } else {
      const _Array = Array;
      if (Array.isArray(num)) {
        if (2 === num.length) {
          let tmp2 = +num[0];
          let tmp = +num[1];
        } else if (1 === num.length) {
          tmp = +num[0];
          tmp2 = tmp;
        }
        num = tmp;
        num2 = tmp2;
      }
    }
  }
  if (!isNaN(+originX)) {
    num2 = tmp3;
  }
  if (!isNaN(+originY)) {
    num = tmp4;
  }
  if (!num2) {
    num2 = arg3;
  }
  if (!num2) {
    num2 = 0;
  }
  items = [num2];
  if (!num) {
    num = arg3;
  }
  if (!num) {
    num = 0;
  }
  items[1] = num;
  return items;
}
function props2transform(transform) {
  if (transform) {
    ({
      rotation,
      translate,
      translateX,
      translateY,
      origin,
      originX,
      originY,
      scale,
      scaleX,
      scaleY,
      skew,
      skewX,
      skewY,
      x,
      y,
    } = transform);
    if (null == rotation) {
      if (null == translate) {
        if (null == translateX) {
          if (null == translateY) {
            if (null == origin) {
              if (null == originX) {
                if (null == originY) {
                  if (null == scale) {
                    if (null == scaleX) {
                      if (null == scaleY) {
                        if (null == skew) {
                          if (null == skewX) {
                            if (null == skewY) {
                              if (null == x) {
                                if (null == y) {
                                  return null;
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
    const _Array = Array;
    let isArray = Array.isArray(x);
    if (!isArray) {
      const _Array2 = Array;
      isArray = Array.isArray(y);
    }
    if (isArray) {
      const _console = console;
      console.warn("Passing SvgLengthList to x or y attribute where SvgLength expected");
    }
    if (!translateX) {
      const _Array3 = Array;
      let first = x;
      if (Array.isArray(x)) {
        first = x[0];
      }
      translateX = first;
    }
    if (!translateY) {
      const _Array4 = Array;
      let first1 = y;
      if (Array.isArray(y)) {
        first1 = y[0];
      }
      translateY = first1;
    }
    const tmp6Result = universal2axis(translate, translateX, translateY);
    const tmp6Result4 = universal2axis(origin, originX, originY);
    const tmp6Result5 = universal2axis(scale, scaleX, scaleY, 1);
    let num4 = 0;
    if (null != rotation) {
      num4 = +rotation || 0;
      const tmp16 = +rotation || 0;
    }
    const point = {
      rotation: num4,
      originX: null,
      originY: null,
      scaleX: null,
      scaleY: null,
      skewX: null,
      skewY: null,
      x: null,
      y: null,
    };
    [obj.originX, obj.originY] = tmp6Result4;
    [obj.scaleX, obj.scaleY] = tmp6Result5;
    [obj.skewX, obj.skewY] = universal2axis(skew, skewX, skewY);
    [obj.x, obj.y] = tmp6Result;
    return point;
  } else {
    return null;
  }
}
function transformToMatrix(arg0, transform) {
  if (!arg0) {
    if (!transform) {
      return null;
    }
  }
  append.reset();
  if (arg0) {
    appendTransformProps(arg0);
  }
  if (transform) {
    const _Array = Array;
    if (Array.isArray(transform)) {
      if (typeof transform[0] === "number") {
        const tmp3Result = append;
        tmp3Result.append(transform[0], transform[1], transform[2], transform[3], transform[4], transform[5]);
      } else {
        const tmp21 = stringifyTransformArrayProps(transform);
        const parsed = peg$SyntaxError.parse(tmp21);
        const tmp3Result7 = append;
        tmp3Result7.append(parsed[0], parsed[3], parsed[1], parsed[4], parsed[2], parsed[5]);
        const tmp3Result6 = peg$SyntaxError;
      }
    } else if (typeof transform === "string") {
      try {
        const parsed1 = peg$SyntaxError.parse(transform);
        const tmp3Result9 = append;
        tmp3Result9.append(parsed1[0], parsed1[3], parsed1[1], parsed1[4], parsed1[2], parsed1[5]);
        const tmp3Result8 = peg$SyntaxError;
      } catch (tmp14) {
        const _console = tmp.console;
        _console.error(tmp14);
      }
    } else {
      const tmp19 = props2transform(transform);
      if (tmp19) {
        appendTransformProps(tmp19);
      }
    }
  }
  return append.toArray();
}
function stringifyTransformArrayProps(arr) {
  let str = "";
  if (arr) {
    const mapped = arr.map((item) => {
      [tmp2, obj] = Object.entries(item)[0];
      if ("translateX" === tmp2) {
        const _HermesInternal9 = HermesInternal;
        return "translate(" + obj + ", 0)";
      } else if ("translateY" === tmp2) {
        const _HermesInternal8 = HermesInternal;
        return "translate(0, " + obj + ")";
      } else if ("rotate" === tmp2) {
        if (typeof getAngleValueInDeg === "function") {
          if (obj.endsWith("rad")) {
            const _parseFloat6 = parseFloat;
            const _Math3 = Math;
            let result = parseFloat(obj) * (180 / Math.PI);
          } else if (obj.endsWith("deg")) {
            const _parseFloat5 = parseFloat;
            result = parseFloat(obj);
          }
          const _HermesInternal7 = HermesInternal;
          return "rotate(" + result + ")";
        } else {
          throw new TypeError("Trying to call a non-function");
        }
      } else if ("scale" === tmp2) {
        const _HermesInternal6 = HermesInternal;
        return "scale(" + obj + ")";
      } else if ("scaleX" === tmp2) {
        const _HermesInternal5 = HermesInternal;
        return "scale(" + obj + ", 1)";
      } else if ("scaleY" === tmp2) {
        const _HermesInternal4 = HermesInternal;
        return "scale(1, " + obj + ")";
      } else if ("skewX" === tmp2) {
        if (typeof getAngleValueInDeg === "function") {
          if (obj.endsWith("rad")) {
            const _parseFloat4 = parseFloat;
            const _Math2 = Math;
            let result1 = parseFloat(obj) * (180 / Math.PI);
          } else if (obj.endsWith("deg")) {
            const _parseFloat3 = parseFloat;
            result1 = parseFloat(obj);
          }
          const _HermesInternal3 = HermesInternal;
          return "skewX(" + result1 + ")";
        } else {
          throw new TypeError("Trying to call a non-function");
        }
      } else if ("skewY" === tmp2) {
        if (typeof getAngleValueInDeg === "function") {
          if (obj.endsWith("rad")) {
            const _parseFloat2 = parseFloat;
            const _Math = Math;
            let result2 = parseFloat(obj) * (180 / Math.PI);
          } else if (obj.endsWith("deg")) {
            const _parseFloat = parseFloat;
            result2 = parseFloat(obj);
          }
          const _HermesInternal2 = HermesInternal;
          return "skewY(" + result2 + ")";
        } else {
          throw new TypeError("Trying to call a non-function");
        }
      } else if ("matrix" === tmp2) {
        const _HermesInternal = HermesInternal;
        return "matrix(" + obj.join(", ") + ")";
      } else {
        return "";
      }
      const tmp = _slicedToArray(Object.entries(item)[0], 2);
    });
    str = mapped.join(" ");
  }
  return str;
}
function getAngleValueInDeg(arg0) {}

export default function extractTransform(transform) {
  if (Array.isArray(transform)) {
    if (typeof transform[0] === "number") {
      return transform;
    }
  }
  if (typeof transform === "string") {
    try {
      const parsed = peg$SyntaxError.parse(transform);
      items = [, , , , ,];
      [arr[0], arr[2], arr[4], arr[1], arr[3], arr[5]] = parsed;
      return items;
    } catch (tmp6) {
      const _console = tmp.console;
      _console.error(tmp6);
      return append.identity;
    }
  } else {
    transform = undefined;
    if (transform != null) {
      transform = transform.transform;
    }
    return transformToMatrix(props2transform(transform), transform);
  }
}
export { props2transform };
export { transformToMatrix };
export function extractTransformSvgView(transform) {
  if (typeof transform.transform === "string") {
    transform = _mod8119.parse(transform.transform);
  } else {
    transform = transform.transform;
  }
  return transform;
}
export { stringifyTransformArrayProps };
