// discord_common/js/packages/application-widget-renderer/src/layouts/conjure/conjureItemUtils.tsx
import ApplicationWidgetConfigSurface from "../../../../../shared/shared-constants/ApplicationWidgetConfigSurface.tsx";
import ApplicationWidgetLayoutName from "../../../../../shared/shared-constants/ApplicationWidgetLayoutName.tsx";
import size from "../../../../../../../_runtime/metro/00002__.js";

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
    const obj = /^https:\/\//i;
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
export function orderedConjureItems(components) {
  dependencyMap = components;
  const keys = Object.keys(components);
  const found = keys.filter((item) => {
    let startsWithResult = item.startsWith("item_");
    if (startsWithResult) {
      startsWithResult = null != dependencyMap[item];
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
  return sorted.map((key) => ({ key, fields: dependencyMap[key].fields }));
}
export function conjureItemSlots(orderedConjureItemsResult) {
  return new Set(orderedConjureItemsResult.flatMap((fields) => Object.keys(fields.fields)));
}
