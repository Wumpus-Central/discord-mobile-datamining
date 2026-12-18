// === Module 15752: YouTabLottie ===

// Module 15752 (YouTabLottie)
import LottieIcon from "LottieIcon" /* 10561 */;
import _mod15753 from "module_15753" /* 15753 */;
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
  return jsx(LottieIcon.LottieIcon, { dotLottie: _mod15753, animation: "all", ref: ref.ref, layers, markers: items });
}