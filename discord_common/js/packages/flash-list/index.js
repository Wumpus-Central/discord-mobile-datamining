// === Module 7594: ? ===

// Module 7594
import PlatformUtils2 from "PlatformUtils" /* 1381 */;
import _mod7199 from "module_7199" /* 7199 */;
import noop_mod from "module_19" /* 19 */;
import module_1658_mod from "module_1658" /* 1658 */;

require = fn;
let noop = noop_mod;
const RefreshControl = fn(17).RefreshControl;
const jsx = fn(21).jsx;
const PlatformUtils = fn(1381);
let obj2;
if (PlatformUtils.isAndroid()) {
  obj2 = { disabled: true };
}
noop = function noop() {

};
let module_1658 = module_1658_mod;
let closure_8 = module_1658.createAnimatedComponent(fn(7199).FlashList);
let module_1658 = module_1658_mod;
let closure_9 = module_1658.createAnimatedComponent(fn(7199).FlashList);
const size = fn(2);
const result = size.fileFinishedImporting("../discord_common/js/packages/flash-list/index.js");
for (const key10048 in require("module_7199")) {
  arg5[key10048] = require("module_7199")[key10048];
  continue;
}

export const defaultMVCPConfig = obj2;
export (ref) => {
  const merged = Object.assign(ref, Object.assign({ ref: 0 }));
  const merged1 = Object.assign(merged);
  return jsx(_mod7199.FlashList, { maintainVisibleContentPosition: obj2, ref: ref.ref });
}
export (ref) => {
  const merged = Object.assign(Object.assign(ref, Object.assign({ ref: 0 })));
  return <closure_8 maintainVisibleContentPosition={obj2} ref={ref.ref} />;
}
export (ref) => {
  const merged = Object.assign(ref, Object.assign({ preventNativeModalDismiss: 0, ref: 0 }));
  const merged1 = Object.assign(merged);
  return jsx(_mod7199.FlashList, { ref: ref.ref, maintainVisibleContentPosition: obj2, masonry: true });
}
export (ref) => {
  ({ preventNativeModalDismiss, refreshControl } = ref);
  const merged = Object.assign(ref, Object.assign({ preventNativeModalDismiss: 0, refreshControl: 0, ref: 0 }));
  items = [preventNativeModalDismiss, refreshControl];
  const memo = noop.useMemo(() => {
    let tmp2 = refreshControl;
    if (null == refreshControl) {
      tmp2 = refreshControl;
      if (true === preventNativeModalDismiss) {
        tmp2 = refreshControl;
        if (obj.isIOS()) {
          obj2 = { refreshing: false, onRefresh: noop, tintColor: "transparent" };
          tmp2 = <RefreshControl refreshing={false} onRefresh={noop} tintColor="transparent" />;
        }
        obj = PlatformUtils2;
      }
    }
    return tmp2;
  }, items);
  const obj = { ref: ref.ref, maintainVisibleContentPosition: obj2 };
  const merged1 = Object.assign(merged);
  obj.refreshControl = memo;
  return jsx(refreshControl(7198), { ref: ref.ref, maintainVisibleContentPosition: obj2 });
}
export (ref) => {
  ({ preventNativeModalDismiss, refreshControl } = ref);
  const merged = Object.assign(ref, Object.assign({ preventNativeModalDismiss: 0, refreshControl: 0, ref: 0 }));
  items = [preventNativeModalDismiss, refreshControl];
  let obj = { ref: ref.ref, maintainVisibleContentPosition: obj2, masonry: true, renderScrollComponent: null };
  const memo = noop.useMemo(() => {
    let tmp2 = refreshControl;
    if (null == refreshControl) {
      tmp2 = refreshControl;
      if (true === preventNativeModalDismiss) {
        tmp2 = refreshControl;
        if (obj.isIOS()) {
          obj2 = { refreshing: false, onRefresh: noop, tintColor: "transparent" };
          tmp2 = <RefreshControl refreshing={false} onRefresh={noop} tintColor="transparent" />;
        }
        obj = PlatformUtils2;
      }
    }
    return tmp2;
  }, items);
  obj.renderScrollComponent = preventNativeModalDismiss(6963).BottomSheetScrollView;
  const merged1 = Object.assign(merged);
  obj.refreshControl = memo;
  return <closure_9 ref={ref.ref} maintainVisibleContentPosition={obj2} masonry renderScrollComponent={null} />;
}