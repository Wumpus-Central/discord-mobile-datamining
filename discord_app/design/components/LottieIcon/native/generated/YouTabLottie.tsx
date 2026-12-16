// === Module 15592: YouTabLottie ===

// Module 15592 (YouTabLottie)
import LottieIcon from "LottieIcon" /* 10531 */;
import _mod15593 from "module_15593" /* 15593 */;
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
  return jsx(LottieIcon.LottieIcon, { dotLottie: _mod15593, animation: "all", ref: ref.ref, layers, markers: items });
}