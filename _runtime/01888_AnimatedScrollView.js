// _runtime/01888_AnimatedScrollView.js
import _mod1889 from "metro/01889__.js";
import noop from "metro/00019__.js";

require = fn;
const jsx = fn(21).jsx;
const _isNativeReflectConstruct = fn(1825);
let closure_3 = _isNativeReflectConstruct.createAnimatedComponent(fn(17).ScrollView);

export function AnimatedScrollView(arg0) {
  ({ scrollViewOffset, ref } = arg0);
  const merged = Object.assign(arg0, Object.assign({ scrollViewOffset: 0, ref: 0 }));
  if (null === ref) {
    ref = _mod1889.useAnimatedRef();
  }
  if (scrollViewOffset) {
    const scrollOffset = _mod1889.useScrollOffset(ref, scrollViewOffset);
  }
  if (!("scrollEventThrottle" in merged)) {
    merged.scrollEventThrottle = 1;
  }
  const merged1 = Object.assign(merged);
  return <closure_3 ref={ref} />;
}
