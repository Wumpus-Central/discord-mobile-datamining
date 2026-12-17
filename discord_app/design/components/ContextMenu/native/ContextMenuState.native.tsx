// discord_app/design/components/ContextMenu/native/ContextMenuState.native.tsx
import ReactBatchUpdates from "../../../../../discord_common/js/shared/utils/ReactBatchUpdates.native.tsx";
import _mod1661 from "../../../../../_runtime/metro/01661__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
const module_560 = fn(560);
const obj3 = module_560.create(() => ({ menu: null }));
let items = [
  {
    code: "(function updateContextMenuState_ContextMenuStateNativeTsx1(absoluteX,absoluteY,state){let[INDEX_BOUNDS_WIDTH_OFFSET,INDEX_BOUNDS_HEIGHT_OFFSET,INDEX_BOUNDS_PAGE_Y_OFFSET,INDEX_BOUNDS_PAGE_X_OFFSET,INDEX_BOUNDS_OFFSET,scheduleOnRN,triggerHapticFeedback,HAPTIC_FEEDBACK_IMPACT_LIGHT]=this.__closure;const{pan:pan,itemMeasurements:itemMeasurements,activeIndex:activeIndex}=state;pan.set(absoluteY);const bounds=itemMeasurements.get();let offset=0;while(offset<bounds.length){const width=bounds[offset+INDEX_BOUNDS_WIDTH_OFFSET];const height=bounds[offset+INDEX_BOUNDS_HEIGHT_OFFSET];const pageY=bounds[offset+INDEX_BOUNDS_PAGE_Y_OFFSET];const pageX=bounds[offset+INDEX_BOUNDS_PAGE_X_OFFSET];const lowerY=pageY;const upperY=pageY+height;const lowerX=pageX;const upperX=pageX+width;if(absoluteY>=lowerY&&absoluteY<=upperY&&absoluteX>=lowerX&&absoluteX<=upperX){const index=offset/INDEX_BOUNDS_OFFSET;if(activeIndex.get()!==index){activeIndex.set(index);scheduleOnRN(triggerHapticFeedback,HAPTIC_FEEDBACK_IMPACT_LIGHT);}return;}offset+=INDEX_BOUNDS_OFFSET;}activeIndex.set(-1);})",
  },
  2,
  3,
  1,
  0,
  4,
  fn(1714).scheduleOnRN,
  fn(5757).triggerHapticFeedback,
  fn(5757).HapticFeedbackTypes.IMPACT_LIGHT,
];
let closure_129_0;
let closure_129_1;
let closure_129_2;
let closure_129_3;
let closure_129_4;
let closure_129_5;
let closure_129_6;
let closure_129_7;
[tmp3, tmp4, tmp5, tmp6, tmp7, tmp8, tmp9, tmp10, tmp11] = items;
function updateContextMenuState(arg0, arg1, callback) {
  ({ pan, itemMeasurements, activeIndex } = callback);
  const result = pan.set(arg1);
  value = itemMeasurements.get();
  let num = 0;
  if (0 < value.length) {
    while (true) {
      let tmp6 = value[num + noop];
      let tmp8 = value[num + obj3];
      if (arg1 >= tmp6) {
        if (arg1 <= tmp6 + value[num + dependencyMap]) {
          if (arg0 >= tmp8) {
            if (arg0 <= tmp8 + tmp3) {
              break;
            }
          }
        }
      }
      num = num + React4;
    }
    const result1 = num / React4;
    if (activeIndex.get() !== result1) {
      const result2 = activeIndex.set(result1);
      hasOwnProperty(timestampProducer, metroImportDefault);
    }
  }
  const result3 = activeIndex.set(-1);
}
const items1 = [tmp4, tmp5, tmp6, tmp7, tmp8, tmp9, tmp10, tmp11];
updateContextMenuState.__closure = items1;
updateContextMenuState.__workletHash = 6973092835685;
updateContextMenuState.__initData = tmp3;
const size = fn(2);
let result = size.fileFinishedImporting("design/components/ContextMenu/native/ContextMenuState.native.tsx");

export const INDEX_BOUNDS_OFFSET = 4;
export const INDEX_BOUNDS_PAGE_X_OFFSET = 0;
export const INDEX_BOUNDS_PAGE_Y_OFFSET = 1;
export const INDEX_BOUNDS_WIDTH_OFFSET = 2;
export const INDEX_BOUNDS_HEIGHT_OFFSET = 3;
export const ContextMenuStore = obj3;
export function showContextMenu(size) {
  _require = size;
  require("ReactBatchUpdates").batchUpdates(() => obj3.setState({ menu }));
}
export function hideContextMenu() {
  ReactBatchUpdates.batchUpdates(() => {
    state.setState((menu) => {
      let obj = menu;
      if (null != menu.menu) {
        obj = { menu: null };
      }
      return obj;
    });
  });
}
export function useActiveContextMenu() {
  return obj3((menu) => menu.menu);
}
export function useIsContextMenuActive(contextMenuState) {
  closure_0 = contextMenuState;
  return obj3((menu) => {
    menu = menu.menu;
    state = undefined;
    if (menu != null) {
      state = menu.state;
    }
    return state === closure_0;
  });
}
export { updateContextMenuState };
export function useContextMenuState() {
  const sharedValue = _mod1661.useSharedValue(-1);
  const sharedValue1 = _mod1661.useSharedValue([]);
  const sharedValue2 = _mod1661.useSharedValue(-1);
  items = [sharedValue, sharedValue1, sharedValue2];
  return noop.useMemo(() => ({ pan: sharedValue, itemMeasurements: sharedValue1, activeIndex: sharedValue2 }), items);
}
export function resetContextMenuState(c15) {
  ({ activeIndex, pan, itemMeasurements } = c15);
  const result = activeIndex.set(-1);
  const result1 = pan.set(-1);
  if (itemMeasurements.get().length > 0) {
    const result2 = itemMeasurements.set([]);
  }
}
