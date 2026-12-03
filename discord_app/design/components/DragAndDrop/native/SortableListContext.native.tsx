// discord_app/design/components/DragAndDrop/native/SortableListContext.native.tsx
import noop from "../../../../../_runtime/metro/00019__.js";

const NOOP = fn(1082).NOOP;
const obj = {
  gestureState: "Array",
  dragRegion: "backgroundColor",
  dragSource: "items",
  dropTarget: "View",
  dropPosition: "t",
  isScrolling: "AnalyticEvents",
  scrollPosition: "formatToPlainString",
  handleGestureEndCleanup: NOOP,
  registerItem: NOOP,
  unregisterItem: NOOP,
};
const context = noop.createContext(obj);
const size = fn(2);
const result = size.fileFinishedImporting("design/components/DragAndDrop/native/SortableListContext.native.tsx");

export const INITIAL_GESTURE_STATE = { mode: null, initialX: 0, initialY: 0, absoluteX: 0, absoluteY: 0 };
export function useSortableListContext() {
  return noop.useContext(context);
}
export const SortableListContext = context;
