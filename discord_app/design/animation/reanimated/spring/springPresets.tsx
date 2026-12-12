// === Module 5779: springPresets ===

// Module 5779 (springPresets)
import _mod1659 from "module_1659" /* 1659 */;
import SMOOTH_FAST_SPRING from "SMOOTH_FAST_SPRING" /* 5780 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("design/animation/reanimated/spring/springPresets.tsx");

export const SUBTLE_SPRING = SMOOTH_FAST_SPRING.SUBTLE_SPRING;
export const Reanimated3DefaultSpringConfig = _mod1659.Reanimated3DefaultSpringConfig;
export const Reanimated3DefaultSpringConfigWithDuration = _mod1659.Reanimated3DefaultSpringConfigWithDuration;
export const ON_PRESS_SPRING = { mass: 1, overshootClamping: true, damping: 27, stiffness: 300 };
export const springSlow = { mass: 1, damping: 30, stiffness: 380 };
export const springUnclamped = { mass: 0.35, damping: 13, stiffness: 250 };
export const springUnclampedBounce = { mass: 0.3, damping: 13, stiffness: 250 };
export const springStandard = { mass: 0.35, damping: 13, stiffness: 250, overshootClamping: true };