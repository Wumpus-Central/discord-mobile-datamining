// === Module 15593: SortableListContext ===

// Module 15593 (SortableListContext)
import noop from "module_19" /* 19 */;

const NOOP = fn(1082).NOOP;
const obj = { gap: 0, gestureState: "Array", dragRegion: "backgroundColor", dragSource: "TableRow", dropTarget: "track", isScrolling: "t", scrollPosition: "AnalyticEvents", handleGestureEndCleanup: NOOP, registerItem: NOOP, unregisterItem: NOOP, moveItem: NOOP };
const context = noop.createContext(obj);
const size = fn(2);
const result = size.fileFinishedImporting("design/components/DragAndDrop/native/SortableListContext.native.tsx");

export const INITIAL_GESTURE_STATE = { mode: null, initialX: 0, initialY: 0, absoluteX: 0, absoluteY: 0 };
export function useSortableListContext() {
  return noop.useContext(context);
}
export const SortableListContext = context;