// === Module 15436: YouTabLottie ===

// Module 15436 (YouTabLottie)
import LottieIcon from "LottieIcon" /* 9449 */;
import _mod15437 from "module_15437" /* 15437 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
const layers = ["I"];
const items = [{ name: "all", start: 0, duration: 67 }];
const size = fn(2);
const result = size.fileFinishedImporting("design/components/LottieIcon/native/generated/YouTabLottie.tsx");

export function YouTabLottie(ref) {
  const merged = Object.assign(ref, Object.assign({ ref: 0 }));
  const merged1 = Object.assign(merged);
  return jsx(LottieIcon.LottieIcon, { dotLottie: _mod15437, animation: "all", ref: ref.ref, layers, markers: items });
}