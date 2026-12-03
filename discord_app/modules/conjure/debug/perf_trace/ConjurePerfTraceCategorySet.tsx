// discord_app/modules/conjure/debug/perf_trace/ConjurePerfTraceCategorySet.tsx
import size from "../../../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/conjure/debug/perf_trace/ConjurePerfTraceCategorySet.tsx");

export const PERF_CATEGORY_SLOT_COUNT = 9;
export const PERF_NEUTRAL_COLOR_SLOT = 9;
export function perfCategoryColorSlot(categorySet, index) {
  if (null != categorySet.colorSlots) {
    let num2 = categorySet.colorSlots[index];
  } else {
    num2 = 8;
    if (index !== categorySet.categories.length - 1) {
      num2 = index;
    }
  }
  return num2;
}
export function perfCategoryColorSlotById(categories, categorizeResult) {
  closure_0 = categorizeResult;
  categories = categories.categories;
  let findIndexResult = categories.findIndex((id) => id.id === closure_0);
  if (-1 === findIndexResult) {
    findIndexResult = categories.categories.length - 1;
  }
  if (null != categories.colorSlots) {
    let num3 = categories.colorSlots[findIndexResult];
  } else {
    num3 = 8;
    if (findIndexResult !== categories.categories.length - 1) {
      num3 = findIndexResult;
    }
  }
  return num3;
}
