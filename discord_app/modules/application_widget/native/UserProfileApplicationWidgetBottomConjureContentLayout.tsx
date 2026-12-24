// discord_app/modules/application_widget/native/UserProfileApplicationWidgetBottomConjureContentLayout.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import Text_Text from "../../../design/components/Text/native/Text.tsx";
import MaskedLinkUtils from "../../../utils/MaskedLinkUtils.tsx";
import resolvedValuesFromUserApplicationIdentityProfile from "../../../../discord_common/js/packages/application-widget-renderer/src/index.tsx";
import UserProfileApplicationWidgetSkeletons from "../../user_profile/native/UserProfileApplicationWidgetSkeletons.tsx";
import ApplicationWidgetMarkupUtils from "../ApplicationWidgetMarkupUtils.native.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
function getPlainText(surrogate) {
  if (Array.isArray(surrogate)) {
    const mapped = surrogate.map(getPlainText);
    let str = mapped.join("");
  } else {
    if (typeof surrogate.surrogate === "string") {
      if ("" !== surrogate.surrogate) {
        str = surrogate.surrogate;
      }
    }
    if (typeof surrogate.content === "string") {
      str = surrogate.content;
    } else {
      str = "";
      if (null != surrogate.content) {
        str = getPlainText(surrogate.content);
      }
    }
  }
  return str;
}
function ConjureContentItem(showSkeletons) {
  ({ layout, fields } = showSkeletons);
  ({ slots, resolveFieldValue } = showSkeletons);
  ({ numberFormat: dependencyMap, disableInteraction } = showSkeletons);
  showSkeletons = showSkeletons.showSkeletons;
  const widgetName = showSkeletons.widgetName;
  c7 = undefined;
  c8 = undefined;
  const tmp = c8();
  let obj = dependencyMap;
  closure_5 = fields(15456).useEmojiOverflowStyle("body-sm/normal");
  let obj2 = fields(15456);
  closure_6 = fields(15456).useEmojiOverflowStyle("body-xs/normal");
  items = [fields(11089).ResolvedValueType.STRING];
  let iter = resolveFieldValue(fields.url, items);
  value = undefined;
  if (iter != null) {
    value = iter.value;
  }
  c7 = value;
  let isSafeConjureItemUrlResult = !disableInteraction;
  if (!disableInteraction) {
    isSafeConjureItemUrlResult = tmp2(11089).isSafeConjureItemUrl(value);
    const tmp2Result = tmp2(11089);
  }
  c8 = isSafeConjureItemUrlResult;
  let fieldValue = null;
  if (slots.has("thumbnail")) {
    const items1 = [tmp2(11089).ResolvedValueType.MEDIA];
    fieldValue = resolveFieldValue(fields.thumbnail, items1);
  }
  const items2 = [fields(11089).ResolvedValueType.NUMBER];
  const iter2 = resolveFieldValue(fields.current, items2);
  const items3 = [fields(11089).ResolvedValueType.NUMBER];
  const iter3 = resolveFieldValue(fields.max, items3);
  let isFiniteResult = null != iter2;
  if (isFiniteResult) {
    const _Number = Number;
    isFiniteResult = Number.isFinite(iter2.value);
  }
  let num = 0;
  if (isFiniteResult) {
    num = 0;
    if (null != iter3) {
      const _Number2 = Number;
      num = 0;
      if (Number.isFinite(iter3.value)) {
        num = 0;
        if (iter3.value > 0) {
          num = tmp2(11089).resolveProgressPercentage(iter2, iter3);
          let tmp2Result2 = tmp2(11089);
        }
      }
    }
  }
  const tmp9 = layout === fields(11095).ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_SINGLE_LINE_LIST;
  const tmp10 = layout === fields(11095).ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_GRID;
  if (tmp10) {
    let singleThumbnail = tmp.gridThumbnail;
  } else if (tmp9) {
    singleThumbnail = tmp.singleThumbnail;
  } else {
    singleThumbnail = slots.has("current") ? tmp.doubleProgressThumbnail : tmp.doubleThumbnail;
  }
  if (!slots.has("thumbnail")) {
    function renderLabel(label) {
      if (null == fields[label]) {
        return null;
      } else {
        let str = "body-xs/normal";
        if ("label" === label) {
          str = "body-sm/normal";
        }
        const iter = resolvedValuesFromUserApplicationIdentityProfile.resolveConjureTextField(tmp, resolveFieldValue);
        if (null == iter) {
          let tmp17 = null;
          if (showSkeletons) {
            const obj2 = { variant: str };
            tmp17 = hasOwnProperty(UserProfileApplicationWidgetSkeletons.TextSkeleton, obj2);
          }
          return tmp17;
        } else {
          if (typeof iter.value === "number") {
            let formatResult = dependencyMap.format(iter.value);
          } else {
            formatResult = iter.value;
          }
          if (!c8) {
            if (!disableInteraction) {
              const obj3 = { linkVariant: str };
              const result = ApplicationWidgetMarkupUtils.parseApplicationWidgetText(formatResult, obj3);
              const obj4 = { variant: str, color: null, lineClamp: 1, style: null, children: null };
              let str5 = "text-link";
              if (!tmp6) {
                let str6 = "text-subtle";
                if (tmp19) {
                  str6 = "text-default";
                }
                str5 = str6;
              }
              obj4.color = str5;
              obj4.style = tmp19 ? closure_5 : closure_6;
              obj4.children = result;
              return hasOwnProperty(Text_Text.Text, obj4);
            }
          }
          let result1 = ApplicationWidgetMarkupUtils.parseApplicationWidgetTextToAST(formatResult);
          const _Array = Array;
          if (Array.isArray(result1)) {
            result1 = result1.map(getPlainText);
            let str3 = result1.join("");
          } else {
            if (typeof result1.surrogate === "string") {
            }
            if (typeof result1.content === "string") {
            } else {
              str3 = "";
              if (null != result1.content) {
                const content = result1.content;
                const _Array2 = Array;
                if (Array.isArray(content)) {
                  const mapped = content.map(getPlainText);
                  let str2 = mapped.join("");
                } else {
                  if (typeof content.surrogate === "string") {
                  }
                  if (typeof content.content === "string") {
                  } else {
                    str2 = "";
                    if (null != content.content) {
                      str2 = getPlainText(content.content);
                    }
                  }
                }
              }
            }
          }
          const tmp2Result2 = ApplicationWidgetMarkupUtils;
        }
      }
    }
    const renderLabelResult = renderLabel("label");
    const renderLabelResult1 = renderLabel("sublabel");
    let renderLabelResult2 = null;
    if (tmp9) {
      renderLabelResult2 = renderLabel("left_label");
    }
    let renderLabelResult3 = null;
    if (tmp9) {
      renderLabelResult3 = renderLabel("right_label");
    }
    let tmp26Result = null != renderLabelResult || null != renderLabelResult1;
    function resolvePlainString(label) {
      if (null == label) {
        return null;
      } else {
        const iter = resolvedValuesFromUserApplicationIdentityProfile.resolveConjureTextField(label, resolveFieldValue);
        if (null == iter) {
          return null;
        } else {
          if (typeof iter.value === "number") {
            let formatResult = dependencyMap.format(iter.value);
          } else {
            formatResult = iter.value;
          }
          const result = ApplicationWidgetMarkupUtils.parseApplicationWidgetTextToAST(formatResult);
          const _Array = Array;
          if (Array.isArray(result)) {
            const mapped = result.map(getPlainText);
            let str2 = mapped.join("");
          } else {
            if (typeof result.surrogate === "string") {
              if ("" !== result.surrogate) {
                str2 = result.surrogate;
              }
            }
            if (typeof result.content === "string") {
              str2 = result.content;
            } else {
              str2 = "";
              if (null != result.content) {
                const content = result.content;
                const _Array2 = Array;
                if (Array.isArray(content)) {
                  const mapped1 = content.map(getPlainText);
                  let str = mapped1.join("");
                } else {
                  if (typeof content.surrogate === "string") {
                  }
                  if (typeof content.content === "string") {
                  } else {
                    str = "";
                    if (null != content.content) {
                      str = getPlainText(content.content);
                    }
                  }
                }
              }
            }
          }
          return str2;
        }
      }
    }
    let obj4 = { children: null };
    if (tmp9) {
      const items4 = [null, , ,];
      let tmp34 = null != renderLabelResult2;
      if (tmp34) {
        const obj5 = { style: tmp.singleSide, children: renderLabelResult2 };
        tmp34 = closure_5(showSkeletons, obj5);
      }
      items4[1] = tmp34;
      const obj6 = { style: tmp.labels, children: renderLabelResult };
      items4[2] = closure_5(showSkeletons, obj6);
      let tmp37Result = null != renderLabelResult3;
      if (tmp37Result) {
        const obj7 = { style: tmp.singleSide, children: renderLabelResult3 };
        tmp37Result = tmp37(tmp38, obj7);
      }
      items4[3] = tmp37Result;
      obj4.children = items4;
      let tmp33 = obj4;
      tmp37 = closure_5;
      tmp38 = showSkeletons;
    } else {
      const items5 = [null];
      if (tmp26Result) {
        const obj8 = { style: tmp.itemText, children: null };
        if (tmp26Result) {
          const obj9 = { style: tmp.labels, children: null };
          const items6 = [renderLabelResult, renderLabelResult1];
          obj9.children = items6;
          tmp26Result = tmp26(tmp29, obj9);
        }
        const items7 = [tmp26Result];
        if (isFiniteResult) {
          const obj10 = {
            style: tmp.progressContainer,
            accessibilityRole: "progressbar",
            accessibilityLabel: null,
            accessibilityValue: null,
            children: null,
          };
          let plainString = resolvePlainString(fields.label);
          if (plainString == null) {
            plainString = widgetName;
          }
          obj10.accessibilityLabel = plainString;
          let num2;
          if (iter3 != null) {
            num2 = iter3.value;
          }
          if (num2 == null) {
            num2 = 100;
          }
          const range = { min: 0, max: num2, now: iter2.value };
          obj10.accessibilityValue = range;
          const obj11 = { style: null };
          const items8 = [tmp.progressFill];
          const obj12 = { width: null };
          const _HermesInternal = HermesInternal;
          obj12.width = "" + num + "%";
          items8[1] = obj12;
          obj11.style = items8;
          obj10.children = closure_5(tmp29, obj11);
          isFiniteResult = tmp30(tmp29, obj10);
        }
        items7[1] = isFiniteResult;
        obj8.children = items7;
        let tmp26Result3 = tmp26(tmp29, obj8);
      } else {
        tmp26Result3 = null;
      }
      items5[1] = tmp26Result3;
      obj4.children = items5;
      tmp33 = obj4;
    }
    const tmp26Result4 = c7(closure_6, tmp33);
    if (tmp10) {
      let gridItem = tmp.gridItem;
    } else {
      gridItem = tmp9 ? tmp.singleItem : tmp.doubleItem;
    }
    if (isSafeConjureItemUrlResult) {
      let plainString1 = resolvePlainString(fields.label);
      if (plainString1 == null) {
        plainString1 = resolvePlainString(fields.left_label);
      }
      if (plainString1 == null) {
        plainString1 = resolvePlainString(fields.sublabel);
      }
      if (plainString1 == null) {
        plainString1 = widgetName;
      }
      if (plainString1 == null) {
        plainString1 = value;
      }
      const obj13 = {
        style: gridItem,
        accessibilityRole: "link",
        accessibilityLabel: plainString1,
        onPress() {
          return MaskedLinkUtils.handleClick({ href, shouldConfirm: true });
        },
        children: tmp26Result4,
      };
      return closure_5(disableInteraction, obj13);
    } else {
      const obj14 = { style: gridItem, children: tmp26Result4 };
      return closure_5(showSkeletons, obj14);
    }
  } else if (null != fieldValue) {
    obj = { source: null, style: null, resizeMode: "cover" };
    const obj15 = { uri: null };
    fieldValue = fieldValue.media.url;
    obj15.uri = fieldValue;
    obj.source = obj15;
    obj.style = singleThumbnail;
    let tmp11 = closure_5(resolveFieldValue(6121), obj);
    const tmp19 = resolveFieldValue(6121);
  } else if (showSkeletons) {
    const obj16 = { style: singleThumbnail };
    tmp11 = closure_5(tmp2(15457).ImageSkeleton, obj16);
  } else if (tmp10) {
    const obj17 = { style: tmp.gridThumbnailSpacer };
    tmp11 = closure_5(showSkeletons, obj17);
  } else if (tmp9) {
    const obj18 = { style: tmp.singleThumbnailSpacer };
    tmp11 = closure_5(showSkeletons, obj18);
  }
}
get_ActivityIndicator = fn(17);
({ Pressable: c3, View: closure_4 } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: hasOwnProperty, Fragment: closure_6, jsxs: metroImportDefault } = jsxProd);
const createStyles = fn(5398);
let obj2 = {
  list: { gap: nativeDefault.space.PX_16 },
  grid: null,
  gridRow: null,
  gridCell: null,
  gridItem: null,
  gridThumbnail: null,
  gridThumbnailSpacer: null,
  doubleItem: null,
  doubleThumbnail: null,
  doubleProgressThumbnail: null,
  singleItem: null,
  singleThumbnail: null,
  singleThumbnailSpacer: null,
  singleSide: null,
  itemText: null,
  labels: null,
  progressContainer: null,
  progressFill: null,
};
let obj3 = { gap: nativeDefault.space.PX_16 };
obj2.grid = { gap: nativeDefault.space.PX_16 };
let obj4 = { gap: nativeDefault.space.PX_16 };
obj2.gridRow = { flexDirection: "row", gap: nativeDefault.space.PX_16 };
obj2.gridCell = { flex: 1, minWidth: 0 };
let obj5 = { flexDirection: "row", gap: nativeDefault.space.PX_16 };
obj2.gridItem = { gap: nativeDefault.space.PX_8 };
let obj6 = { gap: nativeDefault.space.PX_8 };
obj2.gridThumbnail = {
  width: "100%",
  aspectRatio: 1,
  borderRadius: nativeDefault.radii.sm,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
};
obj2.gridThumbnailSpacer = { width: "100%", aspectRatio: 1 };
let obj7 = {
  width: "100%",
  aspectRatio: 1,
  borderRadius: nativeDefault.radii.sm,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
};
obj2.doubleItem = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_16 };
let size = {
  width: 40,
  height: 40,
  borderRadius: nativeDefault.radii.sm,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
};
obj2.doubleThumbnail = size;
const size1 = {
  width: 48,
  height: 48,
  borderRadius: nativeDefault.radii.sm,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
};
obj2.doubleProgressThumbnail = size1;
let obj8 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_16 };
obj2.singleItem = { flexDirection: "row", alignItems: "center", minHeight: 24, gap: nativeDefault.space.PX_8 };
const size2 = {
  width: 24,
  height: 24,
  marginRight: nativeDefault.space.PX_8,
  borderRadius: nativeDefault.radii.sm,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
};
obj2.singleThumbnail = size2;
const size3 = { width: 24, height: 24, marginRight: nativeDefault.space.PX_8 };
obj2.singleThumbnailSpacer = size3;
obj2.singleSide = { maxWidth: "33%", flexShrink: 1 };
let obj9 = { flexDirection: "row", alignItems: "center", minHeight: 24, gap: nativeDefault.space.PX_8 };
obj2.itemText = { flex: 1, minWidth: 0, gap: nativeDefault.space.PX_4 };
let obj10 = { flex: 1, minWidth: 0, gap: nativeDefault.space.PX_4 };
obj2.labels = { flex: 1, minWidth: 0, gap: nativeDefault.space.PX_4 / 2 };
const size4 = {
  width: "100%",
  height: 6,
  borderRadius: nativeDefault.radii.md,
  overflow: "hidden",
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_STRONG,
};
obj2.progressContainer = size4;
let obj11 = { flex: 1, minWidth: 0, gap: nativeDefault.space.PX_4 / 2 };
obj2.progressFill = {
  height: 6,
  borderRadius: nativeDefault.radii.md,
  backgroundColor: nativeDefault.colors.ICON_STRONG,
};
let closure_8 = createStyles.createStyles(obj2);
size = fn(2);
let result = size.fileFinishedImporting(
  "modules/application_widget/native/UserProfileApplicationWidgetBottomConjureContentLayout.tsx",
);

export default function UserProfileApplicationWidgetBottomConjureContentLayout(showSkeletons) {
  let length;
  ({ bottomConfig, resolveFieldValue } = showSkeletons);
  ({ numberFormat: importDefault, disableInteraction } = showSkeletons);
  if (disableInteraction === undefined) {
    disableInteraction = false;
  }
  let flag = showSkeletons.showSkeletons;
  if (flag === undefined) {
    flag = false;
  }
  const widgetName = showSkeletons.widgetName;
  let slots;
  let num;
  const tmp = num();
  const gridRow = tmp;
  const layout = bottomConfig.layout;
  const components = bottomConfig.components;
  const visibleConjureItemsResult = resolveFieldValue(disableInteraction[7]).visibleConjureItems(
    components,
    resolveFieldValue,
    flag,
  );
  if (0 === visibleConjureItemsResult.length) {
    return null;
  } else {
    slots = tmp2(tmp3[7]).visibleConjureItemSlots(visibleConjureItemsResult, resolveFieldValue, flag);
    if (layout === tmp2(tmp3[6]).ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_GRID) {
      const grid = components.grid;
      value = undefined;
      if (grid != null) {
        if (grid.fields.items_per_row != null) {
          value = iter.value;
        }
      }
      const NumberResult = Number(value);
      num = 2;
      if (2 !== NumberResult) {
        items = [];
        let num4 = 0;
        if (0 < visibleConjureItemsResult.length) {
          do {
            let arr = items.push(visibleConjureItemsResult.slice(num4, num4 + num));
            num4 = num4 + num;
            length = visibleConjureItemsResult.length;
          } while (num4 < length);
        }
        let obj2 = {
          style: tmp.grid,
          children: items.map((arr, index) => {
            let obj = { style: gridRow.gridRow, children: null };
            items = [
              arr.map((fields) => {
                const obj = {
                  style: gridRow.gridCell,
                  children: closure_5(ConjureContentItem, {
                    layout,
                    fields: fields.fields,
                    slots,
                    resolveFieldValue,
                    numberFormat,
                    disableInteraction,
                    showSkeletons,
                    widgetName,
                  }),
                };
                return closure_5(widgetName, obj, fields.key);
              }),
            ];
            arr = arr.length < num;
            if (arr) {
              const _Array = Array;
              const obj2 = { length: tmp3 - arr.length };
              arr = Array.from(obj2, (arg0, arg1) => closure_5(widgetName, { style: gridRow.gridCell }, "pad-" + arg1));
            }
            items[1] = arr;
            obj.children = items;
            return metroImportDefault(React4, obj, index);
          }),
        };
        return gridRow(widgetName, obj2);
      }
      num = NumberResult;
    } else {
      const obj3 = {
        style: tmp.list,
        children: visibleConjureItemsResult.map((fields) =>
          hasOwnProperty(
            ConjureContentItem,
            {
              layout,
              fields: fields.fields,
              slots,
              resolveFieldValue,
              numberFormat,
              disableInteraction,
              showSkeletons: flag,
              widgetName,
            },
            fields.key,
          ),
        ),
      };
      return gridRow(widgetName, obj3);
    }
    const tmp2Result = tmp2(tmp3[7]);
  }
}
