// discord_common/js/packages/application-widget-renderer/src/layouts/conjure/conjureItemUtils.tsx
import ApplicationWidgetConfigSurface from "../../../../../shared/shared-constants/ApplicationWidgetConfigSurface.tsx";
import resolvedValues from "../../resolvedValues.tsx";
import ApplicationWidgetFieldValueType from "../../../../../shared/shared-constants/ApplicationWidgetFieldValueType.tsx";
import ApplicationWidgetLayoutName from "../../../../../shared/shared-constants/ApplicationWidgetLayoutName.tsx";
import _slicedToArray from "../../../../../../../_runtime/metro/00032__.js";

require = fn;
function conjureItemSlots(arr) {
  return new Set(arr.flatMap((fields) => Object.keys(fields.fields)));
}
function resolveConjureTextField(fields, resolveFieldValue) {
  if (null == fields) {
    return null;
  } else {
    items = [resolvedValues.ResolvedValueType.STRING, resolvedValues.ResolvedValueType.NUMBER];
    const iter = resolveFieldValue(fields, items);
    if (null == iter) {
      return null;
    } else {
      if (iter.type === resolvedValues.ResolvedValueType.STRING) {
        if ("" === str.trim()) {
          if (null == fields.fallback) {
            return null;
          } else {
            const items1 = [resolvedValues.ResolvedValueType.STRING, resolvedValues.ResolvedValueType.NUMBER];
            const iter2 = resolveFieldValue(fields.fallback, items1);
            let tmp = null;
            if (null != iter2) {
              if (iter2.type !== resolvedValues.ResolvedValueType.STRING) {
                tmp = iter2;
              } else {
                tmp = null;
              }
            }
            return tmp;
          }
        }
        str = iter.value;
      }
      return iter;
    }
  }
}
function hasConjureSurfaceResolvedData(components, arg1) {
  if (null == components) {
    return false;
  } else {
    const _Object = Object;
    const values = Object.values(components.components);
    const iter3 = values[Symbol.iterator]();
    const nextResult = iter3.next();
    while (iter3 !== undefined) {
      if (null != nextResult) {
        let _Object2 = Object;
        let entries = Object.entries(tmp4.fields);
        for (const item10014 of entries) {
          let tmp7 = _slicedToArray(item10014, 2);
          [tmp8, tmp9] = tmp7;
          if (null != tmp9) {
            if (tmp9.value_type === ApplicationWidgetFieldValueType.ApplicationWidgetFieldValueType.DATA) {
              if (set.has(tmp8)) {
                let tmp11 = arg1.data[tmp9.value];
                let iter2 = tmp11;
                let tmp13 = obj[tmp9.presentation_type];
                if (null != tmp11) {
                  if (iter2.type === tmp13) {
                    obj.return();
                    iter3.return();
                    let flag = true;
                    return true;
                  }
                }
              }
            }
          }
          continue;
        }
      }
      continue;
    }
    return false;
  }
}
function isConjureItemVisible(fields, components, c1) {
  _require = fields;
  dependencyMap = components;
  if (c1) {
    return true;
  } else {
    function hasText(item) {
      return null != resolveConjureTextField(dependencyMap[item], closure_1);
    }
    items = [require("resolvedValues").ResolvedValueType.MEDIA];
    const items1 = [require("resolvedValues").ResolvedValueType.NUMBER];
    const iter = components(fields.current, items1);
    let isFiniteResult = null != iter;
    if (isFiniteResult) {
      const _Number = Number;
      isFiniteResult = Number.isFinite(iter.value);
    }
    if (!closure_4.some(hasText)) {
      if (!tmp4) {
        if (!isFiniteResult) {
          return false;
        }
      }
    }
    const label = fields.label;
    if (null != label) {
      if (label.value_type === tmp(11091).ApplicationWidgetFieldValueType.DATA) {
        if (null == resolveConjureTextField(fields.label, components)) {
          if (
            !closure_4.some((item) => {
              let tmp = "label" !== item;
              if (tmp) {
                let value_type;
                if (dependencyMap[item] != null) {
                  value_type = tmp3.value_type;
                }
                tmp = value_type === ApplicationWidgetFieldValueType.ApplicationWidgetFieldValueType.DATA;
              }
              if (tmp) {
                if (typeof hasText === "function") {
                  tmp = null != resolveConjureTextField(dependencyMap[item], closure_1);
                } else {
                  throw new TypeError("Trying to call a non-function");
                }
              }
              return tmp;
            })
          ) {
            const thumbnail = fields.thumbnail;
            let value_type;
            if (thumbnail != null) {
              value_type = thumbnail.value_type;
            }
            if (value_type !== tmp(11091).ApplicationWidgetFieldValueType.DATA) {
              const current = fields.current;
              let value_type2;
              if (current != null) {
                value_type2 = current.value_type;
              }
              return false;
            }
          }
        }
      }
    }
    return true;
  }
}
function hasVisibleConjureSurface(surfaceConfigs, fn, result1) {
  if (null == surfaceConfigs) {
    return false;
  } else if (result1) {
    return true;
  } else if (surfaceConfigs.layout === components(11092).ApplicationWidgetLayoutName.WIDGET_TOP_CONJURE_HERO) {
    const hero = surfaceConfigs.components.hero;
    let fields;
    if (hero != null) {
      fields = hero.fields;
    }
    let tmp8 = null != fields;
    if (tmp8) {
      let tmp10 =
        null != resolveConjureTextField(fields.title, fn) || null != resolveConjureTextField(fields.caption, fn);
      if (!tmp10) {
        items = [tmp2(11090).ResolvedValueType.MEDIA];
        tmp10 = null != fn(fields.thumbnail, items);
      }
      tmp8 = tmp10;
    }
    return tmp8;
  } else {
    const layout = surfaceConfigs.layout;
    const tmp4 =
      layout === tmp2(11092).ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_GRID ||
      layout === tmp2(11092).ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_DOUBLE_LINE_LIST ||
      layout === tmp2(11092).ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_SINGLE_LINE_LIST;
    let tmp5 = !tmp4;
    if (tmp4) {
      components = fn;
      dependencyMap = false;
      const _Object = Object;
      const keys = Object.keys(components);
      const found = keys.filter((item) => {
        let startsWithResult = item.startsWith("item_");
        if (startsWithResult) {
          startsWithResult = null != components[item];
        }
        return startsWithResult;
      });
      const sorted = found.sort((arr, arr2) => {
        let MAX_SAFE_INTEGER = Number(arr.slice(5));
        if (!Number.isFinite(MAX_SAFE_INTEGER)) {
          const _Number = Number;
          MAX_SAFE_INTEGER = Number.MAX_SAFE_INTEGER;
        }
        let MAX_SAFE_INTEGER2 = Number(arr2.slice(5));
        if (!Number.isFinite(MAX_SAFE_INTEGER2)) {
          const _Number2 = Number;
          MAX_SAFE_INTEGER2 = Number.MAX_SAFE_INTEGER;
        }
        return MAX_SAFE_INTEGER - MAX_SAFE_INTEGER2;
      });
      const mapped = sorted.map((key) => ({ key, fields: components[key].fields }));
      tmp5 = mapped.filter((fields) => isConjureItemVisible(fields.fields, components, c1)).length > 0;
    }
    return tmp5;
  }
}
let obj = {};
obj[fn(11089).ApplicationWidgetFieldPresentationType.TEXT] = fn(11090).ResolvedValueType.STRING;
obj[fn(11089).ApplicationWidgetFieldPresentationType.NUMBER] = fn(11090).ResolvedValueType.NUMBER;
obj[fn(11089).ApplicationWidgetFieldPresentationType.DURATION] = fn(11090).ResolvedValueType.NUMBER;
obj[fn(11089).ApplicationWidgetFieldPresentationType.IMAGE] = fn(11090).ResolvedValueType.MEDIA;
let closure_4 = ["label", "sublabel", "left_label", "right_label"];
let set = new Set(["title", "caption", "thumbnail", "label", "sublabel", "left_label", "right_label", "current"]);
const size = fn(2);
const result = size.fileFinishedImporting(
  "../discord_common/js/packages/application-widget-renderer/src/layouts/conjure/conjureItemUtils.tsx",
);

export function isConjureTopLayout(arg0) {
  return arg0 === ApplicationWidgetLayoutName.ApplicationWidgetLayoutName.WIDGET_TOP_CONJURE_HERO;
}
export function isConjureBottomLayout(arg0) {
  return (
    arg0 === ApplicationWidgetLayoutName.ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_GRID ||
    arg0 === ApplicationWidgetLayoutName.ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_DOUBLE_LINE_LIST ||
    arg0 === ApplicationWidgetLayoutName.ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_SINGLE_LINE_LIST
  );
}
export function isConjureLayout(arg0) {
  let tmp3 = arg0 === ApplicationWidgetLayoutName.ApplicationWidgetLayoutName.WIDGET_TOP_CONJURE_HERO;
  if (!tmp3) {
    tmp3 =
      arg0 === ApplicationWidgetLayoutName.ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_GRID ||
      arg0 === ApplicationWidgetLayoutName.ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_DOUBLE_LINE_LIST ||
      arg0 === ApplicationWidgetLayoutName.ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_SINGLE_LINE_LIST;
    const tmp4 =
      arg0 === ApplicationWidgetLayoutName.ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_GRID ||
      arg0 === ApplicationWidgetLayoutName.ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_DOUBLE_LINE_LIST ||
      arg0 === ApplicationWidgetLayoutName.ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_SINGLE_LINE_LIST;
  }
  return tmp3;
}
export function hasConjureLayout(surfaceConfigs) {
  const tmp3 = surfaceConfigs[ApplicationWidgetConfigSurface.ApplicationWidgetConfigSurface.WIDGET_TOP];
  let layout;
  if (tmp3 != null) {
    layout = tmp3.layout;
  }
  let tmp5 = layout === ApplicationWidgetLayoutName.ApplicationWidgetLayoutName.WIDGET_TOP_CONJURE_HERO;
  if (!tmp5) {
    const tmp6 = surfaceConfigs[ApplicationWidgetConfigSurface.ApplicationWidgetConfigSurface.WIDGET_BOTTOM];
    let layout1;
    if (tmp6 != null) {
      layout1 = tmp6.layout;
    }
    tmp5 =
      layout1 === ApplicationWidgetLayoutName.ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_GRID ||
      layout1 === ApplicationWidgetLayoutName.ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_DOUBLE_LINE_LIST ||
      layout1 === ApplicationWidgetLayoutName.ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_SINGLE_LINE_LIST;
    const tmp8 =
      layout1 === ApplicationWidgetLayoutName.ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_GRID ||
      layout1 === ApplicationWidgetLayoutName.ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_DOUBLE_LINE_LIST ||
      layout1 === ApplicationWidgetLayoutName.ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_SINGLE_LINE_LIST;
  }
  return tmp5;
}
export function isSafeConjureItemUrl(value) {
  let isMatch = null != value;
  if (isMatch) {
    isMatch = /^https:\/\//i.test(value);
    obj = /^https:\/\//i;
  }
  if (isMatch) {
    isMatch =
      !/(?:[\0- \x7F-\xA0\xAD\u0600-\u0605\u061C\u06DD\u070F\u0890\u0891\u08E2\u1680\u180E\u2000-\u200F\u2028-\u202F\u205F-\u2064\u2066-\u206F\u3000\uFEFF\uFFF9-\uFFFB]|\uD804[\uDCBD\uDCCD]|\uD80D[\uDC30-\uDC3F]|\uD82F[\uDCA0-\uDCA3]|\uD834[\uDD73-\uDD7A]|\uDB40[\uDC01\uDC20-\uDC7F])/.test(
        value,
      );
    const obj2 =
      /(?:[\0- \x7F-\xA0\xAD\u0600-\u0605\u061C\u06DD\u070F\u0890\u0891\u08E2\u1680\u180E\u2000-\u200F\u2028-\u202F\u205F-\u2064\u2066-\u206F\u3000\uFEFF\uFFF9-\uFFFB]|\uD804[\uDCBD\uDCCD]|\uD80D[\uDC30-\uDC3F]|\uD82F[\uDCA0-\uDCA3]|\uD834[\uDD73-\uDD7A]|\uDB40[\uDC01\uDC20-\uDC7F])/;
  }
  return isMatch;
}
export function orderedConjureItems(arg0) {
  closure_0 = arg0;
  const keys = Object.keys(arg0);
  const found = keys.filter((item) => {
    let startsWithResult = item.startsWith("item_");
    if (startsWithResult) {
      startsWithResult = null != components[item];
    }
    return startsWithResult;
  });
  const sorted = found.sort((arr, arr2) => {
    let MAX_SAFE_INTEGER = Number(arr.slice(5));
    if (!Number.isFinite(MAX_SAFE_INTEGER)) {
      const _Number = Number;
      MAX_SAFE_INTEGER = Number.MAX_SAFE_INTEGER;
    }
    let MAX_SAFE_INTEGER2 = Number(arr2.slice(5));
    if (!Number.isFinite(MAX_SAFE_INTEGER2)) {
      const _Number2 = Number;
      MAX_SAFE_INTEGER2 = Number.MAX_SAFE_INTEGER;
    }
    return MAX_SAFE_INTEGER - MAX_SAFE_INTEGER2;
  });
  return sorted.map((key) => ({ key, fields: components[key].fields }));
}
export { conjureItemSlots };
export { resolveConjureTextField };
export { hasConjureSurfaceResolvedData };
export function hasConjureResolvedData(arg0, arg1) {
  return (
    hasConjureSurfaceResolvedData(
      arg0[ApplicationWidgetConfigSurface.ApplicationWidgetConfigSurface.WIDGET_TOP],
      arg1,
    ) ||
    hasConjureSurfaceResolvedData(
      arg0[ApplicationWidgetConfigSurface.ApplicationWidgetConfigSurface.WIDGET_BOTTOM],
      arg1,
    )
  );
}
export { isConjureItemVisible };
export function visibleConjureItems(components, resolveFieldValue, flag) {
  closure_1 = flag;
  closure_0 = components;
  const keys = Object.keys(components);
  const found = keys.filter((item) => {
    let startsWithResult = item.startsWith("item_");
    if (startsWithResult) {
      startsWithResult = null != components[item];
    }
    return startsWithResult;
  });
  const sorted = found.sort((arr, arr2) => {
    let MAX_SAFE_INTEGER = Number(arr.slice(5));
    if (!Number.isFinite(MAX_SAFE_INTEGER)) {
      const _Number = Number;
      MAX_SAFE_INTEGER = Number.MAX_SAFE_INTEGER;
    }
    let MAX_SAFE_INTEGER2 = Number(arr2.slice(5));
    if (!Number.isFinite(MAX_SAFE_INTEGER2)) {
      const _Number2 = Number;
      MAX_SAFE_INTEGER2 = Number.MAX_SAFE_INTEGER;
    }
    return MAX_SAFE_INTEGER - MAX_SAFE_INTEGER2;
  });
  const mapped = sorted.map((key) => ({ key, fields: components[key].fields }));
  return mapped.filter((fields) => isConjureItemVisible(fields.fields, components, c1));
}
export function visibleConjureItemSlots(visibleConjureItemsResult, resolveFieldValue, flag) {
  if (flag) {
    return conjureItemSlots(visibleConjureItemsResult);
  } else {
    const _Set = Set;
    set = new Set();
    const iter = visibleConjureItemsResult[Symbol.iterator]();
    while (iter !== undefined) {
      let fields = iter.next().fields;
      for (const item10026 of closure_4) {
        if (null != resolveConjureTextField(fields[item10026], arg1)) {
          let addResult = set.add(item10026);
        }
        continue;
      }
      items = [resolvedValues.ResolvedValueType.MEDIA];
      if (null != resolveFieldValue(fields.thumbnail, items)) {
        let addResult1 = set.add("thumbnail");
      }
      let items1 = [resolvedValues.ResolvedValueType.NUMBER];
      let tmp21 = resolveFieldValue(fields.current, items1);
      let isFiniteResult = null != tmp21;
      if (isFiniteResult) {
        let _Number = Number;
        isFiniteResult = Number.isFinite(iter2.value);
      }
      if (isFiniteResult) {
        let addResult2 = set.add("current");
      }
      continue;
    }
    return set;
  }
}
export { hasVisibleConjureSurface };
export function shouldShowConjureSkeletons(surfaceConfigs, result, hasIdentity) {
  let tmp = !hasIdentity;
  if (hasIdentity) {
    const tmp7 = hasVisibleConjureSurface(
      surfaceConfigs[ApplicationWidgetConfigSurface.ApplicationWidgetConfigSurface.WIDGET_TOP],
      result,
      false,
    );
    let tmp8 = !tmp7;
    if (!tmp7) {
      tmp8 = !hasVisibleConjureSurface(
        surfaceConfigs[ApplicationWidgetConfigSurface.ApplicationWidgetConfigSurface.WIDGET_BOTTOM],
        result,
        false,
      );
    }
    tmp = tmp8;
  }
  return tmp;
}
