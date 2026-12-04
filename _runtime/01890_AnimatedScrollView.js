// === Module 1890: AnimatedScrollView ===

// Module 1890 (AnimatedScrollView)
import _mod1891 from "module_1891" /* 1891 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
const _isNativeReflectConstruct = fn(1827);
let closure_3 = _isNativeReflectConstruct.createAnimatedComponent(fn(17).ScrollView);

export function AnimatedScrollView(arg0) {
  ({ scrollViewOffset, ref } = arg0);
  const merged = Object.assign(arg0, Object.assign({ scrollViewOffset: 0, ref: 0 }));
  if (null === ref) {
    ref = _mod1891.useAnimatedRef();
  }
  if (scrollViewOffset) {
    const scrollOffset = _mod1891.useScrollOffset(ref, scrollViewOffset);
  }
  if (!("scrollEventThrottle" in merged)) {
    merged.scrollEventThrottle = 1;
  }
  const merged1 = Object.assign(merged);
  return <closure_3 ref={ref} />;
}