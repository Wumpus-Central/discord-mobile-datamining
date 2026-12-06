// discord_app/design/components/DragAndDrop/native/SortableListContext.native.tsx
import noop from "../../../../../_runtime/metro/00019__.js";

const NOOP = fn(1082).NOOP;
const context = noop.createContext({
  gap: 0,
  gestureState: "Array",
  dragRegion: "color",
  dragSource: "style",
  dropTarget: "isArray",
  isScrolling: "LengthDelimited",
  scrollPosition: "formatToPlainString",
  handleGestureEndCleanup: NOOP,
  registerItem: NOOP,
  unregisterItem: NOOP,
});
const size = fn(2);
const result = size.fileFinishedImporting("design/components/DragAndDrop/native/SortableListContext.native.tsx");

export const INITIAL_GESTURE_STATE = { mode: null, initialX: 0, initialY: 0, absoluteX: 0, absoluteY: 0 };
export function useSortableListContext() {
  return noop.useContext(context);
}
export const SortableListContext = context;
