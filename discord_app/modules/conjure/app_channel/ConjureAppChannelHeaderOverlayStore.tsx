// discord_app/modules/conjure/app_channel/ConjureAppChannelHeaderOverlayStore.tsx
import noop from "../../../../_runtime/metro/00019__.js";
import Dispatcher from "../../../Dispatcher.tsx";

function parseLinearGradient(arr) {
  if (arr.length <= 280) {
    if (re4.test(arr)) {
      const index = arr.indexOf("(");
      if (-1 !== index) {
        if (arr.endsWith(")")) {
          arr = (function splitTopLevelCommas(arr) {
            items = [];
            let num = 0;
            let num2 = 0;
            let num3 = 0;
            let num4 = 0;
            if (0 < arr.length) {
              do {
                let tmp = arr[num];
                if ("(" === tmp) {
                  let sum = num3 + 1;
                  let sum1 = num2;
                } else if (")" === tmp) {
                  sum = num3 - 1;
                  sum1 = num2;
                } else {
                  let tmp5 = "," === tmp && 0 === num3;
                  sum1 = num2;
                  sum = num3;
                  if (tmp5) {
                    let str = arr.slice(num2, num);
                    arr = items.push(str.trim());
                    sum1 = num + 1;
                    sum = num3;
                  }
                }
                num = num + 1;
                num2 = sum1;
                num3 = sum;
                num4 = sum1;
              } while (num < arr.length);
            }
            items.push(arr.slice(num4).trim());
            return items.filter((item) => "" !== item);
          })(arr.slice(index + 1, -1));
          if (arr.length < 2) {
            return null;
          } else {
            const replaced = arr[0].toLowerCase().replace(/\s+/g, " ");
            const match = /^([+-]?[0-9.]+)deg$/.exec(replaced);
            if (null != match) {
              const _Number = Number;
              const NumberResult = Number(match[1]);
              const _Number2 = Number;
              if (Number.isFinite(NumberResult)) {
                let num5 = ((NumberResult % 360) + 360) % 360;
                let num6 = 1;
              } else {
                return null;
              }
            } else {
              num5 = 180;
              num6 = 0;
              if (replaced in closure_5) {
                num5 = closure_5[replaced];
                num6 = 1;
              }
            }
            const substr = arr.slice(num6);
            if (substr.length >= 2) {
              if (substr.length <= 6) {
                items = [];
                const items1 = [];
                let flag = false;
                const iter = substr[Symbol.iterator]();
                const nextResult = iter.next();
                while (iter !== undefined) {
                  let arr3 = nextResult;
                  let obj = /\s+([0-9.]+%(?:\s+[0-9.]+%)?)$/;
                  let match1 = obj.exec(nextResult);
                  let tmp8 = match1;
                  if (null != match1) {
                    let str2 = arr3.slice(0, tmp8.index);
                  } else {
                    str2 = nextResult;
                  }
                  let trimmed = str2.trim();
                  let str3 = "";
                  if (null != tmp8) {
                    let _HermesInternal = HermesInternal;
                    str3 = " " + tmp8[1];
                  }
                  let tmp14 = str3;
                  if (!re1.test(trimmed)) {
                    if (!re3.test(trimmed)) {
                      iter.return();
                      return null;
                    }
                  }
                  let tmp22 = parseRgbChannels(trimmed);
                  let tmp23 = tmp22;
                  if (null != tmp22) {
                    if (tmp23[3] < c10) {
                      flag = true;
                      let _Math = Math;
                      let bound = Math.max(c9, tmp23[3]);
                      let _Math2 = Math;
                      let rounded = Math.round(tmp23[0]);
                      let _Math3 = Math;
                      let _Math4 = Math;
                      let rounded1 = Math.round(tmp23[1]);
                      let _Number3 = Number;
                      let rounded2 = Math.round(tmp23[2]);
                      let _HermesInternal3 = HermesInternal;
                      let str4 = "rgba(";
                      let str5 = ", ";
                      let str6 = ", ";
                      let str7 = ", ";
                      let str8 = ")";
                      let combined =
                        "rgba(" + rounded + ", " + rounded1 + ", " + rounded2 + ", " + Number(bound.toFixed(3)) + ")";
                      let arr2 = items.push(combined);
                      let _HermesInternal4 = HermesInternal;
                      let arr4 = items1.push("" + combined + tmp14);
                      continue;
                    }
                  }
                  let arr5 = items.push(trimmed);
                  let _HermesInternal2 = HermesInternal;
                  let arr9 = items1.push("" + trimmed + tmp14);
                }
                const obj2 = { css: null, colors: null, hasTranslucentStop: null };
                const _HermesInternal5 = HermesInternal;
                obj2.css = "linear-gradient(" + num5 + "deg, " + items1.join(", ") + ")";
                obj2.colors = items;
                obj2.hasTranslucentStop = flag;
                return obj2;
              }
            }
            return null;
          }
        }
      }
      return null;
    }
  }
  return null;
}
function parseRgbChannels(trimmed) {
  if (trimmed.startsWith("#")) {
    let num21 = 1;
    const substr = trimmed.slice(1);
    if (3 !== substr.length) {
      if (4 !== substr.length) {
        if (6 === substr.length) {
          const _parseInt = parseInt;
          items = [parseInt(substr.slice(0, 2), 16), , ,];
          const _parseInt2 = parseInt;
          items[1] = parseInt(substr.slice(2, 4), 16);
          const _parseInt3 = parseInt;
          items[2] = parseInt(substr.slice(4, 6), 16);
          let result = num21;
          if (8 === substr.length) {
            const _parseInt4 = parseInt;
            result = parseInt(substr.slice(6, 8), 16) / 255;
          }
          items[3] = result;
          let tmp20 = items;
        } else {
          tmp20 = null;
        }
      }
      return tmp20;
    }
    const _parseInt5 = parseInt;
    const items1 = [parseInt(substr[0] + substr[0], 16), , ,];
    const _parseInt6 = parseInt;
    items1[1] = parseInt(substr[1] + substr[1], 16);
    const _parseInt7 = parseInt;
    items1[2] = parseInt(substr[2] + substr[2], 16);
    if (4 === substr.length) {
      const _parseInt8 = parseInt;
      num21 = parseInt(substr[3] + substr[3], 16) / 255;
    }
    items1[3] = num21;
    tmp20 = items1;
  } else {
    const match = /^rgba?\(\s*([0-9.]+)\s*[,\s]\s*([0-9.]+)\s*[,\s]\s*([0-9.]+)(?:\s*[,/]\s*([0-9.]+%?))?\s*\)$/i.exec(
      trimmed,
    );
    if (null != match) {
      const _Number5 = Number;
      const NumberResult = Number(match[1]);
      const _Number6 = Number;
      const NumberResult1 = Number(match[2]);
      const _Number7 = Number;
      const NumberResult2 = Number(match[3]);
      if (null == match[4]) {
        const items2 = [NumberResult, NumberResult1, NumberResult2, 1];
        const _Number9 = Number;
        let tmp19 = null;
        if (items2.every(Number.isFinite)) {
          const items3 = [NumberResult, NumberResult1, NumberResult2, 1];
          tmp19 = items3;
        }
        return tmp19;
      } else {
        const _Number8 = Number;
        if (arr3.endsWith("%")) {
          let result1 = _Number8(arr3.slice(0, -1)) / 100;
        } else {
          result1 = _Number8(arr3);
        }
      }
    } else {
      const match1 =
        /^hsla?\(\s*([0-9.+-]+)(?:deg)?\s*[,\s]\s*([0-9.]+)%\s*[,\s]\s*([0-9.]+)%(?:\s*[,/]\s*([0-9.]+%?))?\s*\)$/i.exec(
          trimmed,
        );
      if (null != match1) {
        const _Number = Number;
        const _Math = Math;
        const _Math2 = Math;
        const _Number2 = Number;
        const result2 = Number(match1[1]) % 360;
        const _Math3 = Math;
        const _Math4 = Math;
        const _Number3 = Number;
        const bound = Math.min(1, Math.max(0, Number(match1[2]) / 100));
        const bound1 = Math.min(1, Math.max(0, Number(match1[3]) / 100));
        if (null == match1[4]) {
          const result3 = (result2 + 360) % 360;
          const _Math5 = Math;
          const result4 = (1 - Math.abs(2 * bound1 - 1)) * bound;
          const _Math6 = Math;
          const result5 = result4 * (1 - Math.abs(((result3 / 60) % 2) - 1));
          const diff = bound1 - result4 / 2;
          let num9 = 0;
          let num10 = result5;
          let num11 = result4;
          if (result3 >= 60) {
            num9 = 0;
            num10 = result4;
            num11 = result5;
            if (result3 >= 120) {
              num9 = result5;
              num10 = result4;
              num11 = 0;
              if (result3 >= 180) {
                num9 = result4;
                num10 = result5;
                num11 = 0;
                if (result3 >= 240) {
                  num9 = result5;
                  num10 = 0;
                  num11 = result4;
                  if (result3 < 300) {
                    num9 = result4;
                    num10 = 0;
                    num11 = result5;
                  }
                }
              }
            }
          }
          const items4 = [255 * (num11 + diff), 255 * (num10 + diff), 255 * (num9 + diff), 1];
          return items4;
        } else {
          const _Number4 = Number;
          if (arr.endsWith("%")) {
            let result6 = _Number4(arr.slice(0, -1)) / 100;
          } else {
            result6 = _Number4(arr);
          }
        }
      } else {
        return null;
      }
      const obj2 =
        /^hsla?\(\s*([0-9.+-]+)(?:deg)?\s*[,\s]\s*([0-9.]+)%\s*[,\s]\s*([0-9.]+)%(?:\s*[,/]\s*([0-9.]+%?))?\s*\)$/i;
    }
    const obj = /^rgba?\(\s*([0-9.]+)\s*[,\s]\s*([0-9.]+)\s*[,\s]\s*([0-9.]+)(?:\s*[,/]\s*([0-9.]+%?))?\s*\)$/i;
  }
}
function colorLightnessScore(transparent) {
  const tmp = parseRgbChannels(transparent);
  if (null != tmp) {
    items = [, ,];
    [arr[0], arr[1], arr[2]] = tmp;
    const mapped = items.map((item) => {
      const bound = Math.min(1, Math.max(0, item / 255));
      if (bound <= 0.03928) {
        let result = bound / 12.92;
      } else {
        result = ((bound + 0.055) / 1.055) ** 2.4;
      }
      return result;
    });
    return 0.2126 * mapped[0] + 0.7152 * mapped[1] + 0.0722 * mapped[2];
  } else {
    const match = /^ok(?:lch|lab)\(\s*([0-9.]+)(%?)/i.exec(transparent);
    if (null != match) {
      const _Number3 = Number;
      const NumberResult = Number(match[1]);
      const _Number4 = Number;
      let tmp7 = null;
      if (Number.isFinite(NumberResult)) {
        let result = NumberResult;
        if ("%" === match[2]) {
          result = NumberResult / 100;
        }
        tmp7 = Math.min(1, Math.max(0, result)) ** 3;
      }
      return tmp7;
    } else {
      const match1 = /^(?:lab|lch)\(\s*([0-9.]+)%?/i.exec(transparent);
      if (null != match1) {
        const _Number = Number;
        const NumberResult1 = Number(match1[1]);
        const _Number2 = Number;
        let tmp4 = null;
        if (Number.isFinite(NumberResult1)) {
          const _Math = Math;
          const _Math2 = Math;
          tmp4 = (Math.min(100, Math.max(0, NumberResult1)) / 100) ** 2.4;
        }
        return tmp4;
      } else {
        return null;
      }
      const obj2 = /^(?:lab|lch)\(\s*([0-9.]+)%?/i;
    }
    const obj = /^ok(?:lch|lab)\(\s*([0-9.]+)(%?)/i;
  }
}
function resolveHeaderOverlayTheme(transparent, arg1) {
  if (null == transparent) {
    if ("light" === arg1) {
      let str12 = arg1;
    } else {
      str12 = "dark";
    }
    return str12;
  } else if ("transparent" === transparent) {
    if ("light" === arg1) {
      const tmp8 = arg1;
    }
    return tmp8;
  } else {
    const formatted = transparent.toLowerCase();
    if (formatted.startsWith("linear-gradient(")) {
      const tmp5 = parseLinearGradient(transparent);
      if (null == tmp5) {
        if ("light" === arg1) {
          const tmp7 = arg1;
        }
        return tmp7;
      } else {
        colors = tmp5.colors;
        const mapped = colors.map((item) => colorLightnessScore(item));
        const found = mapped.filter((item) => null != item);
        if (0 === found.length) {
          if ("light" === arg1) {
            const tmp6 = arg1;
          }
          let str4 = tmp6;
        } else {
          str4 = "dark";
          if (found.reduce((acc, item) => acc + item, 0) / found.length > 0.36) {
            str4 = "light";
          }
        }
        return str4;
      }
    } else {
      const tmp2 = colorLightnessScore(transparent);
      if (null == tmp2) {
        if ("light" === arg1) {
          const tmp3 = arg1;
        }
        let str = tmp3;
      } else {
        str = "dark";
        if (tmp2 > 0.36) {
          str = "light";
        }
      }
      return str;
    }
  }
}
function subscribe(arg0) {
  closure_0 = arg0;
  set.add(arg0);
  return () => set.delete(closure_0);
}
function getVersion() {
  return closure_15;
}
function notify() {
  closure_15 = closure_15 + 1;
  for (const item10008 of set) {
    let item10008Result = item10008();
    continue;
  }
}
const re1 = /^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;
const re2 = /^(?:rgba?|hsla?)\([0-9a-zA-Z.,%\s/+-]+\)$/i;
const re3 = /^(?:rgba?|hsla?|oklch|oklab|lab|lch)\([0-9a-zA-Z.,%\s/+-]+\)$/;
const re4 = /^linear-gradient\([0-9a-zA-Z#.,%\s/+()-]+\)$/i;
let closure_5 = {
  "to top": 0,
  "to top right": 45,
  "to right top": 45,
  "to right": 90,
  "to bottom right": 135,
  "to right bottom": 135,
  "to bottom": 180,
  "to bottom left": 225,
  "to left bottom": 225,
  "to left": 270,
  "to top left": 315,
  "to left top": 315,
};
let c9 = 0.55;
let c10 = 0.98;
const map = new Map();
const map1 = new Map();
const set = new Set();
let closure_15 = 0;
const subscription = Dispatcher.subscribe("FRAME_STOP", (frameId) => {
  frameId = frameId.frameId;
  map1.delete(frameId);
  if (map.delete(frameId)) {
    notify();
  }
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/app_channel/ConjureAppChannelHeaderOverlayStore.tsx");

export function parseHeaderOverlayMode(arg0) {
  let str = "default";
  if ("overlay" === arg0) {
    str = "overlay";
  }
  return str;
}
export function isFloatingHeaderOverlayMode(arg0) {
  return "overlay" === arg0;
}
export function sanitizeHeaderBackgroundColor(arr) {
  if (typeof arr !== "string") {
    return null;
  } else {
    const str3 = arr.trim();
    if ("" === str3) {
      return null;
    } else {
      const formatted = str3.toLowerCase();
      let str = "transparent";
      if ("transparent" !== formatted) {
        if (str3.length > 96) {
          let tmp4 = null;
          if (formatted.startsWith("linear-gradient(")) {
            tmp4 = null;
          }
          str = tmp4;
        }
        tmp4 = str3;
      }
      return str;
    }
  }
}
export function parseHeaderOverlayTone(arg0) {
  if ("light" === arg0) {
    let str = arg0;
  } else {
    str = "auto";
  }
  return str;
}
export { resolveHeaderOverlayTheme };
export function resolveHeaderOverlaySurface(backgroundColor, arg1) {
  if (null == backgroundColor) {
    const obj2 = {
      surface: "pill",
      backgroundColor: null,
      gradient: null,
      theme: resolveHeaderOverlayTheme(null, arg1),
    };
    return obj2;
  } else if ("transparent" === backgroundColor) {
    const obj3 = {
      surface: "transparent",
      backgroundColor: null,
      gradient: null,
      theme: resolveHeaderOverlayTheme("transparent", arg1),
    };
    return obj3;
  } else {
    const formatted = backgroundColor.toLowerCase();
    if (formatted.startsWith("linear-gradient(")) {
      const tmp13 = parseLinearGradient(backgroundColor);
      if (null == tmp13) {
        const obj4 = {
          surface: "pill",
          backgroundColor: null,
          gradient: null,
          theme: resolveHeaderOverlayTheme(null, arg1),
        };
        let obj5 = obj4;
      } else {
        let str7 = "solid";
        if (tmp13.hasTranslucentStop) {
          str7 = "tinted-glass";
        }
        obj5 = {
          surface: str7,
          backgroundColor: tmp13.css,
          gradient: tmp13,
          theme: resolveHeaderOverlayTheme(backgroundColor, arg1),
        };
      }
      return obj5;
    } else {
      const tmp2 = parseRgbChannels(backgroundColor);
      if (null != tmp2) {
        if (tmp2[3] < c10) {
          const _Math = Math;
          const bound = Math.max(c9, tmp2[3]);
          const obj6 = { surface: "tinted-glass", backgroundColor: null, gradient: null, theme: null };
          const _Math2 = Math;
          const rounded = Math.round(tmp2[0]);
          const _Math3 = Math;
          const _Math4 = Math;
          const rounded1 = Math.round(tmp2[1]);
          const _Number = Number;
          const rounded2 = Math.round(tmp2[2]);
          const _HermesInternal = HermesInternal;
          obj6.backgroundColor =
            "rgba(" + rounded + ", " + rounded1 + ", " + rounded2 + ", " + Number(bound.toFixed(3)) + ")";
          obj6.theme = resolveHeaderOverlayTheme(backgroundColor, arg1);
          return obj6;
        }
      }
      const obj = {
        surface: "solid",
        backgroundColor,
        gradient: null,
        theme: resolveHeaderOverlayTheme(backgroundColor, arg1),
      };
      return obj;
    }
  }
}
export function resolveNativeHeaderColor(gradient) {
  if (null == gradient) {
    return null;
  } else {
    if (null != gradient.gradient) {
      let first = gradient.gradient.colors[0];
      if (first == null) {
        first = null;
      }
      let backgroundColor = first;
    } else {
      backgroundColor = gradient.backgroundColor;
    }
    let tmp2 = null;
    if (null != backgroundColor) {
      if (re1.test(backgroundColor)) {
        let tmp5 = backgroundColor;
      } else {
        tmp5 = null;
      }
      tmp2 = tmp5;
    }
    return tmp2;
  }
}
export function setConjureHeaderInsets(arg0, arg1) {
  const result = map1.set(arg0, arg1);
}
export function getConjureHeaderInsets(arg0) {
  value = map1.get(arg0);
  if (value == null) {
    value = null;
  }
  return value;
}
export function setConjureHeaderOverlay(arg0, mode) {
  value = map.get(arg0);
  if (!tmp2) {
    const result = map.set(arg0, mode);
    notify();
  }
  tmp2 =
    null != value &&
    value.mode === mode.mode &&
    value.backgroundColor === mode.backgroundColor &&
    value.tone === mode.tone;
}
export function clearConjureHeaderOverlay(arg0) {
  map1.delete(arg0);
  if (map.delete(arg0)) {
    notify();
  }
}
export function getConjureHeaderOverlay(arg0) {
  let tmp = null;
  if (null != arg0) {
    value = map.get(arg0);
    if (value == null) {
      value = null;
    }
    tmp = value;
  }
  return tmp;
}
export function useConjureHeaderOverlay(arg0) {
  const syncExternalStore = noop.useSyncExternalStore(subscribe, getVersion);
  let tmp2 = null;
  if (null != arg0) {
    value = map.get(arg0);
    if (value == null) {
      value = null;
    }
    tmp2 = value;
  }
  return tmp2;
}
